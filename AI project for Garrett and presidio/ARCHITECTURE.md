# JWT Authentication System - Architecture & Flow Diagrams

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        Client Browser                            │
├──────────────────────────┬──────────────────────────────────────┤
│                          │                                       │
│  ┌──────────────────────┴──────────────────────┐               │
│  │                                              │               │
│  │         React + Vite Frontend                │               │
│  │    (Port: 5173)                             │               │
│  │                                              │               │
│  │  ┌─────────────────────────────────────┐   │               │
│  │  │         React Router                 │   │               │
│  │  │  ├─ /login (Login.jsx)              │   │               │
│  │  │  ├─ /register (Register.jsx)        │   │               │
│  │  │  └─ /dashboard (Dashboard.jsx)      │   │               │
│  │  └─────────────────────────────────────┘   │               │
│  │                    ↓                         │               │
│  │  ┌─────────────────────────────────────┐   │               │
│  │  │      AuthContext (State Mgmt)       │   │               │
│  │  │  • user                             │   │               │
│  │  │  • token                            │   │               │
│  │  │  • isAuthenticated                  │   │               │
│  │  └─────────────────────────────────────┘   │               │
│  │                    ↓                         │               │
│  │  ┌─────────────────────────────────────┐   │               │
│  │  │    PrivateRoute Component           │   │               │
│  │  │  (Protects /dashboard)              │   │               │
│  │  └─────────────────────────────────────┘   │               │
│  │                    ↓                         │               │
│  │  ┌─────────────────────────────────────┐   │               │
│  │  │    API Service (axios)              │   │               │
│  │  │  • Interceptor (attaches token)     │   │               │
│  │  │  • Error handling (401 redirect)    │   │               │
│  │  └─────────────────────────────────────┘   │               │
│  └──────────────┬────────────────────┬────────┘               │
│                 │                    │                         │
│         HTTP Requests        localStorage                      │
│      (with JWT token)        (token + user)                   │
│                 │                    │                         │
└─────────────────┼────────────────────┼─────────────────────────┘
                  │                    │
                  │                    ▼
                  │            ┌──────────────────┐
                  │            │  Browser Storage │
                  │            │  • token         │
                  │            │  • user          │
                  │            └──────────────────┘
                  │
        ┌─────────▼──────────────────────────────────┐
        │                                             │
        │      Express.js Backend                     │
        │      (Port: 5000)                          │
        │                                             │
        │  ┌───────────────────────────────────────┐ │
        │  │     Routing Layer                     │ │
        │  │  • POST /api/auth/register            │ │
        │  │  • POST /api/auth/login               │ │
        │  │  • GET /api/auth/me (protected)       │ │
        │  │  • POST /api/auth/logout (protected)  │ │
        │  │  • GET /api/health                    │ │
        │  └───────────────────────────────────────┘ │
        │             ↓        ↓         ↓            │
        │  ┌─────────────────────────────────────┐   │
        │  │   Authentication Middleware         │   │
        │  │  • Extracts token from header       │   │
        │  │  • Verifies JWT signature           │   │
        │  │  • Checks expiration                │   │
        │  │  • Attaches user to request         │   │
        │  └─────────────────────────────────────┘   │
        │             ↓                               │
        │  ┌─────────────────────────────────────┐   │
        │  │   Business Logic (Controllers)      │   │
        │  │  • authController.js                │   │
        │  │    - register()                     │   │
        │  │    - login()                        │   │
        │  │    - getCurrentUser()               │   │
        │  │    - logout()                       │   │
        │  └─────────────────────────────────────┘   │
        │             ↓                               │
        │  ┌─────────────────────────────────────┐   │
        │  │   Data Layer (Models)               │   │
        │  │  • User.js                          │   │
        │  │    - findUserByEmail()              │   │
        │  │    - createUser()                   │   │
        │  │    - verifyPassword()               │   │
        │  │    (password hashing with bcrypt)   │   │
        │  └─────────────────────────────────────┘   │
        │             ↓                               │
        └─────────────┼───────────────────────────────┘
                      │
                      ▼
        ┌──────────────────────────────────────┐
        │      Persistent Storage              │
        │  database.json (JSON file)           │
        │  {                                   │
        │    "users": [                        │
        │      {                               │
        │        "id": 1,                      │
        │        "name": "John Doe",          │
        │        "email": "john@example.com", │
        │        "password": "<hashed>",      │
        │        "createdAt": "2024-01-15"   │
        │      }                               │
        │    ]                                 │
        │  }                                   │
        └──────────────────────────────────────┘
```

---

## Authentication Flow Diagram

```
┌─────────────────────────────────────────────────────────────────────┐
│                      USER JOURNEY                                    │
└─────────────────────────────────────────────────────────────────────┘

                              START
                                │
                                ▼
                    ┌────────────────────────┐
                    │  User visits /login    │
                    │  or /register          │
                    └────────────────────────┘
                                │
                    ┌───────────┴────────────┐
                    │                        │
                    ▼                        ▼
            ┌──────────────┐      ┌──────────────┐
            │   NEW USER   │      │  EXISTING    │
            │              │      │  USER        │
            └──────┬───────┘      └──────┬───────┘
                   │                     │
                   ▼                     ▼
            ┌──────────────┐      ┌──────────────┐
            │ Click Sign Up│      │ Click Login  │
            └──────┬───────┘      └──────┬───────┘
                   │                     │
                   ▼                     ▼
         ┌──────────────────────┐   ┌─────────────────────┐
         │ Fill Registration    │   │ Fill Login Form     │
         │ • Name               │   │ • Email             │
         │ • Email              │   │ • Password          │
         │ • Password           │   └────────┬────────────┘
         │ • Confirm Password   │            │
         │                      │            ▼
         │ (Form Validation)    │   ┌─────────────────────┐
         │ • Length checks      │   │ POST /api/auth/login│
         │ • Email format       │   └────────┬────────────┘
         │ • Passwords match    │            │
         │                      │            ▼
         │                      │   ┌─────────────────────┐
         └──────────┬───────────┘   │ Backend Processing  │
                    │               │ 1. Validate input   │
                    ▼               │ 2. Find user        │
         ┌──────────────────────┐   │ 3. Verify password  │
         │POST /api/auth/register│   │ 4. Generate JWT     │
         └──────────┬───────────┘   └────────┬────────────┘
                    │                        │
                    ▼                        ▼
         ┌──────────────────────┐   ┌─────────────────────┐
         │ Backend Processing   │   │ Success Response    │
         │ 1. Validate input    │   │ {                   │
         │ 2. Check email exists│   │   token: "JWT...",  │
         │ 3. Hash password     │   │   user: {...}       │
         │ 4. Save to DB        │   │ }                   │
         │ 5. Generate JWT      │   │                     │
         └──────────┬───────────┘   └────────┬────────────┘
                    │                        │
                    ▼                        ▼
         ┌──────────────────────┐   ┌─────────────────────┐
         │ Success Response     │   │ Frontend: Save token│
         │ {                    │   │ • localStorage      │
         │   token: "JWT...",   │   │ • AuthContext state │
         │   user: {...}        │   │ • Update isAuth     │
         │ }                    │   └────────┬────────────┘
         └──────────┬───────────┘            │
                    │                        │
                    └───────────┬────────────┘
                                │
                                ▼
                    ┌────────────────────────┐
                    │ Redirect to /dashboard │
                    └────────────┬───────────┘
                                 │
                                 ▼
                    ┌────────────────────────┐
                    │ Dashboard Loaded       │
                    │ • Display user info    │
                    │ • Show logout button   │
                    │ • Page fully protected │
                    └────────────┬───────────┘
                                 │
                                 ▼
                    ┌────────────────────────┐
                    │  User Actions:         │
                    │  • View profile        │
                    │  • Make API requests   │
                    │  • Click Logout        │
                    └────────────┬───────────┘
                                 │
                    ┌────────────┴────────────┐
                    │                         │
                    ▼                         ▼
        ┌──────────────────────┐  ┌────────────────────┐
        │ API Request          │  │ User Clicks Logout │
        │ • Token in header    │  └────────┬───────────┘
        │ • Backend verifies   │           │
        │ • Process request    │           ▼
        │ • Return data        │  ┌────────────────────┐
        └──────────────────────┘  │ Frontend:          │
                                  │ • Clear token      │
                                  │ • Clear user data  │
                                  │ • Redirect to /login
                                  └────────────────────┘
                                           │
                                           ▼
                                        START

```

---

## Protected Route Access Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│               ACCESSING PROTECTED ROUTES                        │
└─────────────────────────────────────────────────────────────────┘

Frontend tries to access /dashboard
        │
        ▼
    ┌─────────────────────────────────┐
    │ PrivateRoute Component          │
    │ Check: isAuthenticated?         │
    └──────┬────────────────┬──────────┘
           │                │
       YES │                │ NO
           │                │
           ▼                ▼
    ┌────────────────┐  ┌──────────────────────┐
    │ Allow Access   │  │ <Navigate to="/login"│
    │ Show Dashboard │  │  replace />          │
    └────────────────┘  └──────────────────────┘
           │                      │
           ▼                      ▼
      User sees            Redirect to
      dashboard            login page
      content


Making Protected API Requests
        │
        ▼
    ┌──────────────────────────────┐
    │ Frontend API Request:         │
    │                               │
    │ GET /api/auth/me              │
    │ + Authorization: Bearer TOKEN │
    └──────────┬────────────────────┘
               │
               ▼
    ┌──────────────────────────────┐
    │ Backend Receives Request      │
    └──────────┬────────────────────┘
               │
               ▼
    ┌──────────────────────────────┐
    │ authMiddleware:              │
    │ 1. Extract token from header │
    │ 2. Verify signature          │
    │ 3. Check expiration          │
    └──────────┬───────────┬───────┘
               │           │
           VALID        INVALID
               │           │
               ▼           ▼
    ┌────────────────┐  ┌───────────────────┐
    │ Next() called  │  │ Return 401        │
    │ Request cont.  │  │ Frontend receives │
    │ Process data   │  │ 401 response      │
    │ Return 200     │  │ Axios interceptor │
    │ + data         │  │ clears token      │
    └────────────────┘  │ redirects to login│
                        └───────────────────┘


Token Expiration Handling
        │
        ▼
    ┌──────────────────────────────┐
    │ Token Expires at             │
    │ exp: 1705311600              │
    └──────────┬────────────────────┘
               │
        ┌──────┴──────┐
        │             │
        ▼             ▼
    User Makes   User Logged In
    API Request  But Token Expired
        │             │
        ▼             ▼
    Backend:     Backend:
    jwt.verify   jwt.verify
    throws       throws
        │             │
        ▼             ▼
    TokenExpired  TokenExpired
    Error         Error
        │             │
        └──────┬──────┘
               │
               ▼
    ┌──────────────────────────────┐
    │ authMiddleware catches error │
    │ Return 401: "Token expired"  │
    └──────────┬────────────────────┘
               │
               ▼
    ┌──────────────────────────────┐
    │ Frontend Axios interceptor   │
    │ catches 401 response         │
    └──────────┬────────────────────┘
               │
               ▼
    ┌──────────────────────────────┐
    │ Clear authentication:        │
    │ • Remove token               │
    │ • Remove user data           │
    │ • Redirect to /login         │
    └──────────────────────────────┘
               │
               ▼
    User must login again
    to get new token

```

---

## JWT Token Structure

```
┌─────────────────────────────────────────────────────────────────┐
│  JWT TOKEN: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQ...  │
└─────────────────────────────────────────────────────────────────┘

The token is divided into 3 parts by dots (.)

PART 1: HEADER
────────────────────────────────────────────────────────────────
Base64 Encoded: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9

Decoded:
{
  "alg": "HS256",    ← Algorithm (HMAC SHA-256)
  "typ": "JWT"       ← Token type
}


PART 2: PAYLOAD
────────────────────────────────────────────────────────────────
Base64 Encoded: eyJ1c2VySWQiOjEsImVtYWlsIjoiam9obkBleGFtcGxlLmNvbSI...

Decoded:
{
  "userId": 1,                         ← User identifier
  "email": "john@example.com",         ← User email
  "iat": 1705308000,                   ← Issued at (timestamp)
  "exp": 1705311600                    ← Expiration (timestamp)
}

⚠️  NOTE: Payload is encoded, NOT encrypted
    Anyone can decode it! Never put sensitive data here.


PART 3: SIGNATURE
────────────────────────────────────────────────────────────────
HMACSHA256(
  base64UrlEncode(header) + "." +
  base64UrlEncode(payload),
  JWT_SECRET
)

Result: abc123xyz...

This proves the token hasn't been tampered with.


How Backend Verifies Token
────────────────────────────────────────────────────────────────

1. Receive token from client

2. Split on dots: [header, payload, signature]

3. Recreate signature:
   newSignature = HMACSHA256(
     header + "." + payload,
     JWT_SECRET
   )

4. Compare:
   If newSignature === signature → ✓ Valid
   Else                          → ✗ Invalid

5. Check expiration:
   If current_time > exp → ✗ Expired
   Else                 → ✓ Not expired

6. If all checks pass → Extract userId from payload

```

---

## Error Handling Flow

```
┌──────────────────────────────────────────────────────┐
│            ERROR SCENARIOS & RESPONSES               │
└──────────────────────────────────────────────────────┘

REGISTRATION ERRORS:
─────────────────────────────────────────────────────

Request: {name: "", email: "john@email.com", password: "123"}
  ↓
Backend Validation:
  • name is empty? → 400 Bad Request
  • email format invalid? → 400 Bad Request
  • password < 6 chars? → 400 Bad Request
  • email already exists? → 409 Conflict
  ↓
Response sent to Frontend
  ↓
Frontend displays error message
User corrects and retries


LOGIN ERRORS:
─────────────────────────────────────────────────────

Scenario 1: Missing Credentials
  Request: {email: "", password: ""}
  Response: 400 Bad Request
  Message: "Email and password are required"

Scenario 2: User Not Found
  Request: {email: "nonexistent@example.com", password: "123"}
  Backend: Searches users → Not found
  Response: 401 Unauthorized
  Message: "Invalid email or password"

Scenario 3: Wrong Password
  Request: {email: "john@example.com", password: "wrongpwd"}
  Backend: Password hash doesn't match
  Response: 401 Unauthorized
  Message: "Invalid email or password"


PROTECTED API ERRORS:
─────────────────────────────────────────────────────

Scenario 1: No Authorization Header
  Request: GET /api/auth/me
           (no Authorization header)
  Response: 401 Unauthorized
  Message: "No token provided"

Scenario 2: Malformed Authorization Header
  Request: GET /api/auth/me
           Authorization: eyJhbGc... (missing "Bearer ")
  Response: 401 Unauthorized
  Message: "No token provided"

Scenario 3: Invalid Token Signature
  Request: GET /api/auth/me
           Authorization: Bearer <FAKE_TOKEN>
  Backend: jwt.verify fails
  Response: 401 Unauthorized
  Message: "Invalid token"

Scenario 4: Token Expired
  Request: GET /api/auth/me
           Authorization: Bearer <EXPIRED_TOKEN>
  Backend: Current time > token.exp
  Response: 401 Unauthorized
  Message: "Token expired"

Scenario 5: User Deleted (Advanced)
  Request: GET /api/auth/me
           Authorization: Bearer <VALID_TOKEN>
  Backend: Extracts userId from token
           Tries to find user in DB
           User doesn't exist
  Response: 404 Not Found
  Message: "User not found"


Frontend Error Handling
─────────────────────────────────────────────────────

All 401 responses trigger:
  ↓
Axios Error Interceptor
  ↓
1. Remove token from localStorage
2. Remove user from localStorage
3. Redirect to /login
  ↓
User needs to login again
```

---

## Database Structure

```
database.json File Contents:

{
  "users": [
    {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com",
      "password": "$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcg7b3XeKeUxWdeS86E36P4/1R2",
                 ↑
           (bcrypt hashed)
      "createdAt": "2024-01-15T10:30:00.000Z"
    },
    {
      "id": 2,
      "name": "Jane Smith",
      "email": "jane@example.com",
      "password": "$2a$10$abcdefghijklmnopqrstuvwxyz123456789...",
      "createdAt": "2024-01-15T11:45:00.000Z"
    }
  ]
}

Key Points:
───────────
• Passwords are HASHED with bcrypt, never plain text
• IDs increment automatically
• createdAt is ISO 8601 timestamp
• New records are appended to users array
• File is re-written every time a user is added

```

---

## Security Highlights

```
┌─────────────────────────────────────────────────────┐
│        SECURITY LAYERS IMPLEMENTED                  │
└─────────────────────────────────────────────────────┘

FRONTEND SECURITY:
──────────────────
  ✓ Protected Routes (PrivateRoute component)
  ✓ Token stored in localStorage
  ✓ Auto-redirect on auth failure
  ✓ CORS handling (whitelist origin)
  ✓ Form validation before API calls
  ✓ Automatic logout on token expiration
  ✓ Never expose sensitive data in URLs


BACKEND SECURITY:
──────────────────
  ✓ Password Hashing (bcrypt)
    - 10 salt rounds
    - Irreversible encryption
    - Compare on verification
  
  ✓ JWT Validation
    - Signature verification
    - Expiration checks
    - Payload extraction
  
  ✓ Authentication Middleware
    - Enforced on protected routes
    - Token extraction from headers
    - User context attachment
  
  ✓ Input Validation
    - Email format check
    - Password length requirement
    - Presence validation
  
  ✓ Error Handling
    - No information leakage
    - Generic error messages
    - HTTP status codes
  
  ✓ Environment Variables
    - JWT_SECRET never in code
    - Configuration externalized


API SECURITY:
──────────────
  ✓ Bearer token in Authorization header
  ✓ CORS configured for frontend origin
  ✓ Proper HTTP status codes
  ✓ No sensitive data in responses
  ✓ Token-based stateless auth


BEST PRACTICES:
────────────────
  ✓ Passwords never logged
  ✓ JWT secrets never logged
  ✓ Tokens never exposed in URLs
  ✓ Credentials never in localStorage with others
  ✓ HTTPS enforced in production
  ✓ Rate limiting recommended
  ✓ CSRF protection recommended (for forms)

```

---

## Deployment Considerations

```
DEVELOPMENT (Current):
──────────────────────
Backend:  http://localhost:5000
Frontend: http://localhost:5173
DB:       database.json (file-based)

PRODUCTION (Future):
────────────────────
Backend:  https://api.example.com
Frontend: https://example.com
DB:       PostgreSQL / MongoDB / Production DB

Changes needed:
  1. Update API base URL in frontend
  2. Generate strong JWT_SECRET
  3. Use HTTPS for all connections
  4. Move from JSON to proper database
  5. Add rate limiting
  6. Add request logging
  7. Implement CSRF protection
  8. Use HTTP-only secure cookies
  9. Add refresh token mechanism
  10. Implement token blacklist/invalidation
```

---
