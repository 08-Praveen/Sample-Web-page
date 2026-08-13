# Complete Project Directory Structure

```
e:\Projects\AI project for Garrett and presidio\
│
├── README.md                          ← Project overview
├── SETUP_GUIDE.md                     ← Complete setup instructions
├── API_DOCUMENTATION.md               ← API endpoint reference
├── ARCHITECTURE.md                    ← System design & flow diagrams
├── QUICK_REFERENCE.md                 ← Quick commands & reference
├── PROJECT_STRUCTURE.md               ← This file
│
├── START.bat                          ← Windows batch startup script
├── START.ps1                          ← Windows PowerShell startup script
│
│
├── frontend/                          ← React + Vite Frontend
│   │
│   ├── index.html                     ← HTML entry point
│   ├── package.json                   ← Frontend dependencies
│   ├── vite.config.js                 ← Vite configuration
│   ├── .gitignore                     ← Git ignore rules
│   │
│   └── src/
│       ├── main.jsx                   ← React entry point
│       ├── App.jsx                    ← Main app with routing
│       ├── index.css                  ← Global styles
│       │
│       ├── pages/                     ← Page components
│       │   ├── Login.jsx              ← Login page
│       │   │   ├─ Email input
│       │   │   ├─ Password input
│       │   │   ├─ Form validation
│       │   │   ├─ Loading state
│       │   │   ├─ Error messages
│       │   │   └─ Link to register
│       │   │
│       │   ├── Register.jsx           ← Registration page
│       │   │   ├─ Name input
│       │   │   ├─ Email input
│       │   │   ├─ Password input
│       │   │   ├─ Confirm password
│       │   │   ├─ Form validation
│       │   │   ├─ Loading state
│       │   │   └─ Link to login
│       │   │
│       │   └── Dashboard.jsx          ← Protected dashboard
│       │       ├─ User profile display
│       │       ├─ User information
│       │       ├─ Logout button
│       │       ├─ Feature list
│       │       └─ Security info
│       │
│       ├── components/                ← Reusable components
│       │   └── PrivateRoute.jsx       ← Protected route wrapper
│       │       ├─ Check authentication
│       │       ├─ Redirect if not auth
│       │       └─ Render component
│       │
│       ├── context/                   ← State management
│       │   └── AuthContext.jsx        ← Global auth state
│       │       ├─ user state
│       │       ├─ token state
│       │       ├─ login function
│       │       ├─ logout function
│       │       ├─ register function
│       │       └─ isAuthenticated flag
│       │
│       └── services/                  ← API communication
│           └── api.js                 ← Axios client
│               ├─ API base URL
│               ├─ Request interceptor (add token)
│               ├─ Response interceptor (handle 401)
│               └─ API methods
│                   ├─ register()
│                   ├─ login()
│                   ├─ logout()
│                   └─ getCurrentUser()
│
│
└── backend/                           ← Node.js + Express Backend
    │
    ├── server.js                      ← Express server & app setup
    │   ├─ Express app initialization
    │   ├─ CORS configuration
    │   ├─ Middleware setup
    │   ├─ Database initialization
    │   ├─ Route mounting
    │   ├─ Health check endpoint
    │   ├─ 404 handler
    │   ├─ Error handler
    │   └─ Server startup
    │
    ├── package.json                   ← Backend dependencies
    │   ├─ express
    │   ├─ cors
    │   ├─ dotenv
    │   ├─ jsonwebtoken
    │   └─ bcryptjs
    │
    ├── .env                           ← Environment variables
    │   ├─ PORT=5000
    │   ├─ DB_PATH=./database.json
    │   ├─ JWT_SECRET=...
    │   ├─ JWT_EXPIRES_IN=1h
    │   └─ NODE_ENV=development
    │
    ├── .gitignore                     ← Git ignore rules
    │
    ├── database.json                  ← User data (auto-created)
    │   └─ {users: [{id, name, email, password, createdAt}]}
    │
    ├── models/                        ← Data layer
    │   └── User.js                    ← User database operations
    │       ├─ initialize()            ← Create database if needed
    │       ├─ load()                  ← Load database
    │       ├─ save()                  ← Save database
    │       ├─ findUserByEmail()       ← Find by email
    │       ├─ findUserById()          ← Find by ID
    │       ├─ createUser()            ← Create & hash password
    │       ├─ verifyPassword()        ← Compare hashed password
    │       └─ sanitizeUser()          ← Remove password from object
    │
    ├── controllers/                   ← Business logic
    │   └── authController.js          ← Authentication logic
    │       ├─ generateToken()         ← Create JWT
    │       ├─ register()              ← Handle registration
    │       │   ├─ Validate input
    │       │   ├─ Create user
    │       │   ├─ Generate token
    │       │   └─ Return response
    │       ├─ login()                 ← Handle login
    │       │   ├─ Validate input
    │       │   ├─ Find user
    │       │   ├─ Verify password
    │       │   ├─ Generate token
    │       │   └─ Return response
    │       ├─ getCurrentUser()         ← Get logged-in user
    │       │   ├─ Extract userId from token
    │       │   ├─ Find user
    │       │   └─ Return user
    │       └─ logout()                ← Handle logout
    │           └─ Return success (token cleared on frontend)
    │
    ├── routes/                        ← API routes
    │   └── authRoutes.js              ← Authentication endpoints
    │       ├─ POST /register          ← Register endpoint
    │       ├─ POST /login             ← Login endpoint
    │       ├─ GET /me                 ← Get user (protected)
    │       └─ POST /logout            ← Logout (protected)
    │
    └── middleware/                    ← Request processing
        └── authMiddleware.js          ← JWT verification
            ├─ Extract token from header
            ├─ Verify signature
            ├─ Check expiration
            ├─ Handle errors
            └─ Attach user to request


KEY RELATIONSHIPS
═════════════════

Frontend → Backend Communication:
  Login.jsx → api.js → authAPI.login() → POST /api/auth/login
  
Backend Request Processing:
  authRoutes.js → authMiddleware (if protected) → authController → User.js
  
State Management:
  Login/Register success → AuthContext.login() → localStorage → PrivateRoute checks
  
Error Handling:
  axios interceptor (401) → clearToken → redirect /login
  authMiddleware (invalid token) → return 401 → axios interceptor handles
  

FILE SIZES (approximate)
════════════════════════

Frontend:
  Login.jsx:             ~3 KB
  Register.jsx:          ~3.5 KB
  Dashboard.jsx:         ~2.5 KB
  AuthContext.jsx:       ~1.5 KB
  api.js:                ~1 KB
  PrivateRoute.jsx:      ~0.5 KB
  index.css:             ~5 KB
  Total JS:              ~12.5 KB (minified smaller)

Backend:
  server.js:             ~1.5 KB
  User.js:               ~2 KB
  authController.js:     ~2.5 KB
  authRoutes.js:         ~0.5 KB
  authMiddleware.js:     ~1 KB
  Total:                 ~7.5 KB


DEPENDENCIES
════════════

Frontend (React):
  └─ node_modules/         ~500MB (uncompressed)
     ├─ react
     ├─ react-dom
     ├─ react-router-dom
     ├─ axios
     ├─ vite
     └─ ... (dev dependencies)

Backend (Node.js):
  └─ node_modules/         ~200MB (uncompressed)
     ├─ express
     ├─ cors
     ├─ dotenv
     ├─ jsonwebtoken
     └─ bcryptjs


DATA FLOW DIAGRAM
═════════════════

User Input (Login Form)
        ↓
Login.jsx Component
        ↓
Form Validation
        ↓
api.js (axios POST)
        ↓
Backend: POST /api/auth/login
        ↓
authController.register()
        ↓
User.js.createUser()
        ↓
Password Hashing (bcrypt)
        ↓
Save to database.json
        ↓
Generate JWT Token
        ↓
Return {token, user}
        ↓
AuthContext.login() stores token/user
        ↓
localStorage saves token + user
        ↓
Navigate to /dashboard
        ↓
Dashboard Component Renders


SECURITY FLOW
══════════════

User Password
        ↓
bcryptjs.hash(password, 10 salt rounds)
        ↓
Hashed Password stored in DB
        ↓
(Never stored in plain text)
        ↓
On Login: bcryptjs.compare(inputPassword, hashedPassword)
        ↓
If match: generateToken(userId, email)
        ↓
jwt.sign(payload, JWT_SECRET, {expiresIn: '1h'})
        ↓
Return signed JWT token
        ↓
Frontend stores in localStorage
        ↓
Frontend adds to headers: Authorization: Bearer <token>
        ↓
Backend authMiddleware.js:
  - Extract token from header
  - jwt.verify(token, JWT_SECRET)
  - Check expiration
  - If valid: attach user to request
  - If invalid/expired: return 401


SCALING CONSIDERATIONS
══════════════════════

Current Setup (Single Machine):
  ✓ JSON file database (not scalable)
  ✓ Single server instance
  ✓ Suitable for development/testing
  ✓ Max ~1000 users recommended

For Production:
  1. Replace JSON with PostgreSQL/MongoDB
  2. Use environment secrets manager
  3. Add rate limiting (express-rate-limit)
  4. Add request logging (morgan)
  5. Add caching (Redis)
  6. Deploy frontend to CDN
  7. Deploy backend to cloud (AWS/Azure/GCP)
  8. Use HTTPS everywhere
  9. Implement refresh tokens
  10. Add token blacklist/invalidation
  11. Add monitoring (Sentry, DataDog)
  12. Add load balancer for multiple instances
  13. Implement CORS properly for domain


API VERSIONS
════════════

Current Version: 1.0.0
Base URL: /api
Endpoints: /auth/*

For Future Versioning:
  /api/v1/auth/*
  /api/v2/auth/*
  (Allows multiple versions simultaneously)
```

---

## File Purposes Summary

### Documentation Files
- **README.md** - Project overview & quick start
- **SETUP_GUIDE.md** - Detailed installation & troubleshooting
- **API_DOCUMENTATION.md** - Complete API reference
- **ARCHITECTURE.md** - System design & flow diagrams
- **QUICK_REFERENCE.md** - Commands & common operations
- **PROJECT_STRUCTURE.md** - This file (directory layout)

### Frontend
- **src/pages/** - Public pages (Login, Register, Dashboard)
- **src/context/** - Global state (AuthContext)
- **src/components/** - Reusable components (PrivateRoute)
- **src/services/** - API communication (axios client)
- **src/App.jsx** - Route configuration
- **src/index.css** - Global styling

### Backend
- **models/** - Database operations (User model)
- **controllers/** - Business logic (authController)
- **routes/** - API endpoints (authRoutes)
- **middleware/** - Request processing (authMiddleware)
- **server.js** - Express server setup
- **.env** - Configuration & secrets

### Configuration
- **package.json** - Dependencies (frontend & backend)
- **vite.config.js** - Vite build configuration
- **.gitignore** - Files to ignore in Git
- **database.json** - User data storage (auto-created)

### Startup Scripts
- **START.bat** - Windows CMD startup
- **START.ps1** - Windows PowerShell startup

