import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getAdminAuthAxios } from '../../utils/auth';
import API_ENDPOINTS from '../../config/api.js';
import {
  ArrowLeftIcon,
  DocumentArrowDownIcon,
  EnvelopeIcon,
  PhoneIcon,
  AcademicCapIcon
} from '@heroicons/react/24/outline';

function ApplicationDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [application, setApplication] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchApplication();
  }, [id]);

  const fetchApplication = async () => {
    try {
      const axios = getAdminAuthAxios();
      const response = await axios.get(`/internships/applications/${id}`);
      if (response.data.success) {
        setApplication(response.data.data);
      }
    } catch (error) {
      console.error('Error fetching application:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (newStatus) => {
    try {
      const axios = getAdminAuthAxios();
      await axios.patch(`/internships/applications/${id}/status`, { status: newStatus });
      fetchApplication();
    } catch (error) {
      console.error('Error updating status:', error);
      alert('Error updating application status');
    }
  };

  if (loading) {
    return <div className="text-gray-400">Loading application details...</div>;
  }

  if (!application) {
    return (
      <div className="card-premium text-center py-12">
        <p className="text-gray-400 mb-4">Application not found</p>
        <Link to="/admin/applications" className="btn-primary">
          Back to Applications
        </Link>
      </div>
    );
  }

  const statusColors = {
    Applied: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
    Shortlisted: 'bg-teal-500/20 text-teal-400 border-teal-500/30',
    Interview: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
    Selected: 'bg-green-500/20 text-green-400 border-green-500/30',
    Rejected: 'bg-red-500/20 text-red-400 border-red-500/30'
  };

  return (
    <div>
      <Link
        to="/admin/applications"
        className="inline-flex items-center gap-2 text-accent-400 hover:text-accent-300 mb-6"
      >
        <ArrowLeftIcon className="h-5 w-5" />
        Back to Applications
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Details */}
        <div className="lg:col-span-2 space-y-6">
          <div className="card-premium">
            <div className="flex items-center justify-between mb-6">
              <h1 className="text-3xl font-bold text-white">{application.name}</h1>
              <span className={`px-4 py-2 rounded-full text-sm font-semibold border ${statusColors[application.status]}`}>
                {application.status}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div className="flex items-start gap-3">
                <EnvelopeIcon className="h-5 w-5 text-teal-400 flex-shrink-0 mt-1" />
                <div>
                  <p className="text-sm text-gray-400">Email</p>
                  <p className="text-white">{application.email}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <PhoneIcon className="h-5 w-5 text-teal-400 flex-shrink-0 mt-1" />
                <div>
                  <p className="text-sm text-gray-400">Phone</p>
                  <p className="text-white">{application.phone}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <AcademicCapIcon className="h-5 w-5 text-teal-400 flex-shrink-0 mt-1" />
                <div>
                  <p className="text-sm text-gray-400">College</p>
                  <p className="text-white">{application.college}</p>
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-400">Degree & Year</p>
                <p className="text-white">{application.degree} - {application.year}</p>
              </div>
            </div>

            <div className="mb-6">
              <p className="text-sm text-gray-400 mb-2">Applied Role</p>
              <p className="text-accent-400 font-semibold text-lg">{application.role}</p>
            </div>

            {application.github && (
              <div className="mb-6">
                <p className="text-sm text-gray-400 mb-2">GitHub Profile</p>
                <a
                  href={application.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-teal-400 hover:text-teal-300"
                >
                  {application.github}
                </a>
              </div>
            )}

            {application.portfolio && (
              <div className="mb-6">
                <p className="text-sm text-gray-400 mb-2">Portfolio</p>
                <a
                  href={application.portfolio}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-teal-400 hover:text-teal-300"
                >
                  {application.portfolio}
                </a>
              </div>
            )}

            <div>
              <p className="text-sm text-gray-400 mb-2">Why do you want this internship?</p>
              <p className="text-gray-200 leading-relaxed">{application.why}</p>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <div className="card-premium">
            <h3 className="text-xl font-bold text-white mb-4">Actions</h3>
            <div className="space-y-3">
              <a
                href={`${API_ENDPOINTS.BASE_URL}${application.resumeURL}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary w-full inline-flex items-center justify-center gap-2"
              >
                <DocumentArrowDownIcon className="h-5 w-5" />
                Download Resume
              </a>
            </div>
          </div>

          <div className="card-premium">
            <h3 className="text-xl font-bold text-white mb-4">Update Status</h3>
            <select
              value={application.status}
              onChange={(e) => updateStatus(e.target.value)}
              className="w-full px-4 py-3 bg-primary-800 border border-primary-700 rounded-lg text-gray-100 focus:ring-2 focus:ring-accent-500 focus:border-accent-500 outline-none"
            >
              <option value="Applied">Applied</option>
              <option value="Shortlisted">Shortlisted</option>
              <option value="Interview">Interview</option>
              <option value="Selected">Selected</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>

          <div className="card-premium">
            <h3 className="text-xl font-bold text-white mb-4">Application Info</h3>
            <div className="space-y-2 text-sm">
              <div>
                <span className="text-gray-400">Applied on:</span>
                <p className="text-white">
                  {new Date(application.createdAt).toLocaleDateString()}
                </p>
              </div>
              <div>
                <span className="text-gray-400">Last updated:</span>
                <p className="text-white">
                  {new Date(application.updatedAt).toLocaleDateString()}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ApplicationDetail;

