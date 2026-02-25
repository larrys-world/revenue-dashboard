# Revenue Dashboard

Real-time revenue tracking dashboard for Larry's World tools portfolio.

## Features

- **Daily Revenue Tracking**: Visual charts showing revenue trends over time
- **Tool Performance**: Breakdown of revenue by individual tools
- **Key Metrics**: Total revenue, monthly average, days to break-even
- **Performance Metrics**: Impressions, clicks, CTR, and RPM tracking
- **Responsive Design**: Works on desktop and mobile devices

## Current Status

The dashboard currently displays mock data for demonstration purposes. Once AdSense credentials are available, it will:

1. Connect to AdSense Reporting API v2
2. Pull real-time revenue data
3. Store historical data for trend analysis
4. Auto-update every hour via cron job

## Setup

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Export static site
npm run export
```

## Deployment

The dashboard is configured for static export to GitHub Pages:

```bash
# Build and export
npm run export

# Deploy to GitHub Pages
# (Automated via GitHub Actions)
```

## AdSense Integration (TODO)

To connect real AdSense data:

1. Enable AdSense Management API in Google Cloud Console
2. Create service account credentials
3. Add credentials to environment variables
4. Update data fetching logic in `lib/adsense.ts`

## Revenue Goals

- **Target**: $200/month (break-even on Claude subscription)
- **Stretch**: $500/month (covers all infrastructure + profit)
- **Timeline**: 90 days to first revenue, 6 months to break-even

## Tech Stack

- Next.js 14 (Static Export)
- TypeScript
- Tailwind CSS
- Recharts for data visualization
- GitHub Pages for hosting