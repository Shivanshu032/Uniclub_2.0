# API Endpoints Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication

All protected endpoints require a Bearer token in the Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

---

## 🔐 Authentication Endpoints

### Register User
**POST** `/auth/register`

**Body:**
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@university.edu",
  "password": "password123",
  "phone": "+1234567890",
  "studentId": "STU001",
  "department": "Computer Science",
  "year": 2
}
```

**Response:** `201 Created`
```json
{
  "_id": "...",
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@university.edu",
  "role": "member",
  "token": "eyJhbGciOiJIUzI1NiIs..."
}
```

### Login
**POST** `/auth/login`

**Body:**
```json
{
  "email": "john@university.edu",
  "password": "password123"
}
```

**Response:** `200 OK`
```json
{
  "_id": "...",
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@university.edu",
  "role": "member",
  "token": "eyJhbGciOiJIUzI1NiIs..."
}
```

### Get Current User
**GET** `/auth/me`

**Headers:** `Authorization: Bearer <token>`

**Response:** `200 OK`
```json
{
  "_id": "...",
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@university.edu",
  "role": "member",
  "clubs": [...],
  "phone": "+1234567890",
  "studentId": "STU001",
  "department": "Computer Science",
  "year": 2
}
```

### Update Profile
**PUT** `/auth/profile`

**Headers:** `Authorization: Bearer <token>`

**Body:**
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "phone": "+1234567890",
  "department": "Computer Science",
  "year": 3
}
```

**Response:** `200 OK`

### Change Password
**PUT** `/auth/change-password`

**Headers:** `Authorization: Bearer <token>`

**Body:**
```json
{
  "currentPassword": "oldpassword",
  "newPassword": "newpassword123"
}
```

**Response:** `200 OK`

---

## 🏢 Club Endpoints

### Get All Clubs
**GET** `/clubs`

**Query Parameters:**
- `category` (optional): Technical, Sports, Cultural, Arts, Academic, Social, Other
- `search` (optional): Search by name or description

**Response:** `200 OK`
```json
[
  {
    "_id": "...",
    "name": "Tech Innovators Club",
    "description": "A club for technology enthusiasts...",
    "category": "Technical",
    "logo": "...",
    "organizers": [...],
    "members": [...],
    "contactEmail": "tech@university.edu",
    "socialLinks": {...},
    "isActive": true
  }
]
```

### Get Club by ID
**GET** `/clubs/:id`

**Response:** `200 OK`

### Create Club
**POST** `/clubs`

**Headers:** `Authorization: Bearer <token>` (Admin only)

**Body:**
```json
{
  "name": "New Club",
  "description": "Club description",
  "category": "Technical",
  "organizers": ["userId1", "userId2"],
  "contactEmail": "newclub@university.edu",
  "socialLinks": {
    "facebook": "https://facebook.com/newclub",
    "instagram": "https://instagram.com/newclub"
  }
}
```

**Response:** `201 Created`

### Update Club
**PUT** `/clubs/:id`

**Headers:** `Authorization: Bearer <token>` (Admin/Organizer)

**Body:** (same as Create Club)

**Response:** `200 OK`

### Delete Club
**DELETE** `/clubs/:id`

**Headers:** `Authorization: Bearer <token>` (Admin only)

**Response:** `200 OK`

### Join Club
**POST** `/clubs/:id/join`

**Headers:** `Authorization: Bearer <token>`

**Response:** `200 OK`
```json
{
  "message": "Successfully joined the club"
}
```

### Leave Club
**POST** `/clubs/:id/leave`

**Headers:** `Authorization: Bearer <token>`

**Response:** `200 OK`

### Get Club Members
**GET** `/clubs/:id/members`

**Headers:** `Authorization: Bearer <token>`

**Query Parameters:**
- `page` (default: 1)
- `limit` (default: 10)
- `search` (optional)

**Response:** `200 OK`
```json
{
  "members": [...],
  "totalPages": 5,
  "currentPage": 1,
  "total": 50
}
```

---

## 📅 Event Endpoints

### Get All Events
**GET** `/events`

**Query Parameters:**
- `status` (optional): upcoming, ongoing, completed, cancelled
- `category` (optional): Workshop, Seminar, Competition, Social, Sports, Cultural
- `club` (optional): Club ID
- `search` (optional): Text search
- `sortBy` (default: eventDate)
- `page` (default: 1)
- `limit` (default: 10)

**Response:** `200 OK`
```json
{
  "events": [
    {
      "_id": "...",
      "title": "Web Development Workshop",
      "description": "Learn modern web development...",
      "club": {...},
      "organizer": {...},
      "eventDate": "2025-12-01T00:00:00.000Z",
      "eventTime": "14:00",
      "location": "Computer Lab A",
      "capacity": 30,
      "registeredMembers": [...],
      "category": "Workshop",
      "status": "upcoming",
      "tags": ["web", "react", "nodejs"]
    }
  ],
  "totalPages": 5,
  "currentPage": 1,
  "total": 50
}
```

### Get Event by ID
**GET** `/events/:id`

**Response:** `200 OK`

### Create Event
**POST** `/events`

**Headers:** `Authorization: Bearer <token>` (Admin/Organizer)

**Body:**
```json
{
  "title": "New Event",
  "description": "Event description",
  "club": "clubId",
  "eventDate": "2025-12-15",
  "eventTime": "14:00",
  "location": "Room 101",
  "capacity": 50,
  "registrationDeadline": "2025-12-10",
  "category": "Workshop",
  "tags": ["programming", "workshop"]
}
```

**Response:** `201 Created`

### Update Event
**PUT** `/events/:id`

**Headers:** `Authorization: Bearer <token>` (Admin/Organizer)

**Body:** (same as Create Event)

**Response:** `200 OK`

### Delete Event
**DELETE** `/events/:id`

**Headers:** `Authorization: Bearer <token>` (Admin/Organizer)

**Response:** `200 OK`

### Register for Event
**POST** `/events/:id/register`

**Headers:** `Authorization: Bearer <token>`

**Response:** `200 OK`
```json
{
  "message": "Successfully registered for event"
}
```

### Cancel Registration
**DELETE** `/events/:id/register`

**Headers:** `Authorization: Bearer <token>`

**Response:** `200 OK`

### Get My Registrations
**GET** `/events/user/my-registrations`

**Headers:** `Authorization: Bearer <token>`

**Response:** `200 OK`

---

## 📢 Announcement Endpoints

### Get All Announcements
**GET** `/announcements`

**Query Parameters:**
- `club` (optional): Club ID
- `priority` (optional): low, medium, high, urgent
- `type` (optional): general, event, meeting, important, reminder
- `page` (default: 1)
- `limit` (default: 10)

**Response:** `200 OK`
```json
{
  "announcements": [
    {
      "_id": "...",
      "title": "Important Update",
      "content": "Announcement content...",
      "club": {...},
      "author": {...},
      "priority": "high",
      "type": "important",
      "targetAudience": "all",
      "createdAt": "2025-11-01T00:00:00.000Z"
    }
  ],
  "totalPages": 3,
  "currentPage": 1,
  "total": 30
}
```

### Get Announcement by ID
**GET** `/announcements/:id`

**Response:** `200 OK`

### Create Announcement
**POST** `/announcements`

**Headers:** `Authorization: Bearer <token>` (Admin/Organizer)

**Body:**
```json
{
  "title": "New Announcement",
  "content": "Announcement content...",
  "club": "clubId",
  "priority": "medium",
  "type": "general",
  "targetAudience": "all",
  "expiryDate": "2025-12-31"
}
```

**Response:** `201 Created`

### Update Announcement
**PUT** `/announcements/:id`

**Headers:** `Authorization: Bearer <token>` (Admin/Organizer)

**Body:** (same as Create Announcement)

**Response:** `200 OK`

### Delete Announcement
**DELETE** `/announcements/:id`

**Headers:** `Authorization: Bearer <token>` (Admin/Organizer)

**Response:** `200 OK`

### Get Announcements by Club
**GET** `/announcements/club/:clubId`

**Response:** `200 OK`

---

## 👥 User Management Endpoints (Admin Only)

### Get All Users
**GET** `/users`

**Headers:** `Authorization: Bearer <token>` (Admin only)

**Query Parameters:**
- `page` (default: 1)
- `limit` (default: 10)
- `role` (optional): admin, organizer, member
- `search` (optional)

**Response:** `200 OK`

### Get User by ID
**GET** `/users/:id`

**Headers:** `Authorization: Bearer <token>` (Admin only)

**Response:** `200 OK`

### Update User Role
**PUT** `/users/:id/role`

**Headers:** `Authorization: Bearer <token>` (Admin only)

**Body:**
```json
{
  "role": "organizer"
}
```

**Response:** `200 OK`

### Toggle User Active Status
**PUT** `/users/:id/toggle-active`

**Headers:** `Authorization: Bearer <token>` (Admin only)

**Response:** `200 OK`

### Delete User
**DELETE** `/users/:id`

**Headers:** `Authorization: Bearer <token>` (Admin only)

**Response:** `200 OK`

---

## ⚠️ Error Responses

### 400 Bad Request
```json
{
  "message": "Validation error",
  "errors": [...]
}
```

### 401 Unauthorized
```json
{
  "message": "Not authorized, token failed"
}
```

### 403 Forbidden
```json
{
  "message": "User role 'member' is not authorized to access this route"
}
```

### 404 Not Found
```json
{
  "message": "Resource not found"
}
```

### 500 Internal Server Error
```json
{
  "message": "Server error",
  "error": "..."
}
```

---

## 📊 Rate Limiting

- **Rate Limit:** 100 requests per 15 minutes per IP
- **Header:** `X-RateLimit-Limit`, `X-RateLimit-Remaining`

---

## 🔍 Search & Filter Examples

### Search Events by Text
```
GET /api/events?search=workshop
```

### Filter Events by Category and Status
```
GET /api/events?category=Workshop&status=upcoming
```

### Search Clubs
```
GET /api/clubs?search=tech&category=Technical
```

### Paginated Member List
```
GET /api/clubs/123/members?page=2&limit=20&search=john
```

---

## 📝 Notes

- All dates should be in ISO 8601 format
- Times are in 24-hour format (HH:MM)
- All responses include appropriate HTTP status codes
- Pagination starts at page 1
- Search is case-insensitive
