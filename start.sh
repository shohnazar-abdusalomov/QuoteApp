#!/bin/bash

# Quotes Platform - Local Development Startup Script

echo "🚀 Starting Quotes Platform..."

# Check if PostgreSQL is running
if ! command -v psql &> /dev/null; then
    echo "❌ PostgreSQL is not installed or not in PATH"
    echo "Please install PostgreSQL and ensure it's running"
    exit 1
fi

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed"
    echo "Please install Node.js 18+ from https://nodejs.org"
    exit 1
fi

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed"
    echo "Please install npm"
    exit 1
fi

echo "✅ Prerequisites check passed"

# Backend setup
echo ""
echo "📦 Setting up Backend..."
cd backend

# Check if .env exists
if [ ! -f .env ]; then
    echo "⚠️  Creating .env from .env.example"
    cp .env.example .env
    echo "📝 Please edit backend/.env with your database credentials"
fi

# Install dependencies
echo "📥 Installing backend dependencies..."
npm install

# Build TypeScript
echo "🔨 Building TypeScript..."
npm run build

# Run migrations
echo "🗄️  Running database migrations..."
npm run migrate

# Start backend in background
echo "🚀 Starting backend server..."
npm run dev &
BACKEND_PID=$!

cd ..

# Frontend setup
echo ""
echo "📦 Setting up Frontend..."
cd frontend

# Check if .env exists
if [ ! -f .env ]; then
    echo "⚠️  Creating .env from .env.example"
    cp .env.example .env
fi

# Install dependencies
echo "📥 Installing frontend dependencies..."
npm install

# Start frontend in background
echo "🚀 Starting frontend server..."
npm run dev &
FRONTEND_PID=$!

cd ..

echo ""
echo "✅ Quotes Platform is starting..."
echo ""
echo "📊 Services:"
echo "   Backend:  http://localhost:5000"
echo "   Frontend: http://localhost:5173"
echo "   API Docs: http://localhost:5000/api/health"
echo ""
echo "📝 Logs:"
echo "   Backend PID: $BACKEND_PID"
echo "   Frontend PID: $FRONTEND_PID"
echo ""
echo "🛑 To stop services:"
echo "   kill $BACKEND_PID $FRONTEND_PID"
echo ""
echo "📚 Documentation:"
echo "   README.md - Project overview"
echo "   DEPLOYMENT.md - Deployment guide"
echo ""

# Wait for user input to stop
read -p "Press Enter to stop all services..."
echo ""
echo "🛑 Stopping services..."
kill $BACKEND_PID $FRONTEND_PID 2>/dev/null
echo "✅ Services stopped"
