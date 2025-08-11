#!/bin/bash

# Setup script for the enterprise application

# Update package lists
sudo apt-get update

# Install Node.js and npm
curl -sL https://deb.nodesource.com/setup_16.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install PostgreSQL
sudo apt-get install -y postgresql postgresql-contrib

# Install necessary global npm packages
sudo npm install -g pm2

# Clone the repository
if [ ! -d "enterprise-app" ]; then
  git clone https://github.com/your-org/enterprise-app.git
fi

cd enterprise-app

# Install project dependencies
npm install

# Create .env file from example
if [ ! -f ".env" ]; then
  cp .env.example .env
fi

# Run migrations and seed database
./scripts/migrate.sh
./scripts/seed.sh

# Start the application
pm2 start ecosystem.config.js --env production
