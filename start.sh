#!/bin/bash

echo "🚀 Starting MTN UP2U Bundle Backend..."
echo ""

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
    echo "✅ Dependencies installed"
    echo ""
fi

# Check if .env exists
if [ ! -f ".env" ]; then
    echo "⚠️  .env file not found!"
    echo "Please create .env file with your configuration"
    echo ""
    echo "Required variables:"
    echo "  PAYSTACK_SECRET_KEY=sk_..."
    echo "  PAYSTACK_PUBLIC_KEY=pk_..."
    echo "  MONGODB_URI=mongodb://localhost:27017/mtn-bundles"
    echo "  FRONTEND_URL=http://localhost:5500"
    echo "  PORT=3000"
    exit 1
fi

echo "🔧 Configuration loaded from .env"
echo ""

# Check if MongoDB is accessible (optional warning)
echo "⏳ Starting server..."
npm run dev

