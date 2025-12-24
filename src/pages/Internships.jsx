import { Link } from 'react-router-dom';
import { 
  CheckCircleIcon, 
  ArrowRightIcon, 
  SparklesIcon,
  ClockIcon,
  CurrencyDollarIcon,
  UserGroupIcon,
  CodeBracketIcon,
  PaintBrushIcon,
  GlobeAltIcon
} from '@heroicons/react/24/outline';

function Internships() {
  const internshipRoles = [
    {
      title: 'React Native Developer Intern',
      icon: CodeBracketIcon,
      duration: '2 / 3 / 6 Months',
      type: 'Remote / Hybrid',
      stipend: 'Performance-based / Unpaid / Paid (optional)',
      openings: 'Multiple',
      responsibilities: [
        'Develop mobile applications using React Native',
        'Work with APIs and backend integration',
        'Debug and optimize app performance',
        'Collaborate with designers and backend developers',
        'Implement new features and UI components'
      ],
      skills: [
        'Basic knowledge of JavaScript',
        'Familiarity with React Native',
        'Understanding of REST APIs',
        'Willingness to learn and adapt'
      ],
      gradient: 'from-accent-500 to-accent-700'
    },
    {
      title: 'UI/UX Designer Intern',
      icon: PaintBrushIcon,
      duration: '2–3 Months',
      type: 'Remote / Hybrid',
      stipend: 'Performance-based / Unpaid / Paid (optional)',
      openings: 'Multiple',
      responsibilities: [
        'Create UI designs for mobile & web',
        'Build wireframes & prototypes',
        'Improve user experience',
        'Work with developers to implement designs'
      ],
      skills: [
        'Figma / Adobe XD',
        'Design thinking',
        'User research basics',
        'Prototyping skills'
      ],
      gradient: 'from-teal-500 to-teal-700'
    },
    {
      title: 'Web Developer Intern',
      icon: GlobeAltIcon,
      duration: '2 / 3 / 6 Months',
      type: 'Remote / Hybrid',
      stipend: 'Performance-based / Unpaid / Paid (optional)',
      openings: 'Multiple',
      responsibilities: [
        'Develop responsive websites using React',
        'Write clean HTML, CSS, and JavaScript',
        'Work with APIs and backend integration',
        'Implement UI/UX designs',
        'Optimize website performance'
      ],
      skills: [
        'HTML, CSS, JavaScript',
        'React basics',
        'Responsive design',
        'Git version control'
      ],
      gradient: 'from-accent-500 via-teal-500 to-accent-500'
    }
  ];

  const benefits = [
    {
      title: 'Live Project Experience',
      description: 'Work on real client projects and gain industry experience',
      icon: '🚀'
    },
    {
      title: 'Certificate of Completion',
      description: 'Receive a certificate upon successful completion',
      icon: '📜'
    },
    {
      title: 'Letter of Recommendation',
      description: 'Top performers get LOR for future opportunities',
      icon: '⭐'
    },
    {
      title: 'Flexible Work Hours',
      description: 'Balance your studies and internship work',
      icon: '⏰'
    },
    {
      title: 'Mentorship',
      description: 'Learn from industry professionals',
      icon: '👨‍🏫'
    },
    {
      title: 'Resume & Portfolio Building',
      description: 'Build your portfolio with real projects',
      icon: '💼'
    },
    {
      title: 'PPO Opportunity',
      description: 'Performance-based Pre-Placement Offer',
      icon: '🎯'
    }
  ];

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
          <div className="inline-flex items-center gap-2 glass-effect rounded-full px-6 py-3 mb-8 shadow-lg">
            <SparklesIcon className="h-5 w-5 text-accent-400" />
            <span className="text-accent-400 font-semibold">Start Your Career Journey</span>
          </div>
          <h1 className="text-6xl md:text-7xl font-bold mb-6">
            <span className="text-accent">Internship</span> <span className="text-teal">Program</span>
          </h1>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto">
            Gain real industry experience in web and mobile development
          </p>
        </div>
      </section>

      {/* Program Overview */}
      <section className="section-padding bg-primary-900">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-extrabold mb-8 leading-tight">
              <span className="text-accent">About Our</span> <span className="text-teal">Internship Program</span>
            </h2>
            <p className="text-xl text-gray-200 leading-relaxed mb-6">
              Innoqore Internship Program is designed for students and freshers who want real industry 
              experience in web and mobile development.
            </p>
            <p className="text-lg text-gray-200 leading-relaxed">
              Interns work on <span className="text-accent-400 font-semibold">live projects</span>, learn 
              modern technologies, and gain hands-on exposure to real client requirements.
            </p>
          </div>
        </div>
      </section>

      {/* Internship Roles */}
      <section className="section-padding bg-primary-800/30">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight">
              <span className="text-accent">Available</span> <span className="text-teal">Positions</span>
            </h2>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto">
              Choose the role that matches your interests and skills
            </p>
          </div>

          <div className="space-y-12">
            {internshipRoles.map((role, index) => (
              <div key={index} className="card-premium">
                <div className="flex flex-col lg:flex-row gap-8">
                  <div className="flex-1">
                    <div className={`inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br ${role.gradient} mb-6`}>
                      <role.icon className="h-10 w-10 text-white" />
                    </div>
                    <h3 className="text-4xl font-bold mb-6 text-accent">{role.title}</h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                      <div className="flex items-center gap-3">
                        <ClockIcon className="h-5 w-5 text-teal-400 flex-shrink-0" />
                        <div>
                          <p className="text-sm text-gray-400">Duration</p>
                          <p className="text-gray-200 font-semibold">{role.duration}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <UserGroupIcon className="h-5 w-5 text-teal-400 flex-shrink-0" />
                        <div>
                          <p className="text-sm text-gray-400">Type</p>
                          <p className="text-gray-200 font-semibold">{role.type}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <CurrencyDollarIcon className="h-5 w-5 text-teal-400 flex-shrink-0" />
                        <div>
                          <p className="text-sm text-gray-400">Stipend</p>
                          <p className="text-gray-200 font-semibold">{role.stipend}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <CheckCircleIcon className="h-5 w-5 text-teal-400 flex-shrink-0" />
                        <div>
                          <p className="text-sm text-gray-400">Openings</p>
                          <p className="text-gray-200 font-semibold">{role.openings}</p>
                        </div>
                      </div>
                    </div>

                    <div className="mb-6">
                      <h4 className="text-xl font-bold mb-4 text-accent">Responsibilities:</h4>
                      <ul className="space-y-2">
                        {role.responsibilities.map((resp, idx) => (
                          <li key={idx} className="flex items-start">
                            <CheckCircleIcon className="h-5 w-5 text-teal-400 mr-3 flex-shrink-0 mt-0.5" />
                            <span className="text-gray-200">{resp}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-xl font-bold mb-4 text-accent">Skills Required:</h4>
                      <ul className="space-y-2">
                        {role.skills.map((skill, idx) => (
                          <li key={idx} className="flex items-start">
                            <CheckCircleIcon className="h-5 w-5 text-accent-400 mr-3 flex-shrink-0 mt-0.5" />
                            <span className="text-gray-200">{skill}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="section-padding bg-primary-900">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight">
              <span className="text-accent">Internship</span> <span className="text-teal">Benefits</span>
            </h2>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto">
              What you'll gain from this program
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="card-premium group hover:scale-105 transition-transform duration-300">
                <div className="text-5xl mb-4">{benefit.icon}</div>
                <h3 className="text-2xl font-bold mb-3 text-accent">{benefit.title}</h3>
                <p className="text-gray-200 leading-relaxed">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-premium relative overflow-hidden">
        <div className="absolute inset-0 bg-primary-900/80"></div>
        <div className="container-custom text-center relative z-10">
          <h2 className="text-5xl md:text-6xl font-extrabold mb-8 text-white leading-tight">
            Ready to Start Your Journey?
          </h2>
          <p className="text-xl md:text-2xl text-gray-200 mb-12 max-w-4xl mx-auto font-light leading-relaxed">
            Apply now and get hands-on experience with real projects
          </p>
          <Link to="/internships/apply" className="btn-secondary border-2 border-white/60 text-white hover:bg-white/10 hover:border-white text-xl px-12 py-6 inline-flex items-center group">
            <span className="relative z-10 flex items-center">
              Apply for Internship
              <ArrowRightIcon className="ml-3 h-6 w-6 group-hover:translate-x-2 transition-transform duration-300" />
            </span>
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Internships;

