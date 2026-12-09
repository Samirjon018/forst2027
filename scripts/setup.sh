#!/usr/bin/env bash
set -e

echo "Initializing frost27 environment..."
if ! command -v node &> /dev/null; then
    echo "Node.js is required. Please install Node.js 20+."
    exit 1
fi

npm install
echo "Dependencies installed. Run 'make dev' to start the server."
