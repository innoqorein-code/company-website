import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import Home from './pages/Home';
import Services from './pages/Services';
import About from './pages/About';
import Contact from './pages/Contact';
import Internships from './pages/Internships';
import ApplyInternship from './pages/ApplyInternship';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import AdminLayout from './components/admin/AdminLayout';
import Dashboard from './pages/admin/Dashboard';
import InternshipsAdmin from './pages/admin/Internships';
import CreateInternship from './pages/admin/CreateInternship';
import EditInternship from './pages/admin/EditInternship';
import Applications from './pages/admin/Applications';
import ApplicationDetail from './pages/admin/ApplicationDetail';
import Contacts from './pages/admin/Contacts';
import { initScrollAnimations } from './utils/scrollAnimation';

function App() {
  const location = useLocation();

  useEffect(() => {
    // Initialize scroll animations
    initScrollAnimations();
    
    // Re-initialize on route change
    setTimeout(() => {
      initScrollAnimations();
    }, 100);
    
    // Smooth scroll to top on route change
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);

  const isAdminRoute = location.pathname.startsWith('/admin');
  const isAuthRoute = location.pathname === '/login' || location.pathname === '/register';

  return (
    <div className="min-h-screen flex flex-col bg-primary-900">
      {!isAdminRoute && !isAuthRoute && (
        <>
          <a href="#main-content" className="skip-to-main">
            Skip to main content
          </a>
          <Navbar />
        </>
      )}
      <main id="main-content" className="flex-grow" role="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
              <Route path="/internships" element={<Internships />} />
              <Route path="/internships/apply" element={<ApplyInternship />} />
              <Route path="/privacy" element={<Privacy />} />
              <Route path="/terms" element={<Terms />} />
              
              {/* Auth Routes */}
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/profile" element={<Profile />} />
              
              {/* Admin Routes */}
              <Route path="/admin" element={<AdminLayout />}>
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="internships" element={<InternshipsAdmin />} />
            <Route path="internships/new" element={<CreateInternship />} />
            <Route path="internships/:id/edit" element={<EditInternship />} />
            <Route path="applications" element={<Applications />} />
            <Route path="applications/:id" element={<ApplicationDetail />} />
            <Route path="contacts" element={<Contacts />} />
          </Route>
        </Routes>
      </main>
      {!isAdminRoute && !isAuthRoute && (
        <>
          <Footer />
          <BackToTop />
        </>
      )}
    </div>
  );
}

export default App;

