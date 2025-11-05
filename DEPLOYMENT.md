# Deployment Guide

Complete guide for deploying the UniClub Management System to production.

## Table of Contents
1. [Prerequisites](#prerequisites)
2. [Environment Setup](#environment-setup)
3. [Database Deployment](#database-deployment)
4. [Backend Deployment](#backend-deployment)
5. [Frontend Deployment](#frontend-deployment)
6. [Post-Deployment](#post-deployment)
7. [Troubleshooting](#troubleshooting)

---

## Prerequisites

### Required Accounts
- [ ] GitHub account (for code hosting)
- [ ] MongoDB Atlas account (database)
- [ ] Render/Railway account (backend hosting)
- [ ] Vercel/Netlify account (frontend hosting)
- [ ] Email provider (Gmail/SendGrid)

### Required Tools
- [ ] Node.js v16+ installed
- [ ] Git installed
- [ ] Code editor (VS Code recommended)

---

## Environment Setup

### 1. Prepare Your Code

1. **Initialize Git Repository** (if not already done):
```powershell
cd C:\Users\Asus\Desktop\UniClub2.0
git init
git add .
git commit -m "Initial commit"
```

2. **Create GitHub Repository**:
```powershell
# Create a new repository on GitHub, then:
git remote add origin https://github.com/yourusername/uniclub.git
git branch -M main
git push -u origin main
```

3. **Verify .gitignore Files**:
- Ensure `node_modules/`, `.env`, and build files are ignored
- Both `backend/.gitignore` and `frontend/.gitignore` should be present

---

## Database Deployment

### MongoDB Atlas Setup

1. **Create Account**:
   - Go to https://www.mongodb.com/cloud/atlas
   - Sign up for a free account

2. **Create Cluster**:
   - Click "Build a Cluster"
   - Select "Shared" (Free tier)
   - Choose cloud provider and region (closest to your users)
   - Click "Create Cluster" (takes 3-7 minutes)

3. **Configure Database Access**:
   - Go to "Database Access" in left sidebar
   - Click "Add New Database User"
   - Choose "Password" authentication
   - Username: `clubadmin`
   - Password: Generate a secure password (save it!)
   - Database User Privileges: "Read and write to any database"
   - Click "Add User"

4. **Configure Network Access**:
   - Go to "Network Access"
   - Click "Add IP Address"
   - Click "Allow Access from Anywhere" (0.0.0.0/0)
   - Or add specific IPs if you know your deployment IPs
   - Click "Confirm"

5. **Get Connection String**:
   - Go to "Clusters" tab
   - Click "Connect" on your cluster
   - Choose "Connect your application"
   - Copy the connection string
   - Replace `<password>` with your database password
   - Replace `<dbname>` with `club-management`
   
   Example:
   ```
   mongodb+srv://clubadmin:<password>@cluster0.xxxxx.mongodb.net/club-management?retryWrites=true&w=majority
   ```

6. **Seed Initial Data** (Optional):
   ```powershell
   # Update backend/.env with MongoDB Atlas URL
   cd backend
   npm run seed
   ```

---

## Backend Deployment

### Option 1: Deploy to Render

1. **Create Account**:
   - Go to https://render.com
   - Sign up with GitHub

2. **Create Web Service**:
   - Click "New +" → "Web Service"
   - Connect your GitHub repository
   - Configure:
     - **Name**: `uniclub-backend`
     - **Environment**: `Node`
     - **Build Command**: `npm install`
     - **Start Command**: `npm start`
     - **Instance Type**: Free

3. **Set Environment Variables**:
   Click "Environment" tab and add:
   ```
   PORT=5000
   MONGODB_URI=mongodb+srv://clubadmin:<password>@cluster0.xxxxx.mongodb.net/club-management
   JWT_SECRET=your_very_secure_random_string_here_123456789
   JWT_EXPIRE=7d
   NODE_ENV=production
   EMAIL_HOST=smtp.gmail.com
   EMAIL_PORT=587
   EMAIL_USER=your.email@gmail.com
   EMAIL_PASSWORD=your_app_specific_password
   EMAIL_FROM=noreply@uniclub.com
   CLIENT_URL=https://your-frontend-url.vercel.app
   ```

4. **Deploy**:
   - Click "Create Web Service"
   - Wait for deployment (5-10 minutes)
   - Note your backend URL: `https://uniclub-backend.onrender.com`

### Option 2: Deploy to Railway

1. **Create Account**:
   - Go to https://railway.app
   - Sign up with GitHub

2. **Create Project**:
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Choose your repository
   - Select `backend` directory

3. **Configure**:
   - Click on your service
   - Go to "Variables" tab
   - Add all environment variables (same as Render above)

4. **Deploy**:
   - Railway auto-deploys on push
   - Get your URL from "Settings" → "Domains"

### Email Configuration (Gmail)

1. **Enable 2-Factor Authentication**:
   - Go to Google Account settings
   - Security → 2-Step Verification

2. **Generate App Password**:
   - Security → App passwords
   - Select app: Mail
   - Select device: Other (Custom name)
   - Click "Generate"
   - Copy the 16-character password
   - Use this as `EMAIL_PASSWORD`

---

## Frontend Deployment

### Option 1: Deploy to Vercel

1. **Create Account**:
   - Go to https://vercel.com
   - Sign up with GitHub

2. **Import Project**:
   - Click "Add New..." → "Project"
   - Import your GitHub repository
   - Select repository

3. **Configure Project**:
   - **Framework Preset**: Vite
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`

4. **Set Environment Variable**:
   - Click "Environment Variables"
   - Add:
     ```
     VITE_API_URL=https://uniclub-backend.onrender.com/api
     ```

5. **Deploy**:
   - Click "Deploy"
   - Wait for deployment (2-5 minutes)
   - Get your URL: `https://uniclub.vercel.app`

6. **Update Backend CORS**:
   - Go back to your backend environment variables
   - Update `CLIENT_URL` to your Vercel URL

### Option 2: Deploy to Netlify

1. **Create Account**:
   - Go to https://netlify.com
   - Sign up with GitHub

2. **Deploy Site**:
   - Click "Add new site" → "Import an existing project"
   - Choose GitHub
   - Select repository

3. **Configure Build**:
   - **Base directory**: `frontend`
   - **Build command**: `npm run build`
   - **Publish directory**: `frontend/dist`

4. **Set Environment Variables**:
   - Site settings → Environment variables
   - Add:
     ```
     VITE_API_URL=https://uniclub-backend.onrender.com/api
     ```

5. **Deploy**:
   - Click "Deploy site"
   - Get your URL and update backend `CLIENT_URL`

---

## Post-Deployment

### 1. Test Your Deployment

1. **Visit Frontend URL**:
   - Open your Vercel/Netlify URL
   - Check if site loads

2. **Test Registration**:
   - Register a new account
   - Verify email sent (check spam folder)

3. **Test Login**:
   - Login with demo accounts
   - Navigate through pages

4. **Test Core Features**:
   - Browse clubs
   - View events
   - Register for an event
   - Check announcements

### 2. Monitor Logs

**Render**:
- Go to your service
- Click "Logs" tab
- Monitor for errors

**Vercel**:
- Go to project
- Click "Deployments"
- View logs for any deployment

### 3. Set Up Custom Domain (Optional)

**Vercel**:
1. Go to project Settings → Domains
2. Add your custom domain
3. Update DNS records as instructed

**Render**:
1. Go to service Settings
2. Add custom domain
3. Configure DNS

### 4. Enable Monitoring

**Render**:
- Auto-monitoring included
- View metrics in dashboard

**Vercel**:
- Analytics included in Pro plan
- Or integrate with external tools

### 5. Set Up Continuous Deployment

Both Vercel and Render auto-deploy on:
- Push to `main` branch
- Pull request merges

Configure branch protection on GitHub for safety.

---

## Troubleshooting

### Common Issues

#### Issue: "Cannot GET /" on backend

**Solution**:
```javascript
// Add this to backend/server.js
app.get('/', (req, res) => {
  res.json({ message: 'UniClub API is running' });
});
```

#### Issue: CORS errors in browser

**Solution**:
- Verify `CLIENT_URL` in backend matches exact frontend URL
- Ensure CORS middleware is properly configured
- Check for trailing slashes in URLs

#### Issue: Database connection fails

**Solution**:
- Verify MongoDB Atlas IP whitelist includes 0.0.0.0/0
- Check connection string is correct
- Ensure password doesn't contain special characters (URL encode if needed)

#### Issue: Email not sending

**Solution**:
- Verify Gmail app password is correct
- Check if 2FA is enabled on Gmail
- Try a different email provider (SendGrid, etc.)
- Check email in spam folder

#### Issue: Frontend shows "Network Error"

**Solution**:
- Verify `VITE_API_URL` is set correctly
- Check backend is running and accessible
- Verify CORS is configured properly
- Check browser console for exact error

#### Issue: Build fails on Vercel/Netlify

**Solution**:
```powershell
# Test build locally first
cd frontend
npm run build

# If successful, commit and push
git add .
git commit -m "Fix build issues"
git push
```

#### Issue: Environment variables not working

**Solution**:
- Redeploy after adding environment variables
- Variables in Vite must start with `VITE_`
- Restart local dev server after changing `.env`

---

## Performance Optimization

### Backend

1. **Enable Compression**:
```javascript
const compression = require('compression');
app.use(compression());
```

2. **Add Database Indexes** (already included in models)

3. **Implement Caching**:
```javascript
// For frequently accessed data
const NodeCache = require('node-cache');
const cache = new NodeCache({ stdTTL: 600 });
```

### Frontend

1. **Enable Production Build**:
```powershell
npm run build
```

2. **Lazy Load Routes**:
```javascript
const Events = lazy(() => import('./pages/Events'));
```

3. **Optimize Images**:
- Use WebP format
- Compress images
- Use CDN for assets

---

## Security Checklist

- [ ] Change all default passwords
- [ ] Use strong JWT secret (32+ characters)
- [ ] Enable HTTPS (automatic on Vercel/Render)
- [ ] Set secure CORS origins
- [ ] Validate all user inputs
- [ ] Keep dependencies updated
- [ ] Enable rate limiting
- [ ] Use environment variables for secrets
- [ ] Enable MongoDB authentication
- [ ] Regular database backups

---

## Backup Strategy

### Database Backup (MongoDB Atlas)

1. **Enable Cloud Backups**:
   - Go to Cluster
   - Backup tab
   - Enable Cloud Provider Snapshots (M10+)

2. **Manual Export**:
```powershell
# Export entire database
mongodump --uri="mongodb+srv://..." --out=./backup

# Restore
mongorestore --uri="mongodb+srv://..." ./backup
```

### Code Backup

- Always push to GitHub
- Tag releases
- Keep production branch protected

---

## Scaling Considerations

### When to Upgrade

- **Free Tier Limits Reached**:
  - Render: 750 hours/month
  - Vercel: 100GB bandwidth
  - MongoDB Atlas: 512MB storage

- **Performance Issues**:
  - Slow response times
  - High latency
  - Frequent downtime

### Upgrade Path

1. **Database**: M10 cluster ($0.08/hour)
2. **Backend**: Paid Render plan ($7/month)
3. **Frontend**: Vercel Pro ($20/month)
4. **CDN**: Cloudflare (free)
5. **Monitoring**: Sentry, DataDog

---

## Maintenance

### Regular Tasks

- **Weekly**:
  - Check error logs
  - Monitor performance
  - Review user feedback

- **Monthly**:
  - Update dependencies
  - Review database size
  - Check backup integrity

- **Quarterly**:
  - Security audit
  - Performance optimization
  - Feature updates

---

## Support & Resources

### Documentation
- MongoDB Atlas: https://docs.atlas.mongodb.com
- Render: https://render.com/docs
- Vercel: https://vercel.com/docs
- Node.js: https://nodejs.org/docs

### Community
- Stack Overflow
- GitHub Issues
- Discord/Slack communities

---

**Congratulations! Your UniClub Management System is now deployed! 🎉**
