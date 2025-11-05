import { Link } from 'react-router-dom';
import { 
  AcademicCapIcon, 
  CalendarIcon, 
  UserGroupIcon, 
  MegaphoneIcon,
  SparklesIcon,
  ChartBarIcon,
  ClockIcon,
  ShieldCheckIcon
} from '@heroicons/react/24/outline';
import { useEffect, useState } from 'react';

const Landing = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const features = [
    {
      icon: UserGroupIcon,
      title: 'Manage Clubs',
      description: 'Create and manage university clubs with ease. Organize members, track activities, and build communities.',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: CalendarIcon,
      title: 'Event Management',
      description: 'Plan, schedule, and manage events seamlessly. Track registrations and attendance in real-time.',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: MegaphoneIcon,
      title: 'Announcements',
      description: 'Keep everyone informed with instant announcements. Prioritize messages and reach the right audience.',
      color: 'from-orange-500 to-red-500'
    },
    {
      icon: ChartBarIcon,
      title: 'Analytics & Insights',
      description: 'Track engagement, monitor growth, and make data-driven decisions for your club.',
      color: 'from-green-500 to-emerald-500'
    }
  ];

  const benefits = [
    {
      icon: SparklesIcon,
      title: 'For Students',
      points: [
        'Discover clubs matching your interests',
        'Stay updated with latest events',
        'Easy registration and participation',
        'Connect with like-minded peers'
      ]
    },
    {
      icon: AcademicCapIcon,
      title: 'For Club Organizers',
      points: [
        'Streamline club management',
        'Automate event notifications',
        'Track member engagement',
        'Grow your community'
      ]
    },
    {
      icon: ShieldCheckIcon,
      title: 'For Administrators',
      points: [
        'Centralized control panel',
        'Monitor all club activities',
        'Ensure policy compliance',
        'Generate reports & analytics'
      ]
    }
  ];

  const stats = [
    { value: '50+', label: 'Active Clubs' },
    { value: '1000+', label: 'Students' },
    { value: '200+', label: 'Events/Year' },
    { value: '95%', label: 'Satisfaction' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-lg' : 'bg-transparent'
      }`}>
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 animate-fade-in">
              <AcademicCapIcon className="h-8 w-8 text-primary-600" />
              <span className="text-2xl font-bold bg-gradient-to-r from-primary-600 to-purple-600 bg-clip-text text-transparent">
                UniClub
              </span>
            </div>
            <div className="flex items-center space-x-4 animate-fade-in-delay">
              <Link
                to="/login"
                className="px-6 py-2 text-gray-700 hover:text-primary-600 font-medium transition-colors"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="px-6 py-2 bg-gradient-to-r from-primary-600 to-purple-600 text-white rounded-lg hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200 font-medium"
              >
                Sign Up
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 overflow-hidden">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8 animate-slide-in-left">
              <div className="inline-block">
                <span className="px-4 py-2 bg-gradient-to-r from-primary-100 to-purple-100 text-primary-700 rounded-full text-sm font-semibold">
                  🎓 Your Campus, Connected
                </span>
              </div>
              
              <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                <span className="bg-gradient-to-r from-primary-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                  Unite, Engage,
                </span>
                <br />
                <span className="text-gray-900">Thrive Together</span>
              </h1>
              
              <p className="text-xl text-gray-600 leading-relaxed">
                The ultimate platform for university club management. Discover clubs, join events, 
                stay connected, and make the most of your campus life.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/register"
                  className="px-8 py-4 bg-gradient-to-r from-primary-600 to-purple-600 text-white rounded-lg hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300 font-semibold text-center flex items-center justify-center space-x-2 group"
                >
                  <span>Get Started Free</span>
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </Link>
                <Link
                  to="/login"
                  className="px-8 py-4 bg-white border-2 border-gray-200 text-gray-700 rounded-lg hover:border-primary-600 hover:text-primary-600 transition-all duration-300 font-semibold text-center"
                >
                  Explore Platform
                </Link>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-4 gap-6 pt-8">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
                    <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-primary-600 to-purple-600 bg-clip-text text-transparent">
                      {stat.value}
                    </div>
                    <div className="text-xs md:text-sm text-gray-600 mt-1">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Images */}
            <div className="relative animate-slide-in-right">
              <div className="relative z-10">
                {/* Main Image Card */}
                <div className="bg-gradient-to-br from-primary-500 to-purple-600 rounded-2xl p-1 shadow-2xl transform rotate-2 hover:rotate-0 transition-transform duration-500">
                  <div className="bg-white rounded-xl p-6">
                    <div className="aspect-video bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 rounded-lg flex items-center justify-center overflow-hidden">
                      <div className="text-center space-y-4 p-8">
                        <CalendarIcon className="h-20 w-20 mx-auto text-primary-600 animate-bounce-slow" />
                        <h3 className="text-2xl font-bold text-gray-800">Event Management</h3>
                        <p className="text-gray-600">Seamless event planning & registration</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating Cards */}
                <div className="absolute -top-6 -right-6 bg-white rounded-xl shadow-xl p-4 animate-float" style={{ animationDelay: '0s' }}>
                  <div className="flex items-center space-x-3">
                    <div className="bg-gradient-to-br from-green-400 to-emerald-500 rounded-lg p-3">
                      <UserGroupIcon className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-gray-800">Club Members</div>
                      <div className="text-xl font-bold text-primary-600">1,234</div>
                    </div>
                  </div>
                </div>

                <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-xl p-4 animate-float" style={{ animationDelay: '1s' }}>
                  <div className="flex items-center space-x-3">
                    <div className="bg-gradient-to-br from-orange-400 to-red-500 rounded-lg p-3">
                      <MegaphoneIcon className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-gray-800">Announcements</div>
                      <div className="text-xl font-bold text-primary-600">156</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Background Decoration */}
              <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-primary-200 to-purple-200 rounded-full blur-3xl opacity-20 animate-pulse-slow"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto">
          <div className="text-center mb-16 animate-fade-in-up">
            <span className="text-primary-600 font-semibold text-sm uppercase tracking-wider">Features</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6">
              Everything You Need in{' '}
              <span className="bg-gradient-to-r from-primary-600 to-purple-600 bg-clip-text text-transparent">
                One Platform
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Powerful tools designed to enhance campus engagement and streamline club operations
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className={`inline-block p-4 bg-gradient-to-br ${feature.color} rounded-xl mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <div className="text-center mb-16 animate-fade-in-up">
            <span className="text-primary-600 font-semibold text-sm uppercase tracking-wider">Benefits</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6">
              Built for{' '}
              <span className="bg-gradient-to-r from-primary-600 to-purple-600 bg-clip-text text-transparent">
                Everyone
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Tailored solutions for students, organizers, and administrators
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 animate-fade-in-up"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="flex items-center space-x-4 mb-6">
                  <div className="bg-gradient-to-br from-primary-500 to-purple-600 rounded-xl p-3">
                    <benefit.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">{benefit.title}</h3>
                </div>
                <ul className="space-y-4">
                  {benefit.points.map((point, idx) => (
                    <li key={idx} className="flex items-start space-x-3">
                      <svg className="h-6 w-6 text-primary-600 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-700">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gradient-to-br from-primary-600 via-purple-600 to-pink-600">
        <div className="container mx-auto text-center animate-fade-in-up">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Transform Your Campus Experience?
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Join thousands of students already using UniClub to stay connected and engaged
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/register"
                className="px-10 py-4 bg-white text-primary-600 rounded-lg hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300 font-bold text-lg flex items-center justify-center space-x-2 group"
              >
                <span>Get Started Now</span>
                <SparklesIcon className="h-6 w-6 group-hover:rotate-12 transition-transform" />
              </Link>
              <Link
                to="/login"
                className="px-10 py-4 bg-transparent border-2 border-white text-white rounded-lg hover:bg-white hover:text-primary-600 transition-all duration-300 font-bold text-lg"
              >
                Sign In
              </Link>
            </div>

            {/* Trust Indicators */}
            <div className="mt-12 flex flex-wrap items-center justify-center gap-8 text-white/80">
              <div className="flex items-center space-x-2">
                <ClockIcon className="h-5 w-5" />
                <span>5-Minute Setup</span>
              </div>
              <div className="flex items-center space-x-2">
                <ShieldCheckIcon className="h-5 w-5" />
                <span>100% Secure</span>
              </div>
              <div className="flex items-center space-x-2">
                <UserGroupIcon className="h-5 w-5" />
                <span>Free Forever</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-6">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <AcademicCapIcon className="h-8 w-8 text-primary-500" />
                <span className="text-2xl font-bold">UniClub</span>
              </div>
              <p className="text-gray-400">
                Empowering campus communities through better club management.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Platform</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link to="/register" className="hover:text-primary-500 transition-colors">Sign Up</Link></li>
                <li><Link to="/login" className="hover:text-primary-500 transition-colors">Login</Link></li>
                <li><a href="#features" className="hover:text-primary-500 transition-colors">Features</a></li>
                <li><a href="#benefits" className="hover:text-primary-500 transition-colors">Benefits</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Resources</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-primary-500 transition-colors">Documentation</a></li>
                <li><a href="#" className="hover:text-primary-500 transition-colors">Support</a></li>
                <li><a href="#" className="hover:text-primary-500 transition-colors">FAQ</a></li>
                <li><a href="#" className="hover:text-primary-500 transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Legal</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-primary-500 transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-primary-500 transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-primary-500 transition-colors">Cookie Policy</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2025 UniClub. All rights reserved. Built with ❤️ for students.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
