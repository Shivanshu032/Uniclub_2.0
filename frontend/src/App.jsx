import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import { AuthProvider } from './context/AuthContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import Navbar from './components/Navbar';

// Pages
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Clubs from './pages/Clubs';
import ClubDetail from './pages/ClubDetail';
import Events from './pages/Events';
import EventDetail from './pages/EventDetail';
import MyRegistrations from './pages/MyRegistrations';
import Announcements from './pages/Announcements';
import Profile from './pages/Profile';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <Routes>
            {/* Public Routes - No Navbar */}
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            
            {/* Protected Routes - With Navbar */}
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <>
                    <Navbar />
                    <Dashboard />
                  </>
                </ProtectedRoute>
              }
            />
            
            <Route
              path="/clubs"
              element={
                <ProtectedRoute>
                  <>
                    <Navbar />
                    <Clubs />
                  </>
                </ProtectedRoute>
              }
            />
            
            <Route
              path="/clubs/:id"
              element={
                <ProtectedRoute>
                  <>
                    <Navbar />
                    <ClubDetail />
                  </>
                </ProtectedRoute>
              }
            />
            
            <Route
              path="/events"
              element={
                <ProtectedRoute>
                  <>
                    <Navbar />
                    <Events />
                  </>
                </ProtectedRoute>
              }
            />
            
            <Route
              path="/events/:id"
              element={
                <ProtectedRoute>
                  <>
                    <Navbar />
                    <EventDetail />
                  </>
                </ProtectedRoute>
              }
            />
            
            <Route
              path="/events/my-registrations"
              element={
                <ProtectedRoute>
                  <>
                    <Navbar />
                    <MyRegistrations />
                  </>
                </ProtectedRoute>
              }
            />
            
            <Route
              path="/announcements"
              element={
                <ProtectedRoute>
                  <>
                    <Navbar />
                    <Announcements />
                  </>
                </ProtectedRoute>
              }
            />
            
            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <>
                    <Navbar />
                    <Profile />
                  </>
                </ProtectedRoute>
              }
            />
            
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          
          <ToastContainer
            position="top-right"
            autoClose={3000}
            hideProgressBar={false}
            newestOnTop
            closeOnClick
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
          />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
