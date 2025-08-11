#!/bin/bash

# Build script for the enterprise application

# Set environment variables
export NODE_ENV=production

# Build the frontend
cd frontend
npm run build

# Move back to root directory
cd ..

# Build the backend
npm run build
