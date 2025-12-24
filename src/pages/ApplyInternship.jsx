import { useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { 
  CheckCircleIcon, 
  ArrowLeftIcon,
  DocumentArrowUpIcon 
} from '@heroicons/react/24/outline';
import API_ENDPOINTS from '../config/api.js';

function ApplyInternship() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    college: '',
    degree: '',
    year: '',
    role: '',
    github: '',
    portfolio: '',
    why: '',
    resume: null
  });
  const [status, setStatus] = useState({ type: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [resumeFileName, setResumeFileName] = useState('');

  const roles = [
    'React Native Developer Intern',
    'UI/UX Designer Intern',
    'Web Developer Intern'
  ];

  const years = ['1st Year', '2nd Year', '3rd Year', '4th Year', 'Graduate', 'Post Graduate'];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.type !== 'application/pdf') {
        setStatus({ type: 'error', message: 'Please upload a PDF file only.' });
        return;
      }
      if (file.size > 5 * 1024 * 1024) { // 5MB limit
        setStatus({ type: 'error', message: 'File size should be less than 5MB.' });
        return;
      }
      setFormData({
        ...formData,
        resume: file
      });
      setResumeFileName(file.name);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: '', message: '' });

    try {
      const formDataToSend = new FormData();
      formDataToSend.append('name', formData.name);
      formDataToSend.append('email', formData.email);
      formDataToSend.append('phone', formData.phone);
      formDataToSend.append('college', formData.college);
      formDataToSend.append('degree', formData.degree);
      formDataToSend.append('year', formData.year);
      formDataToSend.append('role', formData.role);
      formDataToSend.append('github', formData.github);
      formDataToSend.append('portfolio', formData.portfolio);
      formDataToSend.append('why', formData.why);
      if (formData.resume) {
        formDataToSend.append('resume', formData.resume);
      }

      const response = await axios.post(`${API_ENDPOINTS.INTERNSHIPS}/apply`, formDataToSend, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });

      setStatus({
        type: 'success',
        message: response.data.message || 'Application submitted successfully! We will review your application and get back to you soon.'
      });
      
      // Reset form
      setFormData({
        name: '',
        email: '',
        phone: '',
        college: '',
        degree: '',
        year: '',
        role: '',
        github: '',
        portfolio: '',
        why: '',
        resume: null
      });
      setResumeFileName('');
    } catch (error) {
      setStatus({
        type: 'error',
        message: error.response?.data?.message || 'An error occurred. Please try again later.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-primary-900">
      {/* Header */}
      <section className="relative bg-gradient-dark overflow-hidden pt-20 pb-12 md:pt-24 md:pb-16">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1920&h=1080&fit=crop&q=80')`
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-primary-900/95 via-primary-900/90 to-primary-900/95"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-accent-500/20 via-transparent to-teal-500/20"></div>
        </div>
        <div className="container-custom text-center relative z-10">
          <h1 className="text-6xl md:text-7xl font-bold mb-6">
            <span className="text-accent">Apply for</span> <span className="text-teal">Internship</span>
          </h1>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto">
            Fill out the form below to apply for our internship program
          </p>
        </div>
      </section>

      {/* Application Form */}
      <section className="section-padding bg-primary-900">
        <div className="container-custom max-w-4xl">
          <div className="card-premium">
            <div className="mb-8">
              <Link to="/internships" className="inline-flex items-center text-accent-400 hover:text-accent-300 transition-colors mb-6">
                <ArrowLeftIcon className="h-5 w-5 mr-2" />
                Back to Internships
              </Link>
              <h2 className="text-4xl font-bold mb-4 text-accent">Internship Application Form</h2>
              <p className="text-gray-200">
                Please fill out all the required fields. We'll review your application and get back to you soon.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6" aria-label="Internship application form">
              {/* Personal Information */}
              <div>
                <h3 className="text-2xl font-bold mb-6 text-accent">Personal Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-gray-300 mb-2">
                      Full Name <span className="text-accent-400">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-primary-800 border border-primary-700 rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-accent-500 outline-none transition text-gray-100 placeholder-gray-500"
                      placeholder="Your full name"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-gray-300 mb-2">
                      Email <span className="text-accent-400">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-primary-800 border border-primary-700 rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-accent-500 outline-none transition text-gray-100 placeholder-gray-500"
                      placeholder="your.email@example.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-semibold text-gray-300 mb-2">
                      Phone Number <span className="text-accent-400">*</span>
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-primary-800 border border-primary-700 rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-accent-500 outline-none transition text-gray-100 placeholder-gray-500"
                      placeholder="+91 XXXXXXXXXX"
                    />
                  </div>
                </div>
              </div>

              {/* Educational Information */}
              <div>
                <h3 className="text-2xl font-bold mb-6 text-accent">Educational Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="college" className="block text-sm font-semibold text-gray-300 mb-2">
                      College Name <span className="text-accent-400">*</span>
                    </label>
                    <input
                      type="text"
                      id="college"
                      name="college"
                      value={formData.college}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-primary-800 border border-primary-700 rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-accent-500 outline-none transition text-gray-100 placeholder-gray-500"
                      placeholder="Your college/university name"
                    />
                  </div>

                  <div>
                    <label htmlFor="degree" className="block text-sm font-semibold text-gray-300 mb-2">
                      Degree <span className="text-accent-400">*</span>
                    </label>
                    <input
                      type="text"
                      id="degree"
                      name="degree"
                      value={formData.degree}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-primary-800 border border-primary-700 rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-accent-500 outline-none transition text-gray-100 placeholder-gray-500"
                      placeholder="e.g., B.Tech, BCA, MCA"
                    />
                  </div>

                  <div>
                    <label htmlFor="year" className="block text-sm font-semibold text-gray-300 mb-2">
                      Year <span className="text-accent-400">*</span>
                    </label>
                    <select
                      id="year"
                      name="year"
                      value={formData.year}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-primary-800 border border-primary-700 rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-accent-500 outline-none transition text-gray-100"
                    >
                      <option value="">Select Year</option>
                      {years.map((year, index) => (
                        <option key={index} value={year} className="bg-primary-800">
                          {year}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Internship Details */}
              <div>
                <h3 className="text-2xl font-bold mb-6 text-accent">Internship Details</h3>
                <div className="space-y-6">
                  <div>
                    <label htmlFor="role" className="block text-sm font-semibold text-gray-300 mb-2">
                      Internship Role <span className="text-accent-400">*</span>
                    </label>
                    <select
                      id="role"
                      name="role"
                      value={formData.role}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-primary-800 border border-primary-700 rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-accent-500 outline-none transition text-gray-100"
                    >
                      <option value="">Select a role</option>
                      {roles.map((role, index) => (
                        <option key={index} value={role} className="bg-primary-800">
                          {role}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="github" className="block text-sm font-semibold text-gray-300 mb-2">
                      GitHub Profile Link
                    </label>
                    <input
                      type="url"
                      id="github"
                      name="github"
                      value={formData.github}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-primary-800 border border-primary-700 rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-accent-500 outline-none transition text-gray-100 placeholder-gray-500"
                      placeholder="https://github.com/yourusername"
                    />
                  </div>

                  <div>
                    <label htmlFor="portfolio" className="block text-sm font-semibold text-gray-300 mb-2">
                      Portfolio / Website Link
                    </label>
                    <input
                      type="url"
                      id="portfolio"
                      name="portfolio"
                      value={formData.portfolio}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-primary-800 border border-primary-700 rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-accent-500 outline-none transition text-gray-100 placeholder-gray-500"
                      placeholder="https://yourportfolio.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="resume" className="block text-sm font-semibold text-gray-300 mb-2">
                      Resume (PDF) <span className="text-accent-400">*</span>
                    </label>
                    <div className="flex items-center gap-4">
                      <label className="flex-1 cursor-pointer">
                        <input
                          type="file"
                          id="resume"
                          name="resume"
                          accept=".pdf"
                          onChange={handleFileChange}
                          required
                          className="hidden"
                        />
                        <div className="w-full px-4 py-3 bg-primary-800 border border-primary-700 rounded-lg hover:border-accent-500 transition-colors flex items-center justify-center gap-2">
                          <DocumentArrowUpIcon className="h-5 w-5 text-accent-400" />
                          <span className="text-gray-200">
                            {resumeFileName || 'Choose PDF file (Max 5MB)'}
                          </span>
                        </div>
                      </label>
                    </div>
                    <p className="text-sm text-gray-400 mt-2">Only PDF files are accepted. Maximum file size: 5MB</p>
                  </div>

                  <div>
                    <label htmlFor="why" className="block text-sm font-semibold text-gray-300 mb-2">
                      Why do you want this internship? <span className="text-accent-400">*</span>
                    </label>
                    <textarea
                      id="why"
                      name="why"
                      value={formData.why}
                      onChange={handleChange}
                      required
                      rows="6"
                      className="w-full px-4 py-3 bg-primary-800 border border-primary-700 rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-accent-500 outline-none transition resize-none text-gray-100 placeholder-gray-500"
                      placeholder="Tell us why you're interested in this internship and what you hope to learn..."
                    />
                  </div>
                </div>
              </div>

              {status.message && (
                <div
                  className={`p-4 rounded-lg flex items-center gap-2 ${
                    status.type === 'success'
                      ? 'bg-teal-500/20 border border-teal-500/50 text-teal-300'
                      : 'bg-red-500/20 border border-red-500/50 text-red-300'
                  }`}
                >
                  {status.type === 'success' && <CheckCircleIcon className="h-5 w-5" />}
                  {status.message}
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed text-lg py-4"
              >
                {isSubmitting ? 'Submitting...' : 'Submit Application'}
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ApplyInternship;

