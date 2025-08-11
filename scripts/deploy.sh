#!/bin/bash

# Deployment script for the enterprise application

# Pull latest changes from the main branch
git checkout main
git pull origin main

# Install/Update dependencies
npm install

# Build the application
./scripts/build.sh

# Run database migrations
./scripts/migrate.sh

# Restart the application using PM2
pm2 restart ecosystem.config.js --env production

# Clear cache if necessary
pm2 flush
