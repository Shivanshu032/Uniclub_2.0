# Quick Start Guide

Get the UniClub Management System up and running in 5 minutes!

## 🚀 Quick Installation

### Step 1: Install Dependencies

Open PowerShell and run:

```powershell
# Backend
cd C:\Users\Asus\Desktop\UniClub2.0\backend
npm install

# Frontend (open new terminal)
cd C:\Users\Asus\Desktop\UniClub2.0\frontend
npm install
```

### Step 2: Setup Environment Variables

**Backend**:
```powershell
cd C:\Users\Asus\Desktop\UniClub2.0\backend
copy .env.example .env
```

Edit `.env` file (use notepad or your editor):
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/club-management
JWT_SECRET=supersecretkey12345changethisinproduction
JWT_EXPIRE=7d
NODE_ENV=development

# Email (Gmail example - or skip for testing)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your.email@gmail.com
EMAIL_PASSWORD=your_app_password
EMAIL_FROM=noreply@clubmanagement.com

CLIENT_URL=http://localhost:3000
```

**Frontend**:
```powershell
cd C:\Users\Asus\Desktop\UniClub2.0\frontend
copy .env.example .env
```

The default values should work:
```env
VITE_API_URL=http://localhost:5000/api
```

### Step 3: Start MongoDB

Option 1 - Using MongoDB Compass:
- Open MongoDB Compass
- Click "Connect" (default: mongodb://localhost:27017)

Option 2 - Command Line:
```powershell
# If MongoDB is installed as service, it should already be running
# Or start manually:
mongod
```

### Step 4: Seed Database

```powershell
cd C:\Users\Asus\Desktop\UniClub2.0\backend
npm run seed
```

You'll see:
```
MongoDB Connected
Users created...
Clubs created...
Events created...
Announcements created...

=== SEED DATA SUMMARY ===
Admin: admin@university.edu / password123
Organizer 1: john.smith@university.edu / password123
Organizer 2: sarah.johnson@university.edu / password123
...
```

### Step 5: Start the Servers

**Terminal 1 - Backend**:
```powershell
cd C:\Users\Asus\Desktop\UniClub2.0\backend
npm run dev
```

You should see:
```
Server running in development mode on port 5000
MongoDB Connected: localhost
```

**Terminal 2 - Frontend**:
```powershell
cd C:\Users\Asus\Desktop\UniClub2.0\frontend
npm run dev
```

You should see:
```
  VITE v5.x.x  ready in xxx ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: use --host to expose
  ➜  press h + enter to show help
```

### Step 6: Open the Application

Open your browser and go to:
```
http://localhost:3000
```

## 🎭 Demo Accounts

Use these accounts to test different roles:

| Role | Email | Password | Features |
|------|-------|----------|----------|
| **Admin** | admin@university.edu | password123 | Full system control, manage clubs, users, all events |
| **Organizer** | john.smith@university.edu | password123 | Create events, post announcements for assigned clubs |
| **Organizer** | sarah.johnson@university.edu | password123 | Manage sports club events |
| **Member** | mike.brown@university.edu | password123 | Join clubs, register for events |
| **Member** | emily.davis@university.edu | password123 | Browse and register for events |

## 📱 Test the Application

### As Admin:
1. Login with admin@university.edu / password123
2. View all clubs and events
3. Check the dashboard stats
4. Navigate to different pages

### As Member:
1. Login with mike.brown@university.edu / password123
2. Browse available clubs
3. View upcoming events
4. Register for an event
5. Check announcements

### Create New Account:
1. Click "Register"
2. Fill in your details
3. Submit form
4. Login with new account

## 🛠️ Common Commands

### Backend

```powershell
cd backend

# Development mode with auto-reload
npm run dev

# Production mode
npm start

# Seed database
npm run seed
```

### Frontend

```powershell
cd frontend

# Development mode
npm run dev

# Production build
npm run build

# Preview production build
npm run preview
```

## 🐛 Troubleshooting

### MongoDB Connection Error

**Error**: `MongoNetworkError: connect ECONNREFUSED`

**Solution**:
1. Make sure MongoDB is running
2. Check if MongoDB service is started:
   ```powershell
   Get-Service MongoDB
   ```
3. Or start manually:
   ```powershell
   mongod
   ```

### Port Already in Use

**Error**: `EADDRINUSE: address already in use :::5000`

**Solution**:
```powershell
# Find process using port 5000
netstat -ano | findstr :5000

# Kill the process (replace PID with actual number)
taskkill /PID <PID> /F

# Or use different port in backend/.env
PORT=5001
```

### Frontend Can't Connect to Backend

**Error**: Network errors or 404 in browser console

**Solution**:
1. Verify backend is running on port 5000
2. Check `VITE_API_URL` in frontend/.env
3. Make sure no firewall is blocking
4. Check CORS settings in backend

### Email Not Sending

**Note**: Email functionality is optional for testing

**Solution**:
1. Emails are logged to console if sending fails
2. To enable:
   - Use Gmail with App Password
   - Or skip email testing (non-critical)

### Dependencies Install Failed

**Solution**:
```powershell
# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
Remove-Item -Recurse -Force node_modules
npm install
```

## 📊 What's Included

### Backend Features:
- ✅ User authentication (JWT)
- ✅ Role-based access control
- ✅ Club management
- ✅ Event management
- ✅ Announcement system
- ✅ Email notifications
- ✅ Search & filters
- ✅ Pagination
- ✅ Input validation
- ✅ Error handling

### Frontend Features:
- ✅ Modern responsive UI
- ✅ Login/Signup pages
- ✅ Role-based dashboards
- ✅ Club listing & details
- ✅ Event listing & registration
- ✅ Announcement feed
- ✅ Search & filters
- ✅ Toast notifications
- ✅ Protected routes
- ✅ Mobile-friendly design

### Sample Data Included:
- 1 Admin user
- 2 Organizer users
- 4 Member users
- 3 Clubs (Tech, Sports, Cultural)
- 5 Events (workshops, seminars, competitions)
- 4 Announcements

## 🎯 Next Steps

1. **Explore the Code**:
   - Backend: `backend/controllers/`, `backend/models/`
   - Frontend: `frontend/src/pages/`, `frontend/src/components/`

2. **Customize**:
   - Change colors in `frontend/tailwind.config.js`
   - Add new features
   - Modify existing functionality

3. **Deploy**:
   - Follow `DEPLOYMENT.md` for production deployment
   - Deploy to Render + Vercel
   - Use MongoDB Atlas for database

4. **Read Documentation**:
   - `README.md` - Full documentation
   - `API_DOCUMENTATION.md` - API endpoints
   - `ARCHITECTURE.md` - System architecture
   - `ER_DIAGRAM.md` - Database schema

## 📞 Need Help?

- Check the full `README.md` for detailed information
- Review `API_DOCUMENTATION.md` for API details
- See `DEPLOYMENT.md` for production setup
- Check browser console for frontend errors
- Check terminal for backend errors

## ✨ Features to Test

1. **Authentication**: Register → Login → Logout
2. **Clubs**: Browse → View Details → Join/Leave
3. **Events**: Browse → Filter → View Details → Register
4. **Announcements**: View by priority and type
5. **Dashboard**: See personalized content based on role
6. **Search**: Try searching events and clubs
7. **Pagination**: Navigate through member lists

---

**Happy Coding! 🚀**

If you encounter any issues, refer to the troubleshooting section or check the main README.md file.
