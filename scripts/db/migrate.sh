#!/bin/bash

# Database Migration Script for UnionApp
# This script handles database schema migrations

set -e

echo "🔄 Running UnionApp database migrations..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

print_status() {
    echo -e "${GREEN}✓${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}⚠${NC} $1"
}

print_error() {
    echo -e "${RED}✗${NC} $1"
}

# Check environment
check_environment() {
    if [ -z "$DATABASE_URL" ]; then
        print_error "DATABASE_URL environment variable is required"
        exit 1
    fi
    
    if ! command -v psql &> /dev/null; then
        print_error "PostgreSQL client (psql) is required"
        exit 1
    fi
    
    print_status "Environment check passed"
}

# Check database connectivity
check_database_connection() {
    echo "Testing database connection..."
    
    if psql "$DATABASE_URL" -c "SELECT version();" > /dev/null 2>&1; then
        print_status "Database connection successful"
    else
        print_error "Cannot connect to database"
        exit 1
    fi
}

# Create migrations table if it doesn't exist
create_migrations_table() {
    echo "Creating migrations table if not exists..."
    
    psql "$DATABASE_URL" << 'EOF'
CREATE TABLE IF NOT EXISTS schema_migrations (
    version VARCHAR(255) PRIMARY KEY,
    applied_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    checksum VARCHAR(32)
);
EOF
    
    print_status "Migrations table ready"
}

# Get applied migrations
get_applied_migrations() {
    psql "$DATABASE_URL" -t -c "SELECT version FROM schema_migrations ORDER BY version;" | tr -d ' \t'
}

# Get pending migrations
get_pending_migrations() {
    local applied_migrations=$(get_applied_migrations)
    local all_migrations=$(find migrations -name "*.sql" -exec basename {} .sql \; | sort)
    
    for migration in $all_migrations; do
        if ! echo "$applied_migrations" | grep -q "^$migration$"; then
            echo "$migration"
        fi
    done
}

# Apply a single migration
apply_migration() {
    local migration_file="$1"
    local migration_name=$(basename "$migration_file" .sql)
    
    echo "Applying migration: $migration_name"
    
    # Calculate checksum
    local checksum=$(md5sum "$migration_file" | cut -d' ' -f1)
    
    # Begin transaction
    psql "$DATABASE_URL" << EOF
BEGIN;

-- Apply migration
\i $migration_file

-- Record migration
INSERT INTO schema_migrations (version, checksum)
VALUES ('$migration_name', '$checksum');

COMMIT;
EOF
    
    if [ $? -eq 0 ]; then
        print_status "Migration $migration_name applied successfully"
    else
        print_error "Migration $migration_name failed"
        exit 1
    fi
}

# Apply all pending migrations
apply_migrations() {
    local pending_migrations=$(get_pending_migrations)
    
    if [ -z "$pending_migrations" ]; then
        print_status "No pending migrations"
        return 0
    fi
    
    echo "Pending migrations:"
    echo "$pending_migrations"
    echo ""
    
    for migration in $pending_migrations; do
        local migration_file="migrations/${migration}.sql"
        
        if [ -f "$migration_file" ]; then
            apply_migration "$migration_file"
        else
            print_error "Migration file not found: $migration_file"
            exit 1
        fi
    done
}

# Rollback last migration
rollback_migration() {
    local last_migration=$(psql "$DATABASE_URL" -t -c "SELECT version FROM schema_migrations ORDER BY applied_at DESC LIMIT 1;" | tr -d ' \t')
    
    if [ -z "$last_migration" ]; then
        print_warning "No migrations to rollback"
        return 0
    fi
    
    local rollback_file="migrations/${last_migration}.rollback.sql"
    
    if [ ! -f "$rollback_file" ]; then
        print_error "Rollback file not found: $rollback_file"
        exit 1
    fi
    
    echo "Rolling back migration: $last_migration"
    
    psql "$DATABASE_URL" << EOF
BEGIN;

-- Apply rollback
\i $rollback_file

-- Remove migration record
DELETE FROM schema_migrations WHERE version = '$last_migration';

COMMIT;
EOF
    
    if [ $? -eq 0 ]; then
        print_status "Migration $last_migration rolled back successfully"
    else
        print_error "Rollback of $last_migration failed"
        exit 1
    fi
}

# Show migration status
show_status() {
    echo "Migration Status:"
    echo "=================="
    echo ""
    
    echo "Applied Migrations:"
    psql "$DATABASE_URL" -c "
        SELECT 
            version,
            applied_at,
            checksum
        FROM schema_migrations 
        ORDER BY applied_at DESC;
    "
    
    echo ""
    echo "Pending Migrations:"
    local pending=$(get_pending_migrations)
    if [ -z "$pending" ]; then
        echo "None"
    else
        echo "$pending"
    fi
}

# Create a new migration
create_migration() {
    local migration_name="$1"
    
    if [ -z "$migration_name" ]; then
        print_error "Migration name is required"
        echo "Usage: $0 create <migration_name>"
        exit 1
    fi
    
    local timestamp=$(date +%Y%m%d_%H%M%S)
    local migration_file="migrations/${timestamp}_${migration_name}.sql"
    local rollback_file="migrations/${timestamp}_${migration_name}.rollback.sql"
    
    # Create migrations directory if it doesn't exist
    mkdir -p migrations
    
    # Create migration file
    cat > "$migration_file" << EOF
-- Migration: $migration_name
-- Created: $(date)

-- Add your migration SQL here

EOF
    
    # Create rollback file
    cat > "$rollback_file" << EOF
-- Rollback: $migration_name
-- Created: $(date)

-- Add your rollback SQL here

EOF
    
    print_status "Migration created: $migration_file"
    print_status "Rollback created: $rollback_file"
}

# Validate migrations
validate_migrations() {
    echo "Validating migrations..."
    
    local errors=0
    
    for migration_file in migrations/*.sql; do
        if [[ "$migration_file" == *".rollback.sql" ]]; then
            continue
        fi
        
        local migration_name=$(basename "$migration_file" .sql)
        local rollback_file="migrations/${migration_name}.rollback.sql"
        
        # Check if rollback file exists
        if [ ! -f "$rollback_file" ]; then
            print_warning "No rollback file for: $migration_name"
            errors=$((errors + 1))
        fi
        
        # Check SQL syntax (basic)
        if ! psql "$DATABASE_URL" -f "$migration_file" --single-transaction --dry-run > /dev/null 2>&1; then
            print_warning "SQL syntax issues in: $migration_name"
            errors=$((errors + 1))
        fi
    done
    
    if [ $errors -eq 0 ]; then
        print_status "All migrations validated successfully"
    else
        print_warning "$errors validation issues found"
    fi
}

# Main execution
main() {
    case "${1:-}" in
        "up"|"migrate"|"")
            check_environment
            check_database_connection
            create_migrations_table
            apply_migrations
            ;;
        "down"|"rollback")
            check_environment
            check_database_connection
            rollback_migration
            ;;
        "status")
            check_environment
            check_database_connection
            show_status
            ;;
        "create")
            create_migration "$2"
            ;;
        "validate")
            check_environment
            check_database_connection
            validate_migrations
            ;;
        "help"|"-h"|"--help")
            echo "Usage: $0 [COMMAND] [OPTIONS]"
            echo ""
            echo "Commands:"
            echo "  up, migrate     Apply pending migrations (default)"
            echo "  down, rollback  Rollback last migration"
            echo "  status          Show migration status"
            echo "  create <name>   Create new migration"
            echo "  validate        Validate migration files"
            echo "  help            Show this help"
            echo ""
            exit 0
            ;;
        *)
            print_error "Unknown command: $1"
            echo "Use '$0 help' for usage information"
            exit 1
            ;;
    esac
}

# Run main function
main "$@"