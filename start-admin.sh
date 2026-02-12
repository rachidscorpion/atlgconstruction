#!/bin/bash

echo "🚀 Starting ATL Great Construction - Admin Gallery System"
echo "=========================================================="
echo ""

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
fi

# Check if libheif is installed (macOS)
if [[ "$OSTYPE" == "darwin"* ]]; then
    if ! brew list libheif &>/dev/null; then
        echo "⚠️  libheif not found. Installing..."
        brew install libheif
    fi
fi

# Ensure data directory exists
mkdir -p data

echo "✅ Ready to start!"
echo ""
echo "📝 Default Admin Credentials:"
echo "   Username: admin"
echo "   Password: admin123"
echo ""
echo "🔗 URLs:"
echo "   Main Site: http://localhost:3000"
echo "   Admin Panel: http://localhost:3000/admin"
echo ""
echo "⚠️  IMPORTANT: Change the default password after first login!"
echo ""
echo "Starting development server..."
npm run dev
