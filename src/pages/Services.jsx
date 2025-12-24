import { CheckCircleIcon, ArrowRightIcon } from '@heroicons/react/24/outline';
import { Link } from 'react-router-dom';

function Services() {
  const websiteFeatures = [
    'Responsive design (Mobile, Tablet & Desktop)',
    'Professional UI/UX',
    'Fast loading speed',
    'SEO-friendly structure',
    'WhatsApp & Call integration',
    'Contact & inquiry forms',
    'Easy content management',
    'Secure & scalable architecture'
  ];

  const gymBenefits = [
    'Online membership & plan display',
    'Class schedules & trainer profiles',
    'Lead generation through inquiry forms',
    'Increased trust & brand visibility',
    '24/7 online presence',
    'Better conversion of visitors into members'
  ];

  const appFeatures = [
    'Android & iOS apps',
    'React Native development',
    'API integration',
    'Authentication & user management',
    'Push notifications',
    'Payment gateway integration',
    'Performance optimization'
  ];

  const services = [
    {
      title: 'Business & Corporate Websites',
      description: 'We create modern, fast, and conversion-focused websites tailored to your business needs.',
      features: websiteFeatures,
      icon: '🌐',
      gradient: 'from-accent-500 to-accent-700'
    },
    {
      title: 'Gym, Salon & Local Business Websites',
      description: 'We help gyms attract more members and manage inquiries efficiently.',
      benefits: gymBenefits,
      icon: '💪',
      gradient: 'from-teal-500 to-teal-700'
    },
    {
      title: 'Mobile App Development',
      description: 'We build high-performance mobile applications using modern frameworks.',
      features: appFeatures,
      icon: '📱',
      gradient: 'from-accent-500 via-teal-500 to-accent-500'
    },
    {
      title: 'UI/UX Design & Product Design',
      description: 'We design user interfaces that are clean, modern, user-friendly, and conversion-oriented.',
      features: [
        'Clean & modern design',
        'User-friendly interfaces',
        'Conversion-oriented layouts',
        'Brand-consistent styling',
        'User research & testing',
        'Wireframing & prototyping'
      ],
      icon: '🎨',
      gradient: 'from-teal-500 to-accent-500'
    },
    {
      title: 'Custom Software Solutions',
      description: 'Tailored software solutions designed to meet your specific business requirements.',
      icon: '⚙️',
      gradient: 'from-accent-500 to-teal-500'
    },
    {
      title: 'Maintenance & Technical Support',
      description: 'Ongoing support and maintenance to keep your digital products running smoothly.',
      icon: '🔧',
      gradient: 'from-teal-500 via-accent-500 to-teal-500'
    }
  ];

  return (
    <div className="bg-primary-900">
      {/* Header with Background Image */}
      <section className="relative bg-gradient-dark overflow-hidden pt-20 pb-12 md:pt-24 md:pb-16">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1920&h=1080&fit=crop&q=80')`
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-primary-900/95 via-primary-900/90 to-primary-900/95"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-accent-500/20 via-transparent to-teal-500/20"></div>
        </div>
        <div className="container-custom text-center relative z-10">
          <h1 className="text-6xl md:text-7xl font-bold mb-6">
            <span className="text-accent">Our</span> <span className="text-teal">Services</span>
          </h1>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto">
            Comprehensive digital solutions designed to help your business grow and succeed
          </p>
        </div>
      </section>

      {/* Services List */}
      <section className="section-padding bg-primary-900">
        <div className="container-custom">
          <div className="space-y-24">
            {services.map((service, index) => (
              <div
                key={index}
                className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-12`}
              >
                <div className="flex-1">
                  <div className={`inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br ${service.gradient} mb-6 text-4xl`}>
                    {service.icon}
                  </div>
                  <h2 className="text-4xl font-bold mb-4 text-accent">{service.title}</h2>
                  <p className="text-lg text-gray-200 mb-6 leading-relaxed">{service.description}</p>
                  
                  {service.features && (
                    <ul className="space-y-3 mb-6">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start">
                          <CheckCircleIcon className="h-6 w-6 text-teal-400 mr-3 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-200">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {service.benefits && (
                    <div>
                      <h3 className="text-xl font-semibold mb-4 text-accent">Key Benefits:</h3>
                      <ul className="space-y-3">
                        {service.benefits.map((benefit, idx) => (
                          <li key={idx} className="flex items-start">
                            <CheckCircleIcon className="h-6 w-6 text-teal-400 mr-3 flex-shrink-0 mt-0.5" />
                            <span className="text-gray-200">{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
                <div className="flex-1 relative group">
                  <div className="relative h-80 rounded-3xl overflow-hidden card-premium p-0">
                    <img 
                      src={index === 0 ? 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&h=600&fit=crop&q=80' :
                            index === 1 ? 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=600&fit=crop&q=80' :
                            index === 2 ? 'https://images.unsplash.com/photo-1561070791-2526daf94c59?w=800&h=600&fit=crop&q=80' :
                            index === 3 ? 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop&q=80' :
                            'https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&h=600&fit=crop&q=80'}
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      loading="lazy"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-60 group-hover:opacity-40 transition-opacity duration-500`}></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className={`bg-gradient-to-br ${service.gradient} w-24 h-24 rounded-2xl flex items-center justify-center shadow-2xl text-5xl group-hover:scale-110 group-hover:rotate-3 transition-all duration-500`}>
                        {service.icon}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="section-padding bg-primary-800/30">
        <div className="container-custom">
          <h2 className="text-5xl font-bold text-center mb-16">
            <span className="text-accent">Our</span> <span className="text-teal">Process</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {[
              'Requirement discussion & analysis',
              'UI/UX planning',
              'Development & testing',
              'Client review & feedback',
              'Final delivery',
              'Ongoing support'
            ].map((step, index) => (
              <div key={index} className="text-center card-premium group hover:scale-105 transition-transform duration-300">
                <div className={`bg-gradient-to-br ${index % 2 === 0 ? 'from-accent-500 to-accent-700' : 'from-teal-500 to-teal-700'} text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 font-bold text-xl group-hover:scale-110 transition-transform duration-300`}>
                  {index + 1}
                </div>
                <p className="text-gray-200 font-medium">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-gradient-premium relative overflow-hidden">
        <div className="absolute inset-0 bg-primary-900/80"></div>
        <div className="container-custom text-center relative z-10">
          <h2 className="text-5xl font-bold mb-6 text-white">Ready to Get Started?</h2>
          <p className="text-xl text-gray-200 mb-10 max-w-3xl mx-auto">
            Let's discuss your project and see how we can help bring your vision to life.
          </p>
          <Link to="/contact" className="btn-secondary border-white text-white hover:bg-white/20 text-lg px-10 py-5 inline-flex items-center">
            Contact Us
            <ArrowRightIcon className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Services;
