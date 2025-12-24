import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { getAdminAuthAxios } from '../../utils/auth';
import API_ENDPOINTS from '../../config/api.js';
import {
  MagnifyingGlassIcon,
  DocumentArrowDownIcon,
  EyeIcon
} from '@heroicons/react/24/outline';

function Applications() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();
  const [filters, setFilters] = useState({
    role: searchParams.get('role') || '',
    status: searchParams.get('status') || '',
    search: ''
  });

  useEffect(() => {
    fetchApplications();
  }, [filters.role, filters.status]);

  const fetchApplications = async () => {
    try {
      const axios = getAdminAuthAxios();
      const params = new URLSearchParams();
      if (filters.role) params.append('role', filters.role);
      if (filters.status) params.append('status', filters.status);
      
      const response = await axios.get(`/internships/applications?${params.toString()}`);
      if (response.data.success) {
        setApplications(response.data.data);
      }
    } catch (error) {
      console.error('Error fetching applications:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id, newStatus) => {
    try {
      const axios = getAdminAuthAxios();
      await axios.patch(`/internships/applications/${id}/status`, { status: newStatus });
      fetchApplications();
    } catch (error) {
      console.error('Error updating status:', error);
      alert('Error updating application status');
    }
  };

  const filteredApplications = applications.filter(app => {
    if (!filters.search) return true;
    const search = filters.search.toLowerCase();
    return (
      app.name.toLowerCase().includes(search) ||
      app.email.toLowerCase().includes(search) ||
      app.college.toLowerCase().includes(search) ||
      app.role.toLowerCase().includes(search)
    );
  });

  const statusColors = {
    Applied: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
    Shortlisted: 'bg-teal-500/20 text-teal-400 border-teal-500/30',
    Interview: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
    Selected: 'bg-green-500/20 text-green-400 border-green-500/30',
    Rejected: 'bg-red-500/20 text-red-400 border-red-500/30'
  };

  if (loading) {
    return <div className="text-gray-400">Loading applications...</div>;
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-white mb-2">Applications</h1>
        <p className="text-gray-400">Manage internship applications</p>
      </div>

      {/* Filters */}
      <div className="card-premium mb-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-semibold text-gray-300 mb-2">Search</label>
            <div className="relative">
              <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by name, email..."
                value={filters.search}
                onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                className="w-full pl-10 pr-4 py-2 bg-primary-800 border border-primary-700 rounded-lg text-gray-100 placeholder-gray-500 focus:ring-2 focus:ring-accent-500 focus:border-accent-500 outline-none"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-300 mb-2">Role</label>
            <select
              value={filters.role}
              onChange={(e) => setFilters({ ...filters, role: e.target.value })}
              className="w-full px-4 py-2 bg-primary-800 border border-primary-700 rounded-lg text-gray-100 focus:ring-2 focus:ring-accent-500 focus:border-accent-500 outline-none"
            >
              <option value="">All Roles</option>
              <option value="React Native Developer Intern">React Native Developer</option>
              <option value="UI/UX Designer Intern">UI/UX Designer</option>
              <option value="Web Developer Intern">Web Developer</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-300 mb-2">Status</label>
            <select
              value={filters.status}
              onChange={(e) => setFilters({ ...filters, status: e.target.value })}
              className="w-full px-4 py-2 bg-primary-800 border border-primary-700 rounded-lg text-gray-100 focus:ring-2 focus:ring-accent-500 focus:border-accent-500 outline-none"
            >
              <option value="">All Status</option>
              <option value="Applied">Applied</option>
              <option value="Shortlisted">Shortlisted</option>
              <option value="Interview">Interview</option>
              <option value="Selected">Selected</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>
          <div className="flex items-end">
            <button
              onClick={() => setFilters({ role: '', status: '', search: '' })}
              className="w-full btn-secondary"
            >
              Clear Filters
            </button>
          </div>
        </div>
      </div>

      {/* Applications List */}
      {filteredApplications.length === 0 ? (
        <div className="card-premium text-center py-12">
          <p className="text-gray-400">No applications found</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredApplications.map((app) => (
            <div key={app._id} className="card-premium">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-xl font-bold text-white">{app.name}</h3>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${statusColors[app.status]}`}>
                      {app.status}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm mb-4">
                    <div>
                      <span className="text-gray-400">Email:</span>
                      <p className="text-white">{app.email}</p>
                    </div>
                    <div>
                      <span className="text-gray-400">Phone:</span>
                      <p className="text-white">{app.phone}</p>
                    </div>
                    <div>
                      <span className="text-gray-400">College:</span>
                      <p className="text-white">{app.college}</p>
                    </div>
                    <div>
                      <span className="text-gray-400">Role:</span>
                      <p className="text-accent-400 font-semibold">{app.role}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    {app.github && (
                      <a
                        href={app.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-teal-400 hover:text-teal-300"
                      >
                        GitHub →
                      </a>
                    )}
                    {app.portfolio && (
                      <a
                        href={app.portfolio}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-teal-400 hover:text-teal-300"
                      >
                        Portfolio →
                      </a>
                    )}
                  </div>
                </div>
                <div className="flex flex-col gap-2 ml-4">
                  <Link
                    to={`/admin/applications/${app._id}`}
                    className="p-2 rounded-lg bg-accent-500/20 hover:bg-accent-500/30 text-accent-400 transition-colors"
                    title="View Details"
                  >
                    <EyeIcon className="h-5 w-5" />
                  </Link>
                  <a
                    href={`${API_ENDPOINTS.BASE_URL}${app.resumeURL}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg bg-teal-500/20 hover:bg-teal-500/30 text-teal-400 transition-colors"
                    title="Download Resume"
                  >
                    <DocumentArrowDownIcon className="h-5 w-5" />
                  </a>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-primary-700">
                <label className="block text-sm font-semibold text-gray-300 mb-2">Update Status:</label>
                <select
                  value={app.status}
                  onChange={(e) => updateStatus(app._id, e.target.value)}
                  className="px-4 py-2 bg-primary-800 border border-primary-700 rounded-lg text-gray-100 focus:ring-2 focus:ring-accent-500 focus:border-accent-500 outline-none"
                >
                  <option value="Applied">Applied</option>
                  <option value="Shortlisted">Shortlisted</option>
                  <option value="Interview">Interview</option>
                  <option value="Selected">Selected</option>
                  <option value="Rejected">Rejected</option>
                </select>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Applications;

