#!/bin/bash

# Database Reset Script for UnionApp
# This script resets the development database to a clean state

set -e

echo "🔄 Resetting UnionApp development database..."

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

# Confirmation prompt
confirm_reset() {
    echo -e "${YELLOW}⚠ WARNING:${NC} This will delete all data in the development database."
    echo "This action cannot be undone."
    echo ""
    read -p "Are you sure you want to continue? (y/N): " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        echo "Database reset cancelled."
        exit 0
    fi
}

# Stop running containers
stop_containers() {
    echo "Stopping database containers..."
    
    if docker ps | grep -q "unionapp-postgres"; then
        docker stop unionapp-postgres
        print_status "PostgreSQL container stopped"
    fi
    
    if docker ps | grep -q "unionapp-redis"; then
        docker stop unionapp-redis
        print_status "Redis container stopped"
    fi
}

# Remove containers and volumes
cleanup_containers() {
    echo "Removing database containers and volumes..."
    
    # Remove PostgreSQL container
    if docker ps -a | grep -q "unionapp-postgres"; then
        docker rm unionapp-postgres
        print_status "PostgreSQL container removed"
    fi
    
    # Remove Redis container
    if docker ps -a | grep -q "unionapp-redis"; then
        docker rm unionapp-redis
        print_status "Redis container removed"
    fi
    
    # Remove volumes
    if docker volume ls | grep -q "unionapp-postgres-data"; then
        docker volume rm unionapp-postgres-data
        print_status "PostgreSQL data volume removed"
    fi
    
    # Remove network
    if docker network ls | grep -q "unionapp-network"; then
        docker network rm unionapp-network 2>/dev/null || true
        print_status "Docker network removed"
    fi
}

# Create fresh database
create_fresh_database() {
    echo "Creating fresh database..."
    
    # Create Docker network
    docker network create unionapp-network 2>/dev/null || true
    
    # Start PostgreSQL container
    docker run -d \
        --name unionapp-postgres \
        --network unionapp-network \
        -e POSTGRES_DB=unionapp_dev \
        -e POSTGRES_USER=unionapp \
        -e POSTGRES_PASSWORD=password \
        -p 5432:5432 \
        -v unionapp-postgres-data:/var/lib/postgresql/data \
        postgres:15
    
    # Start Redis container
    docker run -d \
        --name unionapp-redis \
        --network unionapp-network \
        -p 6379:6379 \
        redis:7-alpine
    
    print_status "Database containers created"
    
    # Wait for PostgreSQL to be ready
    echo "Waiting for PostgreSQL to be ready..."
    sleep 10
    
    until docker exec unionapp-postgres pg_isready -U unionapp -d unionapp_dev; do
        echo "Waiting for PostgreSQL..."
        sleep 2
    done
    
    print_status "PostgreSQL is ready"
}

# Run migrations
run_migrations() {
    echo "Running database migrations..."
    
    # Check if Drizzle is configured
    if [ -f "drizzle.config.ts" ] || [ -f "drizzle.config.js" ]; then
        pnpm db:migrate || {
            print_warning "Migration failed. You may need to set up migrations first."
            return
        }
        print_status "Database migrations completed"
    else
        print_warning "Drizzle configuration not found. Skipping migrations."
    fi
}

# Seed development data
seed_data() {
    echo "Seeding development data..."
    
    if [ -f "scripts/data/seed-data.ts" ]; then
        pnpm db:seed || {
            print_warning "Seeding failed. You may need to set up seed scripts first."
            return
        }
        print_status "Development data seeded"
    elif [ -f "scripts/data/seed-data.js" ]; then
        node scripts/data/seed-data.js || {
            print_warning "Seeding failed."
            return
        }
        print_status "Development data seeded"
    else
        print_warning "Seed script not found. Skipping data seeding."
    fi
}

# Verify database
verify_database() {
    echo "Verifying database setup..."
    
    # Test PostgreSQL connection
    if docker exec unionapp-postgres psql -U unionapp -d unionapp_dev -c "SELECT version();" &> /dev/null; then
        print_status "PostgreSQL connection verified"
    else
        print_error "PostgreSQL connection failed"
        exit 1
    fi
    
    # Test Redis connection
    if docker exec unionapp-redis redis-cli ping | grep -q "PONG"; then
        print_status "Redis connection verified"
    else
        print_error "Redis connection failed"
        exit 1
    fi
    
    # Check if tables exist
    TABLE_COUNT=$(docker exec unionapp-postgres psql -U unionapp -d unionapp_dev -t -c "SELECT count(*) FROM information_schema.tables WHERE table_schema = 'public';" | xargs)
    if [ "$TABLE_COUNT" -gt 0 ]; then
        print_status "Database tables created ($TABLE_COUNT tables found)"
    else
        print_warning "No database tables found. You may need to run migrations."
    fi
}

# Display connection info
show_connection_info() {
    echo ""
    echo "📊 Database Connection Information:"
    echo "=================================="
    echo ""
    echo "PostgreSQL:"
    echo "  Host: localhost"
    echo "  Port: 5432"
    echo "  Database: unionapp_dev"
    echo "  Username: unionapp"
    echo "  Password: password"
    echo "  URL: postgresql://unionapp:password@localhost:5432/unionapp_dev"
    echo ""
    echo "Redis:"
    echo "  Host: localhost"
    echo "  Port: 6379"
    echo "  URL: redis://localhost:6379"
    echo ""
    echo "Docker Containers:"
    echo "  PostgreSQL: unionapp-postgres"
    echo "  Redis: unionapp-redis"
    echo ""
    echo "🔧 Useful Commands:"
    echo "==================="
    echo ""
    echo "Connect to PostgreSQL:"
    echo "  docker exec -it unionapp-postgres psql -U unionapp -d unionapp_dev"
    echo ""
    echo "Connect to Redis:"
    echo "  docker exec -it unionapp-redis redis-cli"
    echo ""
    echo "View container logs:"
    echo "  docker logs unionapp-postgres"
    echo "  docker logs unionapp-redis"
    echo ""
    echo "Stop containers:"
    echo "  docker stop unionapp-postgres unionapp-redis"
    echo ""
    echo "Database reset completed successfully! 🎉"
}

# Main execution
main() {
    echo "UnionApp Database Reset"
    echo "======================"
    echo ""
    
    # Check if Docker is available
    if ! command -v docker &> /dev/null; then
        print_error "Docker is required but not installed."
        exit 1
    fi
    
    confirm_reset
    stop_containers
    cleanup_containers
    create_fresh_database
    run_migrations
    seed_data
    verify_database
    show_connection_info
}

# Handle script arguments
case "${1:-}" in
    --force | -f)
        # Skip confirmation when --force flag is used
        confirm_reset() { return 0; }
        main
        ;;
    --help | -h)
        echo "Usage: $0 [OPTIONS]"
        echo ""
        echo "Reset the UnionApp development database to a clean state."
        echo ""
        echo "OPTIONS:"
        echo "  -f, --force    Skip confirmation prompt"
        echo "  -h, --help     Show this help message"
        echo ""
        exit 0
        ;;
    *)
        main
        ;;
esac