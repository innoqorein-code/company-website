import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getAdminAuthAxios } from '../../utils/auth';
import {
  PlusIcon,
  PencilIcon,
  TrashIcon,
  EyeIcon,
  EyeSlashIcon
} from '@heroicons/react/24/outline';

function Internships() {
  const [internships, setInternships] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchInternships();
  }, []);

  const fetchInternships = async () => {
    try {
      const axios = getAdminAuthAxios();
      const response = await axios.get('/admin/internships');
      if (response.data.success) {
        setInternships(response.data.data || []);
      }
    } catch (error) {
      console.error('Error fetching internships:', error);
    } finally {
      setLoading(false);
    }
  };

  const toggleActive = async (id, currentStatus) => {
    try {
      const axios = getAdminAuthAxios();
      await axios.put(`/admin/internships/${id}`, { isActive: !currentStatus });
      fetchInternships();
    } catch (error) {
      console.error('Error updating internship:', error);
      alert('Error updating internship status');
    }
  };

  const deleteInternship = async (id) => {
    if (!window.confirm('Are you sure you want to delete this internship?')) {
      return;
    }

    try {
      const axios = getAdminAuthAxios();
      await axios.delete(`/admin/internships/${id}`);
      fetchInternships();
    } catch (error) {
      console.error('Error deleting internship:', error);
      alert('Error deleting internship');
    }
  };

  if (loading) {
    return <div className="text-gray-400">Loading internships...</div>;
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-4xl font-bold text-white mb-2">Internship Management</h1>
          <p className="text-gray-400">Manage internship positions</p>
        </div>
        <Link
          to="/admin/internships/new"
          className="btn-primary inline-flex items-center gap-2"
        >
          <PlusIcon className="h-5 w-5" />
          Create New Internship
        </Link>
      </div>

      {internships.length === 0 ? (
        <div className="card-premium text-center py-12">
          <p className="text-gray-400 mb-4">No internships found</p>
          <Link to="/admin/internships/new" className="btn-primary">
            Create First Internship
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {internships.map((internship) => (
            <div key={internship._id} className="card-premium">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-2xl font-bold text-accent">{internship.title}</h3>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      internship.isActive
                        ? 'bg-teal-500/20 text-teal-400 border border-teal-500/30'
                        : 'bg-gray-500/20 text-gray-400 border border-gray-500/30'
                    }`}>
                      {internship.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </div>
                  <p className="text-gray-300 mb-4">{internship.description}</p>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div>
                      <span className="text-gray-400">Duration:</span>
                      <p className="text-white font-semibold">{internship.duration}</p>
                    </div>
                    <div>
                      <span className="text-gray-400">Type:</span>
                      <p className="text-white font-semibold">{internship.type}</p>
                    </div>
                    <div>
                      <span className="text-gray-400">Stipend:</span>
                      <p className="text-white font-semibold">{internship.stipend}</p>
                    </div>
                    <div>
                      <span className="text-gray-400">Openings:</span>
                      <p className="text-white font-semibold">{internship.openings}</p>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 ml-4">
                  <button
                    onClick={() => toggleActive(internship._id, internship.isActive)}
                    className="p-2 rounded-lg bg-primary-700 hover:bg-primary-600 text-gray-300 hover:text-white transition-colors"
                    title={internship.isActive ? 'Deactivate' : 'Activate'}
                  >
                    {internship.isActive ? (
                      <EyeSlashIcon className="h-5 w-5" />
                    ) : (
                      <EyeIcon className="h-5 w-5" />
                    )}
                  </button>
                  <Link
                    to={`/admin/internships/${internship._id}/edit`}
                    className="p-2 rounded-lg bg-accent-500/20 hover:bg-accent-500/30 text-accent-400 transition-colors"
                    title="Edit"
                  >
                    <PencilIcon className="h-5 w-5" />
                  </Link>
                  <button
                    onClick={() => deleteInternship(internship._id)}
                    className="p-2 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-red-400 transition-colors"
                    title="Delete"
                  >
                    <TrashIcon className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Internships;

