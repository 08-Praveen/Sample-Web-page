# JWT Authentication System - Full Stack Project

Complete authentication system with React frontend and Express backend using JWT tokens.

## Project Structure

```
├── frontend/          # React + Vite application
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
└── backend/           # Node.js + Express API
    ├── models/
    ├── routes/
    ├── middleware/
    ├── controllers/
    ├── server.js
    └── package.json
```

## Prerequisites

1. **Node.js** (v16 or higher) - [Download](https://nodejs.org/)
2. **npm** (comes with Node.js)
3. **Git** (optional)

## Setup Instructions

### 1. Install Node.js
Download and install from https://nodejs.org/ (LTS version recommended)

### 2. Backend Setup

```bash
cd backend
npm install
```

Create `.env` file in backend folder:
```
PORT=5000
DB_PATH=./database.json
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRES_IN=1h
NODE_ENV=development
```

Start backend:
```bash
npm start
```

Backend runs on `http://localhost:5000`

### 3. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on `http://localhost:5173`

## API Endpoints

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)
- `POST /api/auth/logout` - Logout user

## Testing Flow

1. **Register**: Go to http://localhost:5173 → Click "Sign Up" → Create account
2. **Login**: Go to Login page → Enter credentials → Click Login
3. **Dashboard**: Access dashboard after successful login
4. **Protected Route**: Dashboard is only accessible with valid JWT
5. **Logout**: Click logout button to clear session

## File Structure Details

### Backend Files
- `server.js` - Express server setup
- `models/User.js` - User data model
- `routes/authRoutes.js` - Authentication routes
- `controllers/authController.js` - Business logic for auth
- `middleware/authMiddleware.js` - JWT verification middleware
- `database.json` - JSON file for storing users

### Frontend Files
- `pages/Login.jsx` - Login page
- `pages/Register.jsx` - Sign up page
- `pages/Dashboard.jsx` - Protected dashboard page
- `context/AuthContext.jsx` - Global auth state management
- `App.jsx` - Main app with routing
- `components/PrivateRoute.jsx` - Protected route component

## Security Features

✅ Passwords hashed with bcrypt
✅ JWT token-based authentication
✅ Protected routes on frontend
✅ Backend JWT middleware verification
✅ Environment variables for secrets
✅ Proper HTTP status codes
✅ No sensitive data in JWT
✅ Token expiration handling
