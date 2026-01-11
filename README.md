# Portfolio Backend API

Backend API server for the portfolio website built with Node.js and Express.

## Features

- **Contact Form API**: Send emails from the portfolio contact form
- **Metrics API**: Retrieve marketing metrics data
- **Case Studies API**: Fetch case study information
- **CORS Enabled**: Ready for frontend integration
- **Error Handling**: Comprehensive error handling middleware

## Installation

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file from the example:
```bash
copy .env.example .env
```
(On Mac/Linux: `cp .env.example .env`)

4. Configure your environment variables in `.env`:
   - For Gmail: Set up an App Password (not your regular password)
     - Enable 2FA on your Google account
     - Generate App Password at: https://myaccount.google.com/apppasswords
   - Update `EMAIL_USER` and `EMAIL_PASS` with your credentials
   - Set `CONTACT_EMAIL` to receive contact form submissions

## Running the Server

### Development Mode
```bash
npm run dev
```
This runs the server with auto-reload on file changes.

### Production Mode
```bash
npm start
```

The server will run on `http://localhost:5000` by default (or the PORT specified in `.env`).

## API Endpoints

### Health Check
- **GET** `/api/health`
  - Returns server status

### Contact Form
- **POST** `/api/contact`
  - Send a contact form email
  - Request body:
    ```json
    {
      "name": "John Doe",
      "email": "john@example.com",
      "subject": "Project Inquiry",
      "message": "Hello, I'm interested in..."
    }
    ```
  - Response: Success message

### Metrics
- **GET** `/api/metrics`
  - Get all metrics with summary statistics
  - Response: List of metrics and summary data

- **GET** `/api/metrics/:channel`
  - Get metrics filtered by channel (e.g., `Meta`, `Google Ads`, `LinkedIn`)
  - Response: Filtered metrics and summary

### Case Studies
- **GET** `/api/case-studies`
  - Get all case studies
  - Response: List of case studies

- **GET** `/api/case-studies/:id`
  - Get a specific case study by ID
  - Response: Single case study object

## Frontend Integration

To connect your React frontend to this API:

1. Update your frontend API calls to point to: `http://localhost:5000/api`

2. Example contact form submission:
```javascript
const submitContactForm = async (formData) => {
  try {
    const response = await fetch('http://localhost:5000/api/contact', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    });
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error:', error);
  }
};
```

3. For production, update the API URL to your backend server URL.

## Email Configuration

### Gmail Setup
1. Enable 2-Factor Authentication on your Google account
2. Go to [Google App Passwords](https://myaccount.google.com/apppasswords)
3. Generate an app password for "Mail"
4. Use this app password in your `.env` file (not your regular password)

### Other Email Services
Update the SMTP configuration in `.env`:
- `SMTP_HOST`: Your SMTP server hostname
- `SMTP_PORT`: SMTP port (usually 587 for TLS, 465 for SSL)
- `EMAIL_USER`: Your email address
- `EMAIL_PASS`: Your email password or app password

## Project Structure

```
backend/
├── config/          # Configuration files
├── controllers/     # Request handlers
│   ├── contactController.js
│   ├── metricsController.js
│   └── caseStudiesController.js
├── routes/          # API routes
│   ├── contact.js
│   ├── metrics.js
│   └── caseStudies.js
├── server.js        # Main server file
├── package.json     # Dependencies
├── .env.example     # Environment variables template
└── README.md        # This file
```

## Notes

- The server uses CORS to allow requests from your frontend
- Email functionality will work without configuration (logs to console)
- All routes are prefixed with `/api`
- Error handling is built-in for all endpoints

## Next Steps

- Add database integration (MongoDB, PostgreSQL, etc.)
- Implement authentication if needed
- Add rate limiting for contact form
- Set up logging service
- Deploy to a cloud platform (Heroku, Railway, Render, etc.)
