# Workshop Landing Page - Full Project Setup

## Project Overview

This is a complete workshop registration application with:
- **Frontend:** React + Tailwind CSS (running on port 5173)
- **Backend:** Node.js + Express + MongoDB (running on port 5000)

## Directory Structure

```
Gema-task/
├── src/                         # React Frontend
│   ├── components/              # All UI components
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── WorkshopInfo.jsx
│   │   ├── LearningOutcomes.jsx
│   │   ├── WhyJoin.jsx
│   │   ├── Schedule.jsx
│   │   ├── Testimonials.jsx
│   │   ├── FAQ.jsx
│   │   ├── RegistrationForm.jsx
│   │   └── Footer.jsx
│   ├── App.jsx                  # Main app component
│   ├── main.jsx                 # React entry point
│   └── index.css                # Global styles
├── backend/                     # Node.js + Express Backend
│   ├── config/
│   │   └── db.js               # MongoDB connection
│   ├── models/
│   │   └── Enquiry.js          # Database schema
│   ├── controllers/
│   │   └── enquiryController.js # Business logic
│   ├── routes/
│   │   └── enquiryRoutes.js    # API endpoints
│   ├── middleware/
│   │   └── validateEnquiry.js  # Input validation
│   ├── server.js               # Express app
│   ├── .env                    # Environment config
│   ├── package.json            # Backend dependencies
│   └── README.md               # Backend documentation
├── package.json                # Frontend dependencies
├── vite.config.js             # Vite config
├── tailwind.config.js         # Tailwind CSS config
├── index.html                 # HTML entry point
└── SETUP.md                   # This file
```

## Quick Start

### Start Frontend (React + Vite)
```bash
# From root directory
npm run dev
```
- Runs on: `http://localhost:5173`
- Hot reload enabled

### Start Backend (Express + MongoDB)
```bash
# From root directory
cd backend
npm run dev
```
- Runs on: `http://localhost:5000`
- Requires MongoDB running locally or MongoDB Atlas connection

## Frontend Setup

### Already Installed
- React 18.3.1
- Tailwind CSS 3.4.17
- Vite 5.4.10

### Development Commands
```bash
npm run dev    # Start development server
npm run build  # Create production build
npm run preview # Preview production build
```

### Registration Form
- Located in: `src/components/RegistrationForm.jsx`
- Handles form state with `useState`
- Validates inputs on client side
- Shows loading state and success message
- Ready to connect to backend API

## Backend Setup

### Installation
```bash
cd backend
npm install
```

### Environment Configuration
Create `.env` file in `backend/` directory:
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/workshop_registrations
NODE_ENV=development
```

### MongoDB Setup Options

#### Option A: Local MongoDB
1. Download MongoDB from https://www.mongodb.com/try/download/community
2. Install and run MongoDB
3. Use `MONGO_URI=mongodb://localhost:27017/workshop_registrations`

#### Option B: MongoDB Atlas (Cloud)
1. Create free account at https://www.mongodb.com/cloud/atlas
2. Create a cluster
3. Get connection string: `mongodb+srv://username:password@cluster.mongodb.net/database_name`
4. Replace `username` and `password` with your credentials

### Development Commands
```bash
npm run dev    # Start with nodemon (auto-reload)
npm start      # Start production server
```

## API Endpoints

### Health Check
```
GET http://localhost:5000/health
```

### Create Enquiry
```
POST http://localhost:5000/api/enquiry
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@gmail.com",
  "phone": "9876543210"
}
```

### Get All Enquiries
```
GET http://localhost:5000/api/enquiry
```

### Get Enquiry by ID
```
GET http://localhost:5000/api/enquiry/:id
```

## Connecting Frontend to Backend

Update the registration form submission in `src/components/RegistrationForm.jsx`:

```javascript
const handleSubmit = async (event) => {
  event.preventDefault();
  const nextErrors = validate();
  setErrors(nextErrors);
  
  if (Object.keys(nextErrors).length) return;
  
  setLoading(true);
  
  try {
    const response = await fetch('http://localhost:5000/api/enquiry', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    
    const result = await response.json();
    
    if (result.success) {
      setForm(initialForm);
      setSuccess('Registration submitted successfully. We will contact you soon.');
    } else {
      setErrors({ form: result.message });
    }
  } catch (error) {
    console.error('Error:', error);
    setErrors({ form: 'Failed to submit registration' });
  } finally {
    setLoading(false);
  }
};
```

## Testing the Full Stack

### Step 1: Start Backend
```bash
cd backend
npm run dev
```
Should show: `✓ Server running on http://localhost:5000`

### Step 2: Start Frontend
```bash
npm run dev
```
Should show: `✓ Local: http://localhost:5173/`

### Step 3: Test API with cURL
```bash
curl -X POST http://localhost:5000/api/enquiry \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@gmail.com",
    "phone": "9876543210"
  }'
```

### Step 4: Test Frontend
1. Open `http://localhost:5173/`
2. Scroll to "Enroll for the workshop" section
3. Fill the registration form
4. Click "Submit Registration"
5. Should see success message

### Step 5: Verify Database
```bash
curl http://localhost:5000/api/enquiry
```
Should return list of all enquiries stored in MongoDB

## Production Deployment

### Frontend Deployment (Vercel/Netlify)
```bash
npm run build
# Deploy the dist/ folder
```

### Backend Deployment (Heroku/Railway/Render)
1. Add `Procfile`:
   ```
   web: node backend/server.js
   ```
2. Set environment variables in hosting platform
3. Deploy backend code

## Troubleshooting

### Frontend Shows Blank Page
- Clear browser cache
- Check browser console for errors
- Ensure Vite dev server is running

### Backend Connection Error
- Verify MongoDB is running
- Check `.env` file has correct `MONGO_URI`
- Ensure port 5000 is not in use

### CORS Error
- Backend already has CORS enabled
- Ensure frontend URL matches allowed origins

### Form Not Submitting
- Check browser console for network errors
- Verify backend API endpoint is correct
- Ensure MongoDB connection is working

## Code Quality

### Frontend
- React functional components with hooks
- Clean component structure
- Tailwind CSS for styling
- Client-side validation

### Backend
- MVC architecture
- Async/await error handling
- Input validation middleware
- Consistent API responses
- Comprehensive comments

## Performance Optimization

### Frontend
- Vite for fast development
- Tree-shaking in production build
- CSS purging with Tailwind

### Backend
- MongoDB indexing on frequently queried fields
- Pagination ready (can be added)
- Error handling to prevent crashes

## Security Considerations

- Input validation on both frontend and backend
- CORS configured
- Environment variables for sensitive data
- MongoDB injection prevention via Mongoose
- Rate limiting (can be added)

## Next Steps

1. **Test the complete flow** - Submit registration and verify data is stored
2. **Customize styling** - Modify Tailwind colors and components
3. **Add email notifications** - Send confirmation emails on registration
4. **Add admin dashboard** - Create pages to view enquiries
5. **Setup CI/CD** - Automate testing and deployment
6. **Analytics** - Track registration metrics

## Support Files

- `backend/README.md` - Detailed backend documentation
- `backend/.env` - Environment configuration template
- All components have inline comments explaining functionality

## Quick Commands Reference

```bash
# Frontend commands
npm run dev      # Start dev server
npm run build    # Production build
npm run preview  # Preview production

# Backend commands (from backend/)
npm run dev      # Start with nodemon
npm start        # Production start
npm install      # Install dependencies

# Full stack start (from root)
npm run dev      # Terminal 1 - Frontend
cd backend && npm run dev  # Terminal 2 - Backend
```

---

**Status:** ✓ Ready for development and testing
**Frontend:** React + Tailwind CSS
**Backend:** Node.js + Express + MongoDB
