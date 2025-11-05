import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  UserGroupIcon, 
  CalendarIcon, 
  MegaphoneIcon,
  ChartBarIcon 
} from '@heroicons/react/24/outline';

const Dashboard = () => {
  const { user, isAdmin, isOrganizer } = useAuth();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Welcome back, {user?.firstName}!
        </h1>
        <p className="mt-2 text-gray-600">
          {isAdmin ? 'Admin Dashboard' : isOrganizer ? 'Organizer Dashboard' : 'Member Dashboard'}
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="card bg-gradient-to-br from-blue-500 to-blue-600 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100 text-sm">Total Clubs</p>
              <p className="text-3xl font-bold mt-2">
                {user?.clubs?.length || 0}
              </p>
            </div>
            <UserGroupIcon className="h-12 w-12 opacity-80" />
          </div>
        </div>

        <Link to="/events" className="card bg-gradient-to-br from-green-500 to-green-600 text-white hover:scale-105 transition-transform">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100 text-sm">Upcoming Events</p>
              <p className="text-3xl font-bold mt-2">View All</p>
            </div>
            <CalendarIcon className="h-12 w-12 opacity-80" />
          </div>
        </Link>

        <Link to="/announcements" className="card bg-gradient-to-br from-purple-500 to-purple-600 text-white hover:scale-105 transition-transform">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100 text-sm">Announcements</p>
              <p className="text-3xl font-bold mt-2">View All</p>
            </div>
            <MegaphoneIcon className="h-12 w-12 opacity-80" />
          </div>
        </Link>

        {isAdmin && (
          <Link to="/admin" className="card bg-gradient-to-br from-red-500 to-red-600 text-white hover:scale-105 transition-transform">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-red-100 text-sm">Admin Panel</p>
                <p className="text-3xl font-bold mt-2">Manage</p>
              </div>
              <ChartBarIcon className="h-12 w-12 opacity-80" />
            </div>
          </Link>
        )}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
          <div className="space-y-3">
            <Link to="/clubs" className="block p-4 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors">
              <h3 className="font-medium text-gray-900">Browse Clubs</h3>
              <p className="text-sm text-gray-600">Explore and join clubs</p>
            </Link>
            <Link to="/events" className="block p-4 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors">
              <h3 className="font-medium text-gray-900">View Events</h3>
              <p className="text-sm text-gray-600">Register for upcoming events</p>
            </Link>
            {isOrganizer && (
              <>
                <Link to="/events/create" className="block p-4 bg-primary-50 hover:bg-primary-100 rounded-lg transition-colors">
                  <h3 className="font-medium text-primary-900">Create Event</h3>
                  <p className="text-sm text-primary-700">Organize a new event</p>
                </Link>
                <Link to="/announcements/create" className="block p-4 bg-primary-50 hover:bg-primary-100 rounded-lg transition-colors">
                  <h3 className="font-medium text-primary-900">Post Announcement</h3>
                  <p className="text-sm text-primary-700">Share updates with members</p>
                </Link>
              </>
            )}
          </div>
        </div>

        <div className="card">
          <h2 className="text-xl font-semibold mb-4">Your Profile</h2>
          <div className="space-y-3">
            <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
              <div className="flex-shrink-0 h-12 w-12 bg-primary-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                {user?.firstName?.[0]}{user?.lastName?.[0]}
              </div>
              <div>
                <p className="font-medium text-gray-900">
                  {user?.firstName} {user?.lastName}
                </p>
                <p className="text-sm text-gray-600">{user?.email}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="p-3 bg-gray-50 rounded-lg">
                <p className="text-gray-600">Role</p>
                <p className="font-medium capitalize">{user?.role}</p>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg">
                <p className="text-gray-600">Department</p>
                <p className="font-medium">{user?.department || 'N/A'}</p>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg">
                <p className="text-gray-600">Student ID</p>
                <p className="font-medium">{user?.studentId || 'N/A'}</p>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg">
                <p className="text-gray-600">Year</p>
                <p className="font-medium">{user?.year ? `Year ${user.year}` : 'N/A'}</p>
              </div>
            </div>
            <Link to="/profile" className="block w-full text-center btn-secondary mt-4">
              Edit Profile
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
