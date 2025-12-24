import { useState, useEffect } from 'react';
import { Outlet, useNavigate, useLocation, Link } from 'react-router-dom';
import { 
  HomeIcon,
  BriefcaseIcon,
  DocumentTextIcon,
  UserGroupIcon,
  EnvelopeIcon,
  ArrowRightOnRectangleIcon,
  Bars3Icon,
  XMarkIcon
} from '@heroicons/react/24/outline';
import { logoutAdmin, getAdminData, isAdminAuthenticated } from '../../utils/auth';

const logo = '/logo.png';

function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const adminData = getAdminData();

  useEffect(() => {
    if (!isAdminAuthenticated() || !adminData) {
      navigate('/login');
    }
  }, [adminData, navigate]);

  const handleLogout = () => {
    logoutAdmin();
    navigate('/admin/login');
  };

  const menuItems = [
    { path: '/admin/dashboard', label: 'Dashboard', icon: HomeIcon },
    { path: '/admin/internships', label: 'Internships', icon: BriefcaseIcon },
    { path: '/admin/applications', label: 'Applications', icon: DocumentTextIcon },
    { path: '/admin/contacts', label: 'Contacts', icon: EnvelopeIcon },
  ];

  const isActive = (path) => location.pathname === path;

  if (!adminData) {
    return null;
  }

  return (
    <div className="min-h-screen bg-primary-900">
      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-primary-800 border-r border-accent-500/20 transform transition-transform duration-300 ease-in-out ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      } lg:translate-x-0`}>
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center justify-between h-16 md:h-20 px-6 border-b border-accent-500/20">
            <Link to="/admin/dashboard" className="flex items-center">
              <img 
                src={logo} 
                alt="INNOQORE Logo" 
                className="h-20 md:h-24 lg:h-28 xl:h-32 2xl:h-36 w-auto logo-transparent"
                loading="eager"
              />
            </Link>
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden text-gray-400 hover:text-white"
            >
              <XMarkIcon className="h-6 w-6" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-6 space-y-2">
            {menuItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive(item.path)
                    ? 'bg-accent-500/20 text-accent-400 border border-accent-500/30'
                    : 'text-gray-300 hover:bg-primary-700 hover:text-white'
                }`}
              >
                <item.icon className="h-5 w-5" />
                <span className="font-semibold">{item.label}</span>
              </Link>
            ))}
          </nav>

          {/* User Info & Logout */}
          <div className="p-4 border-t border-accent-500/20">
            <div className="mb-4 px-4 py-2 bg-primary-700/50 rounded-lg">
              <p className="text-sm text-gray-400">Logged in as</p>
              <p className="text-sm font-semibold text-white">{adminData.email}</p>
              <p className="text-xs text-accent-400 capitalize">{adminData.role}</p>
            </div>
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-gray-300 hover:bg-red-500/20 hover:text-red-400 transition-colors"
            >
              <ArrowRightOnRectangleIcon className="h-5 w-5" />
              <span className="font-semibold">Logout</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="lg:pl-64">
        {/* Top Bar */}
        <div className="sticky top-0 z-40 bg-primary-800/95 backdrop-blur-sm border-b border-accent-500/20">
          <div className="flex items-center justify-between h-16 px-6">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden text-gray-400 hover:text-white"
            >
              <Bars3Icon className="h-6 w-6" />
            </button>
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-400">Admin Panel</span>
            </div>
          </div>
        </div>

        {/* Page Content */}
        <main className="p-6">
          <Outlet />
        </main>
      </div>

      {/* Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
}

export default AdminLayout;

