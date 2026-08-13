# API Documentation

Complete API reference for the JWT Authentication System

## Base URL

```
http://localhost:5000/api
```

## Headers Required

### For Protected Endpoints

All protected endpoints require the Authorization header:

```
Authorization: Bearer <JWT_TOKEN>
```

Replace `<JWT_TOKEN>` with the actual token received from login/register.

## Response Format

All responses follow this format:

### Success Response
```json
{
  "success": true,
  "message": "Description",
  "data": {}
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error description"
}
```

## Endpoints

---

## 1. Register User

### Request

**Method:** `POST`

**Endpoint:** `/auth/register`

**Content-Type:** `application/json`

**Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

### Parameters

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| name | string | Yes | User's full name |
| email | string | Yes | Valid email address |
| password | string | Yes | Password (min 6 characters) |

### Response

**Status:** `201 Created`

```json
{
  "success": true,
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjEsImVtYWlsIjoiam9obkBleGFtcGxlLmNvbSIsImlhdCI6MTcwNTMwODAwMCwiZXhwIjoxNzA1MzExNjAwfQ.abc123...",
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "createdAt": "2024-01-15T10:30:00.000Z"
  }
}
```

### Error Responses

**Status:** `400 Bad Request`
```json
{
  "success": false,
  "message": "Name, email, and password are required"
}
```

**Status:** `400 Bad Request`
```json
{
  "success": false,
  "message": "Password must be at least 6 characters"
}
```

**Status:** `400 Bad Request`
```json
{
  "success": false,
  "message": "Invalid email format"
}
```

**Status:** `409 Conflict`
```json
{
  "success": false,
  "message": "Email already registered"
}
```

### Example cURL

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }'
```

---

## 2. Login User

### Request

**Method:** `POST`

**Endpoint:** `/auth/login`

**Content-Type:** `application/json`

**Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

### Parameters

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| email | string | Yes | Registered email address |
| password | string | Yes | User password |

### Response

**Status:** `200 OK`

```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjEsImVtYWlsIjoiam9obkBleGFtcGxlLmNvbSIsImlhdCI6MTcwNTMwODAwMCwiZXhwIjoxNzA1MzExNjAwfQ.abc123...",
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "createdAt": "2024-01-15T10:30:00.000Z"
  }
}
```

### Error Responses

**Status:** `400 Bad Request`
```json
{
  "success": false,
  "message": "Email and password are required"
}
```

**Status:** `401 Unauthorized`
```json
{
  "success": false,
  "message": "Invalid email or password"
}
```

### Example cURL

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

---

## 3. Get Current User (Protected)

### Request

**Method:** `GET`

**Endpoint:** `/auth/me`

**Headers:**
```
Authorization: Bearer <JWT_TOKEN>
```

### Response

**Status:** `200 OK`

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

### Error Responses

**Status:** `401 Unauthorized`
```json
{
  "success": false,
  "message": "No token provided"
}
```

**Status:** `401 Unauthorized`
```json
{
  "success": false,
  "message": "Invalid token"
}
```

**Status:** `401 Unauthorized`
```json
{
  "success": false,
  "message": "Token expired"
}
```

**Status:** `404 Not Found`
```json
{
  "success": false,
  "message": "User not found"
}
```

### Example cURL

```bash
curl -X GET http://localhost:5000/api/auth/me \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

## 4. Logout User (Protected)

### Request

**Method:** `POST`

**Endpoint:** `/auth/logout`

**Headers:**
```
Authorization: Bearer <JWT_TOKEN>
```

### Response

**Status:** `200 OK`

```json
{
  "success": true,
  "message": "Logged out successfully"
}
```

### Error Responses

**Status:** `401 Unauthorized`
```json
{
  "success": false,
  "message": "No token provided"
}
```

### Note

The JWT implementation doesn't require a backend logout operation. The frontend simply removes the token from localStorage. This endpoint is provided for completeness and can be used for logging or future token blacklist implementation.

### Example cURL

```bash
curl -X POST http://localhost:5000/api/auth/logout \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

## 5. Health Check

### Request

**Method:** `GET`

**Endpoint:** `/health`

### Response

**Status:** `200 OK`

```json
{
  "success": true,
  "message": "Server is running",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

### Example cURL

```bash
curl http://localhost:5000/api/health
```

---

## JWT Token Structure

The JWT token consists of three parts separated by dots:

```
header.payload.signature
```

### Header
```json
{
  "alg": "HS256",
  "typ": "JWT"
}
```

### Payload
```json
{
  "userId": 1,
  "email": "john@example.com",
  "iat": 1705308000,
  "exp": 1705311600
}
```

### Signature
Generated using the JWT_SECRET and HS256 algorithm.

**Note:** Never put sensitive information in the payload as it's base64 encoded, not encrypted.

---

## Authentication Flow

```
1. POST /auth/register or POST /auth/login
   ↓
2. Server returns JWT token
   ↓
3. Frontend stores token in localStorage
   ↓
4. Frontend adds to every request:
   Authorization: Bearer <TOKEN>
   ↓
5. Backend verifies token with authMiddleware
   ↓
6. If valid: Allow request → 200
   If invalid/expired: Reject request → 401
   ↓
7. Frontend intercor 401 response
   ↓
8. Frontend removes token and redirects to login
```

---

## Status Codes

| Code | Meaning | When Used |
|------|---------|-----------|
| 200 | OK | Successful GET/POST request |
| 201 | Created | Successful registration |
| 400 | Bad Request | Missing/invalid parameters |
| 401 | Unauthorized | Missing/invalid/expired token or wrong credentials |
| 404 | Not Found | Route or resource not found |
| 409 | Conflict | Email already registered |
| 500 | Server Error | Unexpected server error |

---

## Common Issues & Solutions

### Issue: "No token provided"

**Cause:** Authorization header missing

**Solution:** Include header:
```
Authorization: Bearer <TOKEN>
```

---

### Issue: "Invalid token"

**Cause:** Token is malformed or was signed with different secret

**Solution:**
1. Get a new token by logging in again
2. Ensure JWT_SECRET in .env hasn't changed

---

### Issue: "Token expired"

**Cause:** Token's expiration time has passed

**Solution:**
1. Login again to get a new token
2. To extend expiration, change JWT_EXPIRES_IN in .env (e.g., "24h")

---

### Issue: "Email already registered"

**Cause:** Attempting to register with existing email

**Solution:** Login with existing credentials or use different email

---

### Issue: "Invalid email or password"

**Cause:** Email doesn't exist or password is wrong

**Solution:**
1. Double-check email spelling
2. Ensure account exists (register first if needed)
3. Verify password is correct (case-sensitive)

---

## Testing with Different Tools

### Postman

1. Open Postman
2. Create new request
3. Set method to POST
4. Enter URL: `http://localhost:5000/api/auth/login`
5. Go to Body → raw → JSON
6. Enter:
   ```json
   {
     "email": "john@example.com",
     "password": "password123"
   }
   ```
7. Send request
8. Copy the `token` from response
9. Create new GET request to `/auth/me`
10. Go to Headers tab
11. Add header: `Authorization: Bearer <PASTE_TOKEN>`
12. Send request

### Thunder Client (VS Code Extension)

Similar to Postman, use the VS Code extension for quick API testing.

### JavaScript Fetch

```javascript
// Register
const registerResponse = await fetch('http://localhost:5000/api/auth/register', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: 'John Doe',
    email: 'john@example.com',
    password: 'password123'
  })
});
const registerData = await registerResponse.json();
const token = registerData.token;

// Get current user
const userResponse = await fetch('http://localhost:5000/api/auth/me', {
  method: 'GET',
  headers: { 'Authorization': `Bearer ${token}` }
});
const userData = await userResponse.json();
console.log(userData.user);
```

---

## Rate Limiting

Currently, no rate limiting is implemented. For production, consider adding:
- Limit failed login attempts
- Limit registration requests per IP
- Limit API requests per token

---

## Security Considerations

1. **Always use HTTPS in production**
2. **Keep JWT_SECRET secure** - Never commit to git
3. **Validate input** on both frontend and backend
4. **Use HTTP-only cookies** for production (instead of localStorage)
5. **Implement HTTPS** before deploying
6. **Add rate limiting** to prevent brute force
7. **Log authentication events** (but never log passwords or secrets)
8. **Use strong passwords** - Enforce password requirements
9. **Refresh tokens** - Implement token refresh mechanism for production

---
