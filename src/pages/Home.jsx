import { Link } from 'react-router-dom';
import { 
  GlobeAltIcon, 
  DevicePhoneMobileIcon, 
  PaintBrushIcon,
  CheckCircleIcon,
  ArrowRightIcon,
  SparklesIcon,
  RocketLaunchIcon,
  ShieldCheckIcon,
  ChartBarIcon,
  UsersIcon,
  ClockIcon,
  WrenchScrewdriverIcon,
  BuildingOfficeIcon,
  HeartIcon,
  AcademicCapIcon,
  CakeIcon,
  BriefcaseIcon
} from '@heroicons/react/24/outline';

function Home() {
  const industries = [
    { name: 'Gyms & Fitness Centers', icon: HeartIcon },
    { name: 'Startups & Entrepreneurs', icon: RocketLaunchIcon },
    { name: 'Healthcare & Clinics', icon: ShieldCheckIcon },
    { name: 'Education & Coaching', icon: AcademicCapIcon },
    { name: 'Restaurants & Cafes', icon: CakeIcon },
    { name: 'Local Businesses', icon: BriefcaseIcon },
  ];

  const processSteps = [
    { step: 1, title: 'Requirement Analysis', description: 'We understand your business, goals, and users.' },
    { step: 2, title: 'Planning & Design', description: 'We create UI/UX designs and technical architecture.' },
    { step: 3, title: 'Development', description: 'Clean, scalable, and secure code development.' },
    { step: 4, title: 'Testing', description: 'Performance, security, and usability testing.' },
    { step: 5, title: 'Deployment', description: 'Live deployment with proper configuration.' },
    { step: 6, title: 'Support', description: 'Post-launch support & improvements.' },
  ];

  const keyFeatures = [
    'Responsive Design',
    'SEO-Friendly Structure',
    'High Performance',
    'Secure Code Practices',
    'Easy Admin Control',
    'Cloud Hosting Support',
    'Scalable Architecture'
  ];

  const whyChooseUs = [
    { title: 'Experienced Developers', icon: UsersIcon },
    { title: 'Modern Technology Stack', icon: RocketLaunchIcon },
    { title: 'Clear Communication', icon: ChartBarIcon },
    { title: 'On-Time Delivery', icon: ClockIcon },
    { title: 'Affordable Pricing', icon: ShieldCheckIcon },
    { title: 'Long-Term Support', icon: WrenchScrewdriverIcon },
  ];

  const testimonials = [
    {
      name: 'Rajesh Kumar',
      role: 'Gym Owner',
      company: 'FitZone Gym',
      content: 'Innoqore delivered our website exactly as expected. Clean design, fast delivery, and great support.',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&q=80'
    },
    {
      name: 'Priya Sharma',
      role: 'Entrepreneur',
      company: 'Beauty Salon Pro',
      content: 'Professional, timely, and exceeded expectations. The team truly understands business needs.',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&q=80'
    },
    {
      name: 'Amit Patel',
      role: 'Startup Founder',
      company: 'TechVentures',
      content: 'Their mobile app development expertise helped us launch successfully. Highly recommended!',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&q=80'
    }
  ];

  const portfolio = [
    {
      title: 'E-Commerce Platform',
      industry: 'Business',
      description: 'Full-featured online store with payment integration',
      techStack: 'React, Node.js, MongoDB',
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop&q=80'
    },
    {
      title: 'Fitness App',
      industry: 'Gym',
      description: 'Mobile app for gym memberships and class bookings',
      techStack: 'React Native, Firebase',
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=400&fit=crop&q=80'
    },
    {
      title: 'Corporate Website',
      industry: 'Business',
      description: 'Modern corporate website with CMS integration',
      techStack: 'React, Node.js',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop&q=80'
    },
  ];

  const faqs = [
    {
      question: 'How long does a website take?',
      answer: '7–15 days depending on requirements and complexity.'
    },
    {
      question: 'Do you provide support after delivery?',
      answer: 'Yes, we offer maintenance & support packages for ongoing assistance.'
    },
    {
      question: 'Can you redesign existing websites?',
      answer: 'Absolutely. We can redesign and modernize your existing website.'
    },
    {
      question: 'What technologies do you use?',
      answer: 'We use modern technologies like React, Node.js, React Native, MongoDB, and more.'
    },
  ];

  return (
    <div className="bg-primary-900">
      {/* Hero Section */}
      <section className="relative bg-gradient-dark overflow-hidden min-h-screen flex items-center">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1551434678-e076c223a692?w=1920&h=1080&fit=crop&q=80')`
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-primary-900/95 via-primary-900/90 to-primary-900/95"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-accent-500/10 via-transparent to-teal-500/10"></div>
        </div>
        
        <div className="container-custom relative z-10 pt-20 pb-12 md:pt-24 md:pb-16">
          <div className="max-w-6xl mx-auto text-center">
            <div className="inline-flex items-center gap-3 glass-effect rounded-full px-6 py-3 mb-12 animate-fade-in">
              <SparklesIcon className="h-6 w-6 text-accent-400 animate-pulse" />
              <span className="text-accent-400 font-bold text-sm tracking-wider uppercase">End-to-End Digital Product & Technology Solutions</span>
            </div>
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-extrabold mb-8 leading-tight">
              <span className="text-accent block mb-2">We Build Scalable Websites</span>
              <span className="text-teal block">& Mobile Apps That Grow Your Business</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 mb-16 max-w-4xl mx-auto leading-relaxed font-light">
              Innoqore helps startups, gyms, and businesses design, develop, and scale 
              <span className="text-accent-400 font-semibold"> high-performance digital products</span> with modern technology.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Link to="/contact" className="btn-primary group">
                <span className="relative z-10 flex items-center">
                  Get Free Consultation
                  <ArrowRightIcon className="ml-3 h-6 w-6 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
              <Link to="/contact" className="btn-secondary group">
                <span className="relative z-10">Request a Quote</span>
              </Link>
              <Link to="#portfolio" className="btn-secondary group">
                <span className="relative z-10">View Our Work</span>
              </Link>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-primary-900 via-primary-900/80 to-transparent"></div>
      </section>

      {/* Company Introduction */}
      <section className="section-padding bg-primary-900">
        <div className="container-custom">
          <div className="max-w-5xl mx-auto text-center">
            <h2 className="text-5xl md:text-6xl font-extrabold mb-8 leading-tight">
              <span className="text-accent">About</span> <span className="text-teal">Innoqore</span>
            </h2>
            <p className="text-xl md:text-2xl text-gray-200 leading-relaxed mb-6">
              Innoqore is a modern digital solutions company delivering custom websites, 
              mobile applications, and UI/UX design services.
            </p>
            <p className="text-lg text-gray-200 leading-relaxed mb-6">
              We focus on building products that are <span className="text-accent-400 font-semibold">secure, fast, scalable, and user-centric</span>.
            </p>
            <p className="text-lg text-gray-200 leading-relaxed">
              We work closely with clients to understand their business goals and deliver 
              technology solutions that generate real impact.
            </p>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="section-padding bg-primary-800/30">
        <div className="container-custom">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight">
              <span className="text-accent">Our</span> <span className="text-teal">Services</span>
            </h2>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto">
              Comprehensive digital solutions designed to help your business grow
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card-premium group">
              <div className="bg-gradient-to-br from-accent-500 to-accent-700 w-20 h-20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <GlobeAltIcon className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-accent">Website Development</h3>
              <ul className="space-y-3 text-gray-200">
                <li className="flex items-center">
                  <CheckCircleIcon className="h-5 w-5 text-teal-400 mr-3 flex-shrink-0" />
                  <span>Business & Corporate Websites</span>
                </li>
                <li className="flex items-center">
                  <CheckCircleIcon className="h-5 w-5 text-teal-400 mr-3 flex-shrink-0" />
                  <span>Gym & Fitness Websites</span>
                </li>
                <li className="flex items-center">
                  <CheckCircleIcon className="h-5 w-5 text-teal-400 mr-3 flex-shrink-0" />
                  <span>Landing Pages</span>
                </li>
                <li className="flex items-center">
                  <CheckCircleIcon className="h-5 w-5 text-teal-400 mr-3 flex-shrink-0" />
                  <span>CMS Integration</span>
                </li>
              </ul>
            </div>

            <div className="card-premium group">
              <div className="bg-gradient-to-br from-teal-500 to-teal-700 w-20 h-20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <DevicePhoneMobileIcon className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-teal">Mobile App Development</h3>
              <ul className="space-y-3 text-gray-200">
                <li className="flex items-center">
                  <CheckCircleIcon className="h-5 w-5 text-accent-400 mr-3 flex-shrink-0" />
                  <span>Android & iOS Apps</span>
                </li>
                <li className="flex items-center">
                  <CheckCircleIcon className="h-5 w-5 text-accent-400 mr-3 flex-shrink-0" />
                  <span>React Native Development</span>
                </li>
                <li className="flex items-center">
                  <CheckCircleIcon className="h-5 w-5 text-accent-400 mr-3 flex-shrink-0" />
                  <span>Backend API Development</span>
                </li>
                <li className="flex items-center">
                  <CheckCircleIcon className="h-5 w-5 text-accent-400 mr-3 flex-shrink-0" />
                  <span>Payment Gateway Integration</span>
                </li>
              </ul>
            </div>

            <div className="card-premium group">
              <div className="bg-gradient-to-br from-accent-500 via-teal-500 to-accent-500 w-20 h-20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <PaintBrushIcon className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-accent">UI/UX Design</h3>
              <ul className="space-y-3 text-gray-200">
                <li className="flex items-center">
                  <CheckCircleIcon className="h-5 w-5 text-teal-400 mr-3 flex-shrink-0" />
                  <span>Wireframing & Prototyping</span>
                </li>
                <li className="flex items-center">
                  <CheckCircleIcon className="h-5 w-5 text-teal-400 mr-3 flex-shrink-0" />
                  <span>User Journey Mapping</span>
                </li>
                <li className="flex items-center">
                  <CheckCircleIcon className="h-5 w-5 text-teal-400 mr-3 flex-shrink-0" />
                  <span>Mobile & Web UI Design</span>
                </li>
                <li className="flex items-center">
                  <CheckCircleIcon className="h-5 w-5 text-teal-400 mr-3 flex-shrink-0" />
                  <span>Conversion-Focused Layouts</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link to="/services" className="btn-primary inline-flex items-center">
              View All Services
              <ArrowRightIcon className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Industries We Serve */}
      <section className="section-padding bg-primary-900">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight">
              <span className="text-accent">Industries</span> <span className="text-teal">We Serve</span>
            </h2>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto">
              We work with businesses across various industries
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {industries.map((industry, index) => (
              <div key={index} className="card-premium text-center group" data-animate data-animate-delay={index * 100}>
                <div className="bg-gradient-to-br from-accent-500/20 to-teal-500/20 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <industry.icon className="h-8 w-8 text-accent-400" />
                </div>
                <p className="text-gray-200 font-medium">{industry.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Development Process */}
      <section className="section-padding bg-primary-800/30">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight">
              <span className="text-accent">Our Development</span> <span className="text-teal">Process</span>
            </h2>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto">
              A systematic approach to delivering exceptional digital products
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {processSteps.map((item, index) => (
              <div key={index} className="card-premium group" data-animate data-animate-delay={index * 100}>
                <div className={`bg-gradient-to-br ${index % 2 === 0 ? 'from-accent-500 to-accent-700' : 'from-teal-500 to-teal-700'} text-white w-16 h-16 rounded-2xl flex items-center justify-center mb-6 font-bold text-2xl group-hover:scale-110 transition-transform duration-300`}>
                  {item.step}
                </div>
                <h3 className="text-2xl font-bold mb-3 text-accent">{item.title}</h3>
                <p className="text-gray-200 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="section-padding bg-primary-900">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight">
              <span className="text-accent">Key Features</span> <span className="text-teal">We Offer</span>
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-6">
            {keyFeatures.map((feature, index) => (
              <div key={index} className="card-premium text-center group" data-animate data-animate-delay={index * 50}>
                <CheckCircleIcon className="h-8 w-8 text-teal-400 mx-auto mb-3 group-hover:scale-110 transition-transform duration-300" />
                <p className="text-gray-200 font-medium text-sm">{feature}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding bg-primary-800/30">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight">
              <span className="text-accent">Why Choose</span> <span className="text-teal">Innoqore?</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {whyChooseUs.map((item, index) => (
              <div key={index} className="card-premium group" data-animate data-animate-delay={index * 100}>
                <div className="bg-gradient-to-br from-accent-500/20 to-teal-500/20 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <item.icon className="h-8 w-8 text-accent-400" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-accent">{item.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="section-padding bg-primary-900">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight">
              <span className="text-accent">Our</span> <span className="text-teal">Work</span>
            </h2>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto">
              Showcasing excellence in digital innovation
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {portfolio.map((item, index) => (
              <div key={index} className="card-premium p-0 overflow-hidden group" data-animate data-animate-delay={index * 100}>
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-900 via-primary-900/50 to-transparent"></div>
                </div>
                <div className="p-6">
                  <div className="text-teal-400 text-sm font-semibold uppercase tracking-wider mb-2">{item.industry}</div>
                  <h3 className="text-2xl font-bold mb-2 text-accent">{item.title}</h3>
                  <p className="text-gray-200 mb-4">{item.description}</p>
                  <p className="text-sm text-gray-200">Tech: {item.techStack}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding bg-primary-800/30">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight">
              <span className="text-accent">Client</span> <span className="text-teal">Testimonials</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              What our clients say about us
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="card-premium group" data-animate data-animate-delay={index * 100}>
                <div className="flex items-center mb-6">
                  <img 
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full object-cover border-2 border-accent-500/50 mr-4"
                    loading="lazy"
                  />
                  <div>
                    <div className="font-bold text-accent text-lg">{testimonial.name}</div>
                    <div className="text-sm text-gray-200">{testimonial.role} • {testimonial.company}</div>
                  </div>
                </div>
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-accent-400 text-xl">★</span>
                  ))}
                </div>
                <p className="text-lg text-gray-200 italic leading-relaxed">"{testimonial.content}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding bg-primary-900">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight">
              <span className="text-accent">Frequently Asked</span> <span className="text-teal">Questions</span>
            </h2>
          </div>
          <div className="max-w-4xl mx-auto space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="card-premium" data-animate data-animate-delay={index * 100}>
                <h3 className="text-xl font-bold mb-3 text-accent">{faq.question}</h3>
                <p className="text-gray-200 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-premium relative overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1552664730-d307ca884978?w=1920&h=1080&fit=crop&q=80')`
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-accent-500/30 via-teal-500/30 to-accent-500/30"></div>
          <div className="absolute inset-0 bg-primary-900/85"></div>
        </div>
        <div className="container-custom text-center relative z-10">
          <h2 className="text-5xl md:text-6xl font-extrabold mb-8 text-white leading-tight">
            Let's Build Something Great Together
          </h2>
          <p className="text-xl md:text-2xl text-gray-200 mb-12 max-w-4xl mx-auto font-light leading-relaxed">
            Ready to transform your business with innovative digital solutions?
          </p>
          <Link to="/contact" className="btn-secondary border-2 border-white/60 text-white hover:bg-white/10 hover:border-white text-xl px-12 py-6 inline-flex items-center group">
            <span className="relative z-10 flex items-center">
              Get Free Consultation
              <ArrowRightIcon className="ml-3 h-6 w-6 group-hover:translate-x-2 transition-transform duration-300" />
            </span>
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Home;
