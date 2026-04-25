import React from 'react';
import { Link } from 'react-router-dom';

const About = () => {
  const coreValues = [
    {
      title: 'Integrity',
      description: 'We are dedicated to open communication and high transparency, advocating honesty from product development to support, ensuring trust every step of the way.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
      gradient: 'from-blue-500 to-indigo-600'
    },
    {
      title: 'Collaboration',
      description: 'We prioritise teamwork as a cornerstone of success, building strong relationships and celebrating every success as a collective win.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      gradient: 'from-green-500 to-teal-600'
    },
    {
      title: 'Trust',
      description: 'We are committed to delivering dependable products crafted with precision and tested rigorously for consistent performance.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
      ),
      gradient: 'from-orange-500 to-red-600'
    },
    {
      title: 'Customer Obsession',
      description: 'Our customers are at the heart of everything we do, focused on building lasting relationships and making their success our priority.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      ),
      gradient: 'from-pink-500 to-purple-600'
    },
    {
      title: 'Innovation Excellence',
      description: 'We champion a culture of ongoing innovation, staying at the forefront of technology and pushing boundaries.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      gradient: 'from-yellow-500 to-orange-600'
    },
    {
      title: 'Security First',
      description: 'Enterprise-grade security protecting your data with encryption, compliance standards, and rigorous privacy protocols.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
      gradient: 'from-cyan-500 to-blue-600'
    }
  ];

  const team = [
    {
      name: 'Leadership Team',
      description: 'Experienced leaders driving innovation and growth',
      gradient: 'from-blue-500 to-indigo-600',
      icon: (
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
          <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z" />
        </svg>
      )
    },
    {
      name: 'Engineering Team',
      description: 'Talented developers building cutting-edge AI solutions',
      gradient: 'from-green-500 to-emerald-600',
      icon: (
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M12.316 3.051a1 1 0 01.633 1.265l-4 12a1 1 0 11-1.898-.632l4-12a1 1 0 011.265-.633zM5.707 6.293a1 1 0 010 1.414L3.414 10l2.293 2.293a1 1 0 11-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0zm8.586 0a1 1 0 011.414 0l3 3a1 1 0 010 1.414l-3 3a1 1 0 11-1.414-1.414L16.586 10l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
        </svg>
      )
    },
    {
      name: 'Customer Success',
      description: 'Dedicated team ensuring your success every step',
      gradient: 'from-pink-500 to-rose-600',
      icon: (
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
        </svg>
      )
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-konayam-blue to-purple-600 dark:from-blue-900 dark:to-purple-900 py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white">
            {/* <nav className="flex justify-center items-center gap-2 text-sm mb-6 text-blue-100">
              <Link to="/" className="hover:text-white transition-colors">Home</Link>
              <span>/</span>
              <span className="text-white font-semibold">Contact</span>
            </nav> */}
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              About Konayam
            </h1>
            <p className="text-lg md:text-xl text-blue-100 max-w-3xl mx-auto">
              Making AI conversations universal across all platforms and industries
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-blue-50 dark:bg-gray-800 px-4 py-2 rounded-full mb-6 border border-blue-200 dark:border-gray-700">
                <span className="text-2xl">🎯</span>
                <span className="text-sm font-semibold text-konayam-blue dark:text-blue-400">Our Mission</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
                Democratizing AI for Every Business
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                At Konayam, we believe that AI-powered conversations should be accessible
                to every business, regardless of their technical infrastructure. Our mission
                is to make AI conversations universal by providing seamless integration
                across all platforms and industries.
              </p>
              <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                We're committed to breaking down the barriers that prevent businesses from
                leveraging the full potential of AI chatbots, making intelligent,
                context-aware conversations available to everyone.
              </p>
            </div>
            <div className="flex justify-center">
              <div className="grid grid-cols-2 gap-4 w-full max-w-lg">
                <div className="bg-gradient-to-br from-blue-50 to-white dark:from-gray-800 dark:to-gray-900 rounded-2xl p-6 border border-gray-200 dark:border-gray-700 text-center transform hover:scale-105 transition-transform duration-300">
                  <div className="text-4xl mb-3">🚀</div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Innovation</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300">Cutting-edge AI technology</p>
                </div>
                <div className="bg-gradient-to-br from-purple-50 to-white dark:from-gray-800 dark:to-gray-900 rounded-2xl p-6 border border-gray-200 dark:border-gray-700 text-center transform hover:scale-105 transition-transform duration-300">
                  <div className="text-4xl mb-3">🌐</div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Universal</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300">Works everywhere</p>
                </div>
                <div className="bg-gradient-to-br from-green-50 to-white dark:from-gray-800 dark:to-gray-900 rounded-2xl p-6 border border-gray-200 dark:border-gray-700 text-center transform hover:scale-105 transition-transform duration-300">
                  <div className="text-4xl mb-3">⚡</div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Fast</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300">Quick deployment</p>
                </div>
                <div className="bg-gradient-to-br from-orange-50 to-white dark:from-gray-800 dark:to-gray-900 rounded-2xl p-6 border border-gray-200 dark:border-gray-700 text-center transform hover:scale-105 transition-transform duration-300">
                  <div className="text-4xl mb-3">🔒</div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Secure</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300">Enterprise-grade</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-konayam-blue to-purple-600 rounded-2xl blur-2xl opacity-20"></div>
                <div className="relative bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-xl border border-gray-200 dark:border-gray-700">
                  <div className="text-center">
                    <div className="w-20 h-20 bg-gradient-to-br from-konayam-blue to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6 transform hover:rotate-6 transition-transform duration-300">
                      <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                      </svg>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">AI That Adapts</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-6">
                      Intelligent responses that understand context and adapt to every system
                    </p>
                    <div className="flex justify-center gap-2">
                      <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-konayam-blue dark:text-blue-300 rounded-full text-sm font-semibold">Smart</span>
                      <span className="px-3 py-1 bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300 rounded-full text-sm font-semibold">Adaptive</span>
                      <span className="px-3 py-1 bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 rounded-full text-sm font-semibold">Efficient</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <div className="inline-flex items-center gap-2 bg-purple-50 dark:bg-gray-800 px-4 py-2 rounded-full mb-6 border border-purple-200 dark:border-gray-700">
                <span className="text-2xl">🔮</span>
                <span className="text-sm font-semibold text-purple-700 dark:text-purple-400">Our Vision</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
                The Future of Business Communication
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                We envision a world where AI seamlessly adapts to any business system,
                providing intelligent, context-aware responses that enhance customer
                experience and streamline operations across all industries.
              </p>
              <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                From healthcare to manufacturing, banking to education, our vision is
                to empower every industry with AI conversation capabilities that
                understand their unique needs and workflows.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-orange-50 dark:bg-gray-800 px-4 py-2 rounded-full mb-6 border border-orange-200 dark:border-gray-700">
              <span className="text-2xl">💎</span>
              <span className="text-sm font-semibold text-orange-700 dark:text-orange-400">Our Values</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              What We Stand For
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Guiding principles that drive everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coreValues.map((value, index) => (
              <div
                key={index}
                className="group bg-gradient-to-br from-gray-50 to-white dark:from-gray-800 dark:to-gray-900 rounded-2xl p-6 border-2 border-gray-200 dark:border-gray-700 hover:border-transparent hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 relative overflow-hidden"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${value.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
                <div className="relative z-10">
                  <div className={`w-14 h-14 bg-gradient-to-br ${value.gradient} rounded-xl flex items-center justify-center text-white mb-4 transform group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300`}>
                    {value.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                    {value.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-800 dark:to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-green-50 dark:bg-gray-800 px-4 py-2 rounded-full mb-6 border border-green-200 dark:border-gray-700">
              <span className="text-2xl">👥</span>
              <span className="text-sm font-semibold text-green-700 dark:text-green-400">Our Team</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              The People Behind Konayam
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              A passionate team dedicated to revolutionizing business communication
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {team.map((member, index) => (
              <div
                key={index}
                className="group bg-gradient-to-br from-gray-50 to-white dark:from-gray-800 dark:to-gray-900 rounded-2xl p-6 border-2 border-gray-200 dark:border-gray-700 hover:border-transparent hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 relative overflow-hidden"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${member.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
                <div className="relative z-10">
                  <div className={`w-14 h-14 bg-gradient-to-br ${member.gradient} rounded-xl flex items-center justify-center text-white mb-4 transform group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300`}>
                    {member.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                    {member.name}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    {member.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
            Join Us on Our Journey
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-10">
            Be part of the AI revolution. Let's transform business communication together.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="inline-block bg-gradient-to-r from-konayam-blue to-purple-600 text-white px-10 py-4 rounded-full text-lg font-bold hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300 transform hover:scale-105"
            >
              Get Started
            </Link>
            <Link
              to="/services"
              className="inline-block bg-white dark:bg-gray-800 text-konayam-blue dark:text-blue-400 px-10 py-4 rounded-full text-lg font-bold border-2 border-konayam-blue dark:border-blue-600 hover:bg-konayam-blue hover:text-white transition-all duration-300 transform hover:scale-105"
            >
              Explore Services
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;