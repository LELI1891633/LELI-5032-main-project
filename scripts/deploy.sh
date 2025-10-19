#!/bin/bash

# Mental Health App Deployment Script
# This script automates the deployment process for multiple platforms

set -e  # Exit on any error

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Configuration
APP_NAME="mental-health-app"
BUILD_DIR="dist"
NODE_VERSION="18"

# Functions
log_info() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

log_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

log_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

log_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if required tools are installed
check_dependencies() {
    log_info "Checking dependencies..."
    
    if ! command -v node &> /dev/null; then
        log_error "Node.js is not installed. Please install Node.js $NODE_VERSION or higher."
        exit 1
    fi
    
    if ! command -v npm &> /dev/null; then
        log_error "npm is not installed. Please install npm."
        exit 1
    fi
    
    # Check Node.js version
    NODE_VER=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
    if [ "$NODE_VER" -lt "$NODE_VERSION" ]; then
        log_error "Node.js version $NODE_VERSION or higher is required. Current version: $(node -v)"
        exit 1
    fi
    
    log_success "All dependencies are installed"
}

# Install dependencies
install_dependencies() {
    log_info "Installing dependencies..."
    npm ci
    log_success "Dependencies installed"
}

# Run tests
run_tests() {
    log_info "Running tests..."
    npm run test:coverage
    log_success "Tests passed"
}

# Lint code
lint_code() {
    log_info "Linting code..."
    npm run lint
    log_success "Code linting passed"
}

# Build application
build_app() {
    log_info "Building application..."
    
    # Check if environment variables are set
    if [ -z "$VITE_FIREBASE_API_KEY" ]; then
        log_warning "Firebase API key not set. Using default values."
    fi
    
    npm run build
    
    if [ ! -d "$BUILD_DIR" ]; then
        log_error "Build directory not found. Build may have failed."
        exit 1
    fi
    
    log_success "Application built successfully"
}

# Deploy to Vercel
deploy_vercel() {
    log_info "Deploying to Vercel..."
    
    if ! command -v vercel &> /dev/null; then
        log_info "Installing Vercel CLI..."
        npm i -g vercel
    fi
    
    vercel --prod --yes
    log_success "Deployed to Vercel"
}

# Deploy to Netlify
deploy_netlify() {
    log_info "Deploying to Netlify..."
    
    if ! command -v netlify &> /dev/null; then
        log_info "Installing Netlify CLI..."
        npm i -g netlify-cli
    fi
    
    netlify deploy --prod --dir="$BUILD_DIR"
    log_success "Deployed to Netlify"
}

# Deploy to GitHub Pages
deploy_github_pages() {
    log_info "Deploying to GitHub Pages..."
    
    # Check if we're in a git repository
    if ! git rev-parse --git-dir > /dev/null 2>&1; then
        log_error "Not in a git repository. Cannot deploy to GitHub Pages."
        return 1
    fi
    
    # Create gh-pages branch if it doesn't exist
    if ! git show-ref --verify --quiet refs/heads/gh-pages; then
        git checkout --orphan gh-pages
        git rm -rf .
        git checkout main
    fi
    
    # Switch to gh-pages branch
    git checkout gh-pages
    
    # Copy build files
    cp -r "$BUILD_DIR"/* .
    
    # Commit and push
    git add .
    git commit -m "Deploy to GitHub Pages"
    git push origin gh-pages
    
    # Switch back to main branch
    git checkout main
    
    log_success "Deployed to GitHub Pages"
}

# Build Docker image
build_docker() {
    log_info "Building Docker image..."
    
    if ! command -v docker &> /dev/null; then
        log_error "Docker is not installed. Please install Docker."
        return 1
    fi
    
    docker build -t "$APP_NAME" .
    log_success "Docker image built"
}

# Run Docker container
run_docker() {
    log_info "Running Docker container..."
    
    # Stop existing container if running
    docker stop "$APP_NAME" 2>/dev/null || true
    docker rm "$APP_NAME" 2>/dev/null || true
    
    # Run new container
    docker run -d --name "$APP_NAME" -p 80:80 "$APP_NAME"
    
    log_success "Docker container running on http://localhost"
}

# Clean up
cleanup() {
    log_info "Cleaning up..."
    rm -rf "$BUILD_DIR"
    log_success "Cleanup completed"
}

# Show help
show_help() {
    echo "Mental Health App Deployment Script"
    echo ""
    echo "Usage: $0 [OPTIONS] [PLATFORM]"
    echo ""
    echo "Platforms:"
    echo "  vercel     Deploy to Vercel"
    echo "  netlify    Deploy to Netlify"
    echo "  github     Deploy to GitHub Pages"
    echo "  docker     Build and run Docker container"
    echo "  all        Deploy to all platforms"
    echo ""
    echo "Options:"
    echo "  --skip-tests    Skip running tests"
    echo "  --skip-lint     Skip linting"
    echo "  --skip-build    Skip building (use existing build)"
    echo "  --cleanup       Clean up build files after deployment"
    echo "  --help          Show this help message"
    echo ""
    echo "Environment Variables:"
    echo "  VITE_FIREBASE_API_KEY"
    echo "  VITE_FIREBASE_AUTH_DOMAIN"
    echo "  VITE_FIREBASE_PROJECT_ID"
    echo "  VITE_FIREBASE_STORAGE_BUCKET"
    echo "  VITE_FIREBASE_MESSAGING_SENDER_ID"
    echo "  VITE_FIREBASE_APP_ID"
    echo "  VITE_EMAILJS_SERVICE_ID"
    echo "  VITE_EMAILJS_PUBLIC_KEY"
    echo "  VITE_EMAILJS_WELCOME_TEMPLATE"
    echo "  VITE_EMAILJS_RESET_TEMPLATE"
    echo "  VITE_EMAILJS_NOTIFICATION_TEMPLATE"
}

# Main function
main() {
    local platform=""
    local skip_tests=false
    local skip_lint=false
    local skip_build=false
    local cleanup_after=false
    
    # Parse arguments
    while [[ $# -gt 0 ]]; do
        case $1 in
            --skip-tests)
                skip_tests=true
                shift
                ;;
            --skip-lint)
                skip_lint=true
                shift
                ;;
            --skip-build)
                skip_build=true
                shift
                ;;
            --cleanup)
                cleanup_after=true
                shift
                ;;
            --help)
                show_help
                exit 0
                ;;
            vercel|netlify|github|docker|all)
                platform="$1"
                shift
                ;;
            *)
                log_error "Unknown option: $1"
                show_help
                exit 1
                ;;
        esac
    done
    
    if [ -z "$platform" ]; then
        log_error "No platform specified"
        show_help
        exit 1
    fi
    
    log_info "Starting deployment process for platform: $platform"
    
    # Run deployment steps
    check_dependencies
    install_dependencies
    
    if [ "$skip_lint" = false ]; then
        lint_code
    fi
    
    if [ "$skip_tests" = false ]; then
        run_tests
    fi
    
    if [ "$skip_build" = false ]; then
        build_app
    fi
    
    # Deploy to specified platform(s)
    case $platform in
        vercel)
            deploy_vercel
            ;;
        netlify)
            deploy_netlify
            ;;
        github)
            deploy_github_pages
            ;;
        docker)
            build_docker
            run_docker
            ;;
        all)
            deploy_vercel
            deploy_netlify
            deploy_github_pages
            build_docker
            ;;
    esac
    
    if [ "$cleanup_after" = true ]; then
        cleanup
    fi
    
    log_success "Deployment completed successfully!"
}

# Run main function with all arguments
main "$@"
