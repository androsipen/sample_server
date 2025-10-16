#!/bin/bash

# Digital Ocean Deployment Script
# This script helps deploy the Node.js app to Digital Ocean

echo "🚀 Digital Ocean Deployment Script"
echo "=================================="

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
    echo "❌ Docker is not installed. Please install Docker first."
    echo "   Visit: https://docs.docker.com/get-docker/"
    exit 1
fi

# Check if Docker Compose is installed
if ! command -v docker-compose &> /dev/null; then
    echo "❌ Docker Compose is not installed. Please install Docker Compose first."
    echo "   Visit: https://docs.docker.com/compose/install/"
    exit 1
fi

echo "✅ Docker and Docker Compose are installed"

# Build the Docker image
echo "🔨 Building Docker image..."
docker-compose build

if [ $? -eq 0 ]; then
    echo "✅ Docker image built successfully"
else
    echo "❌ Failed to build Docker image"
    exit 1
fi

# Start the application
echo "🚀 Starting the application..."
docker-compose up -d

if [ $? -eq 0 ]; then
    echo "✅ Application started successfully"
    echo ""
    echo "🌐 Your application is now running on:"
    echo "   Local: http://localhost:3005"
    echo "   Network: http://$(hostname -I | awk '{print $1}'):3005"
    echo ""
    echo "📚 API Endpoints:"
    echo "   Users: http://localhost:3005/api/users"
    echo "   Products: http://localhost:3005/api/products"
    echo "   Orders: http://localhost:3005/api/orders"
    echo ""
    echo "🔧 Management Commands:"
    echo "   View logs: docker-compose logs -f"
    echo "   Stop app: docker-compose down"
    echo "   Restart: docker-compose restart"
else
    echo "❌ Failed to start the application"
    exit 1
fi
