import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';
import { toast } from 'react-toastify';
import { 
  CalendarIcon, 
  MapPinIcon, 
  ClockIcon,
  XCircleIcon,
  CheckCircleIcon,
  ExclamationCircleIcon,
  ArrowLeftIcon,
  TicketIcon
} from '@heroicons/react/24/outline';
import { format, isPast, isFuture } from 'date-fns';

const MyRegistrations = () => {
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all'); // all, upcoming, past, cancelled

  useEffect(() => {
    fetchMyRegistrations();
  }, []);

  const fetchMyRegistrations = async () => {
    try {
      setLoading(true);
      const { data } = await api.get('/events/my-registrations');
      setRegistrations(data);
    } catch (error) {
      toast.error('Failed to load registrations');
    } finally {
      setLoading(false);
    }
  };

  const handleCancelRegistration = async (eventId) => {
    if (!window.confirm('Are you sure you want to cancel this registration?')) return;

    try {
      await api.post(`/events/${eventId}/cancel-registration`);
      toast.success('Registration cancelled successfully');
      fetchMyRegistrations();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to cancel registration');
    }
  };

  const getStatusBadge = (status) => {
    const badges = {
      registered: {
        bg: 'bg-green-100',
        text: 'text-green-800',
        icon: CheckCircleIcon,
        label: 'Registered'
      },
      attended: {
        bg: 'bg-blue-100',
        text: 'text-blue-800',
        icon: TicketIcon,
        label: 'Attended'
      },
      cancelled: {
        bg: 'bg-red-100',
        text: 'text-red-800',
        icon: XCircleIcon,
        label: 'Cancelled'
      },
      waitlist: {
        bg: 'bg-yellow-100',
        text: 'text-yellow-800',
        icon: ExclamationCircleIcon,
        label: 'Waitlist'
      }
    };
    return badges[status] || badges.registered;
  };

  const getCategoryColor = (category) => {
    const colors = {
      Workshop: 'from-blue-500 to-cyan-500',
      Seminar: 'from-purple-500 to-pink-500',
      Competition: 'from-red-500 to-orange-500',
      Social: 'from-green-500 to-emerald-500',
      Sports: 'from-yellow-500 to-orange-500',
      Cultural: 'from-pink-500 to-rose-500',
      Other: 'from-gray-500 to-slate-500'
    };
    return colors[category] || colors.Other;
  };

  const filteredRegistrations = registrations.filter(reg => {
    const eventDate = new Date(reg.event.eventDate);
    
    switch (filter) {
      case 'upcoming':
        return isFuture(eventDate) && reg.status === 'registered';
      case 'past':
        return isPast(eventDate) || reg.status === 'attended';
      case 'cancelled':
        return reg.status === 'cancelled';
      default:
        return true;
    }
  });

  const stats = {
    total: registrations.length,
    upcoming: registrations.filter(r => isFuture(new Date(r.event.eventDate)) && r.status === 'registered').length,
    attended: registrations.filter(r => r.status === 'attended').length,
    cancelled: registrations.filter(r => r.status === 'cancelled').length
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <Link to="/events" className="flex items-center text-primary-600 hover:text-primary-700 mb-4">
          <ArrowLeftIcon className="h-5 w-5 mr-2" />
          Back to Events
        </Link>
        <h1 className="text-3xl font-bold text-gray-900">My Event Registrations</h1>
        <p className="text-gray-600 mt-2">View and manage your registered events</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="card bg-gradient-to-br from-blue-500 to-blue-600 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100 text-sm">Total Events</p>
              <p className="text-3xl font-bold mt-2">{stats.total}</p>
            </div>
            <CalendarIcon className="h-12 w-12 opacity-80" />
          </div>
        </div>

        <div className="card bg-gradient-to-br from-green-500 to-green-600 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100 text-sm">Upcoming</p>
              <p className="text-3xl font-bold mt-2">{stats.upcoming}</p>
            </div>
            <ClockIcon className="h-12 w-12 opacity-80" />
          </div>
        </div>

        <div className="card bg-gradient-to-br from-purple-500 to-purple-600 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100 text-sm">Attended</p>
              <p className="text-3xl font-bold mt-2">{stats.attended}</p>
            </div>
            <CheckCircleIcon className="h-12 w-12 opacity-80" />
          </div>
        </div>

        <div className="card bg-gradient-to-br from-red-500 to-red-600 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-red-100 text-sm">Cancelled</p>
              <p className="text-3xl font-bold mt-2">{stats.cancelled}</p>
            </div>
            <XCircleIcon className="h-12 w-12 opacity-80" />
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="card mb-6">
        <div className="flex space-x-4">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              filter === 'all'
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            All ({stats.total})
          </button>
          <button
            onClick={() => setFilter('upcoming')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              filter === 'upcoming'
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Upcoming ({stats.upcoming})
          </button>
          <button
            onClick={() => setFilter('past')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              filter === 'past'
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Past/Attended ({stats.attended})
          </button>
          <button
            onClick={() => setFilter('cancelled')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              filter === 'cancelled'
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Cancelled ({stats.cancelled})
          </button>
        </div>
      </div>

      {/* Registrations List */}
      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        </div>
      ) : filteredRegistrations.length === 0 ? (
        <div className="card text-center py-12">
          <CalendarIcon className="mx-auto h-16 w-16 text-gray-400 mb-4" />
          <h3 className="text-xl font-medium text-gray-900 mb-2">
            {filter === 'all' ? 'No registrations yet' : `No ${filter} events`}
          </h3>
          <p className="text-gray-600 mb-6">
            {filter === 'all' 
              ? 'Start exploring events and register to see them here'
              : 'Change the filter to view other registrations'}
          </p>
          {filter === 'all' && (
            <Link to="/events" className="btn-primary">
              Browse Events
            </Link>
          )}
        </div>
      ) : (
        <div className="space-y-6">
          {filteredRegistrations.map((registration) => {
            const StatusBadge = getStatusBadge(registration.status);
            const StatusIcon = StatusBadge.icon;
            const eventDate = new Date(registration.event.eventDate);
            const isUpcoming = isFuture(eventDate);

            return (
              <div
                key={registration._id}
                className="card hover:shadow-xl transition-all"
              >
                <div className="grid md:grid-cols-4 gap-6">
                  {/* Event Image/Icon */}
                  <div className={`md:col-span-1 h-48 md:h-auto bg-gradient-to-br ${getCategoryColor(registration.event.category)} rounded-lg flex items-center justify-center text-white`}>
                    {registration.event.image ? (
                      <img
                        src={registration.event.image}
                        alt={registration.event.title}
                        className="w-full h-full object-cover rounded-lg"
                      />
                    ) : (
                      <CalendarIcon className="h-20 w-20 opacity-50" />
                    )}
                  </div>

                  {/* Event Details */}
                  <div className="md:col-span-3">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <span className={`px-3 py-1 ${StatusBadge.bg} ${StatusBadge.text} rounded-full text-xs font-semibold flex items-center`}>
                            <StatusIcon className="h-4 w-4 mr-1" />
                            {StatusBadge.label}
                          </span>
                          <span className="px-3 py-1 bg-gray-100 text-gray-800 rounded-full text-xs font-semibold">
                            {registration.event.category}
                          </span>
                          {isUpcoming && registration.status === 'registered' && (
                            <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-semibold">
                              Upcoming
                            </span>
                          )}
                        </div>
                        <Link
                          to={`/events/${registration.event._id}`}
                          className="text-2xl font-bold text-gray-900 hover:text-primary-600 transition-colors"
                        >
                          {registration.event.title}
                        </Link>
                        <p className="text-gray-600 mt-2 line-clamp-2">
                          {registration.event.description}
                        </p>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4 mb-4">
                      <div className="space-y-2">
                        <div className="flex items-center text-gray-700">
                          <CalendarIcon className="h-5 w-5 mr-2 text-gray-400" />
                          <span className="font-medium">
                            {format(eventDate, 'EEEE, MMMM dd, yyyy')}
                          </span>
                        </div>
                        <div className="flex items-center text-gray-700">
                          <ClockIcon className="h-5 w-5 mr-2 text-gray-400" />
                          <span>{registration.event.eventTime}</span>
                        </div>
                        <div className="flex items-center text-gray-700">
                          <MapPinIcon className="h-5 w-5 mr-2 text-gray-400" />
                          <span>{registration.event.location}</span>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="text-sm text-gray-600">
                          <span className="font-medium">Registered:</span>{' '}
                          {format(new Date(registration.registrationDate), 'MMM dd, yyyy')}
                        </div>
                        <div className="text-sm text-gray-600">
                          <span className="font-medium">Organized by:</span>{' '}
                          {registration.event.club?.name || 'University'}
                        </div>
                        <div className="text-sm text-gray-600">
                          <span className="font-medium">Capacity:</span>{' '}
                          {registration.event.registeredMembers?.length || 0}
                          {registration.event.capacity > 0 && ` / ${registration.event.capacity}`}
                        </div>
                        {registration.notes && (
                          <div className="text-sm text-gray-600">
                            <span className="font-medium">Notes:</span> {registration.notes}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center space-x-4 pt-4 border-t">
                      <Link
                        to={`/events/${registration.event._id}`}
                        className="btn-secondary"
                      >
                        View Event Details
                      </Link>
                      {registration.status === 'registered' && isUpcoming && (
                        <button
                          onClick={() => handleCancelRegistration(registration.event._id)}
                          className="px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors font-medium"
                        >
                          Cancel Registration
                        </button>
                      )}
                      {registration.status === 'attended' && (
                        <span className="px-4 py-2 bg-green-100 text-green-700 rounded-lg font-medium">
                          ✓ You attended this event
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default MyRegistrations;
