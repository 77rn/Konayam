import React from 'react';
import { Link } from 'react-router-dom';

const AIAgent = () => {

  const benefits = [
    {
      title: '24/7 Operations',
      description: 'AI agents work around the clock without breaks, ensuring continuous business operations',
      icon: '🕐',
      stat: '99.9%',
      statLabel: 'Uptime'
    },
    {
      title: 'Cost Reduction',
      description: 'Reduce operational costs by up to 70% through intelligent automation',
      icon: '💵',
      stat: '70%',
      statLabel: 'Cost Savings'
    },
    {
      title: 'Faster Processing',
      description: 'Process tasks 10x faster than manual operations with AI-powered efficiency',
      icon: '⚡',
      stat: '10x',
      statLabel: 'Faster'
    },
    {
      title: 'Error Reduction',
      description: 'Minimize human errors and ensure consistent, accurate results every time',
      icon: '✅',
      stat: '95%',
      statLabel: 'Accuracy'
    }
  ];

  const howItWorks = [
    {
      step: '01',
      title: 'Define Your Needs',
      description: 'We analyze your business processes and identify automation opportunities',
      icon: '🔍'
    },
    {
      step: '02',
      title: 'Custom Configuration',
      description: 'Our team configures AI agents tailored to your specific requirements',
      icon: '⚙️'
    },
    {
      step: '03',
      title: 'Integration & Testing',
      description: 'Seamless integration with your existing systems and thorough testing',
      icon: '🔗'
    },
    {
      step: '04',
      title: 'Deploy & Monitor',
      description: 'Launch AI agents with continuous monitoring and optimization',
      icon: '🚀'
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
              <span className="text-white font-semibold">AI Agent</span>
            </nav> */}
            
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              What is an AI Agent?
            </h1>
            <p className="text-lg md:text-xl text-blue-100 max-w-3xl mx-auto">
              Autonomous software powered by artificial intelligence that performs tasks, makes decisions, and interacts with systems without human intervention
            </p>
          </div>
        </div>
      </section>

      {/* What is AI Agent Section */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-blue-50 dark:bg-gray-800 px-4 py-2 rounded-full mb-6 border border-blue-200 dark:border-gray-700">
                <span className="text-2xl">🤖</span>
                <span className="text-sm font-semibold text-konayam-blue dark:text-blue-400">AI Agent Explained</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
                Intelligent Automation for Modern Business
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                An AI agent is a sophisticated software system that uses artificial intelligence to autonomously perform tasks, analyze data, and make intelligent decisions. Unlike traditional automation, AI agents can learn, adapt, and handle complex scenarios without constant human supervision.
              </p>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                At Konayam, our AI agents are designed to seamlessly integrate with your existing business systems—CRMs, ERPs, HR platforms, and more—to automate repetitive tasks, enhance productivity, and drive business growth.
              </p>
              <div className="flex flex-wrap gap-3">
                <span className="px-4 py-2 bg-blue-100 dark:bg-blue-900 text-konayam-blue dark:text-blue-300 rounded-full text-sm font-semibold">Autonomous</span>
                <span className="px-4 py-2 bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 rounded-full text-sm font-semibold">Intelligent</span>
                <span className="px-4 py-2 bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300 rounded-full text-sm font-semibold">Scalable</span>
                <span className="px-4 py-2 bg-orange-100 dark:bg-orange-900 text-orange-700 dark:text-orange-300 rounded-full text-sm font-semibold">Adaptive</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gradient-to-br from-blue-50 to-white dark:from-gray-800 dark:to-gray-900 rounded-2xl p-6 border-2 border-blue-200 dark:border-gray-700 transform hover:scale-105 transition-transform duration-300">
                <div className="text-4xl mb-3">🧠</div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Machine Learning</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">Learns from data patterns</p>
              </div>
              <div className="bg-gradient-to-br from-green-50 to-white dark:from-gray-800 dark:to-gray-900 rounded-2xl p-6 border-2 border-green-200 dark:border-gray-700 transform hover:scale-105 transition-transform duration-300">
                <div className="text-4xl mb-3">🎯</div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Goal-Oriented</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">Focuses on objectives</p>
              </div>
              <div className="bg-gradient-to-br from-purple-50 to-white dark:from-gray-800 dark:to-gray-900 rounded-2xl p-6 border-2 border-purple-200 dark:border-gray-700 transform hover:scale-105 transition-transform duration-300">
                <div className="text-4xl mb-3">🔄</div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Continuous</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">Works 24/7 non-stop</p>
              </div>
              <div className="bg-gradient-to-br from-orange-50 to-white dark:from-gray-800 dark:to-gray-900 rounded-2xl p-6 border-2 border-orange-200 dark:border-gray-700 transform hover:scale-105 transition-transform duration-300">
                <div className="text-4xl mb-3">🔐</div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Secure</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">Enterprise-grade safety</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-800 dark:to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-white dark:bg-gray-800 px-4 py-2 rounded-full mb-6 border border-gray-200 dark:border-gray-700 shadow-md">
              <span className="text-2xl">💎</span>
              <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">Key Benefits</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              How AI Agents Transform Your Business
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Unlock unprecedented efficiency and growth with intelligent automation
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-900 rounded-2xl p-6 border-2 border-gray-200 dark:border-gray-700 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="text-5xl mb-4">{benefit.icon}</div>
                <div className="text-4xl font-bold text-konayam-blue dark:text-blue-400 mb-2">{benefit.stat}</div>
                <div className="text-sm text-gray-500 dark:text-gray-400 mb-4">{benefit.statLabel}</div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  {benefit.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-green-50 dark:bg-gray-800 px-4 py-2 rounded-full mb-6 border border-green-200 dark:border-gray-700">
              <span className="text-2xl">⚙️</span>
              <span className="text-sm font-semibold text-green-700 dark:text-green-400">Implementation Process</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              How We Deploy AI Agents
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              A simple, proven process to get your AI agents up and running
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {howItWorks.map((item, index) => (
              <div key={index} className="relative">
                <div className="bg-gradient-to-br from-gray-50 to-white dark:from-gray-800 dark:to-gray-900 rounded-2xl p-6 border-2 border-gray-200 dark:border-gray-700 hover:shadow-xl transition-all duration-300 h-full">
                  <div className="text-5xl font-bold text-konayam-blue dark:text-blue-400 mb-4 opacity-20">
                    {item.step}
                  </div>
                  <div className="text-4xl mb-4">{item.icon}</div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 text-sm">
                    {item.description}
                  </p>
                </div>
                {index < howItWorks.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                    <svg className="w-8 h-8 text-konayam-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-konayam-blue via-blue-600 to-purple-700 dark:from-blue-900 dark:via-blue-800 dark:to-purple-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white dark:bg-gray-800 rounded-full mb-6 shadow-xl">
            <svg className="w-8 h-8 text-konayam-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Deploy AI Agents in Your Business?
          </h2>
          <p className="text-xl text-blue-100 dark:text-blue-200 mb-10 max-w-2xl mx-auto">
            Let our AI agents handle the repetitive tasks while you focus on growth and innovation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="inline-block bg-white text-konayam-blue px-10 py-4 rounded-full text-lg font-bold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-xl"
            >
              Get Started Today
            </Link>
            <Link
              to="/services"
              className="inline-block bg-transparent text-white px-10 py-4 rounded-full text-lg font-bold border-2 border-white hover:bg-white hover:text-konayam-blue transition-all duration-300 transform hover:scale-105"
            >
              View All Services
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AIAgent;