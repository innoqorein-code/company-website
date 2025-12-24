import { CheckCircleIcon, ArrowRightIcon, SparklesIcon } from '@heroicons/react/24/outline';
import { Link } from 'react-router-dom';

function About() {
  const whoWeWorkWith = [
    'Startups',
    'Gyms & Fitness Centers',
    'Salons & Clinics',
    'Restaurants & Local Businesses',
    'Coaches & Trainers',
    'Entrepreneurs'
  ];

  const values = [
    {
      title: 'Business-Focused',
      description: 'Every solution we build is designed with your business goals in mind.',
      icon: '🎯',
      gradient: 'from-gold-500 to-gold-700'
    },
    {
      title: 'Quality Code',
      description: 'Clean, scalable, and maintainable code that stands the test of time.',
      icon: '💎',
      gradient: 'from-teal-500 to-teal-700'
    },
    {
      title: 'Professional',
      description: 'Clear communication and professional service from start to finish.',
      icon: '🤝',
      gradient: 'from-accent-500 via-teal-500 to-accent-500'
    },
    {
      title: 'Reliable',
      description: 'On-time delivery and ongoing support you can count on.',
      icon: '⚡',
      gradient: 'from-teal-500 to-accent-500'
    }
  ];

  return (
    <div className="bg-primary-900">
      {/* Header with Background Image */}
      <section className="relative bg-gradient-dark overflow-hidden pt-20 pb-12 md:pt-24 md:pb-16">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1920&h=1080&fit=crop&q=80')`
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-primary-900/95 via-primary-900/90 to-primary-900/95"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-accent-500/20 via-transparent to-teal-500/20"></div>
        </div>
        <div className="container-custom text-center relative z-10">
          <div className="inline-flex items-center gap-2 glass-effect rounded-full px-6 py-3 mb-8 shadow-lg">
            <SparklesIcon className="h-5 w-5 text-accent-400" />
            <span className="text-accent-400 font-semibold">Innovation At The Core</span>
          </div>
          <h1 className="text-6xl md:text-7xl font-bold mb-6">
            <span className="text-accent">About</span> <span className="text-teal">InnoQore</span>
          </h1>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto">
            Building Digital Experiences That Grow Businesses
          </p>
        </div>
      </section>

      {/* Mission with Image */}
      <section className="section-padding bg-primary-900">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative group" data-animate>
              <div className="absolute inset-0 bg-gradient-to-br from-accent-500/20 to-teal-500/20 rounded-3xl blur-2xl group-hover:blur-3xl transition-all duration-500"></div>
              <img 
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop&q=80"
                alt="INNOQORE Team Collaboration"
                className="relative rounded-3xl shadow-2xl group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
            </div>
            <div>
              <h2 className="text-5xl font-bold mb-8">
                <span className="text-accent">Who We</span> <span className="text-teal">Are</span>
              </h2>
              <div className="space-y-6 text-lg text-gray-200 leading-relaxed">
                <p>
                  InnoQore is a technology-driven digital solutions company specializing in 
                  website development, mobile app development, and UI/UX design.
                </p>
                <p>
                  We help startups, local businesses, and growing enterprises transform their 
                  ideas into powerful digital products.
                </p>
                <p className="text-xl text-accent-400 font-semibold">
                  Our goal is simple: build solutions that look professional, 
                  work flawlessly, and help businesses grow.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision */}
      <section className="section-padding bg-primary-800/30">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center card-premium p-12">
            <h2 className="text-5xl font-bold mb-6">
              <span className="text-accent">Our</span> <span className="text-teal">Vision</span>
            </h2>
            <p className="text-2xl text-gray-200 italic leading-relaxed">
              To become a trusted digital partner for businesses by delivering innovative, 
              reliable, and scalable technology solutions.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-primary-900">
        <div className="container-custom">
          <h2 className="text-5xl font-bold text-center mb-16">
            <span className="text-accent">Our Core</span> <span className="text-teal">Values</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="card-premium text-center group hover:scale-105 transition-all duration-300">
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${value.gradient} mb-6 text-4xl group-hover:scale-110 transition-transform duration-300`}>
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 text-accent">{value.title}</h3>
                <p className="text-gray-200">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding bg-primary-800/30">
        <div className="container-custom">
          <h2 className="text-5xl font-bold text-center mb-16">
            <span className="text-accent">Why Choose</span> <span className="text-teal">InnoQore?</span>
          </h2>
          <div className="max-w-3xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
              {[
                'Business-focused solutions',
                'Clean & scalable code',
                'Professional communication',
                'On-time delivery',
                'Transparent pricing',
                'Post-delivery support',
                'Client-centric approach'
              ].map((benefit, index) => (
                <div key={index} className="flex items-start space-x-4 card-premium">
                  <CheckCircleIcon className="h-6 w-6 text-teal-400 flex-shrink-0 mt-1" />
                  <p className="text-lg text-gray-200">{benefit}</p>
                </div>
              ))}
            </div>
            <p className="text-center text-2xl text-gray-200 italic font-semibold">
              We don't just build projects — we build <span className="text-accent">long-term partnerships</span>.
            </p>
          </div>
        </div>
      </section>

      {/* Who We Work With */}
      <section className="section-padding bg-primary-900">
        <div className="container-custom">
          <h2 className="text-5xl font-bold text-center mb-16">
            <span className="text-accent">Who We</span> <span className="text-teal">Work With</span>
          </h2>
          <div className="max-w-4xl mx-auto">
            <p className="text-lg text-gray-200 text-center mb-12">
              We partner with businesses of all sizes, from startups to established enterprises.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {whoWeWorkWith.map((client, index) => (
                <div
                  key={index}
                  className="card-premium text-center group hover:scale-105 transition-all duration-300"
                >
                  <p className="text-lg font-semibold text-gray-200 group-hover:text-accent-400 transition-colors">{client}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="section-padding bg-gradient-dark">
        <div className="container-custom text-center">
          <h2 className="text-5xl font-bold mb-6 text-accent">Our Philosophy</h2>
          <p className="text-3xl text-gray-200 italic max-w-3xl mx-auto mb-8 leading-relaxed">
            "Good design is not just how it looks — it's how it works."
          </p>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed">
            At InnoQore, we believe that every digital product should be beautiful, 
            functional, and purpose-driven. We combine aesthetic excellence with 
            technical expertise to create solutions that truly make a difference.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-gradient-premium relative overflow-hidden">
        <div className="absolute inset-0 bg-primary-900/80"></div>
        <div className="container-custom text-center relative z-10">
          <h2 className="text-5xl font-bold mb-6 text-white">Let's Work Together</h2>
          <p className="text-xl text-gray-200 mb-10">
            Ready to transform your business with innovative digital solutions?
          </p>
          <Link to="/contact" className="btn-secondary border-white text-white hover:bg-white/20 text-lg px-10 py-5 inline-flex items-center">
            Get in Touch
            <ArrowRightIcon className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}

export default About;
