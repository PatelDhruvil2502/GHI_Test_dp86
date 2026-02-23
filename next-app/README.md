# Next.js File Manager Dashboard

A modern Next.js dashboard displaying file data, built with TypeScript and TailwindCSS.

## Setup Instructions

### Prerequisites

- Node.js 18+ and npm

### Install & Run

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

### Open the Dashboard

- **Home:** [http://localhost:3000](http://localhost:3000)
- **Dashboard (files):** [http://localhost:3000/dashboard](http://localhost:3000/dashboard)

## Project Structure

```
next-app/
├── app/
│   ├── api/
│   │   └── files/
│   │       └── route.ts    # API endpoint for fetching files
│   ├── dashboard/
│   │   └── page.tsx        # Dashboard page component
│   └── layout.tsx
├── lib/
│   └── types.ts            # TypeScript interfaces
├── package.json
└── README.md
```

## Features

- **TypeScript** — Full type safety
- **Loading state** — Spinner while fetching data
- **API route** — `/api/files` returns mock file data
- **TailwindCSS** — Basic styling
- **Error handling** — Displays error message on fetch failure

## Notes

- Uses mock data (no database connection)
- No authentication (as per assessment scope)
