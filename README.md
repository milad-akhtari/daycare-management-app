# Daycare Management Web App

A full-stack daycare management application built with **Next.js**, **TypeScript**, **Express**, and **PostgreSQL**. The app is designed to help manage daycare operations such as authentication, family records, child profiles, schedules, and reporting.

## Features
- User authentication (sign up, login, forgot password, reset password)
- Family and child profile management
- Schedule overview and schedule overrides
- Reporting pages for daycare operations
- Express API server connected to PostgreSQL
- Progressive Web App structure with manifest and icons

## Tech Stack
- Frontend: Next.js, React, TypeScript, Tailwind CSS
- Backend: Node.js, Express
- Database: PostgreSQL
- Other: Supabase client utilities, PWA manifest support

## Project Structure
```text
app/            Next.js app routes and pages
components/     Shared UI components
lib/            Client utilities and API helpers
public/         Static assets and PWA files
server/         Express backend and database utilities
schema.sql      Database schema
DEPLOY.md       Deployment notes
```

## Getting Started

### 1) Install frontend dependencies
```bash
npm install
```

### 2) Install backend dependencies
```bash
cd server
npm install
cd ..
```

### 3) Create environment file
Copy `.env.example` to `.env` and fill in your values.

### 4) Start the backend
```bash
cd server
npm start
```

### 5) Start the frontend
In a new terminal:
```bash
npm run dev
```

## Environment Variables
This repository includes `.env.example` as a safe template. Typical values include:
- `DATABASE_URL`
- `NODE_ENV`
- `PORT`
- `NEXT_PUBLIC_API_URL`
- `APP_URL`
- `FRONTEND_URL`
- `RESEND_API_KEY`
- `RESEND_FROM_EMAIL`

## Notes
- Sensitive files, local build output, uploads, and dependencies were intentionally removed from this GitHub-ready version.
- This project can be improved further with screenshots, a live demo link, and setup screenshots in the README.
