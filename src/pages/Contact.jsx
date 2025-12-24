import { useState } from 'react';
import axios from 'axios';
import { EnvelopeIcon, PhoneIcon, GlobeAltIcon, ClockIcon, CheckCircleIcon } from '@heroicons/react/24/outline';
import { getUserData } from '../utils/auth';
import API_ENDPOINTS from '../config/api.js';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });
  const [status, setStatus] = useState({ type: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const services = [
    'Business & Corporate Websites',
    'Gym, Salon & Local Business Websites',
    'Mobile App Development',
    'UI/UX Design',
    'Custom Software Solutions',
    'Maintenance & Technical Support',
    'Other'
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: '', message: '' });

    try {
      const userData = getUserData();
      const dataToSend = {
        ...formData,
        userId: userData?.id || null
      };
      
      const response = await axios.post(`${API_ENDPOINTS.CONTACTS}`, dataToSend);
      setStatus({
        type: 'success',
        message: response.data.message || 'Thank you for contacting us! We will get back to you soon.'
      });
      setFormData({
        name: '',
        email: '',
        phone: '',
        service: '',
        message: ''
      });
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
      {/* Header with Background Image */}
      <section className="relative bg-gradient-dark overflow-hidden pt-20 pb-12 md:pt-24 md:pb-16">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1552664730-d307ca884978?w=1920&h=1080&fit=crop&q=80')`
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-primary-900/95 via-primary-900/90 to-primary-900/95"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-accent-500/20 via-transparent to-teal-500/20"></div>
        </div>
        <div className="container-custom text-center relative z-10">
          <h1 className="text-6xl md:text-7xl font-bold mb-6">
            <span className="text-accent">Contact</span> <span className="text-teal">Us</span>
          </h1>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto">
            Let's discuss how we can help transform your business with innovative digital solutions
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section-padding bg-primary-900">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="card-premium">
              <h2 className="text-3xl font-bold mb-6 text-accent">Send us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-6" aria-label="Contact form">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-gray-300 mb-2">
                    Name <span className="text-accent-400" aria-label="required">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    aria-required="true"
                    aria-invalid={formData.name === '' ? 'false' : undefined}
                    className="w-full px-4 py-3 bg-primary-800 border border-primary-700 rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-accent-500 outline-none transition text-gray-100 placeholder-gray-500"
                    placeholder="Your name"
                    autoComplete="name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-300 mb-2">
                    Email <span className="text-accent-400" aria-label="required">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    aria-required="true"
                    className="w-full px-4 py-3 bg-primary-800 border border-primary-700 rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-accent-500 outline-none transition text-gray-100 placeholder-gray-500"
                    placeholder="your.email@example.com"
                    autoComplete="email"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-gray-300 mb-2">
                    Phone
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-primary-800 border border-primary-700 rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-accent-500 outline-none transition text-gray-100 placeholder-gray-500"
                    placeholder="+91 XXXXXXXXXX"
                    autoComplete="tel"
                  />
                </div>

                <div>
                  <label htmlFor="service" className="block text-sm font-semibold text-gray-300 mb-2">
                    Service Interested In
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-primary-800 border border-primary-700 rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-accent-500 outline-none transition text-gray-100"
                    aria-label="Select a service"
                  >
                    <option value="" className="bg-primary-800">Select a service</option>
                    {services.map((service, index) => (
                      <option key={index} value={service} className="bg-primary-800">
                        {service}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-gray-300 mb-2">
                    Message <span className="text-accent-400">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    aria-required="true"
                    rows="6"
                    className="w-full px-4 py-3 bg-primary-800 border border-primary-700 rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-accent-500 outline-none transition resize-none text-gray-100 placeholder-gray-500"
                    placeholder="Tell us about your project..."
                  />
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
                  className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            </div>

            {/* Contact Info */}
            <div>
              <h2 className="text-3xl font-bold mb-8 text-accent">Get in Touch</h2>
              
              {/* Office Image */}
              <div className="relative mb-8 rounded-2xl overflow-hidden card-premium p-0 h-64 group">
                <img 
                  src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop&q=80"
                  alt="INNOQORE Office"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-900/80 via-transparent to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6">
                  <h3 className="text-2xl font-bold text-white mb-2">Visit Our Office</h3>
                  <p className="text-gray-200">We're here to help transform your digital presence</p>
                </div>
              </div>
              
              <div className="space-y-8">
                <div className="card-premium">
                  <h3 className="text-xl font-semibold mb-6 text-accent flex items-center">
                    <EnvelopeIcon className="h-6 w-6 mr-3 text-teal-400" />
                    Contact Information
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-start group">
                      <EnvelopeIcon className="h-5 w-5 text-teal-400 mr-3 mt-1 group-hover:text-accent-400 transition-colors flex-shrink-0" />
                      <div>
                        <p className="font-semibold text-gray-300">Email</p>
                        <a
                          href="mailto:info@innoqore.com"
                          className="text-teal-400 hover:text-accent-400 transition-colors"
                        >
                          info@innoqore.com
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start group">
                      <PhoneIcon className="h-5 w-5 text-teal-400 mr-3 mt-1 group-hover:text-accent-400 transition-colors flex-shrink-0" />
                      <div>
                        <p className="font-semibold text-gray-300">Phone</p>
                        <a
                          href="tel:+91XXXXXXXXXX"
                          className="text-teal-400 hover:text-accent-400 transition-colors"
                        >
                          +91 XXXXXXXXXX
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start group">
                      <GlobeAltIcon className="h-5 w-5 text-teal-400 mr-3 mt-1 group-hover:text-accent-400 transition-colors flex-shrink-0" />
                      <div>
                        <p className="font-semibold text-gray-300">Website</p>
                        <a
                          href="https://www.innoqore.com"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-teal-400 hover:text-accent-400 transition-colors"
                        >
                          www.innoqore.com
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="card-premium">
                  <h3 className="text-xl font-semibold mb-4 text-accent flex items-center">
                    <ClockIcon className="h-6 w-6 mr-3 text-teal-400" />
                    Business Hours
                  </h3>
                  <ul className="space-y-2 text-gray-300">
                    <li>Monday - Friday: 9:00 AM - 6:00 PM</li>
                    <li>Saturday: 10:00 AM - 4:00 PM</li>
                    <li>Sunday: Closed</li>
                  </ul>
                </div>

                <div className="card-premium bg-gradient-to-br from-accent-500/10 to-teal-500/10 border-accent-500/30">
                  <h3 className="text-xl font-semibold mb-4 text-accent">Response Time</h3>
                  <p className="text-gray-300 leading-relaxed">
                    We typically respond to inquiries within 24 hours during business days.
                    Your message is important to us!
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Contact;
