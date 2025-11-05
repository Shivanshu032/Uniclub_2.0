import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import { toast } from 'react-toastify';
import { 
  UserGroupIcon, 
  CalendarIcon, 
  MegaphoneIcon,
  ChartBarIcon,
  ArrowRightIcon,
  MapPinIcon,
  ClockIcon
} from '@heroicons/react/24/outline';
import { format } from 'date-fns';

const Dashboard = () => {
  const { user, isAdmin, isOrganizer } = useAuth();
  const [clubs, setClubs] = useState([]);
  const [events, setEvents] = useState([]);
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [clubsRes, eventsRes, announcementsRes] = await Promise.all([
        api.get('/clubs', { params: { limit: 3 } }),
        api.get('/events', { params: { limit: 3, status: 'upcoming' } }),
        api.get('/announcements', { params: { limit: 3 } })
      ]);
      
      setClubs(clubsRes.data.slice(0, 3));
      setEvents(eventsRes.data.events?.slice(0, 3) || []);
      setAnnouncements(announcementsRes.data.announcements?.slice(0, 3) || []);
    } catch (error) {
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const getCategoryColor = (category) => {
    const colors = {
      Technical: 'from-blue-500 to-cyan-500',
      Sports: 'from-green-500 to-emerald-500',
      Cultural: 'from-purple-500 to-pink-500',
      Arts: 'from-pink-500 to-rose-500',
      Academic: 'from-yellow-500 to-orange-500',
      Social: 'from-indigo-500 to-purple-500',
      Other: 'from-gray-500 to-slate-500'
    };
    return colors[category] || colors.Other;
  };

  const getPriorityColor = (priority) => {
    const colors = {
      low: 'border-l-4 border-gray-400 bg-gray-50',
      medium: 'border-l-4 border-blue-400 bg-blue-50',
      high: 'border-l-4 border-orange-400 bg-orange-50',
      urgent: 'border-l-4 border-red-400 bg-red-50'
    };
    return colors[priority] || colors.low;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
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
              <p className="text-blue-100 text-sm">My Clubs</p>
              <p className="text-3xl font-bold mt-2">
                {user?.clubs?.length || 0}
              </p>
            </div>
            <UserGroupIcon className="h-12 w-12 opacity-80" />
          </div>
        </div>

        <div className="card bg-gradient-to-br from-green-500 to-green-600 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100 text-sm">Upcoming Events</p>
              <p className="text-3xl font-bold mt-2">{events.length}</p>
            </div>
            <CalendarIcon className="h-12 w-12 opacity-80" />
          </div>
        </div>

        <div className="card bg-gradient-to-br from-purple-500 to-purple-600 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100 text-sm">New Announcements</p>
              <p className="text-3xl font-bold mt-2">{announcements.length}</p>
            </div>
            <MegaphoneIcon className="h-12 w-12 opacity-80" />
          </div>
        </div>

        <div className="card bg-gradient-to-br from-orange-500 to-orange-600 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-orange-100 text-sm">Total Clubs</p>
              <p className="text-3xl font-bold mt-2">{clubs.length}</p>
            </div>
            <ChartBarIcon className="h-12 w-12 opacity-80" />
          </div>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading dashboard...</p>
        </div>
      ) : (
        <>
          {/* Clubs Section */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900 flex items-center">
                <UserGroupIcon className="h-7 w-7 mr-2 text-primary-600" />
                Popular Clubs
              </h2>
              <Link 
                to="/clubs" 
                className="flex items-center text-primary-600 hover:text-primary-700 font-medium transition-colors"
              >
                View All
                <ArrowRightIcon className="h-5 w-5 ml-1" />
              </Link>
            </div>
            
            {clubs.length === 0 ? (
              <div className="card text-center py-8">
                <UserGroupIcon className="h-12 w-12 mx-auto text-gray-400 mb-3" />
                <p className="text-gray-600">No clubs available yet</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {clubs.map((club) => (
                  <Link
                    key={club._id}
                    to={`/clubs/${club._id}`}
                    className="card hover:shadow-xl transition-all hover:-translate-y-1"
                  >
                    <div className={`h-32 bg-gradient-to-br ${getCategoryColor(club.category)} rounded-lg mb-4 flex items-center justify-center text-white`}>
                      <span className="text-4xl font-bold">{club.name[0]}</span>
                    </div>
                    <div className="mb-3">
                      <span className="px-3 py-1 bg-primary-100 text-primary-800 rounded-full text-xs font-semibold">
                        {club.category}
                      </span>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      {club.name}
                    </h3>
                    <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                      {club.description}
                    </p>
                    <div className="flex items-center justify-between text-sm text-gray-600">
                      <div className="flex items-center">
                        <UserGroupIcon className="h-4 w-4 mr-1" />
                        {club.members?.length || 0} members
                      </div>
                      <span className="text-primary-600 font-medium">View Details →</span>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Events Section */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900 flex items-center">
                <CalendarIcon className="h-7 w-7 mr-2 text-green-600" />
                Upcoming Events
              </h2>
              <Link 
                to="/events" 
                className="flex items-center text-primary-600 hover:text-primary-700 font-medium transition-colors"
              >
                View All
                <ArrowRightIcon className="h-5 w-5 ml-1" />
              </Link>
            </div>
            
            {events.length === 0 ? (
              <div className="card text-center py-8">
                <CalendarIcon className="h-12 w-12 mx-auto text-gray-400 mb-3" />
                <p className="text-gray-600">No upcoming events</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {events.map((event) => (
                  <Link
                    key={event._id}
                    to={`/events/${event._id}`}
                    className="card hover:shadow-xl transition-all hover:-translate-y-1"
                  >
                    <div className={`h-32 bg-gradient-to-br ${getCategoryColor(event.category)} rounded-lg mb-4 flex items-center justify-center text-white`}>
                      <CalendarIcon className="h-16 w-16" />
                    </div>
                    <div className="mb-3 flex items-center justify-between">
                      <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-semibold">
                        {event.category}
                      </span>
                      <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-semibold capitalize">
                        {event.status}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-1">
                      {event.title}
                    </h3>
                    <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                      {event.description}
                    </p>
                    <div className="space-y-2 text-sm text-gray-600">
                      <div className="flex items-center">
                        <ClockIcon className="h-4 w-4 mr-2" />
                        {format(new Date(event.eventDate), 'MMM dd, yyyy')}
                      </div>
                      <div className="flex items-center">
                        <MapPinIcon className="h-4 w-4 mr-2" />
                        {event.location}
                      </div>
                      <div className="flex items-center justify-between pt-2 border-t">
                        <span className="text-xs">
                          {event.registeredMembers?.length || 0}/{event.capacity} Registered
                        </span>
                        <span className="text-primary-600 font-medium">Register →</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Announcements Section */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900 flex items-center">
                <MegaphoneIcon className="h-7 w-7 mr-2 text-purple-600" />
                Recent Announcements
              </h2>
              <Link 
                to="/announcements" 
                className="flex items-center text-primary-600 hover:text-primary-700 font-medium transition-colors"
              >
                View All
                <ArrowRightIcon className="h-5 w-5 ml-1" />
              </Link>
            </div>
            
            {announcements.length === 0 ? (
              <div className="card text-center py-8">
                <MegaphoneIcon className="h-12 w-12 mx-auto text-gray-400 mb-3" />
                <p className="text-gray-600">No announcements yet</p>
              </div>
            ) : (
              <div className="space-y-4">
                {announcements.map((announcement) => (
                  <div
                    key={announcement._id}
                    className={`card ${getPriorityColor(announcement.priority)} hover:shadow-lg transition-all`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            announcement.priority === 'urgent' 
                              ? 'bg-red-100 text-red-800'
                              : announcement.priority === 'high'
                              ? 'bg-orange-100 text-orange-800'
                              : announcement.priority === 'medium'
                              ? 'bg-blue-100 text-blue-800'
                              : 'bg-gray-100 text-gray-800'
                          }`}>
                            {announcement.priority.toUpperCase()}
                          </span>
                          <span className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-xs font-semibold capitalize">
                            {announcement.type}
                          </span>
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">
                          {announcement.title}
                        </h3>
                        <p className="text-gray-700 mb-3 line-clamp-2">
                          {announcement.content}
                        </p>
                        <div className="flex items-center space-x-4 text-sm text-gray-600">
                          <span>
                            By {announcement.author?.firstName} {announcement.author?.lastName}
                          </span>
                          <span>•</span>
                          <span>
                            {format(new Date(announcement.createdAt), 'MMM dd, yyyy')}
                          </span>
                          {announcement.club && (
                            <>
                              <span>•</span>
                              <span className="text-primary-600">
                                {announcement.club.name}
                              </span>
                            </>
                          )}
                        </div>
                      </div>
                      <MegaphoneIcon className="h-8 w-8 text-gray-400 ml-4 flex-shrink-0" />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Quick Actions */}
          {isOrganizer && (
            <div className="card bg-gradient-to-br from-primary-50 to-purple-50 border-2 border-primary-200">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Organizer Actions</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <button className="p-4 bg-white hover:bg-gray-50 rounded-lg transition-colors text-left shadow-sm">
                  <h3 className="font-semibold text-primary-900 mb-1">Create Event</h3>
                  <p className="text-sm text-gray-600">Organize a new event for your club</p>
                </button>
                <button className="p-4 bg-white hover:bg-gray-50 rounded-lg transition-colors text-left shadow-sm">
                  <h3 className="font-semibold text-primary-900 mb-1">Post Announcement</h3>
                  <p className="text-sm text-gray-600">Share updates with club members</p>
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Dashboard;
