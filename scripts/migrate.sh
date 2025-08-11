#!/bin/bash

# Database migration script for the enterprise application

# Ensure PostgreSQL service is running
sudo service postgresql start

# Run migrations
npx knex migrate:latest
