import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getAdminAuthAxios } from '../../utils/auth';
import {
  BriefcaseIcon,
  DocumentTextIcon,
  UserGroupIcon,
  ClockIcon,
  ArrowRightIcon,
  EnvelopeIcon
} from '@heroicons/react/24/outline';

function Dashboard() {
  const [stats, setStats] = useState({
    totalApplications: 0,
    activeInternships: 0,
    newApplicationsToday: 0,
    shortlistedCandidates: 0,
    totalContacts: 0,
    newContactsToday: 0,
    newContacts: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const axios = getAdminAuthAxios();
      const response = await axios.get('/admin/dashboard/stats');
      if (response.data.success) {
        setStats(response.data.data);
      }
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    {
      title: 'Total Applications',
      value: stats.totalApplications,
      icon: DocumentTextIcon,
      color: 'from-accent-500 to-accent-700',
      link: '/admin/applications'
    },
    {
      title: 'Active Internships',
      value: stats.activeInternships,
      icon: BriefcaseIcon,
      color: 'from-teal-500 to-teal-700',
      link: '/admin/internships'
    },
    {
      title: 'New Applications Today',
      value: stats.newApplicationsToday,
      icon: ClockIcon,
      color: 'from-accent-500 via-teal-500 to-accent-500',
      link: '/admin/applications?filter=today'
    },
    {
      title: 'Shortlisted Candidates',
      value: stats.shortlistedCandidates,
      icon: UserGroupIcon,
      color: 'from-teal-500 to-accent-500',
      link: '/admin/applications?status=Shortlisted'
    },
    {
      title: 'Total Contacts',
      value: stats.totalContacts,
      icon: EnvelopeIcon,
      color: 'from-blue-500 to-blue-700',
      link: '/admin/contacts'
    },
    {
      title: 'New Messages Today',
      value: stats.newContactsToday,
      icon: EnvelopeIcon,
      color: 'from-blue-500 via-accent-500 to-blue-500',
      link: '/admin/contacts?filter=today'
    },
    {
      title: 'Unread Messages',
      value: stats.newContacts,
      icon: EnvelopeIcon,
      color: 'from-blue-500 to-accent-500',
      link: '/admin/contacts?status=New'
    }
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-400">Loading dashboard...</div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-white mb-2">Dashboard</h1>
        <p className="text-gray-400">Welcome to the admin dashboard</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statCards.map((stat, index) => (
          <Link
            key={index}
            to={stat.link}
            className="card-premium group hover:scale-105 transition-transform duration-300"
          >
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center mb-4`}>
              <stat.icon className="h-6 w-6 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-1">{stat.value}</h3>
            <p className="text-gray-400 text-sm">{stat.title}</p>
            <div className="mt-4 flex items-center text-accent-400 text-sm group-hover:translate-x-1 transition-transform">
              View details
              <ArrowRightIcon className="h-4 w-4 ml-1" />
            </div>
          </Link>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card-premium">
          <h2 className="text-2xl font-bold text-white mb-4">Quick Actions</h2>
          <div className="space-y-3">
            <Link
              to="/admin/internships/new"
              className="block w-full btn-primary text-center"
            >
              Create New Internship
            </Link>
            <Link
              to="/admin/applications"
              className="block w-full btn-secondary text-center"
            >
              View All Applications
            </Link>
          </div>
        </div>

        <div className="card-premium">
          <h2 className="text-2xl font-bold text-white mb-4">Recent Activity</h2>
          <p className="text-gray-400">Activity feed will appear here</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;

