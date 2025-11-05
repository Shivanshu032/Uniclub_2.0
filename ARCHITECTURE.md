# System Architecture

## Overview

UniClub is a full-stack web application built using the MERN stack (MongoDB, Express.js, React, Node.js) with a clear separation between frontend and backend services.

## Architecture Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                         CLIENT LAYER                         │
│                                                               │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │   Browser    │  │   Mobile     │  │   Tablet     │      │
│  │  (Desktop)   │  │   Browser    │  │   Browser    │      │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘      │
│         │                  │                  │               │
│         └──────────────────┴──────────────────┘               │
│                            │                                  │
└────────────────────────────┼──────────────────────────────────┘
                             │ HTTPS
                             ▼
┌─────────────────────────────────────────────────────────────┐
│                    FRONTEND (React + Vite)                   │
│                                                               │
│  ┌─────────────────────────────────────────────────────┐    │
│  │              React Application                       │    │
│  │                                                       │    │
│  │  Components:                                         │    │
│  │  • Navbar, Dashboard, Events, Clubs, etc.          │    │
│  │                                                       │    │
│  │  Context/State Management:                          │    │
│  │  • AuthContext (User authentication state)          │    │
│  │                                                       │    │
│  │  Routing:                                            │    │
│  │  • React Router (Client-side routing)              │    │
│  │                                                       │    │
│  │  Styling:                                            │    │
│  │  • Tailwind CSS (Utility-first framework)          │    │
│  └─────────────────────────────────────────────────────┘    │
│                            │                                  │
│                            │ Axios HTTP Client                │
│                            ▼                                  │
└─────────────────────────────────────────────────────────────┘
                             │
                             │ REST API (JSON)
                             ▼
┌─────────────────────────────────────────────────────────────┐
│                    API GATEWAY / MIDDLEWARE                  │
│                                                               │
│  ┌─────────────────────────────────────────────────────┐    │
│  │  • CORS (Cross-Origin Resource Sharing)            │    │
│  │  • Rate Limiting (100 req/15min)                   │    │
│  │  • Body Parser (JSON/URL Encoded)                  │    │
│  │  • JWT Authentication Middleware                    │    │
│  │  • Error Handler                                    │    │
│  └─────────────────────────────────────────────────────┘    │
│                            │                                  │
└────────────────────────────┼──────────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────────┐
│               BACKEND (Node.js + Express.js)                 │
│                                                               │
│  ┌─────────────────────────────────────────────────────┐    │
│  │                   Controllers                        │    │
│  │  • authController (Login, Register, Profile)       │    │
│  │  • clubController (CRUD operations)                │    │
│  │  • eventController (Events, Registrations)         │    │
│  │  • announcementController (Announcements)          │    │
│  │  • userController (User management)                │    │
│  └────────────────┬────────────────────────────────────┘    │
│                   │                                          │
│  ┌────────────────▼────────────────────────────────────┐    │
│  │              Business Logic Layer                   │    │
│  │  • Validation (Express Validator)                  │    │
│  │  • Authorization (Role-based access)               │    │
│  │  • Data Processing                                  │    │
│  └────────────────┬────────────────────────────────────┘    │
│                   │                                          │
│  ┌────────────────▼────────────────────────────────────┐    │
│  │                 Models (Mongoose)                   │    │
│  │  • User Model                                       │    │
│  │  • Club Model                                       │    │
│  │  • Event Model                                      │    │
│  │  • Announcement Model                               │    │
│  │  • EventRegistration Model                          │    │
│  └────────────────┬────────────────────────────────────┘    │
│                   │                                          │
└───────────────────┼──────────────────────────────────────────┘
                    │
                    │ Mongoose ODM
                    ▼
┌─────────────────────────────────────────────────────────────┐
│                   DATABASE (MongoDB)                         │
│                                                               │
│  Collections:                                                │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │  users   │  │  clubs   │  │  events  │  │announcem.│   │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘   │
│  ┌──────────────────┐                                       │
│  │eventregistrations│                                       │
│  └──────────────────┘                                       │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                  EXTERNAL SERVICES                           │
│                                                               │
│  ┌──────────────────────┐                                   │
│  │   Email Service      │  (Nodemailer + SMTP)             │
│  │   • Event Created    │                                   │
│  │   • Event Reminder   │                                   │
│  │   • Announcement     │                                   │
│  └──────────────────────┘                                   │
└─────────────────────────────────────────────────────────────┘
```

## Component Details

### 1. Frontend Architecture

#### Technology Stack
- **React 18**: Component-based UI library
- **Vite**: Fast build tool and dev server
- **Tailwind CSS**: Utility-first CSS framework
- **React Router**: Client-side routing
- **Axios**: HTTP client for API calls
- **Context API**: State management

#### Key Features
- **Single Page Application (SPA)**: Fast navigation without page reloads
- **Protected Routes**: Authentication-based route protection
- **Role-Based UI**: Different views for Admin, Organizer, and Member
- **Responsive Design**: Mobile-first approach
- **Toast Notifications**: User feedback for actions

#### Component Structure
```
Components/
├── Layout Components (Navbar, Footer)
├── Auth Components (Login, Register, ProtectedRoute)
├── Dashboard Components (Stats, Quick Actions)
├── Club Components (ClubList, ClubDetail, ClubCard)
├── Event Components (EventList, EventDetail, EventForm)
└── Common Components (Button, Input, Card, Badge)
```

### 2. Backend Architecture

#### Technology Stack
- **Node.js**: JavaScript runtime
- **Express.js**: Web application framework
- **MongoDB**: NoSQL database
- **Mongoose**: ODM for MongoDB
- **JWT**: Token-based authentication
- **bcryptjs**: Password hashing

#### Architectural Pattern
**MVC (Model-View-Controller)** adapted for API:
- **Models**: Data structure and business logic
- **Controllers**: Request handling and response
- **Routes**: API endpoint definitions
- **Middleware**: Cross-cutting concerns (auth, validation, error handling)

#### Middleware Stack
```
Request Flow:
1. CORS Middleware → Allow cross-origin requests
2. Rate Limiter → Prevent API abuse
3. Body Parser → Parse JSON/URL encoded data
4. JWT Authentication → Verify user token
5. Authorization → Check user role/permissions
6. Validation → Validate request data
7. Controller → Business logic execution
8. Error Handler → Catch and format errors
```

### 3. Database Design

#### MongoDB Collections

**users**
```javascript
{
  _id: ObjectId,
  firstName: String,
  lastName: String,
  email: String (unique, indexed),
  password: String (hashed),
  role: String (enum),
  clubs: [ObjectId],
  phone: String,
  studentId: String,
  department: String,
  year: Number,
  isActive: Boolean,
  timestamps: true
}
```

**clubs**
```javascript
{
  _id: ObjectId,
  name: String (unique),
  description: String,
  category: String (enum),
  organizers: [ObjectId],
  members: [ObjectId],
  contactEmail: String,
  logo: String,
  socialLinks: Object,
  isActive: Boolean,
  timestamps: true
}
```

**events**
```javascript
{
  _id: ObjectId,
  title: String,
  description: String,
  club: ObjectId (ref: Club),
  organizer: ObjectId (ref: User),
  eventDate: Date,
  eventTime: String,
  location: String,
  capacity: Number,
  registeredMembers: [ObjectId],
  category: String (enum),
  status: String (enum),
  tags: [String],
  timestamps: true
}
```

#### Relationships
- **One-to-Many**: User → Clubs (user can join many clubs)
- **Many-to-Many**: Events → Users (through EventRegistration)
- **One-to-Many**: Club → Events
- **One-to-Many**: Club → Announcements

### 4. Authentication & Authorization Flow

```
1. User Registration/Login
   ↓
2. Server validates credentials
   ↓
3. Password hashed with bcrypt (if registration)
   ↓
4. JWT token generated (with user ID and role)
   ↓
5. Token sent to client
   ↓
6. Client stores token (localStorage)
   ↓
7. Client includes token in Authorization header
   ↓
8. Server verifies token on protected routes
   ↓
9. Server checks role-based permissions
   ↓
10. Grant or deny access
```

### 5. Email Notification System

```
Event Flow:
1. Event/Announcement created
   ↓
2. Trigger email service
   ↓
3. Fetch recipient list (club members)
   ↓
4. Generate HTML email template
   ↓
5. Send via Nodemailer + SMTP
   ↓
6. Log success/failure (non-blocking)
```

### 6. Security Measures

#### Authentication
- JWT tokens with expiration
- Secure password hashing (bcrypt, 10 salt rounds)
- Token verification on protected routes

#### Authorization
- Role-based access control (Admin, Organizer, Member)
- Resource ownership verification
- Route protection middleware

#### Input Validation
- Express Validator for request data
- Mongoose schema validation
- Sanitization of user inputs

#### API Security
- Rate limiting (100 requests/15 minutes)
- CORS configuration
- Error message sanitization
- MongoDB injection prevention

### 7. Data Flow Examples

#### Event Registration Flow
```
1. User clicks "Register" on Event Detail page
   ↓
2. Frontend sends POST /api/events/:id/register
   ↓
3. Backend verifies JWT token
   ↓
4. Controller checks:
   - User is authenticated
   - Event exists
   - Capacity available
   - Not already registered
   - Deadline not passed
   ↓
5. Create EventRegistration document
   ↓
6. Update Event.registeredMembers array
   ↓
7. Send confirmation email
   ↓
8. Return success response
   ↓
9. Frontend updates UI and shows toast
```

#### Club Creation Flow (Admin)
```
1. Admin fills club creation form
   ↓
2. Frontend validates input
   ↓
3. POST /api/clubs with data
   ↓
4. Backend verifies JWT and admin role
   ↓
5. Validate club data (name unique, etc.)
   ↓
6. Create Club document
   ↓
7. Update organizers' user documents
   ↓
8. Return created club
   ↓
9. Frontend navigates to club detail page
```

### 8. Scalability Considerations

#### Current Architecture
- **Monolithic**: Single backend server
- **Suitable for**: Small to medium deployments (100-1000 users)

#### Future Enhancements
- **Microservices**: Separate services for auth, events, notifications
- **Caching**: Redis for session management and frequent queries
- **Load Balancing**: Multiple backend instances
- **CDN**: Static asset delivery
- **Message Queue**: Asynchronous email processing
- **Database Sharding**: Horizontal scaling for large datasets

### 9. Deployment Architecture

```
Production Environment:

Frontend (Vercel/Netlify)
├── Static files served via CDN
├── Environment variables for API URL
└── Automatic HTTPS

Backend (Render/Railway)
├── Node.js server
├── Environment variables
├── Auto-scaling (if supported)
└── HTTPS endpoint

Database (MongoDB Atlas)
├── Cloud-hosted cluster
├── Automatic backups
├── Replica sets for high availability
└── Connection string with auth

Email Service (SMTP Provider)
├── SendGrid / Gmail / AWS SES
└── API key or SMTP credentials
```

### 10. Error Handling Strategy

```
Error Types:
1. Validation Errors → 400 Bad Request
2. Authentication Errors → 401 Unauthorized
3. Authorization Errors → 403 Forbidden
4. Not Found Errors → 404 Not Found
5. Server Errors → 500 Internal Server Error

Error Response Format:
{
  "message": "User-friendly message",
  "errors": [...], // Optional validation details
  "error": {...}   // Optional stack trace (dev only)
}
```

### 11. Performance Optimizations

#### Frontend
- Code splitting with React.lazy()
- Image optimization
- Debounced search inputs
- Pagination for large lists
- Memoization of expensive computations

#### Backend
- Database indexing (email, event date, etc.)
- Query optimization
- Connection pooling
- Caching strategies
- Pagination on API endpoints

#### Database
- Compound indexes for frequent queries
- Lean queries (exclude unnecessary fields)
- Aggregation pipelines for complex queries
- Text indexes for search functionality

---

## Technology Justification

### Why MongoDB?
- Flexible schema for evolving requirements
- Easy to work with in JavaScript ecosystem
- Good for document-based data (events, announcements)
- Built-in aggregation framework

### Why React?
- Component reusability
- Large ecosystem and community
- Virtual DOM for performance
- Easy state management

### Why Express?
- Minimalist and flexible
- Large middleware ecosystem
- Well-documented
- Industry standard

### Why JWT?
- Stateless authentication
- Scalable (no server-side sessions)
- Works well with SPAs
- Industry standard

---

This architecture provides a solid foundation for the Club Management System with room for growth and enhancements.
