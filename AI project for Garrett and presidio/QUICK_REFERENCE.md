# Quick Reference Card

## Installation & Setup

### One-Time Setup

```bash
# Navigate to project
cd "e:\Projects\AI project for Garrett and presidio"

# Backend setup
cd backend
npm install
# Edit .env if needed
npm start

# Frontend setup (new terminal/window)
cd frontend
npm install
npm run dev
```

### Start Backend Only
```bash
cd backend
npm start
# Runs on http://localhost:5000
```

### Start Frontend Only
```bash
cd frontend
npm run dev
# Runs on http://localhost:5173
```

### Using Quick Start Scripts (Windows)

**Batch File (CMD):**
```bash
cd "e:\Projects\AI project for Garrett and presidio"
START.bat
```

**PowerShell:**
```powershell
cd "e:\Projects\AI project for Garrett and presidio"
.\START.ps1
```

---

## Environment Variables

### Backend (.env)
```
PORT=5000
DB_PATH=./database.json
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production_12345
JWT_EXPIRES_IN=1h
NODE_ENV=development
```

**Change for production:**
```
JWT_EXPIRES_IN=24h              # Longer sessions
JWT_SECRET=<generate-random>    # Use strong random key
NODE_ENV=production             # Set to production
```

---

## API Endpoints Quick Reference

| Method | Endpoint | Auth | Purpose |
|--------|----------|------|---------|
| POST | `/api/auth/register` | No | Create new user |
| POST | `/api/auth/login` | No | Login user |
| GET | `/api/auth/me` | **Yes** | Get current user |
| POST | `/api/auth/logout` | **Yes** | Logout user |
| GET | `/api/health` | No | Health check |

### Making Requests

**Register:**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@example.com","password":"pass123"}'
```

**Login:**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"pass123"}'
```

**Get User (with token):**
```bash
curl -X GET http://localhost:5000/api/auth/me \
  -H "Authorization: Bearer YOUR_TOKEN"
```

---

## Frontend Routes

| Route | Component | Access | Purpose |
|-------|-----------|--------|---------|
| `/login` | Login.jsx | Public | User login |
| `/register` | Register.jsx | Public | User registration |
| `/dashboard` | Dashboard.jsx | Protected | User dashboard |
| `/` | - | Redirect | Auto-redirects to /login |

---

## Troubleshooting Checklist

- [ ] Node.js installed? `node --version`
- [ ] Both servers running? (backend on 5000, frontend on 5173)
- [ ] Ports not already in use? Check `netstat -ano | findstr :5000`
- [ ] Firewall blocking ports? Add exceptions if needed
- [ ] Database file exists? `backend/database.json`
- [ ] Dependencies installed? `npm install` in both folders
- [ ] Environment variables set? Check `.env` file
- [ ] Browser cache cleared? Hard refresh (Ctrl+Shift+R)
- [ ] Token in localStorage? Check DevTools → Application → Storage
- [ ] CORS enabled? Frontend URL in backend CORS config
- [ ] API URL correct? Frontend calling `http://localhost:5000/api`

---

## Testing Workflow

```
1. Open http://localhost:5173
2. Click "Sign up here"
3. Fill form and register
4. Auto-redirected to dashboard
5. Logout
6. Login with credentials
7. Verify dashboard access
8. Check localStorage in DevTools
9. Test protected API call via Postman
10. Manual test: Remove token, try accessing /dashboard
```

---

## File Locations Reference

| File | Purpose |
|------|---------|
| `frontend/src/pages/Login.jsx` | Login page |
| `frontend/src/pages/Register.jsx` | Registration page |
| `frontend/src/pages/Dashboard.jsx` | Protected dashboard |
| `frontend/src/context/AuthContext.jsx` | Global auth state |
| `frontend/src/components/PrivateRoute.jsx` | Route protection |
| `frontend/src/services/api.js` | API client |
| `backend/server.js` | Express server |
| `backend/models/User.js` | User database |
| `backend/routes/authRoutes.js` | API routes |
| `backend/controllers/authController.js` | Business logic |
| `backend/middleware/authMiddleware.js` | JWT verification |
| `backend/.env` | Configuration |
| `backend/database.json` | User data (auto-created) |

---

## Common Commands

### Node/npm
```bash
node --version          # Check Node version
npm --version          # Check npm version
npm install            # Install dependencies
npm start              # Start application
npm run dev            # Start with watch mode
```

### Database (PowerShell)
```powershell
# View users in database
Get-Content "backend\database.json" | ConvertFrom-Json

# Delete user data (start fresh)
Remove-Item "backend\database.json"

# Check file size
(Get-Item "backend\database.json").Length
```

### Ports
```powershell
# Check if port is in use
netstat -ano | findstr :5000

# Kill process on port 5000
taskkill /PID <PID> /F

# Check all Node processes
Get-Process node
```

---

## Typical Errors & Solutions

| Error | Solution |
|-------|----------|
| `EADDRINUSE` | Port already in use, check with `netstat`, kill process or change port |
| `Module not found` | Run `npm install`, check path is correct |
| `Cannot GET /` | Frontend not running or wrong port |
| `Cannot POST /api/auth/login` | Backend not running or wrong URL |
| `401 Unauthorized` | No token, invalid token, or token expired |
| `CORS error` | Check CORS config in backend, verify frontend URL |
| `Token expired` | Login again to get new token, or increase `JWT_EXPIRES_IN` |
| `Invalid email or password` | Check credentials, ensure user registered first |

---

## Production Checklist

- [ ] Generate strong JWT_SECRET
- [ ] Change NODE_ENV to `production`
- [ ] Use HTTPS instead of HTTP
- [ ] Move from JSON to proper database
- [ ] Set up environment variables properly
- [ ] Add rate limiting
- [ ] Add request logging
- [ ] Implement CSRF protection
- [ ] Use HTTP-only secure cookies
- [ ] Add refresh token mechanism
- [ ] Implement token blacklist
- [ ] Enable CORS only for your domain
- [ ] Add input sanitization
- [ ] Set up monitoring/alerting
- [ ] Implement password strength requirements
- [ ] Add email verification
- [ ] Add password reset flow
- [ ] Use secrets management service

---

## Development Tips

### Enabling Watch Mode

**Backend (auto-restart on changes):**
```bash
# Requires nodemon (dev dependency)
npm run dev
```

**Frontend (auto-reload):**
```bash
# Already enabled with Vite
npm run dev
# Hot reload works automatically
```

### Debugging Frontend

```javascript
// In browser console
localStorage.getItem('token')      // View stored token
localStorage.getItem('user')       // View stored user
JSON.parse(localStorage.getItem('user'))  // View parsed user
```

### Debugging Backend

```javascript
// In server.js or controllers
console.log('Debug message:', variable)
```

Check server console for output.

### Inspecting API Responses

1. Open browser DevTools (F12)
2. Go to Network tab
3. Make API request
4. Click on request in Network tab
5. View request/response in Preview or Response tab

---

## Key Concepts

### JWT (JSON Web Token)
- Three parts: header.payload.signature
- Used for stateless authentication
- Token contains user info (payload)
- Server verifies signature using secret
- Cannot be modified without invalidating signature

### bcrypt
- Password hashing library
- One-way encryption (irreversible)
- Slow by design (prevents brute force)
- Salting included automatically
- Different hash for same password each time

### Protected Routes
- Frontend: PrivateRoute component checks `isAuthenticated`
- Backend: authMiddleware verifies JWT token
- Redirect unauthorized users to login

### localStorage
- Browser storage for client-side data
- Persists across page refreshes
- Cleared only by user action or code
- **Not secure for sensitive data** (use HTTP-only cookies in production)

---

## Resources

- **Node.js Docs:** https://nodejs.org/docs/
- **Express.js Docs:** https://expressjs.com/
- **React Docs:** https://react.dev/
- **JWT.io:** https://jwt.io/
- **bcryptjs:** https://github.com/dcodeIO/bcrypt.js
- **Axios:** https://axios-http.com/

---

## Support

For issues:
1. Check browser console (F12) for errors
2. Check terminal/server console for backend errors
3. Check Network tab in DevTools for API failures
4. Review the SETUP_GUIDE.md for detailed troubleshooting
5. Check API_DOCUMENTATION.md for endpoint details
6. Review ARCHITECTURE.md for system understanding

---

**Last Updated:** 2024-01-15
**Version:** 1.0.0
**Status:** Ready for Production Development
