import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';
import { toast } from 'react-toastify';
import { MagnifyingGlassIcon, UserGroupIcon } from '@heroicons/react/24/outline';

const Clubs = () => {
  const [clubs, setClubs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    search: '',
    category: ''
  });

  useEffect(() => {
    fetchClubs();
  }, [filters]);

  const fetchClubs = async () => {
    try {
      setLoading(true);
      const { data } = await api.get('/clubs', { params: filters });
      setClubs(data);
    } catch (error) {
      toast.error('Failed to load clubs');
    } finally {
      setLoading(false);
    }
  };

  const getCategoryColor = (category) => {
    const colors = {
      Technical: 'bg-blue-100 text-blue-800',
      Sports: 'bg-green-100 text-green-800',
      Cultural: 'bg-purple-100 text-purple-800',
      Arts: 'bg-pink-100 text-pink-800',
      Academic: 'bg-yellow-100 text-yellow-800',
      Social: 'bg-indigo-100 text-indigo-800',
      Other: 'bg-gray-100 text-gray-800'
    };
    return colors[category] || colors.Other;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Clubs</h1>
        <p className="text-gray-600 mt-2">Explore and join student clubs</p>
      </div>

      {/* Filters */}
      <div className="card mb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="relative">
            <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search clubs..."
              className="input-field pl-10"
              value={filters.search}
              onChange={(e) => setFilters({ ...filters, search: e.target.value })}
            />
          </div>
          
          <select
            className="input-field"
            value={filters.category}
            onChange={(e) => setFilters({ ...filters, category: e.target.value })}
          >
            <option value="">All Categories</option>
            <option value="Technical">Technical</option>
            <option value="Sports">Sports</option>
            <option value="Cultural">Cultural</option>
            <option value="Arts">Arts</option>
            <option value="Academic">Academic</option>
            <option value="Social">Social</option>
            <option value="Other">Other</option>
          </select>
        </div>
      </div>

      {/* Clubs Grid */}
      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        </div>
      ) : clubs.length === 0 ? (
        <div className="text-center py-12">
          <UserGroupIcon className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">No clubs found</h3>
          <p className="mt-1 text-sm text-gray-500">Try adjusting your filters</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {clubs.map((club) => (
            <Link
              key={club._id}
              to={`/clubs/${club._id}`}
              className="card hover:scale-105 transition-transform"
            >
              <div className="h-32 bg-gradient-to-br from-primary-400 to-primary-600 rounded-lg mb-4 flex items-center justify-center text-white">
                {club.logo ? (
                  <img
                    src={club.logo}
                    alt={club.name}
                    className="w-full h-full object-cover rounded-lg"
                  />
                ) : (
                  <span className="text-4xl font-bold">{club.name[0]}</span>
                )}
              </div>

              <div className="mb-3">
                <span className={`badge ${getCategoryColor(club.category)}`}>
                  {club.category}
                </span>
              </div>

              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {club.name}
              </h3>

              <p className="text-sm text-gray-600 mb-4 line-clamp-3">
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
  );
};

export default Clubs;
