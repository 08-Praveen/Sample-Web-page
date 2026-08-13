# JWT Authentication System - Complete Setup & Testing Guide

## 📋 Table of Contents
1. [Prerequisites](#prerequisites)
2. [Installation Steps](#installation-steps)
3. [Environment Configuration](#environment-configuration)
4. [Project Structure](#project-structure)
5. [API Endpoints](#api-endpoints)
6. [Frontend Features](#frontend-features)
7. [Testing Flow](#testing-flow)
8. [Example API Requests](#example-api-requests)
9. [Common Errors & Fixes](#common-errors--fixes)
10. [Security Features](#security-features)
11. [Troubleshooting](#troubleshooting)

---

## Prerequisites

Before starting, ensure you have:

- **Node.js v16+** - [Download](https://nodejs.org/en/download/)
- **npm** (comes with Node.js)
- **A code editor** - VS Code recommended
- **Postman or Thunder Client** - For API testing (optional)
- **Git** (optional)

### Verify Installation

Open terminal/PowerShell and run:
```bash
node --version
npm --version
```

Both should return version numbers.

---

## Installation Steps

### Step 1: Clone/Download Project

The project is already set up in:
```
e:\Projects\AI project for Garrett and presidio
```

### Step 2: Backend Setup

**Open first terminal/PowerShell window:**

```bash
# Navigate to backend folder
cd "e:\Projects\AI project for Garrett and presidio\backend"

# Install dependencies
npm install
```

This installs:
- `express` - Web framework
- `cors` - Cross-origin requests
- `jsonwebtoken` - JWT generation/verification
- `bcryptjs` - Password hashing
- `dotenv` - Environment variables

### Step 3: Frontend Setup

**Open second terminal/PowerShell window:**

```bash
# Navigate to frontend folder
cd "e:\Projects\AI project for Garrett and presidio\frontend"

# Install dependencies
npm install
```

This installs:
- `react` - UI framework
- `react-router-dom` - Routing
- `axios` - HTTP requests
- `vite` - Build tool

### Step 4: Start Backend

In the **first terminal** (backend folder):

```bash
npm start
```

You should see:
```
🚀 Server running on http://localhost:5000
📝 API available at http://localhost:5000/api
💾 Database: ./database.json
⏰ Token expiration: 1h
✨ Environment: development
```

### Step 5: Start Frontend

In the **second terminal** (frontend folder):

```bash
npm run dev
```

You should see:
```
  VITE v5.0.0  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  press h to show help
```

**Open browser and go to:** `http://localhost:5173`

---

## Environment Configuration

### Backend .env File

Located at: `backend/.env`

```env
PORT=5000                                              # Server port
DB_PATH=./database.json                               # Database file path
JWT_SECRET=your_super_secret_jwt_key_change_this     # Secret key for signing tokens
JWT_EXPIRES_IN=1h                                     # Token expiration time
NODE_ENV=development                                  # Environment mode
```

**IMPORTANT:** In production, change `JWT_SECRET` to a strong random string:
```bash
# Generate a random secret (on Windows PowerShell):
[Convert]::ToBase64String((1..32 | ForEach-Object {[byte](Get-Random -Max 256)}))
```

---

## Project Structure

```
e:\Projects\AI project for Garrett and presidio\
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   └── PrivateRoute.jsx          # Protected route component
│   │   ├── context/
│   │   │   └── AuthContext.jsx           # Global auth state management
│   │   ├── pages/
│   │   │   ├── Login.jsx                 # Login page
│   │   │   ├── Register.jsx              # Sign up page
│   │   │   └── Dashboard.jsx             # Protected dashboard
│   │   ├── services/
│   │   │   └── api.js                    # API client with interceptors
│   │   ├── App.jsx                       # Main app with routing
│   │   ├── main.jsx                      # Entry point
│   │   └── index.css                     # Global styles
│   ├── vite.config.js                    # Vite configuration
│   ├── package.json                      # Frontend dependencies
│   └── .gitignore
│
├── backend/
│   ├── models/
│   │   └── User.js                       # User database operations
│   ├── routes/
│   │   └── authRoutes.js                 # API routes
│   ├── middleware/
│   │   └── authMiddleware.js             # JWT verification middleware
│   ├── controllers/
│   │   └── authController.js             # Business logic
│   ├── server.js                         # Express server
│   ├── package.json                      # Backend dependencies
│   ├── .env                              # Environment variables
│   ├── .gitignore
│   └── database.json                     # User data (auto-created)
│
└── README.md                             # Project overview
```

---

## API Endpoints

### Base URL
```
http://localhost:5000/api
```

### 1. Register User
**Endpoint:** `POST /auth/register`

**Request:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Success Response (201):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "createdAt": "2024-01-15T10:30:00.000Z"
  }
}
```

**Error Responses:**
- `400` - Missing required fields or invalid data
- `409` - Email already registered

---

### 2. Login User
**Endpoint:** `POST /auth/login`

**Request:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "createdAt": "2024-01-15T10:30:00.000Z"
  }
}
```

**Error Responses:**
- `400` - Missing email or password
- `401` - Invalid credentials

---

### 3. Get Current User (Protected)
**Endpoint:** `GET /auth/me`

**Headers:**
```
Authorization: Bearer <JWT_TOKEN>
```

**Success Response (200):**
```json
{
  "success": true,
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "createdAt": "2024-01-15T10:30:00.000Z"
  }
}
```

**Error Responses:**
- `401` - No token, invalid token, or expired token

---

### 4. Logout (Protected)
**Endpoint:** `POST /auth/logout`

**Headers:**
```
Authorization: Bearer <JWT_TOKEN>
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Logged out successfully"
}
```

---

### 5. Health Check
**Endpoint:** `GET /api/health`

**Response:**
```json
{
  "success": true,
  "message": "Server is running",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

---

## Frontend Features

### 1. Register Page (`/register`)
- Full name input
- Email input
- Password input
- Confirm password field
- Form validation
- Password hashing on backend
- Auto-login after registration
- Link to login page

### 2. Login Page (`/login`)
- Email input
- Password input
- Form validation
- Loading state while logging in
- Error message for invalid credentials
- JWT token storage
- Link to registration page

### 3. Dashboard Page (`/dashboard`) - Protected
- **Only accessible to authenticated users**
- Displays logged-in user's information
- Shows user name, email, and ID
- Logout button
- Responsive design for mobile
- Security status information
- Feature list

### 4. Authentication Features
- **Automatic token attachment** to all API requests via Axios interceptor
- **Automatic redirect** to login if token expires or is invalid
- **Protected routes** - Unauthorized access redirects to login
- **Persistent login** - Session stored in localStorage
- **Auto-logout** on token expiration
- **Form validation** on both frontend and backend

---

## Testing Flow

### Complete User Journey

#### 1. **Sign Up**
1. Go to `http://localhost:5173`
2. Click "Sign up here" link
3. Fill in the registration form:
   - Name: `John Doe`
   - Email: `john@example.com`
   - Password: `password123`
   - Confirm: `password123`
4. Click "Sign Up"
5. Should redirect to **Dashboard** automatically

#### 2. **Test Dashboard Access**
1. You're now on the protected dashboard
2. Verify you can see:
   - Your name and email
   - User ID
   - Account status
   - Logout button
3. Refresh the page - you should remain logged in
4. Open browser DevTools → Application → Storage → localStorage
5. You should see `token` and `user` stored

#### 3. **Logout**
1. Click "Logout" button
2. Should redirect to login page
3. localStorage should be cleared

#### 4. **Login**
1. Go to login page (or it auto-redirected)
2. Enter your credentials:
   - Email: `john@example.com`
   - Password: `password123`
3. Click "Login"
4. Should redirect to Dashboard
5. Verify user info is displayed

#### 5. **Test Protected Route**
1. Manual test by opening DevTools Console:
   ```javascript
   localStorage.removeItem('token')
   localStorage.removeItem('user')
   // Refresh page or navigate to /dashboard
   ```
2. Should redirect to login automatically

#### 6. **Test Invalid Credentials**
1. Logout
2. Try logging in with wrong password
3. Should see error message: "Invalid email or password"
4. Stay on login page

---

## Example API Requests

### Using Postman/Thunder Client

#### 1. Register Request

```
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "name": "Jane Smith",
  "email": "jane@example.com",
  "password": "securepassword123"
}
```

#### 2. Login Request

```
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "jane@example.com",
  "password": "securepassword123"
}
```

Copy the token from response, then:

#### 3. Protected Request - Get Current User

```
GET http://localhost:5000/api/auth/me
Authorization: Bearer <PASTE_TOKEN_HERE>
```

#### 4. Using cURL (PowerShell)

**Register:**
```powershell
$body = @{
    name = "Bob Johnson"
    email = "bob@example.com"
    password = "password456"
} | ConvertTo-Json

Invoke-WebRequest -Uri "http://localhost:5000/api/auth/register" `
  -Method POST `
  -ContentType "application/json" `
  -Body $body
```

**Login:**
```powershell
$body = @{
    email = "bob@example.com"
    password = "password456"
} | ConvertTo-Json

$response = Invoke-WebRequest -Uri "http://localhost:5000/api/auth/login" `
  -Method POST `
  -ContentType "application/json" `
  -Body $body

$token = ($response.Content | ConvertFrom-Json).token
Write-Host "Token: $token"
```

**Get Current User:**
```powershell
$headers = @{
    Authorization = "Bearer $token"
}

Invoke-WebRequest -Uri "http://localhost:5000/api/auth/me" `
  -Method GET `
  -Headers $headers
```

---

## Common Errors & Fixes

### 1. "Cannot find module 'express'"

**Problem:** Dependencies not installed

**Fix:**
```bash
cd backend
npm install
```

---

### 2. "Port 5000 already in use"

**Problem:** Another process using the port

**Fix (PowerShell):**
```powershell
# Find process using port 5000
netstat -ano | findstr :5000

# Kill the process (replace PID with the actual number)
taskkill /PID <PID> /F

# Or change port in backend/.env
# PORT=5001
```

---

### 3. "Port 5173 already in use"

**Problem:** Another Vite instance running

**Fix:** Use different port:
```bash
npm run dev -- --port 5174
```

Or close the other instance.

---

### 4. "CORS error" or "Failed to fetch"

**Problem:** Frontend and backend not communicating

**Fix:**
1. Ensure backend is running on `http://localhost:5000`
2. Ensure frontend is running on `http://localhost:5173`
3. Check that CORS is enabled in `backend/server.js`

---

### 5. "Invalid email or password" (even with correct credentials)

**Problem:** User doesn't exist or password doesn't match

**Fixes:**
1. First register a user, then login
2. Check the `database.json` file in backend folder
3. Verify email spelling matches exactly
4. Password is case-sensitive

---

### 6. "Token expired" error

**Problem:** JWT token has expired after configured time (default 1h)

**Fix:**
1. Logout and login again to get a new token
2. To extend duration, change `JWT_EXPIRES_IN` in `.env`:
   ```
   JWT_EXPIRES_IN=24h  # 24 hours
   ```
3. Restart backend server after changing

---

### 7. "Database not persisting"

**Problem:** Users are not saved between restarts

**Solution:** This is actually working correctly. The `database.json` file persists data. Check:
1. The file exists: `backend/database.json`
2. It contains user data (JSON format)
3. If you delete this file, all users will be cleared

---

### 8. "No token provided" error

**Problem:** Authorization header missing or malformed

**Fix:** Token must be sent as:
```
Authorization: Bearer <TOKEN>
```

**Correct format:**
- `Authorization: Bearer eyJhbGc...` ✅
- `Authorization: eyJhbGc...` ❌
- `Bearer eyJhbGc...` ❌

---

## Security Features Implemented

### ✅ Password Security
- **Hashed with bcrypt** (10 salt rounds)
- **Never stored in plain text**
- **Never exposed in API responses**

### ✅ JWT Authentication
- **Signed with secret key**
- **Expiration time enforced**
- **Verified on every protected request**

### ✅ Frontend Security
- **Token stored in localStorage** (accessible only by JavaScript)
- **Automatically attached to API requests**
- **Cleared on logout**
- **Auto-redirect on invalid/expired token**

### ✅ Backend Security
- **Middleware validates token** before allowing access
- **Proper HTTP status codes** (401 for auth failures)
- **Input validation** on all endpoints
- **Error messages don't leak information** (e.g., "Invalid credentials" not "User not found")

### ✅ CORS Protection
- **Only allows requests from frontend URL**
- **Credentials properly handled**

---

## Troubleshooting

### Issue: Changes not appearing

**Solution:**
1. **Frontend:** Stop dev server, run `npm run dev` again
2. **Backend:** Stop server, run `npm start` again
3. **Clear cache:** Hard refresh browser (Ctrl+Shift+R)

---

### Issue: "Module not found" error

**Solution:**
1. Check you're in correct folder before running commands
2. Run `npm install` again
3. Delete `node_modules` and `package-lock.json`, then `npm install`

```bash
rm -r node_modules package-lock.json
npm install
```

---

### Issue: Still getting errors?

**Debug Steps:**
1. Check backend console for errors
2. Check browser DevTools console for errors
3. Check Network tab in DevTools for failed requests
4. Verify both servers are running
5. Check that ports 5000 and 5173 are not blocked by firewall

---

### To Reset Everything

```bash
# Backend
cd backend
rm database.json          # Delete user data
rm node_modules -r        # Delete dependencies
rm package-lock.json
npm install
npm start

# Frontend (new terminal)
cd frontend
rm node_modules -r
rm package-lock.json
npm install
npm run dev
```

---

## Next Steps & Enhancements

### Ready-to-Implement Features:
1. **Password Reset** - Email verification
2. **Profile Update** - Change name/email
3. **Email Verification** - Confirm email on signup
4. **Two-Factor Authentication** - Add 2FA
5. **User Roles** - Admin/User/Moderator
6. **Database Migration** - Move from JSON to PostgreSQL/MongoDB
7. **HTTP-Only Cookies** - More secure token storage
8. **Refresh Tokens** - Longer session duration
9. **Session Management** - Logout all devices
10. **Rate Limiting** - Prevent brute force attacks

---

## Support & Questions

For any issues:
1. Check this guide's "Common Errors & Fixes" section
2. Review browser and server console for error messages
3. Verify all dependencies are installed
4. Ensure both frontend and backend servers are running

---

**Happy coding! 🚀**
