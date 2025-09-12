#!/bin/bash

# Load environment variables from .env file
if [ -f .env ]; then
    export $(cat .env | grep -v '#' | awk '/=/ {print $1}')
fi

# Create backups directory
mkdir -p backups

# Get timestamp
TIMESTAMP=$(date +"%Y%m%d_%H%M%S")

echo "Creating database backup using DATABASE_URL from .env..."

# Full backup
pg_dump "$DATABASE_URL" > "backups/full_backup_$TIMESTAMP.sql"

echo "Backup completed: backups/full_backup_$TIMESTAMP.sql"