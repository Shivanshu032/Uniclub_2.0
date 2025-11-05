import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../utils/api';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';
import {
  UserGroupIcon,
  EnvelopeIcon,
  CalendarIcon,
  MapPinIcon,
  UserPlusIcon,
  UserMinusIcon,
  SparklesIcon
} from '@heroicons/react/24/outline';
import { format } from 'date-fns';

const ClubDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [club, setClub] = useState(null);
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);

  useEffect(() => {
    fetchClubDetails();
  }, [id]);

  const fetchClubDetails = async () => {
    try {
      setLoading(true);
      const { data } = await api.get(`/clubs/${id}`);
      setClub(data);
      fetchMembers();
    } catch (error) {
      toast.error('Failed to load club details');
      navigate('/clubs');
    } finally {
      setLoading(false);
    }
  };

  const fetchMembers = async () => {
    try {
      const { data } = await api.get(`/clubs/${id}/members`);
      setMembers(data.members || []);
    } catch (error) {
      console.error('Failed to load members');
    }
  };

  const handleJoinClub = async () => {
    setActionLoading(true);
    try {
      await api.post(`/clubs/${id}/join`);
      toast.success('Successfully joined the club!');
      fetchClubDetails();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to join club');
    } finally {
      setActionLoading(false);
    }
  };

  const handleLeaveClub = async () => {
    if (!window.confirm('Are you sure you want to leave this club?')) return;
    
    setActionLoading(true);
    try {
      await api.post(`/clubs/${id}/leave`);
      toast.success('Left the club successfully');
      fetchClubDetails();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to leave club');
    } finally {
      setActionLoading(false);
    }
  };

  const isOrganizer = club?.organizers?.some(org => org._id === user?._id);
  const isMember = club?.members?.some(mem => mem._id === user?._id);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading club details...</p>
        </div>
      </div>
    );
  }

  if (!club) return null;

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

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Hero Section */}
      <div className={`bg-gradient-to-r ${getCategoryColor(club.category)} rounded-2xl shadow-xl p-8 mb-8 text-white`}>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center space-x-3 mb-4">
              <span className="px-4 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm font-semibold">
                {club.category}
              </span>
              {!club.isActive && (
                <span className="px-4 py-1 bg-red-500/50 backdrop-blur-sm rounded-full text-sm font-semibold">
                  Inactive
                </span>
              )}
            </div>
            <h1 className="text-4xl font-bold mb-4">{club.name}</h1>
            <p className="text-lg text-white/90 mb-6 max-w-3xl">{club.description}</p>
            
            <div className="flex items-center space-x-6 text-sm">
              <div className="flex items-center space-x-2">
                <UserGroupIcon className="h-5 w-5" />
                <span>{club.members?.length || 0} Members</span>
              </div>
              {club.foundedDate && (
                <div className="flex items-center space-x-2">
                  <CalendarIcon className="h-5 w-5" />
                  <span>Founded {format(new Date(club.foundedDate), 'MMM yyyy')}</span>
                </div>
              )}
            </div>
          </div>

          {/* Action Button */}
          {club.isActive && (
            <div>
              {isOrganizer ? (
                <button className="px-6 py-3 bg-white text-gray-900 rounded-lg font-semibold flex items-center space-x-2">
                  <SparklesIcon className="h-5 w-5" />
                  <span>Organizer</span>
                </button>
              ) : isMember ? (
                <button
                  onClick={handleLeaveClub}
                  disabled={actionLoading}
                  className="px-6 py-3 bg-white/20 backdrop-blur-sm hover:bg-white/30 rounded-lg font-semibold flex items-center space-x-2 transition-all disabled:opacity-50"
                >
                  <UserMinusIcon className="h-5 w-5" />
                  <span>{actionLoading ? 'Leaving...' : 'Leave Club'}</span>
                </button>
              ) : (
                <button
                  onClick={handleJoinClub}
                  disabled={actionLoading}
                  className="px-6 py-3 bg-white text-gray-900 hover:bg-gray-100 rounded-lg font-semibold flex items-center space-x-2 transition-all disabled:opacity-50"
                >
                  <UserPlusIcon className="h-5 w-5" />
                  <span>{actionLoading ? 'Joining...' : 'Join Club'}</span>
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="md:col-span-2 space-y-8">
          {/* About Section */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">About</h2>
            <p className="text-gray-700 leading-relaxed">{club.description}</p>
          </div>

          {/* Organizers Section */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Organizers</h2>
            <div className="space-y-4">
              {club.organizers?.map((organizer) => (
                <div key={organizer._id} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                  <div className="h-12 w-12 bg-gradient-to-br from-primary-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                    {organizer.firstName?.[0]}{organizer.lastName?.[0]}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">
                      {organizer.firstName} {organizer.lastName}
                    </p>
                    <p className="text-sm text-gray-600">{organizer.email}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Members Section */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Members ({members.length})
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {members.slice(0, 8).map((member) => (
                <div key={member._id} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                  <div className="h-10 w-10 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
                    {member.firstName?.[0]}{member.lastName?.[0]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-900 truncate">
                      {member.firstName} {member.lastName}
                    </p>
                    <p className="text-xs text-gray-600 truncate">{member.department || 'Student'}</p>
                  </div>
                </div>
              ))}
            </div>
            {members.length > 8 && (
              <p className="text-center text-sm text-gray-600 mt-4">
                And {members.length - 8} more members...
              </p>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Contact Info */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Contact Information</h3>
            <div className="space-y-3">
              {club.contactEmail && (
                <div className="flex items-start space-x-3">
                  <EnvelopeIcon className="h-5 w-5 text-gray-400 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-gray-700">Email</p>
                    <a href={`mailto:${club.contactEmail}`} className="text-sm text-primary-600 hover:underline">
                      {club.contactEmail}
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Social Links */}
          {(club.socialLinks?.facebook || club.socialLinks?.instagram || club.socialLinks?.twitter) && (
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Social Media</h3>
              <div className="space-y-2">
                {club.socialLinks.facebook && (
                  <a
                    href={club.socialLinks.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block px-4 py-2 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors"
                  >
                    Facebook
                  </a>
                )}
                {club.socialLinks.instagram && (
                  <a
                    href={club.socialLinks.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block px-4 py-2 bg-pink-50 text-pink-700 rounded-lg hover:bg-pink-100 transition-colors"
                  >
                    Instagram
                  </a>
                )}
                {club.socialLinks.twitter && (
                  <a
                    href={club.socialLinks.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block px-4 py-2 bg-sky-50 text-sky-700 rounded-lg hover:bg-sky-100 transition-colors"
                  >
                    Twitter
                  </a>
                )}
              </div>
            </div>
          )}

          {/* Stats Card */}
          <div className="bg-gradient-to-br from-primary-600 to-purple-600 rounded-xl shadow-lg p-6 text-white">
            <h3 className="text-lg font-bold mb-4">Club Statistics</h3>
            <div className="space-y-4">
              <div>
                <p className="text-white/70 text-sm">Total Members</p>
                <p className="text-3xl font-bold">{club.members?.length || 0}</p>
              </div>
              <div>
                <p className="text-white/70 text-sm">Organizers</p>
                <p className="text-3xl font-bold">{club.organizers?.length || 0}</p>
              </div>
              <div>
                <p className="text-white/70 text-sm">Status</p>
                <p className="text-lg font-semibold">{club.isActive ? 'Active' : 'Inactive'}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClubDetail;
