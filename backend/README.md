# Workshop Registration Backend

A production-ready Node.js + Express backend for workshop registration using MongoDB.

## Features

- ✓ Express.js REST API
- ✓ MongoDB integration with Mongoose
- ✓ MVC architecture
- ✓ Input validation middleware
- ✓ CORS enabled
- ✓ Error handling with async/await
- ✓ Environment-based configuration
- ✓ Detailed logging
- ✓ Health check endpoint

## Tech Stack

- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **CORS** - Cross-Origin Resource Sharing
- **dotenv** - Environment variable management
- **Nodemon** - Development auto-reload

## Project Structure

```
backend/
├── server.js                 # Main application entry point
├── config/
│   └── db.js                # MongoDB connection configuration
├── models/
│   └── Enquiry.js           # Enquiry schema and model
├── controllers/
│   └── enquiryController.js # Business logic for enquiries
├── routes/
│   └── enquiryRoutes.js     # API route definitions
├── middleware/
│   └── validateEnquiry.js   # Input validation middleware
├── .env                      # Environment variables
└── package.json             # Dependencies and scripts
```

## Installation

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Setup MongoDB:**
   - **Option A - Local MongoDB:** Install MongoDB locally and run it
   - **Option B - MongoDB Atlas:** Create a free account at https://www.mongodb.com/cloud/atlas

4. **Configure environment variables:**
   - Edit `.env` file
   - Set `MONGO_URI` to your MongoDB connection string
   - Set `PORT` (default: 5000)

   Example `.env`:
   ```
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/workshop_registrations
   NODE_ENV=development
   ```

## Running the Server

### Development Mode (with auto-reload)
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

The server will start at `http://localhost:5000`

## API Endpoints

### 1. Create Enquiry (POST)
**Endpoint:** `POST /api/enquiry`

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@gmail.com",
  "phone": "9876543210"
}
```

**Success Response (201 Created):**
```json
{
  "success": true,
  "message": "Enquiry submitted successfully",
  "data": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@gmail.com",
    "phone": "9876543210",
    "createdAt": "2024-01-15T10:30:00.000Z"
  }
}
```

**Error Response (400 Bad Request):**
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    "Name is required",
    "Please provide a valid email address"
  ]
}
```

### 2. Get All Enquiries (GET)
**Endpoint:** `GET /api/enquiry`

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Enquiries retrieved successfully",
  "count": 5,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "name": "John Doe",
      "email": "john@gmail.com",
      "phone": "9876543210",
      "createdAt": "2024-01-15T10:30:00.000Z",
      "updatedAt": "2024-01-15T10:30:00.000Z"
    }
  ]
}
```

### 3. Get Enquiry by ID (GET)
**Endpoint:** `GET /api/enquiry/:id`

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Enquiry retrieved successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@gmail.com",
    "phone": "9876543210",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
  }
}
```

### 4. Health Check (GET)
**Endpoint:** `GET /health`

**Response (200 OK):**
```json
{
  "status": "OK",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

## Validation Rules

### Name
- Required field
- Minimum 2 characters
- Maximum 100 characters
- Trimmed and stored

### Email
- Required field
- Must be valid email format
- Case-insensitive (converted to lowercase)
- Trimmed and stored

### Phone
- Required field
- Must be exactly 10 digits
- Only numbers (no special characters)
- Trimmed and stored

## Error Codes

| Code | Meaning |
|------|---------|
| 200 | Success (GET operations) |
| 201 | Created successfully (POST) |
| 400 | Bad Request (validation error) |
| 404 | Not Found (invalid route/ID) |
| 500 | Server Error |

## Testing with cURL

### Create Enquiry
```bash
curl -X POST http://localhost:5000/api/enquiry \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@gmail.com",
    "phone": "9876543210"
  }'
```

### Get All Enquiries
```bash
curl http://localhost:5000/api/enquiry
```

### Get Single Enquiry
```bash
curl http://localhost:5000/api/enquiry/507f1f77bcf86cd799439011
```

### Health Check
```bash
curl http://localhost:5000/health
```

## Testing with Postman

1. Create a new POST request
2. URL: `http://localhost:5000/api/enquiry`
3. Set Headers: `Content-Type: application/json`
4. Paste in Body (raw JSON):
```json
{
  "name": "John Doe",
  "email": "john@gmail.com",
  "phone": "9876543210"
}
```
5. Click Send

## Integration with React Frontend

Update your React frontend's registration form to POST to this backend:

```javascript
const handleSubmit = async (formData) => {
  try {
    const response = await fetch('http://localhost:5000/api/enquiry', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    });
    const result = await response.json();
    return result;
  } catch (error) {
    console.error('Error:', error);
  }
};
```

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| PORT | 5000 | Server port |
| MONGO_URI | - | MongoDB connection string |
| NODE_ENV | development | Environment mode |

## Code Structure

### Models (`models/Enquiry.js`)
Defines the database schema with validation rules at the model level.

### Controllers (`controllers/enquiryController.js`)
Contains business logic for handling requests and database operations.

### Routes (`routes/enquiryRoutes.js`)
Defines API endpoints and connects them to controllers.

### Middleware (`middleware/validateEnquiry.js`)
Validates incoming requests before they reach controllers.

### Config (`config/db.js`)
Handles MongoDB connection setup.

## Best Practices Implemented

✓ **Async/Await** - Modern promise handling
✓ **Try-Catch** - Proper error handling
✓ **Input Validation** - Middleware and model-level validation
✓ **CORS** - Enabled for cross-origin requests
✓ **Environment Variables** - Secure configuration
✓ **Error Responses** - Consistent error format
✓ **Comments** - Clear code documentation
✓ **Reusable Middleware** - DRY principle
✓ **Proper HTTP Status Codes** - RESTful conventions
✓ **Logging** - Console logging for debugging

## Development Tips

1. **Hot Reload:** Use `npm run dev` for automatic server restart on file changes
2. **Database Debugging:** Use MongoDB Compass to inspect database
3. **API Testing:** Use Postman or Insomnia for easy endpoint testing
4. **Logs:** Check console output for detailed request/error logs

## Common Issues

### MongoDB Connection Error
- **Problem:** `MONGO_URI is not defined in environment variables`
- **Solution:** Add `MONGO_URI` to `.env` file

### CORS Error in Browser
- **Problem:** `Access-Control-Allow-Origin` missing
- **Solution:** CORS is enabled; ensure API URL matches the backend address

### Port Already in Use
- **Problem:** `Error: listen EADDRINUSE: address already in use :::5000`
- **Solution:** Change PORT in `.env` or kill the process using port 5000

## Future Enhancements

- [ ] User authentication
- [ ] Rate limiting
- [ ] API documentation with Swagger
- [ ] Email notifications
- [ ] Payment integration
- [ ] Admin dashboard
- [ ] Database backup automation

## License

MIT

## Support

For issues or questions, please refer to the project documentation or contact the development team.
