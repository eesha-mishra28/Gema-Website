# Gema Workshop Registration App

Modern workshop landing page with a production-ready backend API for enquiry registration.

## Tech Stack

- Frontend: React, Vite, Tailwind CSS
- Backend: Node.js, Express, MongoDB, Mongoose

## Project Structure

- `src/` - Frontend React app and UI components
- `backend/` - Express backend with MVC architecture
- `backend/config/` - Database connection config
- `backend/models/` - Mongoose models
- `backend/controllers/` - Route handlers and business logic
- `backend/routes/` - API routes
- `backend/middleware/` - Request validation middleware

## Features

- Fully responsive workshop landing page
- Clean section-based UI (Hero, Outcomes, Schedule, FAQ, Registration)
- Registration form with client-side validation and loading state
- Backend enquiry API with reusable validation middleware
- MongoDB persistence for enquiries
- Error handling with consistent JSON responses

## API

Base URL: `http://localhost:5000`

- `POST /api/enquiry`
- `GET /api/enquiry`
- `GET /api/enquiry/:id`
- `GET /health`

Sample POST payload:

```json
{
  "name": "John Doe",
  "email": "john@gmail.com",
  "phone": "9876543210"
}
```

## Local Setup

### 1) Frontend

```bash
npm install
npm run dev
```

Frontend runs at: `http://localhost:5173`

### 2) Backend

```bash
cd backend
npm install
npm run dev
```

Backend runs at: `http://localhost:5000`

## Environment Variables

Create `backend/.env`:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/workshop_registrations
NODE_ENV=development
```

## Scripts

Frontend:

- `npm run dev`
- `npm run build`
- `npm run preview`

Backend:

- `npm run dev`
- `npm start`

## Notes

- Ensure MongoDB is running before starting backend.
- For production, replace permissive CORS settings and secure environment variables.
