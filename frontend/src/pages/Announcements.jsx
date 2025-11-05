import { useState, useEffect } from 'react';
import api from '../utils/api';
import { toast } from 'react-toastify';
import { MegaphoneIcon } from '@heroicons/react/24/outline';
import { format } from 'date-fns';

const Announcements = () => {
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    priority: '',
    type: ''
  });

  useEffect(() => {
    fetchAnnouncements();
  }, [filters]);

  const fetchAnnouncements = async () => {
    try {
      setLoading(true);
      const { data } = await api.get('/announcements', { params: filters });
      setAnnouncements(data.announcements);
    } catch (error) {
      toast.error('Failed to load announcements');
    } finally {
      setLoading(false);
    }
  };

  const getPriorityColor = (priority) => {
    const colors = {
      urgent: 'bg-red-100 text-red-800 border-red-200',
      high: 'bg-orange-100 text-orange-800 border-orange-200',
      medium: 'bg-yellow-100 text-yellow-800 border-yellow-200',
      low: 'bg-green-100 text-green-800 border-green-200'
    };
    return colors[priority] || colors.medium;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Announcements</h1>
        <p className="text-gray-600 mt-2">Stay updated with the latest news and updates</p>
      </div>

      {/* Filters */}
      <div className="card mb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <select
            className="input-field"
            value={filters.priority}
            onChange={(e) => setFilters({ ...filters, priority: e.target.value })}
          >
            <option value="">All Priorities</option>
            <option value="urgent">Urgent</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>

          <select
            className="input-field"
            value={filters.type}
            onChange={(e) => setFilters({ ...filters, type: e.target.value })}
          >
            <option value="">All Types</option>
            <option value="general">General</option>
            <option value="event">Event</option>
            <option value="meeting">Meeting</option>
            <option value="important">Important</option>
            <option value="reminder">Reminder</option>
          </select>
        </div>
      </div>

      {/* Announcements List */}
      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        </div>
      ) : announcements.length === 0 ? (
        <div className="text-center py-12">
          <MegaphoneIcon className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">No announcements found</h3>
        </div>
      ) : (
        <div className="space-y-4">
          {announcements.map((announcement) => (
            <div
              key={announcement._id}
              className={`card border-l-4 ${
                announcement.priority === 'urgent' ? 'border-red-500' :
                announcement.priority === 'high' ? 'border-orange-500' :
                announcement.priority === 'medium' ? 'border-yellow-500' :
                'border-green-500'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <span className={`badge ${getPriorityColor(announcement.priority)}`}>
                      {announcement.priority.toUpperCase()}
                    </span>
                    <span className="badge bg-gray-100 text-gray-700">
                      {announcement.type}
                    </span>
                    {announcement.club && (
                      <span className="text-sm text-gray-600">
                        • {announcement.club.name}
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {announcement.title}
                  </h3>

                  <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                    {announcement.content}
                  </p>

                  <div className="mt-4 flex items-center text-sm text-gray-500">
                    {announcement.author && (
                      <span>
                        Posted by {announcement.author.firstName} {announcement.author.lastName}
                      </span>
                    )}
                    <span className="mx-2">•</span>
                    <span>{format(new Date(announcement.createdAt), 'MMM dd, yyyy')}</span>
                    {announcement.expiryDate && (
                      <>
                        <span className="mx-2">•</span>
                        <span>Expires: {format(new Date(announcement.expiryDate), 'MMM dd, yyyy')}</span>
                      </>
                    )}
                  </div>
                </div>

                <MegaphoneIcon className="h-8 w-8 text-gray-300 ml-4 flex-shrink-0" />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Announcements;
