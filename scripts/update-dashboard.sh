#!/bin/bash
# Update revenue data from AdSense API
# This script will be run hourly via cron

echo "=== Revenue Dashboard Update - $(date) ==="

# Navigate to project directory
cd /Users/larry/.zeroclaw/workspace/projects/revenue-dashboard

# Pull latest revenue data (when API is configured)
# node scripts/fetch-revenue.js

# Build static site
npm run export

# Commit and push to GitHub
git add -A
git commit -m "Update revenue data - $(date '+%Y-%m-%d %H:%M')"
git push origin main

echo "Revenue dashboard updated successfully"