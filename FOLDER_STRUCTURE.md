# Complete Folder Structure

```
UniClub2.0/
│
├── backend/                                    # Backend Node.js Application
│   ├── config/
│   │   └── db.js                              # MongoDB connection configuration
│   │
│   ├── controllers/                           # Request handlers / Business logic
│   │   ├── announcementController.js         # Announcement CRUD operations
│   │   ├── authController.js                 # Authentication (login, register, profile)
│   │   ├── clubController.js                 # Club management operations
│   │   └── eventController.js                # Event management & registration
│   │
│   ├── middleware/                            # Custom Express middleware
│   │   ├── auth.js                           # JWT authentication & authorization
│   │   ├── errorHandler.js                   # Centralized error handling
│   │   └── validate.js                       # Request validation helper
│   │
│   ├── models/                                # Mongoose schemas / Data models
│   │   ├── Announcement.js                   # Announcement schema
│   │   ├── Club.js                           # Club schema
│   │   ├── Event.js                          # Event schema
│   │   ├── EventRegistration.js              # Event registration tracking
│   │   └── User.js                           # User schema
│   │
│   ├── routes/                                # API route definitions
│   │   ├── announcementRoutes.js            # /api/announcements endpoints
│   │   ├── authRoutes.js                    # /api/auth endpoints
│   │   ├── clubRoutes.js                    # /api/clubs endpoints
│   │   ├── eventRoutes.js                   # /api/events endpoints
│   │   └── userRoutes.js                    # /api/users endpoints (admin)
│   │
│   ├── scripts/
│   │   └── seed.js                          # Database seeding with sample data
│   │
│   ├── utils/
│   │   └── email.js                         # Email service (Nodemailer)
│   │
│   ├── .env.example                         # Environment variables template
│   ├── .gitignore                           # Git ignore rules
│   ├── package.json                         # Backend dependencies
│   └── server.js                            # Main server entry point
│
├── frontend/                                 # React Frontend Application
│   ├── public/                              # Static files
│   │
│   ├── src/
│   │   ├── components/                      # Reusable React components
│   │   │   ├── Navbar.jsx                  # Navigation bar component
│   │   │   └── ProtectedRoute.jsx          # Route protection wrapper
│   │   │
│   │   ├── context/                        # React Context providers
│   │   │   └── AuthContext.jsx            # Authentication state management
│   │   │
│   │   ├── pages/                          # Page components
│   │   │   ├── Announcements.jsx          # Announcements feed page
│   │   │   ├── Clubs.jsx                  # Clubs listing page
│   │   │   ├── Dashboard.jsx              # Main dashboard page
│   │   │   ├── EventDetail.jsx            # Single event detail page
│   │   │   ├── Events.jsx                 # Events listing page
│   │   │   ├── Login.jsx                  # Login page
│   │   │   └── Register.jsx               # Registration page
│   │   │
│   │   ├── utils/
│   │   │   └── api.js                     # Axios configuration & interceptors
│   │   │
│   │   ├── App.jsx                        # Main app component with routing
│   │   ├── index.css                      # Global styles (Tailwind)
│   │   └── main.jsx                       # React entry point
│   │
│   ├── .env.example                       # Frontend environment template
│   ├── .gitignore                         # Git ignore rules
│   ├── index.html                         # HTML entry point
│   ├── package.json                       # Frontend dependencies
│   ├── postcss.config.js                  # PostCSS configuration
│   ├── tailwind.config.js                 # Tailwind CSS configuration
│   └── vite.config.js                     # Vite build configuration
│
├── Documentation/                          # Project Documentation
│   ├── README.md                          # Main documentation
│   ├── API_DOCUMENTATION.md               # API endpoints reference
│   ├── ARCHITECTURE.md                    # System architecture details
│   ├── DEPLOYMENT.md                      # Deployment guide
│   ├── ER_DIAGRAM.md                      # Database schema documentation
│   ├── PROJECT_SUMMARY.md                 # Project overview
│   └── QUICKSTART.md                      # Quick start guide
│
└── FOLDER_STRUCTURE.md                    # This file

```

## File Count by Type

### Backend
- **Configuration**: 1 file
- **Controllers**: 4 files
- **Middleware**: 3 files
- **Models**: 5 files
- **Routes**: 5 files
- **Scripts**: 1 file
- **Utils**: 1 file
- **Config Files**: 3 files (.env.example, .gitignore, package.json, server.js)
- **Total**: ~23 files

### Frontend
- **Components**: 2 files
- **Context**: 1 file
- **Pages**: 7 files
- **Utils**: 1 file
- **Config Files**: 7 files
- **Total**: ~18 files

### Documentation
- **Total**: 7 files

## Description of Key Directories

### Backend Directories

#### `/config`
Database configuration and connection setup. Contains MongoDB connection logic using Mongoose.

#### `/controllers`
Business logic for handling API requests. Each controller manages a specific resource (auth, clubs, events, announcements).

#### `/middleware`
Custom Express middleware for cross-cutting concerns:
- Authentication verification
- Authorization checks
- Error handling
- Input validation

#### `/models`
Mongoose schemas defining data structure:
- User model with authentication fields
- Club model with members and organizers
- Event model with registration tracking
- Announcement model with priorities
- EventRegistration junction table

#### `/routes`
API endpoint definitions:
- RESTful route definitions
- Middleware attachment
- Route grouping by resource

#### `/scripts`
Utility scripts:
- Database seeding for development
- Data migration scripts (future)

#### `/utils`
Helper functions and utilities:
- Email service with templates
- Common utilities (future)

### Frontend Directories

#### `/components`
Reusable React components:
- Navigation component
- Route protection HOC
- Common UI elements (future)

#### `/context`
React Context for global state:
- Authentication context
- User state management
- Auth methods (login, logout)

#### `/pages`
Full page components:
- Authentication pages (Login, Register)
- Main application pages (Dashboard, Clubs, Events)
- Detail pages (EventDetail)

#### `/utils`
Frontend utilities:
- Axios instance with interceptors
- API helper functions
- Common utilities

## Configuration Files

### Backend Config Files
- **server.js**: Main entry point, Express setup, middleware configuration
- **package.json**: Dependencies, scripts, metadata
- **.env.example**: Environment variable template
- **.gitignore**: Files to exclude from Git

### Frontend Config Files
- **index.html**: HTML entry point
- **main.jsx**: React app entry point
- **App.jsx**: Main app component with routing
- **vite.config.js**: Vite build configuration
- **tailwind.config.js**: Tailwind CSS customization
- **postcss.config.js**: PostCSS plugins
- **package.json**: Dependencies and scripts
- **.env.example**: Environment variables template
- **.gitignore**: Files to exclude from Git

## Import/Export Patterns

### Backend
```javascript
// Model exports
module.exports = mongoose.model('ModelName', schema);

// Controller exports
module.exports = { functionName1, functionName2 };

// Route exports
module.exports = router;
```

### Frontend
```javascript
// Component exports
export default ComponentName;

// Named exports
export { function1, function2 };

// Context exports
export const useAuth = () => useContext(AuthContext);
export const AuthProvider = ({ children }) => { ... };
```

## Naming Conventions

### Backend
- **Controllers**: `*Controller.js` (camelCase)
- **Models**: `*.js` (PascalCase)
- **Routes**: `*Routes.js` (camelCase)
- **Functions**: camelCase
- **Constants**: UPPER_SNAKE_CASE

### Frontend
- **Components**: `*.jsx` (PascalCase)
- **Pages**: `*.jsx` (PascalCase)
- **Utils**: `*.js` (camelCase)
- **Functions**: camelCase
- **Constants**: UPPER_SNAKE_CASE

## Code Organization Principles

1. **Separation of Concerns**: Each file has a single responsibility
2. **Modularity**: Code is organized into reusable modules
3. **Consistency**: Similar files follow the same structure
4. **Scalability**: Easy to add new features
5. **Maintainability**: Clear organization for easy updates

## Future Directory Additions

Planned directories for future enhancements:

```
backend/
├── tests/                    # Test files
│   ├── unit/
│   ├── integration/
│   └── e2e/
├── validators/               # Custom validation rules
├── helpers/                  # Helper functions
└── services/                 # Business services

frontend/
├── hooks/                    # Custom React hooks
├── services/                 # API services
├── constants/                # App constants
├── types/                    # TypeScript types (if migrating)
└── tests/                    # Frontend tests
```

## Dependencies Overview

### Backend Dependencies
- **Production**: express, mongoose, bcryptjs, jsonwebtoken, cors, dotenv, nodemailer, express-validator, express-rate-limit
- **Development**: nodemon

### Frontend Dependencies
- **Production**: react, react-dom, react-router-dom, axios, react-toastify, react-icons, date-fns, @headlessui/react, @heroicons/react
- **Development**: vite, @vitejs/plugin-react, tailwindcss, postcss, autoprefixer

---

This structure provides a clean, organized foundation for the Club Management System with room for future growth and enhancements.
