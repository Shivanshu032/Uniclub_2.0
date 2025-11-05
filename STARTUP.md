# 🚀 Startup Instructions

## ✅ Setup Complete!

All dependencies have been installed and environment files have been created.

## 📋 Next Steps

### 1. Configure Backend Environment

Open `backend\.env` and update the following if needed:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/club-management
JWT_SECRET=supersecretkey12345changethisinproduction
JWT_EXPIRE=7d
NODE_ENV=development

# Email Configuration (Optional - can skip for now)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your.email@gmail.com
EMAIL_PASSWORD=your_app_password
EMAIL_FROM=noreply@clubmanagement.com

CLIENT_URL=http://localhost:3000
```

**Note**: The default values will work fine for local development!

### 2. Start MongoDB

Make sure MongoDB is running on your system:

**Option 1 - Windows Service** (if installed as service):
```powershell
# Check if running
Get-Service MongoDB

# Start if not running
Start-Service MongoDB
```

**Option 2 - MongoDB Compass**:
- Open MongoDB Compass
- Click "Connect" to localhost

**Option 3 - Command Line**:
```powershell
mongod
```

### 3. Seed the Database

Open PowerShell in the backend folder and run:

```powershell
cd C:\Users\Asus\Desktop\UniClub2.0\backend
npm run seed
```

You should see:
```
MongoDB Connected: localhost
Cleared existing data...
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

### 4. Start the Backend Server

In PowerShell (Terminal 1):

```powershell
cd C:\Users\Asus\Desktop\UniClub2.0\backend
npm run dev
```

You should see:
```
Server running in development mode on port 5000
MongoDB Connected: localhost
```

✅ Backend is now running on http://localhost:5000

### 5. Start the Frontend Server

Open a NEW PowerShell terminal (Terminal 2):

```powershell
cd C:\Users\Asus\Desktop\UniClub2.0\frontend
npm run dev
```

You should see:
```
  VITE v5.x.x  ready in xxx ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: use --host to expose
```

✅ Frontend is now running on http://localhost:3000

### 6. Open the Application

Open your web browser and navigate to:
```
http://localhost:3000
```

## 🎭 Demo Accounts

Test the application with these accounts:

| Role | Email | Password |
|------|-------|----------|
| **Admin** | admin@university.edu | password123 |
| **Organizer** | john.smith@university.edu | password123 |
| **Member** | mike.brown@university.edu | password123 |

## 📱 What to Test

1. **Login** with any demo account
2. **Browse Clubs** - View and join clubs
3. **Browse Events** - Filter, search, and register for events
4. **View Announcements** - See important updates
5. **Dashboard** - Check your personalized dashboard
6. **Register** - Create a new account

## 🎯 Quick Commands Reference

### Backend Commands
```powershell
cd C:\Users\Asus\Desktop\UniClub2.0\backend

# Development mode (with auto-reload)
npm run dev

# Production mode
npm start

# Seed database
npm run seed
```

### Frontend Commands
```powershell
cd C:\Users\Asus\Desktop\UniClub2.0\frontend

# Development mode
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🐛 Troubleshooting

### MongoDB Connection Error
If you see `MongoNetworkError: connect ECONNREFUSED`:
1. Make sure MongoDB is running
2. Check if it's running: `Get-Service MongoDB`
3. Start it: `Start-Service MongoDB`
4. Or run: `mongod` in a separate terminal

### Port Already in Use
If port 5000 or 3000 is already in use:
```powershell
# Find process using the port
netstat -ano | findstr :5000

# Kill the process (replace PID)
taskkill /PID <PID> /F

# Or change port in .env file
```

### Dependencies Issues
```powershell
# Clear cache and reinstall
npm cache clean --force
Remove-Item -Recurse -Force node_modules
npm install
```

### Backend Not Responding
1. Check if server is running (look for "Server running..." message)
2. Verify MongoDB is connected
3. Check backend/.env configuration
4. Look for errors in terminal

### Frontend Can't Connect
1. Make sure backend is running on port 5000
2. Check VITE_API_URL in frontend/.env
3. Clear browser cache
4. Check browser console for errors

## 📚 Documentation

For more information, check:
- **README.md** - Complete documentation
- **QUICKSTART.md** - Detailed quick start guide
- **API_DOCUMENTATION.md** - API reference
- **ARCHITECTURE.md** - System architecture
- **DEPLOYMENT.md** - Production deployment

## ✨ Features Available

✅ **Modern Landing Page** - Attractive hero section with animations  
✅ User Authentication (Register/Login)  
✅ Role-Based Access (Admin/Organizer/Member)  
✅ Club Management  
✅ Event Management  
✅ Event Registration  
✅ Announcements  
✅ Search & Filters  
✅ Pagination  
✅ Email Notifications  
✅ Responsive Design (Mobile + Desktop)  

## 🎉 You're All Set!

Your Club Management System is ready to use. Enjoy exploring all the features!

---

**Need Help?**
- Check the troubleshooting section above
- Review documentation files
- Check terminal outputs for error messages
- Verify MongoDB is running
- Ensure both servers are running

**Happy Coding! 🚀**
