# UniClub - Club Management System

A comprehensive full-stack web application for managing university clubs, events, members, and announcements with role-based access control.

## 🎯 Features

### User Interface
- **🎨 Modern Landing Page**: Beautiful hero section with smooth animations and engaging visuals
- **📱 Responsive Design**: Mobile-friendly UI that works seamlessly on all devices
- **✨ Smooth Animations**: Fade-in, slide, float, and bounce effects for enhanced UX
- **🎭 Role-Based Dashboards**: Personalized views for Admin, Organizer, and Member roles

### Core Functionality
- **User Authentication**: JWT-based authentication with password hashing
- **Role-Based Access Control**: Admin, Organizer, and Member roles
- **Club Management**: Create, update, and manage multiple clubs
- **Event Management**: Create events, manage registrations, and send notifications
- **Announcements**: Post and manage club announcements
- **Email Notifications**: Automated emails for events and announcements
- **Member Management**: User profiles with pagination and search

### User Roles
- **Admin**: Full system control, manage all clubs, events, and users
- **Organizer**: Manage assigned clubs, create events, and post announcements
- **Member**: Join clubs, register for events, view announcements

## 🛠️ Tech Stack

### Frontend
- **React 18**: Modern UI library
- **Vite**: Fast build tool
- **Tailwind CSS**: Utility-first CSS framework
- **React Router**: Client-side routing
- **Axios**: HTTP client
- **React Toastify**: Toast notifications
- **Heroicons**: Beautiful SVG icons
- **date-fns**: Date formatting

### Backend
- **Node.js**: Runtime environment
- **Express.js**: Web framework
- **MongoDB**: NoSQL database
- **Mongoose**: ODM for MongoDB
- **JWT**: Authentication tokens
- **bcryptjs**: Password hashing
- **Nodemailer**: Email service
- **Express Validator**: Input validation
- **Express Rate Limit**: API rate limiting

## 📁 Project Structure

```
UniClub2.0/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── clubController.js
│   │   ├── eventController.js
│   │   └── announcementController.js
│   ├── middleware/
│   │   ├── auth.js
│   │   ├── errorHandler.js
│   │   └── validate.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Club.js
│   │   ├── Event.js
│   │   ├── Announcement.js
│   │   └── EventRegistration.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── clubRoutes.js
│   │   ├── eventRoutes.js
│   │   ├── announcementRoutes.js
│   │   └── userRoutes.js
│   ├── scripts/
│   │   └── seed.js
│   ├── utils/
│   │   └── email.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
└── frontend/
    ├── public/
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.jsx
    │   │   └── ProtectedRoute.jsx
    │   ├── context/
    │   │   └── AuthContext.jsx
    │   ├── pages/
    │   │   ├── Login.jsx
    │   │   ├── Register.jsx
    │   │   ├── Dashboard.jsx
    │   │   ├── Clubs.jsx
    │   │   ├── Events.jsx
    │   │   ├── EventDetail.jsx
    │   │   └── Announcements.jsx
    │   ├── utils/
    │   │   └── api.js
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── .env.example
    ├── index.html
    ├── package.json
    ├── tailwind.config.js
    ├── vite.config.js
    └── postcss.config.js
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (v5 or higher)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```powershell
cd backend
```

2. Install dependencies:
```powershell
npm install
```

3. Create environment file:
```powershell
copy .env.example .env
```

4. Configure your `.env` file:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/club-management
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRE=7d
NODE_ENV=development

# Email Configuration (Gmail example)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_app_specific_password
EMAIL_FROM=noreply@clubmanagement.com

# Frontend URL
CLIENT_URL=http://localhost:3000
```

5. Start MongoDB (if not running):
```powershell
mongod
```

6. Seed the database with sample data:
```powershell
npm run seed
```

7. Start the backend server:
```powershell
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Open a new terminal and navigate to the frontend directory:
```powershell
cd frontend
```

2. Install dependencies:
```powershell
npm install
```

3. Create environment file:
```powershell
copy .env.example .env
```

4. Configure your `.env` file:
```env
VITE_API_URL=http://localhost:5000/api
```

5. Start the development server:
```powershell
npm run dev
```

The frontend will run on `http://localhost:3000`

## 👤 Demo Accounts

After seeding the database, you can use these accounts:

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@university.edu | password123 |
| Organizer | john.smith@university.edu | password123 |
| Organizer | sarah.johnson@university.edu | password123 |
| Member | mike.brown@university.edu | password123 |
| Member | emily.davis@university.edu | password123 |

## 📚 API Documentation

### Authentication Endpoints

#### Register User
```
POST /api/auth/register
Body: {
  firstName, lastName, email, password, phone, studentId, department, year
}
```

#### Login
```
POST /api/auth/login
Body: { email, password }
```

#### Get Current User
```
GET /api/auth/me
Headers: { Authorization: Bearer <token> }
```

### Club Endpoints

#### Get All Clubs
```
GET /api/clubs?category=Technical&search=tech
```

#### Get Club by ID
```
GET /api/clubs/:id
```

#### Create Club (Admin only)
```
POST /api/clubs
Headers: { Authorization: Bearer <token> }
Body: { name, description, category, organizers, contactEmail }
```

#### Join Club
```
POST /api/clubs/:id/join
Headers: { Authorization: Bearer <token> }
```

### Event Endpoints

#### Get All Events
```
GET /api/events?status=upcoming&category=Workshop&page=1&limit=10
```

#### Get Event by ID
```
GET /api/events/:id
```

#### Create Event (Admin/Organizer)
```
POST /api/events
Headers: { Authorization: Bearer <token> }
Body: {
  title, description, club, eventDate, eventTime, location, capacity
}
```

#### Register for Event
```
POST /api/events/:id/register
Headers: { Authorization: Bearer <token> }
```

### Announcement Endpoints

#### Get All Announcements
```
GET /api/announcements?priority=high&type=event
```

#### Create Announcement (Admin/Organizer)
```
POST /api/announcements
Headers: { Authorization: Bearer <token> }
Body: { title, content, club, priority, type }
```

### User Management Endpoints (Admin only)

#### Get All Users
```
GET /api/users?page=1&limit=10&role=member&search=john
Headers: { Authorization: Bearer <token> }
```

#### Update User Role
```
PUT /api/users/:id/role
Headers: { Authorization: Bearer <token> }
Body: { role: 'organizer' }
```

## 🗄️ Database Schema

### User Model
- firstName, lastName, email, password (hashed)
- role: admin | organizer | member
- phone, studentId, department, year
- clubs: [Club references]
- profileImage, isActive

### Club Model
- name, description, category
- logo, organizers, members
- contactEmail, socialLinks
- isActive, foundedDate

### Event Model
- title, description, club, organizer
- eventDate, eventTime, location
- capacity, registrationDeadline
- status: upcoming | ongoing | completed | cancelled
- registeredMembers, category, tags

### Announcement Model
- title, content, club, author
- priority: low | medium | high | urgent
- type: general | event | meeting | important | reminder
- targetAudience, expiryDate, isActive

### EventRegistration Model
- event, user
- status: registered | attended | cancelled | waitlist
- registrationDate, notes

## 🔒 Security Features

- **JWT Authentication**: Secure token-based authentication
- **Password Hashing**: bcrypt with salt rounds
- **Input Validation**: Express validator for all inputs
- **Rate Limiting**: Prevents API abuse
- **CORS**: Configured for frontend-backend communication
- **Error Handling**: Centralized error handling middleware
- **Role-Based Access**: Protected routes by user role

## 📧 Email Notifications

Automated emails are sent for:
- New event creation (to all club members)
- Event registration confirmation
- Event reminders
- New announcements (based on priority)

Configure your email service in the `.env` file. For Gmail:
1. Enable 2-factor authentication
2. Generate an app-specific password
3. Use that password in EMAIL_PASSWORD

## 🚢 Deployment

### Backend Deployment (Render/Railway)

1. Create a new web service
2. Connect your GitHub repository
3. Set environment variables
4. Deploy command: `npm start`

### Frontend Deployment (Vercel/Netlify)

1. Create a new project
2. Connect your GitHub repository
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Set environment variable: `VITE_API_URL`

### Database Deployment (MongoDB Atlas)

1. Create a free cluster at mongodb.com/cloud/atlas
2. Get connection string
3. Update MONGODB_URI in backend environment

## 🧪 Testing

### Test the API with curl or Postman:

```powershell
# Register a user
curl -X POST http://localhost:5000/api/auth/register -H "Content-Type: application/json" -d "{\"firstName\":\"Test\",\"lastName\":\"User\",\"email\":\"test@test.com\",\"password\":\"password123\"}"

# Login
curl -X POST http://localhost:5000/api/auth/login -H "Content-Type: application/json" -d "{\"email\":\"admin@university.edu\",\"password\":\"password123\"}"
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a pull request

## 📝 License

This project is licensed under the ISC License.

## 👥 Support

For support, email support@uniclub.com or open an issue in the repository.

## 🎯 Future Enhancements

- [ ] File upload for event images and club logos
- [ ] Real-time notifications using WebSockets
- [ ] Calendar view for events
- [ ] Event attendance tracking with QR codes
- [ ] Analytics dashboard
- [ ] Mobile app (React Native)
- [ ] Social features (comments, likes)
- [ ] Advanced search with Elasticsearch

## 🙏 Acknowledgments

- Built with modern web technologies
- Inspired by university club management needs
- Community-driven development

---

**Made with ❤️ for University Clubs**
