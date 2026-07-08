# Skill Gap Analysis Fullstack

A full-stack job and skill gap analysis platform built with a React + Vite frontend and an Express + MongoDB backend.

## Overview

This project helps users and companies:
- analyze skill gaps,
- manage job postings,
- track applications,
- view applicant insights,
- send messages,
- and manage profiles.

It includes both:
- `backend/` — Express API server with authentication, skills, jobs, analysis, applications, and messaging.
- `frontend/` — React app with routes for dashboards, job feed, applications, messaging, and admin views.

## Features

- User authentication and authorization
- Skill tracking and recommendations
- Job posting creation and management
- Job search / jobs feed
- Application submission tracking
- Messages between users
- Analytics dashboard for skill gaps and opportunities
- Admin dashboard for management
- Profile management

## Tech Stack

- Backend
  - Node.js
  - Express
  - MongoDB / Mongoose
  - JWT authentication
  - Helmet, CORS, rate limiting, security middleware

- Frontend
  - React
  - Vite
  - React Router DOM
  - Axios
  - Recharts
  - Lucide Icons

## Project Structure

- `backend/`
  - `server.js`
  - `config/db.js`
  - `controllers/`
  - `models/`
  - `routes/`
  - `middleware/`

- `frontend/`
  - `src/`
    - `components/`
    - `context/`
    - `pages/`
  - `public/`

## Getting Started

### Backend

1. Navigate to backend:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file with your settings:
   ```env
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   PORT=5000
   ```

4. Start the backend:
   ```bash
   npm run dev
   ```

### Frontend

1. Navigate to frontend:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the frontend:
   ```bash
   npm run dev
   ```

## Available Scripts

### Backend
- `npm start` — start server in production mode
- `npm run dev` — start server with nodemon for development

### Frontend
- `npm run dev` — start Vite development server
- `npm run build` — build production files
- `npm run preview` — preview production build
- `npm run lint` — run ESLint

## API Endpoints

Main backend routes include:
- `GET /` — basic API status
- `POST /api/auth` — login/register
- `GET/POST /api/skills`
- `GET/POST /api/jobs`
- `GET/POST /api/analysis`
- `GET/POST /api/job-postings`
- `GET/POST /api/applications`
- `GET/POST /api/messages`

## Frontend Pages

- Home
- Login
- Register
- Dashboard
- Jobs Feed
- Post Job
- Applications
- Job Applicants
- Messages
- Profile
- Analysis
- Admin Dashboard

## Notes

- Add `.env` files to `.gitignore`
- Ensure MongoDB is running and accessible
- Use separate backend/frontend terminals when developing locally

## License

This project is open source and available for use and customization.
