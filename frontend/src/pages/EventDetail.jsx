import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../utils/api';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';
import { CalendarIcon, MapPinIcon, UserGroupIcon, ClockIcon } from '@heroicons/react/24/outline';
import { format } from 'date-fns';

const EventDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isRegistered, setIsRegistered] = useState(false);
  const [registering, setRegistering] = useState(false);

  useEffect(() => {
    fetchEvent();
  }, [id]);

  const fetchEvent = async () => {
    try {
      const { data } = await api.get(`/events/${id}`);
      setEvent(data);
      setIsRegistered(data.registeredMembers?.some(member => member._id === user?._id));
    } catch (error) {
      toast.error('Failed to load event details');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async () => {
    if (!isAuthenticated) {
      toast.info('Please login to register for events');
      navigate('/login');
      return;
    }

    setRegistering(true);
    try {
      await api.post(`/events/${id}/register`);
      toast.success('Successfully registered for event!');
      setIsRegistered(true);
      fetchEvent();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Registration failed');
    } finally {
      setRegistering(false);
    }
  };

  const handleCancelRegistration = async () => {
    setRegistering(true);
    try {
      await api.delete(`/events/${id}/register`);
      toast.success('Registration cancelled');
      setIsRegistered(false);
      fetchEvent();
    } catch (error) {
      toast.error('Failed to cancel registration');
    } finally {
      setRegistering(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!event) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <p>Event not found</p>
      </div>
    );
  }

  const isFull = event.capacity > 0 && event.registeredMembers.length >= event.capacity;
  const isExpired = event.registrationDeadline && new Date() > new Date(event.registrationDeadline);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <button
        onClick={() => navigate(-1)}
        className="mb-4 text-primary-600 hover:text-primary-700"
      >
        ← Back
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="card">
            <div className="aspect-video bg-gradient-to-br from-primary-400 to-primary-600 rounded-lg mb-6 flex items-center justify-center text-white">
              {event.image ? (
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover rounded-lg"
                />
              ) : (
                <CalendarIcon className="h-24 w-24 opacity-50" />
              )}
            </div>

            <div className="mb-4">
              <span className="badge bg-blue-100 text-blue-800">
                {event.category}
              </span>
              <span className={`badge ml-2 ${
                event.status === 'upcoming' ? 'bg-green-100 text-green-800' :
                event.status === 'ongoing' ? 'bg-yellow-100 text-yellow-800' :
                'bg-gray-100 text-gray-800'
              }`}>
                {event.status}
              </span>
            </div>

            <h1 className="text-3xl font-bold text-gray-900 mb-4">{event.title}</h1>

            <div className="prose max-w-none">
              <p className="text-gray-700 leading-relaxed">{event.description}</p>
            </div>

            {event.tags && event.tags.length > 0 && (
              <div className="mt-6 pt-6 border-t">
                <h3 className="text-sm font-medium text-gray-700 mb-2">Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {event.tags.map((tag, index) => (
                    <span key={index} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="space-y-6">
          <div className="card">
            <h2 className="text-xl font-semibold mb-4">Event Details</h2>
            
            <div className="space-y-4">
              <div className="flex items-start">
                <CalendarIcon className="h-5 w-5 text-gray-400 mt-0.5 mr-3" />
                <div>
                  <p className="text-sm text-gray-600">Date & Time</p>
                  <p className="font-medium">
                    {format(new Date(event.eventDate), 'EEEE, MMMM dd, yyyy')}
                  </p>
                  <p className="text-sm text-gray-600">{event.eventTime}</p>
                </div>
              </div>

              <div className="flex items-start">
                <MapPinIcon className="h-5 w-5 text-gray-400 mt-0.5 mr-3" />
                <div>
                  <p className="text-sm text-gray-600">Location</p>
                  <p className="font-medium">{event.location}</p>
                </div>
              </div>

              <div className="flex items-start">
                <UserGroupIcon className="h-5 w-5 text-gray-400 mt-0.5 mr-3" />
                <div>
                  <p className="text-sm text-gray-600">Capacity</p>
                  <p className="font-medium">
                    {event.registeredMembers.length}
                    {event.capacity > 0 && ` / ${event.capacity}`} registered
                  </p>
                </div>
              </div>

              {event.registrationDeadline && (
                <div className="flex items-start">
                  <ClockIcon className="h-5 w-5 text-gray-400 mt-0.5 mr-3" />
                  <div>
                    <p className="text-sm text-gray-600">Registration Deadline</p>
                    <p className="font-medium">
                      {format(new Date(event.registrationDeadline), 'MMM dd, yyyy')}
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-6 pt-6 border-t">
              {!isAuthenticated ? (
                <button
                  onClick={() => navigate('/login')}
                  className="w-full btn-primary"
                >
                  Login to Register
                </button>
              ) : isRegistered ? (
                <button
                  onClick={handleCancelRegistration}
                  disabled={registering}
                  className="w-full btn-danger disabled:opacity-50"
                >
                  {registering ? 'Cancelling...' : 'Cancel Registration'}
                </button>
              ) : (
                <button
                  onClick={handleRegister}
                  disabled={registering || isFull || isExpired}
                  className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {registering ? 'Registering...' : 
                   isFull ? 'Event Full' :
                   isExpired ? 'Registration Closed' :
                   'Register Now'}
                </button>
              )}
            </div>
          </div>

          {event.club && (
            <div className="card">
              <h2 className="text-xl font-semibold mb-4">Organized By</h2>
              <div className="flex items-center space-x-3">
                <div className="h-12 w-12 bg-primary-600 rounded-lg flex items-center justify-center text-white font-bold">
                  {event.club.name[0]}
                </div>
                <div>
                  <p className="font-medium">{event.club.name}</p>
                  {event.organizer && (
                    <p className="text-sm text-gray-600">
                      by {event.organizer.firstName} {event.organizer.lastName}
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EventDetail;
