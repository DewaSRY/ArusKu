
---

# API Endpoints Documentation - v0.0.1

## Authentication Endpoints

All authentication endpoints are publicly accessible (no authentication required).

### 1. User Registration
**Endpoint:** `POST /api/auth/signup`

**Description:** Register a new user account

**Request Body:**
```json
{
  "username": "string (required, 3-50 chars)",
  "email": "string (required, valid email, max 100 chars)",
  "password": "string (required, 6-100 chars)"
}
```

**Success Response:** `201 Created`
```json
{
  "message": "User registered successfully!"
}
```

**Error Response:** `400 Bad Request`
```json
{
  "message": "Error: Username is already taken!"
}
// or
{
  "message": "Error: Email is already in use!"
}
```

---

### 2. User Login
**Endpoint:** `POST /api/auth/login`

**Description:** Authenticate user and receive access token + refresh token

**Request Body:**
```json
{
  "username": "string (required)",
  "password": "string (required)"
}
```

**Success Response:** `200 OK`
```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "550e8400-e29b-41d4-a716-446655440000",
  "username": "johndoe",
  "email": "john@example.com",
  "tokenType": "Bearer"
}
```

**Error Response:** `401 Unauthorized`
```json
{
  "message": "Invalid username or password"
}
```

**Notes:**
- Access token expires in 15 minutes
- Refresh token expires in 7 days
- Store access token for API requests
- Store refresh token for getting new access tokens

---

### 3. Refresh Access Token
**Endpoint:** `POST /api/auth/refresh`

**Description:** Get a new access token using refresh token

**Request Body:**
```json
{
  "refreshToken": "string (required)"
}
```

**Success Response:** `200 OK`
```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "550e8400-e29b-41d4-a716-446655440000",
  "username": "johndoe",
  "email": "john@example.com",
  "tokenType": "Bearer"
}
```

**Error Response:** `403 Forbidden`
```json
{
  "message": "Refresh token was expired. Please make a new signin request"
}
// or
{
  "message": "Refresh token not found!"
}
```

**Notes:**
- Use this endpoint when access token expires
- Returns new access token with same refresh token
- If refresh token expired, user must login again

---

### 4. User Logout
**Endpoint:** `POST /api/auth/logout`

**Description:** Logout user and invalidate refresh token

**Headers:**
```
Authorization: Bearer <access_token>
```

**Success Response:** `200 OK`
```json
{
  "message": "Logged out successfully!"
}
```

**Error Response:** `400 Bad Request`
```json
{
  "message": "User not authenticated"
}
```

**Notes:**
- Requires valid access token
- Deletes refresh token from database
- User must login again to get new tokens

---

## Test Endpoints

### 5. Public Test Endpoint
**Endpoint:** `GET /api/test/public`

**Description:** Test endpoint accessible without authentication

**Success Response:** `200 OK`
```json
{
  "message": "This is a public endpoint"
}
```

**Notes:**
- No authentication required
- Use for testing API connectivity

---

### 6. Protected User Endpoint
**Endpoint:** `GET /api/test/user`

**Description:** Test endpoint that requires authentication

**Headers:**
```
Authorization: Bearer <access_token>
```

**Success Response:** `200 OK`
```json
{
  "message": "This is a protected endpoint",
  "username": "johndoe",
  "email": "john@example.com"
}
```

**Error Response:** `401 Unauthorized`
```json
{
  "status": 401,
  "error": "Unauthorized",
  "message": "Full authentication is required to access this resource",
  "path": "/api/test/user"
}
```

**Notes:**
- Requires valid access token in Authorization header
- Returns authenticated user information
- Use for testing authentication

---

## Authentication Flow

### Initial Login Flow
```
1. Client: POST /api/auth/signup (register)
2. Client: POST /api/auth/login (get tokens)
3. Client: Store accessToken and refreshToken
4. Client: Use accessToken in Authorization header for protected endpoints
```

### Token Refresh Flow
```
1. Client: Make API request with accessToken
2. Server: Returns 401 (token expired)
3. Client: POST /api/auth/refresh with refreshToken
4. Server: Returns new accessToken
5. Client: Retry original request with new accessToken
```

### Logout Flow
```
1. Client: POST /api/auth/logout with accessToken
2. Server: Deletes refreshToken from database
3. Client: Clear stored tokens
```

---

## Security Configuration

### Token Expiration
- **Access Token:** 15 minutes (900,000 ms)
- **Refresh Token:** 7 days (604,800,000 ms)

### Protected Routes
- All `/api/auth/**` endpoints are public
- All `/api/public/**` endpoints are public
- All other `/api/**` endpoints require authentication

### Headers for Protected Endpoints
```
Authorization: Bearer <access_token>
```

---

## Database Tables

### Users Table
```sql
users (
  id BIGSERIAL PRIMARY KEY,
  username VARCHAR(50) UNIQUE NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
)
```

### Refresh Tokens Table
```sql
refresh_tokens (
  id BIGSERIAL PRIMARY KEY,
  token VARCHAR(255) UNIQUE NOT NULL,
  user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  expiry_date TIMESTAMP NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
)
```

---

## Example Usage (cURL)

### Register User
```bash
curl -X POST http://localhost:8080/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "username": "johndoe",
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Login
```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "johndoe",
    "password": "password123"
  }'
```

### Access Protected Endpoint
```bash
curl -X GET http://localhost:8080/api/test/user \
  -H "Authorization: Bearer <access_token>"
```

### Refresh Token
```bash
curl -X POST http://localhost:8080/api/auth/refresh \
  -H "Content-Type: application/json" \
  -d '{
    "refreshToken": "<refresh_token>"
  }'
```

### Logout
```bash
curl -X POST http://localhost:8080/api/auth/logout \
  -H "Authorization: Bearer <access_token>"
```