# JobIT - AI-Powered IT Job Finder

A modern, production-quality portfolio project demonstrating advanced frontend architecture, API integration, and SaaS-style UI for tech job discovery.

## Features

- **Job Search** - Search by title, company, technology, location with filters (remote/onsite, salary, experience)
- **Salary Estimator** - AI-simulated salary ranges by role, experience, and location with charts
- **Location-Based Finder** - Browser geolocation + map view with job pins and distance
- **Job Details** - Full job pages with company info, similar jobs, save/apply tracking
- **Saved Jobs** - Bookmark and track jobs
- **AI Resume Analyzer** - Upload resume, detect skills, get matching jobs and recommendations
- **Market Insights Dashboard** - Tech demand, salary trends, top hiring companies
- **Command Palette** - ⌘K / Ctrl+K for quick navigation
- **Dark/Light Mode** - Theme toggle with system preference support

## Tech Stack

- **Framework**: Next.js 15 (App Router) + React 19
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI**: Custom components (Shadcn-style), Lucide icons
- **State**: Zustand (persisted)
- **Data**: TanStack Query
- **Animations**: Framer Motion
- **Charts**: Recharts
- **Map**: Leaflet + React-Leaflet

## Getting Started

```bash
# Install dependencies
npm install --legacy-peer-deps

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
/app              - Next.js App Router pages
/components       - UI components, layout, features
/features         - Feature-specific components (job card, search, map, etc.)
/services         - Mock API services (jobs, insights, resume)
/store            - Zustand store (theme, saved jobs)
/hooks            - Custom hooks (jobs, geolocation)
/types            - TypeScript types
/data             - Mock job data
/lib              - Utilities
```

## Build

```bash
npm run build
npm start
```

## License

MIT
