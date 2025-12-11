#!/bin/bash

# UnionApp Development Setup Script
# This script sets up the development environment for UnionApp

set -e

echo "🚀 Setting up UnionApp development environment..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${GREEN}✓${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}⚠${NC} $1"
}

print_error() {
    echo -e "${RED}✗${NC} $1"
}

# Check for required tools
check_prerequisites() {
    echo "Checking prerequisites..."
    
    # Check Node.js
    if ! command -v node &> /dev/null; then
        print_error "Node.js is required but not installed. Please install Node.js 18+ and try again."
        exit 1
    fi
    
    NODE_VERSION=$(node --version | cut -d 'v' -f 2 | cut -d '.' -f 1)
    if [ "$NODE_VERSION" -lt 18 ]; then
        print_error "Node.js version 18 or higher is required. Current version: $(node --version)"
        exit 1
    fi
    print_status "Node.js $(node --version) found"
    
    # Check pnpm
    if ! command -v pnpm &> /dev/null; then
        print_warning "pnpm not found. Installing pnpm..."
        npm install -g pnpm
    fi
    print_status "pnpm $(pnpm --version) found"
    
    # Check Docker
    if ! command -v docker &> /dev/null; then
        print_warning "Docker not found. Please install Docker for database services."
    else
        print_status "Docker $(docker --version | cut -d ' ' -f 3 | cut -d ',' -f 1) found"
    fi
    
    # Check Git
    if ! command -v git &> /dev/null; then
        print_error "Git is required but not installed."
        exit 1
    fi
    print_status "Git $(git --version | cut -d ' ' -f 3) found"
}

# Install dependencies
install_dependencies() {
    echo ""
    echo "📦 Installing dependencies..."
    
    # Install root dependencies
    print_status "Installing root dependencies..."
    pnpm install
    
    # Install workspace dependencies
    print_status "Installing workspace dependencies..."
    pnpm install --recursive
    
    print_status "Dependencies installed successfully"
}

# Setup environment files
setup_environment() {
    echo ""
    echo "⚙️ Setting up environment configuration..."
    
    # Copy environment files if they don't exist
    if [ ! -f .env.local ]; then
        if [ -f .env.example ]; then
            cp .env.example .env.local
            print_status "Created .env.local from .env.example"
        else
            print_warning ".env.example not found. Creating basic .env.local"
            cat > .env.local << EOF
# Database
DATABASE_URL="postgresql://unionapp:password@localhost:5432/unionapp_dev"

# Authentication
JWT_SECRET="your-super-secret-jwt-key-change-this-in-production"
NEXTAUTH_SECRET="your-nextauth-secret-change-this-in-production"
NEXTAUTH_URL="http://localhost:3000"

# API
API_URL="http://localhost:3001"

# AI Services (optional)
OPENAI_API_KEY=""
PINECONE_API_KEY=""

# Analytics (optional)
GOOGLE_ANALYTICS_ID=""

# Feature Flags
ENABLE_AI_FEATURES="true"
ENABLE_REAL_TIME_UPDATES="false"

# Development
LOG_LEVEL="info"
NODE_ENV="development"
EOF
        fi
    else
        print_warning ".env.local already exists. Skipping..."
    fi
    
    # Setup environment for each app
    for app in "apps/web" "apps/mobile" "api"; do
        if [ -d "$app" ]; then
            if [ ! -f "$app/.env.local" ] && [ -f "$app/.env.example" ]; then
                cp "$app/.env.example" "$app/.env.local"
                print_status "Created $app/.env.local"
            fi
        fi
    done
}

# Setup database
setup_database() {
    echo ""
    echo "🗄️ Setting up database..."
    
    if command -v docker &> /dev/null; then
        # Check if PostgreSQL container is running
        if ! docker ps | grep -q "unionapp-postgres"; then
            print_status "Starting PostgreSQL container..."
            
            # Create Docker network if it doesn't exist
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
            
            # Wait for PostgreSQL to be ready
            echo "Waiting for PostgreSQL to be ready..."
            sleep 10
            
            # Test connection
            until docker exec unionapp-postgres pg_isready -U unionapp -d unionapp_dev; do
                echo "Waiting for PostgreSQL..."
                sleep 2
            done
            
            print_status "PostgreSQL container started successfully"
        else
            print_status "PostgreSQL container already running"
        fi
        
        # Run database migrations
        if [ -f "package.json" ] && pnpm list | grep -q "drizzle-orm"; then
            print_status "Running database migrations..."
            pnpm db:migrate 2>/dev/null || print_warning "Database migrations not configured yet"
        fi
        
    else
        print_warning "Docker not available. Please set up PostgreSQL manually."
        echo "Database connection string: postgresql://unionapp:password@localhost:5432/unionapp_dev"
    fi
}

# Setup Redis (optional)
setup_redis() {
    echo ""
    echo "⚡ Setting up Redis cache..."
    
    if command -v docker &> /dev/null; then
        # Check if Redis container is running
        if ! docker ps | grep -q "unionapp-redis"; then
            print_status "Starting Redis container..."
            
            docker run -d \
                --name unionapp-redis \
                --network unionapp-network \
                -p 6379:6379 \
                redis:7-alpine
            
            sleep 3
            print_status "Redis container started successfully"
        else
            print_status "Redis container already running"
        fi
    else
        print_warning "Docker not available. Redis setup skipped."
    fi
}

# Build the project
build_project() {
    echo ""
    echo "🔨 Building the project..."
    
    # Build shared packages first
    if [ -d "core" ]; then
        print_status "Building core package..."
        cd core && pnpm build && cd ..
    fi
    
    if [ -d "types" ]; then
        print_status "Building types package..."
        cd types && pnpm build && cd ..
    fi
    
    # Build main applications
    print_status "Building web application..."
    pnpm build:web || print_warning "Web build failed - this is normal for initial setup"
    
    if [ -d "api" ]; then
        print_status "Building API..."
        pnpm build:api || print_warning "API build failed - this is normal for initial setup"
    fi
}

# Setup Git hooks
setup_git_hooks() {
    echo ""
    echo "🪝 Setting up Git hooks..."
    
    if [ -d ".git" ]; then
        # Install Husky if available
        if pnpm list | grep -q "husky"; then
            pnpm husky install
            print_status "Git hooks configured with Husky"
        else
            print_warning "Husky not found. Git hooks not configured."
        fi
    else
        print_warning "Not a Git repository. Git hooks skipped."
    fi
}

# Verify setup
verify_setup() {
    echo ""
    echo "🔍 Verifying setup..."
    
    # Check if ports are available
    if lsof -i :3000 &> /dev/null; then
        print_warning "Port 3000 is in use. You may need to stop other services."
    fi
    
    if lsof -i :3001 &> /dev/null; then
        print_warning "Port 3001 is in use. You may need to stop other services."
    fi
    
    # Test basic commands
    if pnpm run --help &> /dev/null; then
        print_status "pnpm scripts are working"
    fi
    
    # Check environment files
    if [ -f ".env.local" ]; then
        print_status "Environment configuration found"
    fi
    
    echo ""
    print_status "Setup verification completed"
}

# Display next steps
show_next_steps() {
    echo ""
    echo "🎉 Development environment setup completed!"
    echo ""
    echo "Next steps:"
    echo "1. Review and update your .env.local file with actual API keys"
    echo "2. Start the development servers:"
    echo "   pnpm run dev        # Start all services"
    echo "   pnpm run dev:web    # Start web app only"
    echo "   pnpm run dev:api    # Start API only"
    echo ""
    echo "3. Visit http://localhost:3000 to see the web application"
    echo "4. Visit http://localhost:3001/docs to see the API documentation"
    echo ""
    echo "For more information, see:"
    echo "- docs/guides/getting-started.md"
    echo "- docs/CONTRIBUTING.md"
    echo ""
    echo "Happy coding! 🚀"
}

# Main execution
main() {
    echo "UnionApp Development Setup"
    echo "=========================="
    
    check_prerequisites
    install_dependencies
    setup_environment
    setup_database
    setup_redis
    build_project
    setup_git_hooks
    verify_setup
    show_next_steps
}

# Run main function
main "$@"