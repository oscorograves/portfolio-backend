# Quick Start Guide

## 1. Install Dependencies
```bash
cd backend
npm install
```

## 2. Create .env File
Create a `.env` file in the `backend` directory with the following content:

```
PORT=5000
EMAIL_SERVICE=gmail
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password-here
CONTACT_EMAIL=your-email@gmail.com
SEND_AUTO_REPLY=false
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
```

**Note:** For Gmail, you need to:
1. Enable 2-Factor Authentication on your Google account
2. Generate an App Password at: https://myaccount.google.com/apppasswords
3. Use the App Password (not your regular password) in `EMAIL_PASS`

## 3. Start the Server

### Development (with auto-reload):
```bash
npm run dev
```

### Production:
```bash
npm start
```

The server will run on `http://localhost:5000`

## 4. Test the API

Open your browser or use a tool like Postman/curl:

- Health check: `http://localhost:5000/api/health`
- Get all metrics: `http://localhost:5000/api/metrics`
- Get case studies: `http://localhost:5000/api/case-studies`

## 5. Connect Frontend

Update your React frontend to use the API:

```javascript
const API_BASE_URL = 'http://localhost:5000/api';

// Example: Contact form
fetch(`${API_BASE_URL}/contact`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ name, email, subject, message })
});
```

For more details, see `README.md`
