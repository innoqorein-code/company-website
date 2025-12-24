import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAdminAuthAxios } from '../../utils/auth';
import { ArrowLeftIcon } from '@heroicons/react/24/outline';

function CreateInternship() {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    duration: '',
    type: 'Remote',
    stipend: '',
    openings: 1,
    isActive: true,
    responsibilities: [''],
    skills: ['']
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleArrayChange = (field, index, value) => {
    const newArray = [...formData[field]];
    newArray[index] = value;
    setFormData({
      ...formData,
      [field]: newArray
    });
  };

  const addArrayItem = (field) => {
    setFormData({
      ...formData,
      [field]: [...formData[field], '']
    });
  };

  const removeArrayItem = (field, index) => {
    const newArray = formData[field].filter((_, i) => i !== index);
    setFormData({
      ...formData,
      [field]: newArray
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // Filter out empty strings from arrays
      const dataToSend = {
        ...formData,
        responsibilities: formData.responsibilities.filter(r => r.trim() !== ''),
        skills: formData.skills.filter(s => s.trim() !== '')
      };

      const axios = getAdminAuthAxios();
      const response = await axios.post('/admin/internships', dataToSend);

      if (response.data.success) {
        navigate('/admin/internships');
      }
    } catch (error) {
      setError(error.response?.data?.message || 'Error creating internship');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="flex items-center gap-4 mb-8">
        <button
          onClick={() => navigate('/admin/internships')}
          className="p-2 rounded-lg bg-primary-700 hover:bg-primary-600 text-gray-300 hover:text-white transition-colors"
        >
          <ArrowLeftIcon className="h-5 w-5" />
        </button>
        <div>
          <h1 className="text-4xl font-bold text-white mb-2">Create New Internship</h1>
          <p className="text-gray-400">Add a new internship position</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="card-premium space-y-6">
        {error && (
          <div className="bg-red-500/20 border border-red-500/50 text-red-300 px-4 py-3 rounded-lg">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="md:col-span-2">
            <label className="block text-sm font-semibold text-gray-300 mb-2">
              Title <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 bg-primary-800 border border-primary-700 rounded-lg text-gray-100 focus:ring-2 focus:ring-accent-500 focus:border-accent-500 outline-none"
              placeholder="e.g., React Native Developer Intern"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-semibold text-gray-300 mb-2">
              Description <span className="text-red-400">*</span>
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              rows="6"
              className="w-full px-4 py-3 bg-primary-800 border border-primary-700 rounded-lg text-gray-100 focus:ring-2 focus:ring-accent-500 focus:border-accent-500 outline-none resize-none"
              placeholder="Detailed description of the internship..."
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-300 mb-2">
              Duration <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              name="duration"
              value={formData.duration}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 bg-primary-800 border border-primary-700 rounded-lg text-gray-100 focus:ring-2 focus:ring-accent-500 focus:border-accent-500 outline-none"
              placeholder="e.g., 3 months, 6 months"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-300 mb-2">
              Type <span className="text-red-400">*</span>
            </label>
            <select
              name="type"
              value={formData.type}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 bg-primary-800 border border-primary-700 rounded-lg text-gray-100 focus:ring-2 focus:ring-accent-500 focus:border-accent-500 outline-none"
            >
              <option value="Remote">Remote</option>
              <option value="Hybrid">Hybrid</option>
              <option value="On-site">On-site</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-300 mb-2">
              Stipend <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              name="stipend"
              value={formData.stipend}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 bg-primary-800 border border-primary-700 rounded-lg text-gray-100 focus:ring-2 focus:ring-accent-500 focus:border-accent-500 outline-none"
              placeholder="e.g., ₹5,000/month, Unpaid, Performance-based"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-300 mb-2">
              Openings <span className="text-red-400">*</span>
            </label>
            <input
              type="number"
              name="openings"
              value={formData.openings}
              onChange={handleChange}
              required
              min="1"
              className="w-full px-4 py-3 bg-primary-800 border border-primary-700 rounded-lg text-gray-100 focus:ring-2 focus:ring-accent-500 focus:border-accent-500 outline-none"
            />
          </div>

          <div className="md:col-span-2">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                name="isActive"
                checked={formData.isActive}
                onChange={handleChange}
                className="h-4 w-4 text-accent-500 focus:ring-accent-500 border-primary-700 rounded bg-primary-800"
              />
              <span className="text-sm font-semibold text-gray-300">Active (Visible to users)</span>
            </label>
          </div>
        </div>

        <div className="border-t border-primary-700 pt-6">
          <label className="block text-sm font-semibold text-gray-300 mb-4">
            Responsibilities
          </label>
          {formData.responsibilities.map((resp, index) => (
            <div key={index} className="flex gap-2 mb-2">
              <input
                type="text"
                value={resp}
                onChange={(e) => handleArrayChange('responsibilities', index, e.target.value)}
                className="flex-1 px-4 py-2 bg-primary-800 border border-primary-700 rounded-lg text-gray-100 focus:ring-2 focus:ring-accent-500 focus:border-accent-500 outline-none"
                placeholder="Enter responsibility..."
              />
              {formData.responsibilities.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeArrayItem('responsibilities', index)}
                  className="px-4 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-400 rounded-lg transition-colors"
                >
                  Remove
                </button>
              )}
            </div>
          ))}
          <button
            type="button"
            onClick={() => addArrayItem('responsibilities')}
            className="mt-2 px-4 py-2 bg-accent-500/20 hover:bg-accent-500/30 text-accent-400 rounded-lg transition-colors"
          >
            + Add Responsibility
          </button>
        </div>

        <div className="border-t border-primary-700 pt-6">
          <label className="block text-sm font-semibold text-gray-300 mb-4">
            Required Skills
          </label>
          {formData.skills.map((skill, index) => (
            <div key={index} className="flex gap-2 mb-2">
              <input
                type="text"
                value={skill}
                onChange={(e) => handleArrayChange('skills', index, e.target.value)}
                className="flex-1 px-4 py-2 bg-primary-800 border border-primary-700 rounded-lg text-gray-100 focus:ring-2 focus:ring-accent-500 focus:border-accent-500 outline-none"
                placeholder="Enter skill..."
              />
              {formData.skills.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeArrayItem('skills', index)}
                  className="px-4 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-400 rounded-lg transition-colors"
                >
                  Remove
                </button>
              )}
            </div>
          ))}
          <button
            type="button"
            onClick={() => addArrayItem('skills')}
            className="mt-2 px-4 py-2 bg-accent-500/20 hover:bg-accent-500/30 text-accent-400 rounded-lg transition-colors"
          >
            + Add Skill
          </button>
        </div>

        <div className="flex gap-4 pt-6 border-t border-primary-700">
          <button
            type="submit"
            disabled={loading}
            className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Creating...' : 'Create Internship'}
          </button>
          <button
            type="button"
            onClick={() => navigate('/admin/internships')}
            className="btn-secondary"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default CreateInternship;

