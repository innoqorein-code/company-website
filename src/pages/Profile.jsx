import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { getAuthAxios, logoutUser, getUserData } from '../utils/auth';
import {
  UserIcon,
  EnvelopeIcon,
  PhoneIcon,
  AcademicCapIcon,
  CodeBracketIcon,
  GlobeAltIcon,
  LockClosedIcon,
  PencilIcon,
  DocumentTextIcon,
  ClockIcon,
  CheckCircleIcon,
  XCircleIcon,
  CalendarIcon,
  BuildingOfficeIcon,
  BriefcaseIcon,
  ChartBarIcon
} from '@heroicons/react/24/outline';

function Profile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    college: '',
    degree: '',
    year: '',
    github: '',
    portfolio: '',
    bio: ''
  });
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [activeTab, setActiveTab] = useState('profile');
  const [message, setMessage] = useState({ type: '', text: '' });
  const [applications, setApplications] = useState([]);
  const [loadingApplications, setLoadingApplications] = useState(false);
  const [selectedApplication, setSelectedApplication] = useState(null);
  const [applicationStats, setApplicationStats] = useState({
    total: 0,
    applied: 0,
    shortlisted: 0,
    interview: 0,
    selected: 0,
    rejected: 0
  });
  const [contacts, setContacts] = useState([]);
  const [loadingContacts, setLoadingContacts] = useState(false);
  const [selectedContact, setSelectedContact] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const userData = getUserData();
    if (!userData) {
      navigate('/login');
      return;
    }
    fetchProfile();
  }, [navigate]);

  const fetchProfile = async () => {
    try {
      const axios = getAuthAxios();
      const response = await axios.get('/auth/profile');
      if (response.data.success) {
        const userData = response.data.data;
        setUser(userData);
        setFormData({
          name: userData.name || '',
          phone: userData.phone || '',
          college: userData.college || '',
          degree: userData.degree || '',
          year: userData.year || '',
          github: userData.github || '',
          portfolio: userData.portfolio || '',
          bio: userData.bio || ''
        });
      }
    } catch (error) {
      console.error('Error fetching profile:', error);
      if (error.response?.status === 401) {
        logoutUser();
        navigate('/login');
      }
    } finally {
      setLoading(false);
    }
  };

  const fetchApplications = async () => {
    setLoadingApplications(true);
    try {
      const axios = getAuthAxios();
      const response = await axios.get('/auth/applications');
      if (response.data.success) {
        const fetchedApplications = response.data.data;
        setApplications(fetchedApplications);
        
        // Calculate stats
        const stats = {
          total: fetchedApplications.length,
          applied: fetchedApplications.filter(app => app.status === 'Applied').length,
          shortlisted: fetchedApplications.filter(app => app.status === 'Shortlisted').length,
          interview: fetchedApplications.filter(app => app.status === 'Interview').length,
          selected: fetchedApplications.filter(app => app.status === 'Selected').length,
          rejected: fetchedApplications.filter(app => app.status === 'Rejected').length,
        };
        setApplicationStats(stats);
      }
    } catch (error) {
      console.error('Error fetching applications:', error);
      setMessage({ type: 'error', text: error.response?.data?.message || 'Failed to fetch applications.' });
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    } finally {
      setLoadingApplications(false);
    }
  };

  const fetchContacts = async () => {
    setLoadingContacts(true);
    try {
      const axios = getAuthAxios();
      const response = await axios.get('/auth/contacts');
      if (response.data.success) {
        setContacts(response.data.data);
      }
    } catch (error) {
      console.error('Error fetching contacts:', error);
      setMessage({ type: 'error', text: error.response?.data?.message || 'Failed to fetch messages.' });
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    } finally {
      setLoadingContacts(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Applied': return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
      case 'Shortlisted': return 'bg-accent-500/20 text-accent-400 border-accent-500/30';
      case 'Interview': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'Selected': return 'bg-teal-500/20 text-teal-400 border-teal-500/30';
      case 'Rejected': return 'bg-red-500/20 text-red-400 border-red-500/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Selected': return <CheckCircleIcon className="h-4 w-4" />;
      case 'Rejected': return <XCircleIcon className="h-4 w-4" />;
      case 'Shortlisted': return <BriefcaseIcon className="h-4 w-4" />;
      case 'Interview': return <ClockIcon className="h-4 w-4" />;
      case 'Applied': return <DocumentTextIcon className="h-4 w-4" />;
      default: return null;
    }
  };

  const getContactStatusColor = (status) => {
    switch (status) {
      case 'New': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'Read': return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
      case 'Replied': return 'bg-teal-500/20 text-teal-400 border-teal-500/30';
      case 'Archived': return 'bg-primary-700/50 text-gray-500 border-primary-700';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handlePasswordChange = (e) => {
    setPasswordData({
      ...passwordData,
      [e.target.name]: e.target.value
    });
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    try {
      const axios = getAuthAxios();
      const response = await axios.put('/auth/profile', formData);
      if (response.data.success) {
        setUser(response.data.data);
        localStorage.setItem('userData', JSON.stringify(response.data.data));
        setEditing(false);
        setMessage({ type: 'success', text: 'Profile updated successfully!' });
        setTimeout(() => setMessage({ type: '', text: '' }), 3000);
      }
    } catch (error) {
      setMessage({ type: 'error', text: error.response?.data?.message || 'Error updating profile' });
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setMessage({ type: 'error', text: 'New passwords do not match' });
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
      return;
    }

    if (passwordData.newPassword.length < 6) {
      setMessage({ type: 'error', text: 'Password must be at least 6 characters' });
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
      return;
    }

    try {
      const axios = getAuthAxios();
      const response = await axios.put('/auth/change-password', {
        currentPassword: passwordData.currentPassword,
        newPassword: passwordData.newPassword
      });
      if (response.data.success) {
        setMessage({ type: 'success', text: 'Password changed successfully!' });
        setPasswordData({
          currentPassword: '',
          newPassword: '',
          confirmPassword: ''
        });
        setTimeout(() => setMessage({ type: '', text: '' }), 3000);
      }
    } catch (error) {
      setMessage({ type: 'error', text: error.response?.data?.message || 'Error changing password' });
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    }
  };

  const handleLogout = () => {
    logoutUser();
    navigate('/');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-primary-900 flex items-center justify-center">
        <div className="text-gray-400">Loading profile...</div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="bg-primary-900">
      {/* Header */}
      <section className="relative bg-gradient-dark overflow-hidden pt-20 pb-12 md:pt-24 md:pb-16">
        <div className="container-custom text-center relative z-10">
          <h1 className="text-6xl md:text-7xl font-bold mb-6">
            <span className="text-accent">My</span> <span className="text-teal">Profile</span>
          </h1>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto">
            Manage your account settings and profile information
          </p>
        </div>
      </section>

      <div className="section-padding">
        <div className="container-custom">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">
            My <span className="text-accent">Profile</span>
          </h1>
          <p className="text-gray-400">Manage your account settings and profile information</p>
        </div>

        {message.text && (
          <div className={`mb-6 p-4 rounded-lg ${
            message.type === 'success'
              ? 'bg-teal-500/20 border border-teal-500/50 text-teal-300'
              : 'bg-red-500/20 border border-red-500/50 text-red-300'
          }`}>
            {message.text}
          </div>
        )}

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 mb-6 border-b border-primary-700">
          <button
            onClick={() => setActiveTab('profile')}
            className={`px-6 py-3 font-semibold transition-colors flex items-center gap-2 ${
              activeTab === 'profile'
                ? 'text-accent-400 border-b-2 border-accent-400'
                : 'text-gray-400 hover:text-gray-300'
            }`}
          >
            <UserIcon className="h-5 w-5" />
            Profile
          </button>
          <button
            onClick={() => {
              setActiveTab('applications');
              fetchApplications();
            }}
            className={`px-6 py-3 font-semibold transition-colors flex items-center gap-2 ${
              activeTab === 'applications'
                ? 'text-accent-400 border-b-2 border-accent-400'
                : 'text-gray-400 hover:text-gray-300'
            }`}
          >
            <BriefcaseIcon className="h-5 w-5" />
            My Applications
            {applications.length > 0 && (
              <span className="px-2 py-1 bg-accent-500/20 text-accent-400 rounded-full text-xs">
                {applications.length}
              </span>
            )}
          </button>
          <button
            onClick={() => {
              setActiveTab('stats');
              fetchApplications();
            }}
            className={`px-6 py-3 font-semibold transition-colors flex items-center gap-2 ${
              activeTab === 'stats'
                ? 'text-accent-400 border-b-2 border-accent-400'
                : 'text-gray-400 hover:text-gray-300'
            }`}
          >
            <ChartBarIcon className="h-5 w-5" />
            Statistics
          </button>
          <button
            onClick={() => {
              setActiveTab('contacts');
              fetchContacts();
            }}
            className={`px-6 py-3 font-semibold transition-colors flex items-center gap-2 ${
              activeTab === 'contacts'
                ? 'text-accent-400 border-b-2 border-accent-400'
                : 'text-gray-400 hover:text-gray-300'
            }`}
          >
            <EnvelopeIcon className="h-5 w-5" />
            My Messages
            {contacts.length > 0 && (
              <span className="px-2 py-1 bg-accent-500/20 text-accent-400 rounded-full text-xs">
                {contacts.length}
              </span>
            )}
          </button>
          <button
            onClick={() => setActiveTab('password')}
            className={`px-6 py-3 font-semibold transition-colors flex items-center gap-2 ${
              activeTab === 'password'
                ? 'text-accent-400 border-b-2 border-accent-400'
                : 'text-gray-400 hover:text-gray-300'
            }`}
          >
            <LockClosedIcon className="h-5 w-5" />
            Security
          </button>
        </div>

        {/* Profile Tab */}
        {activeTab === 'profile' && (
          <div className="card-premium">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-white">Profile Information</h2>
              {!editing && (
                <button
                  onClick={() => setEditing(true)}
                  className="btn-secondary inline-flex items-center gap-2"
                >
                  <PencilIcon className="h-5 w-5" />
                  Edit Profile
                </button>
              )}
            </div>

            {editing ? (
              <form onSubmit={handleUpdateProfile} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-300 mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-primary-800 border border-primary-700 rounded-lg text-gray-100 focus:ring-2 focus:ring-accent-500 focus:border-accent-500 outline-none"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-300 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-primary-800 border border-primary-700 rounded-lg text-gray-100 focus:ring-2 focus:ring-accent-500 focus:border-accent-500 outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-300 mb-2">
                      College/University
                    </label>
                    <input
                      type="text"
                      name="college"
                      value={formData.college}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-primary-800 border border-primary-700 rounded-lg text-gray-100 focus:ring-2 focus:ring-accent-500 focus:border-accent-500 outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-300 mb-2">
                      Degree
                    </label>
                    <input
                      type="text"
                      name="degree"
                      value={formData.degree}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-primary-800 border border-primary-700 rounded-lg text-gray-100 focus:ring-2 focus:ring-accent-500 focus:border-accent-500 outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-300 mb-2">
                      Year
                    </label>
                    <input
                      type="text"
                      name="year"
                      value={formData.year}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-primary-800 border border-primary-700 rounded-lg text-gray-100 focus:ring-2 focus:ring-accent-500 focus:border-accent-500 outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-300 mb-2">
                      GitHub Profile
                    </label>
                    <input
                      type="url"
                      name="github"
                      value={formData.github}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-primary-800 border border-primary-700 rounded-lg text-gray-100 focus:ring-2 focus:ring-accent-500 focus:border-accent-500 outline-none"
                      placeholder="https://github.com/username"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-300 mb-2">
                      Portfolio/Website
                    </label>
                    <input
                      type="url"
                      name="portfolio"
                      value={formData.portfolio}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-primary-800 border border-primary-700 rounded-lg text-gray-100 focus:ring-2 focus:ring-accent-500 focus:border-accent-500 outline-none"
                      placeholder="https://yourportfolio.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-300 mb-2">
                    Bio
                  </label>
                  <textarea
                    name="bio"
                    value={formData.bio}
                    onChange={handleChange}
                    rows="4"
                    className="w-full px-4 py-3 bg-primary-800 border border-primary-700 rounded-lg text-gray-100 focus:ring-2 focus:ring-accent-500 focus:border-accent-500 outline-none resize-none"
                    placeholder="Tell us about yourself..."
                  />
                </div>

                <div className="flex gap-4">
                  <button type="submit" className="btn-primary">
                    Save Changes
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setEditing(false);
                      fetchProfile();
                    }}
                    className="btn-secondary"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex items-start gap-3">
                    <UserIcon className="h-5 w-5 text-teal-400 flex-shrink-0 mt-1" />
                    <div>
                      <p className="text-sm text-gray-400">Name</p>
                      <p className="text-white font-semibold">{user.name}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <EnvelopeIcon className="h-5 w-5 text-teal-400 flex-shrink-0 mt-1" />
                    <div>
                      <p className="text-sm text-gray-400">Email</p>
                      <p className="text-white font-semibold">{user.email}</p>
                    </div>
                  </div>

                  {user.phone && (
                    <div className="flex items-start gap-3">
                      <PhoneIcon className="h-5 w-5 text-teal-400 flex-shrink-0 mt-1" />
                      <div>
                        <p className="text-sm text-gray-400">Phone</p>
                        <p className="text-white font-semibold">{user.phone}</p>
                      </div>
                    </div>
                  )}

                  {user.college && (
                    <div className="flex items-start gap-3">
                      <AcademicCapIcon className="h-5 w-5 text-teal-400 flex-shrink-0 mt-1" />
                      <div>
                        <p className="text-sm text-gray-400">College</p>
                        <p className="text-white font-semibold">{user.college}</p>
                      </div>
                    </div>
                  )}

                  {user.degree && (
                    <div>
                      <p className="text-sm text-gray-400">Degree & Year</p>
                      <p className="text-white font-semibold">{user.degree} {user.year && `- ${user.year}`}</p>
                    </div>
                  )}

                  {user.github && (
                    <div className="flex items-start gap-3">
                      <CodeBracketIcon className="h-5 w-5 text-teal-400 flex-shrink-0 mt-1" />
                      <div>
                        <p className="text-sm text-gray-400">GitHub</p>
                        <a
                          href={user.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-teal-400 hover:text-teal-300"
                        >
                          {user.github}
                        </a>
                      </div>
                    </div>
                  )}

                  {user.portfolio && (
                    <div className="flex items-start gap-3">
                      <GlobeAltIcon className="h-5 w-5 text-teal-400 flex-shrink-0 mt-1" />
                      <div>
                        <p className="text-sm text-gray-400">Portfolio</p>
                        <a
                          href={user.portfolio}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-teal-400 hover:text-teal-300"
                        >
                          {user.portfolio}
                        </a>
                      </div>
                    </div>
                  )}
                </div>

                {user.bio && (
                  <div>
                    <p className="text-sm text-gray-400 mb-2">Bio</p>
                    <p className="text-gray-200 leading-relaxed">{user.bio}</p>
                  </div>
                )}

                <div className="pt-6 border-t border-primary-700">
                  <button
                    onClick={handleLogout}
                    className="btn-secondary text-red-400 border-red-500/50 hover:bg-red-500/10"
                  >
                    Logout
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Statistics Tab */}
        {activeTab === 'stats' && (
          <div className="card-premium">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
              <ChartBarIcon className="h-6 w-6 text-accent-400" />
              Application Statistics
            </h2>
            
            {loadingApplications ? (
              <div className="text-center py-8 text-gray-400">Loading statistics...</div>
            ) : (
              <div className="space-y-6">
                {/* Stats Overview */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                  <div className="bg-primary-800 border border-primary-700 rounded-lg p-4 text-center">
                    <p className="text-3xl font-bold text-white mb-1">{applicationStats.total}</p>
                    <p className="text-sm text-gray-400">Total</p>
                  </div>
                  <div className="bg-primary-800 border border-primary-700 rounded-lg p-4 text-center">
                    <p className="text-3xl font-bold text-gray-400 mb-1">{applicationStats.applied}</p>
                    <p className="text-sm text-gray-400">Applied</p>
                  </div>
                  <div className="bg-primary-800 border border-accent-500/30 rounded-lg p-4 text-center">
                    <p className="text-3xl font-bold text-accent-400 mb-1">{applicationStats.shortlisted}</p>
                    <p className="text-sm text-gray-400">Shortlisted</p>
                  </div>
                  <div className="bg-primary-800 border border-blue-500/30 rounded-lg p-4 text-center">
                    <p className="text-3xl font-bold text-blue-400 mb-1">{applicationStats.interview}</p>
                    <p className="text-sm text-gray-400">Interview</p>
                  </div>
                  <div className="bg-primary-800 border border-teal-500/30 rounded-lg p-4 text-center">
                    <p className="text-3xl font-bold text-teal-400 mb-1">{applicationStats.selected}</p>
                    <p className="text-sm text-gray-400">Selected</p>
                  </div>
                  <div className="bg-primary-800 border border-red-500/30 rounded-lg p-4 text-center">
                    <p className="text-3xl font-bold text-red-400 mb-1">{applicationStats.rejected}</p>
                    <p className="text-sm text-gray-400">Rejected</p>
                  </div>
                </div>

                {/* Status Breakdown */}
                {applications.length > 0 && (
                  <div className="bg-primary-800 border border-primary-700 rounded-lg p-6">
                    <h3 className="text-lg font-bold text-white mb-4">Status Breakdown</h3>
                    <div className="space-y-3">
                      {['Applied', 'Shortlisted', 'Interview', 'Selected', 'Rejected'].map((status) => {
                        const count = applications.filter(a => a.status === status).length;
                        const percentage = applicationStats.total > 0 
                          ? ((count / applicationStats.total) * 100).toFixed(1) 
                          : 0;
                        return (
                          <div key={status}>
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-gray-300 font-semibold">{status}</span>
                              <span className="text-gray-400 text-sm">{count} ({percentage}%)</span>
                            </div>
                            <div className="w-full bg-primary-700 rounded-full h-2">
                              <div
                                className={`h-2 rounded-full transition-all ${
                                  status === 'Selected' ? 'bg-teal-500' :
                                  status === 'Shortlisted' ? 'bg-accent-500' :
                                  status === 'Interview' ? 'bg-blue-500' :
                                  status === 'Rejected' ? 'bg-red-500' :
                                  'bg-gray-500'
                                }`}
                                style={{ width: `${percentage}%` }}
                              ></div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {applications.length === 0 && (
                  <div className="text-center py-12">
                    <p className="text-gray-400 mb-4">No applications yet. Start applying to see your statistics!</p>
                    <Link to="/internships/apply" className="btn-primary inline-block">
                      Apply for Internship
                    </Link>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* Applications Tab */}
        {activeTab === 'applications' && (
          <div className="card-premium">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                <BriefcaseIcon className="h-6 w-6 text-accent-400" />
                My Internship Applications
              </h2>
              <Link
                to="/internships/apply"
                className="btn-primary text-sm px-4 py-2"
              >
                + New Application
              </Link>
            </div>
            
            {loadingApplications ? (
              <div className="text-center py-8 text-gray-400">Loading applications...</div>
            ) : applications.length === 0 ? (
              <div className="text-center py-12">
                <BriefcaseIcon className="h-16 w-16 text-gray-600 mx-auto mb-4" />
                <p className="text-gray-400 mb-4 text-lg">You haven't applied for any internships yet.</p>
                <Link
                  to="/internships/apply"
                  className="btn-primary inline-block"
                >
                  Apply for Internship
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {/* Filter/Sort Options */}
                <div className="flex flex-wrap gap-2 mb-4">
                  <button
                    onClick={() => setApplications([...applications].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)))}
                    className="px-4 py-2 bg-primary-800 border border-primary-700 rounded-lg text-gray-300 hover:bg-primary-700 text-sm"
                  >
                    Latest First
                  </button>
                  <button
                    onClick={() => setApplications([...applications].sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt)))}
                    className="px-4 py-2 bg-primary-800 border border-primary-700 rounded-lg text-gray-300 hover:bg-primary-700 text-sm"
                  >
                    Oldest First
                  </button>
                </div>

                {applications.map((application) => (
                  <div
                    key={application._id}
                    className="bg-primary-800 border border-primary-700 rounded-lg p-6 hover:border-accent-500/50 transition-all cursor-pointer"
                    onClick={() => setSelectedApplication(selectedApplication?._id === application._id ? null : application)}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          {getStatusIcon(application.status)}
                          <h3 className="text-xl font-bold text-accent-400">
                            {application.role}
                          </h3>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-gray-400">
                          <span className="flex items-center gap-1">
                            <CalendarIcon className="h-4 w-4" />
                            {new Date(application.createdAt).toLocaleDateString('en-US', {
                              year: 'numeric',
                              month: 'short',
                              day: 'numeric'
                            })}
                          </span>
                          {application.updatedAt && application.updatedAt !== application.createdAt && (
                            <span className="flex items-center gap-1">
                              <ClockIcon className="h-4 w-4" />
                              Updated: {new Date(application.updatedAt).toLocaleDateString('en-US', {
                                month: 'short',
                                day: 'numeric'
                              })}
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span
                          className={`px-4 py-2 rounded-full text-sm font-semibold border flex items-center gap-2 ${getStatusColor(application.status)}`}
                        >
                          {getStatusIcon(application.status)}
                          {application.status}
                        </span>
                      </div>
                    </div>
                    
                    {selectedApplication?._id === application._id && (
                      <div className="mt-4 pt-4 border-t border-primary-700 space-y-4 animate-fadeIn">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                          <div className="flex items-start gap-2">
                            <BuildingOfficeIcon className="h-5 w-5 text-teal-400 flex-shrink-0 mt-1" />
                            <div>
                              <span className="text-gray-400 block">College:</span>
                              <p className="text-white font-semibold">{application.college}</p>
                            </div>
                          </div>
                          <div className="flex items-start gap-2">
                            <AcademicCapIcon className="h-5 w-5 text-teal-400 flex-shrink-0 mt-1" />
                            <div>
                              <span className="text-gray-400 block">Degree & Year:</span>
                              <p className="text-white font-semibold">{application.degree} - {application.year}</p>
                            </div>
                          </div>
                          <div className="flex items-start gap-2">
                            <PhoneIcon className="h-5 w-5 text-teal-400 flex-shrink-0 mt-1" />
                            <div>
                              <span className="text-gray-400 block">Phone:</span>
                              <p className="text-white font-semibold">{application.phone}</p>
                            </div>
                          </div>
                          <div className="flex items-start gap-2">
                            <EnvelopeIcon className="h-5 w-5 text-teal-400 flex-shrink-0 mt-1" />
                            <div>
                              <span className="text-gray-400 block">Email:</span>
                              <p className="text-white font-semibold">{application.email}</p>
                            </div>
                          </div>
                          {application.github && (
                            <div className="flex items-start gap-2">
                              <CodeBracketIcon className="h-5 w-5 text-teal-400 flex-shrink-0 mt-1" />
                              <div>
                                <span className="text-gray-400 block">GitHub:</span>
                                <a
                                  href={application.github}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-teal-400 hover:text-teal-300 break-all"
                                >
                                  {application.github}
                                </a>
                              </div>
                            </div>
                          )}
                          {application.portfolio && (
                            <div className="flex items-start gap-2">
                              <GlobeAltIcon className="h-5 w-5 text-teal-400 flex-shrink-0 mt-1" />
                              <div>
                                <span className="text-gray-400 block">Portfolio:</span>
                                <a
                                  href={application.portfolio}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-teal-400 hover:text-teal-300 break-all"
                                >
                                  {application.portfolio}
                                </a>
                              </div>
                            </div>
                          )}
                        </div>

                        {application.why && (
                          <div className="bg-primary-900 rounded-lg p-4">
                            <span className="text-gray-400 text-sm font-semibold block mb-2">Why this internship:</span>
                            <p className="text-gray-200 leading-relaxed">{application.why}</p>
                          </div>
                        )}

                        {application.resumeURL && (
                          <div className="flex items-center gap-2">
                            <DocumentTextIcon className="h-5 w-5 text-accent-400" />
                            <a
                              href={`/api${application.resumeURL}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-accent-400 hover:text-accent-300 font-semibold flex items-center gap-2"
                            >
                              View Resume
                              <span className="text-xs">(Opens in new tab)</span>
                            </a>
                          </div>
                        )}

                        {/* Status Timeline */}
                        <div className="bg-primary-900 rounded-lg p-4">
                          <span className="text-gray-400 text-sm font-semibold block mb-3">Application Timeline:</span>
                          <div className="space-y-2">
                            <div className="flex items-center gap-2 text-sm">
                              <CheckCircleIcon className="h-4 w-4 text-teal-400" />
                              <span className="text-gray-300">Applied on {new Date(application.createdAt).toLocaleDateString('en-US', {
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric',
                                hour: '2-digit',
                                minute: '2-digit'
                              })}</span>
                            </div>
                            {application.status !== 'Applied' && (
                              <div className="flex items-center gap-2 text-sm">
                                <CheckCircleIcon className="h-4 w-4 text-accent-400" />
                                <span className="text-gray-300">Status updated to <span className="font-semibold text-accent-400">{application.status}</span></span>
                                {application.updatedAt && (
                                  <span className="text-gray-500 text-xs">
                                    ({new Date(application.updatedAt).toLocaleDateString('en-US', {
                                      month: 'short',
                                      day: 'numeric'
                                    })})
                                  </span>
                                )}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Contacts Tab */}
        {activeTab === 'contacts' && (
          <div className="card-premium">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                <EnvelopeIcon className="h-6 w-6 text-accent-400" />
                My Contact Messages
              </h2>
              <Link
                to="/contact"
                className="btn-primary text-sm px-4 py-2"
              >
                + New Message
              </Link>
            </div>
            
            {loadingContacts ? (
              <div className="text-center py-8 text-gray-400">Loading messages...</div>
            ) : contacts.length === 0 ? (
              <div className="text-center py-12">
                <EnvelopeIcon className="h-16 w-16 text-gray-600 mx-auto mb-4" />
                <p className="text-gray-400 mb-4 text-lg">You haven't sent any messages yet.</p>
                <Link
                  to="/contact"
                  className="btn-primary inline-block"
                >
                  Send a Message
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {contacts.map((contact) => (
                  <div
                    key={contact._id}
                    className="bg-primary-800 border border-primary-700 rounded-lg p-6 hover:border-accent-500/50 transition-all cursor-pointer"
                    onClick={() => setSelectedContact(selectedContact?._id === contact._id ? null : contact)}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <EnvelopeIcon className="h-5 w-5 text-teal-400" />
                          <h3 className="text-xl font-bold text-accent-400">
                            {contact.service || 'General Inquiry'}
                          </h3>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-gray-400">
                          <span className="flex items-center gap-1">
                            <CalendarIcon className="h-4 w-4" />
                            {new Date(contact.createdAt).toLocaleDateString('en-US', {
                              year: 'numeric',
                              month: 'short',
                              day: 'numeric'
                            })}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span
                          className={`px-4 py-2 rounded-full text-sm font-semibold border ${getContactStatusColor(contact.status)}`}
                        >
                          {contact.status}
                        </span>
                      </div>
                    </div>
                    
                    {selectedContact?._id === contact._id && (
                      <div className="mt-4 pt-4 border-t border-primary-700 space-y-4 animate-fadeIn">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                          <div className="flex items-start gap-2">
                            <UserIcon className="h-5 w-5 text-teal-400 flex-shrink-0 mt-1" />
                            <div>
                              <span className="text-gray-400 block">Name:</span>
                              <p className="text-white font-semibold">{contact.name}</p>
                            </div>
                          </div>
                          <div className="flex items-start gap-2">
                            <EnvelopeIcon className="h-5 w-5 text-teal-400 flex-shrink-0 mt-1" />
                            <div>
                              <span className="text-gray-400 block">Email:</span>
                              <p className="text-white font-semibold">{contact.email}</p>
                            </div>
                          </div>
                          {contact.phone && (
                            <div className="flex items-start gap-2">
                              <PhoneIcon className="h-5 w-5 text-teal-400 flex-shrink-0 mt-1" />
                              <div>
                                <span className="text-gray-400 block">Phone:</span>
                                <p className="text-white font-semibold">{contact.phone}</p>
                              </div>
                            </div>
                          )}
                          {contact.service && (
                            <div>
                              <span className="text-gray-400 block">Service:</span>
                              <p className="text-white font-semibold">{contact.service}</p>
                            </div>
                          )}
                        </div>

                        <div className="bg-primary-900 rounded-lg p-4">
                          <span className="text-gray-400 text-sm font-semibold block mb-2">Message:</span>
                          <p className="text-gray-200 leading-relaxed whitespace-pre-wrap">{contact.message}</p>
                        </div>

                        <div className="bg-primary-900 rounded-lg p-4">
                          <span className="text-gray-400 text-sm font-semibold block mb-3">Message Timeline:</span>
                          <div className="space-y-2">
                            <div className="flex items-center gap-2 text-sm">
                              <CheckCircleIcon className="h-4 w-4 text-teal-400" />
                              <span className="text-gray-300">Sent on {new Date(contact.createdAt).toLocaleDateString('en-US', {
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric',
                                hour: '2-digit',
                                minute: '2-digit'
                              })}</span>
                            </div>
                            {contact.status !== 'New' && (
                              <div className="flex items-center gap-2 text-sm">
                                <CheckCircleIcon className="h-4 w-4 text-accent-400" />
                                <span className="text-gray-300">Status: <span className="font-semibold text-accent-400">{contact.status}</span></span>
                                {contact.updatedAt && (
                                  <span className="text-gray-500 text-xs">
                                    ({new Date(contact.updatedAt).toLocaleDateString('en-US', {
                                      month: 'short',
                                      day: 'numeric'
                                    })})
                                  </span>
                                )}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Password Tab */}
        {activeTab === 'password' && (
          <div className="card-premium">
            <h2 className="text-2xl font-bold text-white mb-6">Change Password</h2>
            <form onSubmit={handleChangePassword} className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-300 mb-2">
                  Current Password
                </label>
                <input
                  type="password"
                  name="currentPassword"
                  value={passwordData.currentPassword}
                  onChange={handlePasswordChange}
                  className="w-full px-4 py-3 bg-primary-800 border border-primary-700 rounded-lg text-gray-100 focus:ring-2 focus:ring-accent-500 focus:border-accent-500 outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-300 mb-2">
                  New Password
                </label>
                <input
                  type="password"
                  name="newPassword"
                  value={passwordData.newPassword}
                  onChange={handlePasswordChange}
                  className="w-full px-4 py-3 bg-primary-800 border border-primary-700 rounded-lg text-gray-100 focus:ring-2 focus:ring-accent-500 focus:border-accent-500 outline-none"
                  required
                  minLength={6}
                />
                <p className="text-xs text-gray-400 mt-1">Minimum 6 characters</p>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-300 mb-2">
                  Confirm New Password
                </label>
                <input
                  type="password"
                  name="confirmPassword"
                  value={passwordData.confirmPassword}
                  onChange={handlePasswordChange}
                  className="w-full px-4 py-3 bg-primary-800 border border-primary-700 rounded-lg text-gray-100 focus:ring-2 focus:ring-accent-500 focus:border-accent-500 outline-none"
                  required
                  minLength={6}
                />
              </div>

              <button type="submit" className="btn-primary">
                Change Password
              </button>
            </form>
          </div>
        )}
        </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;

