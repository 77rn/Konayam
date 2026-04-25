import React from 'react';
import { Link } from 'react-router-dom';

const icons = import.meta.glob('../static/icons/*.svg', { eager: true, import: 'default' });

const parsedIcons = {};
for (const path in icons) {
  const name = path.split('/').pop().replace('.svg', '');
  parsedIcons[name] = icons[path];
}

const Services = () => {
  const services = [
    {
      title: 'Custom Chatbot Creation & Integration',
      description: 'Build intelligent, context-aware AI chatbots tailored to your unique business needs. Seamlessly integrate with your existing HR systems, CRMs, ERPs, and custom enterprise platforms to automate customer support, employee queries, and operational workflows.',
      features: [
        'HR System Integration (Workday, SAP SuccessFactors, BambooHR)',
        'CRM Integration (Salesforce, HubSpot, Zoho)',
        'ERP Integration (SAP, Oracle, NetSuite)',
        'Custom API & Legacy System Support',
        '24/7 Automated Support',
        'Multi-language Capabilities'
      ],
      icon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
        </svg>
      ),
      gradient: 'from-blue-500 to-purple-600'
    },
    {
      title: 'Lead Generation & Email Automation',
      description: 'Capture, qualify, and nurture leads automatically with AI-powered chatbots and intelligent email sequences. Drive conversions with personalized interactions and automated follow-ups that engage prospects at the perfect moment.',
      features: [
        'Automated Lead Capture & Qualification',
        'Smart Email Campaign Orchestration',
        'Personalized Follow-up Sequences',
        'Lead Scoring & Prioritization',
        'CRM Auto-sync & Data Enrichment',
        'A/B Testing & Analytics'
      ],
      icon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      gradient: 'from-green-500 to-teal-600'
    },
    {
      title: 'Sales & Marketing Automation',
      description: 'Supercharge your sales and marketing operations with AI-driven automation. Streamline pipeline management, automate multi-channel campaigns, and deliver personalized experiences that convert prospects into loyal customers.',
      features: [
        'Sales Pipeline Automation',
        'Multi-channel Marketing Campaigns',
        'Social Media Integration & Scheduling',
        'Customer Journey Mapping',
        'Real-time Analytics & Insights',
        'ROI Tracking & Reporting'
      ],
      icon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
      ),
      gradient: 'from-orange-500 to-red-600'
    }
  ];

  const industries = [
    {
      name: 'All Industries',
      description: 'Universal AI solutions that work across any sector, adaptable to your specific business needs and workflows',
      features: ['Custom Workflows', 'Flexible Integration', 'Scalable Solutions', 'Industry-Agnostic AI'],
      icon: '🌐',
      gradient: 'from-purple-500 to-pink-600'
    },
    {
      name: 'Banking & Finance',
      description: 'AI-powered customer support, fraud detection, and financial advisory services',
      features: ['Account Management', 'Loan Processing', 'Fraud Prevention', 'Investment Advice'],
      icon: '🏦',
      gradient: 'from-blue-500 to-indigo-600'
    },
    {
      name: 'Healthcare',
      description: 'Patient support, appointment scheduling, and medical information retrieval',
      features: ['Patient Intake', 'Appointment Booking', 'Medical Records', 'Prescription Refills'],
      icon: '🏥',
      gradient: 'from-green-500 to-emerald-600'
    },
    {
      name: 'E-commerce & Retail',
      description: 'Customer service, order management, and personalized shopping experiences',
      features: ['Product Recommendations', 'Order Tracking', 'Returns Management', 'Loyalty Programs'],
      icon: '🛒',
      gradient: 'from-orange-500 to-amber-600'
    },
    {
      name: 'Technology & SaaS',
      description: 'Technical support, onboarding assistance, and customer success automation',
      features: ['Technical Support', 'User Onboarding', 'Feature Guidance', 'Subscription Management'],
      icon: '💻',
      gradient: 'from-cyan-500 to-blue-600'
    },
    {
      name: 'Real Estate',
      description: 'Property inquiries, virtual tours, and client relationship management',
      features: ['Property Listings', 'Viewing Scheduling', 'Client Queries', 'Document Processing'],
      icon: '🏢',
      gradient: 'from-teal-500 to-green-600'
    },
    {
      name: 'Education',
      description: 'Student support, course information, and administrative assistance',
      features: ['Course Registration', 'Student Services', 'Assignment Help', 'Administrative Support'],
      icon: '🎓',
      gradient: 'from-yellow-500 to-orange-600'
    },
    {
      name: 'Hospitality & Travel',
      description: 'Booking management, customer service, and personalized recommendations',
      features: ['Reservation Management', 'Customer Inquiries', 'Loyalty Programs', 'Travel Planning'],
      icon: '✈️',
      gradient: 'from-pink-500 to-rose-600'
    }
  ];

  const integrationPlatforms = [
    { name: 'Salesforce', logo: parsedIcons.salesforce},
    { name: 'Zoho', logo: parsedIcons.zoho },
    { name: 'HubSpot', logo: parsedIcons.hubspot },
    { name: 'WhatsApp', logo: parsedIcons.whatsapp },
    { name: 'Slack', logo: parsedIcons.slack },
    { name: 'Microsoft Teams', logo: parsedIcons.teams },
    { name: 'Zoom', logo: parsedIcons.zoom },
    { name: 'SAP', logo: parsedIcons.sap },
    { name: 'Microsoft Azure', logo: parsedIcons.azure },
    { name: 'AWS', logo: parsedIcons.aws },
    { name: 'Google Cloud', logo: parsedIcons.gcp },
    { name: 'Shopify', logo: parsedIcons.shopify }
  ];


  const benefits = [
    {
      title: 'Easy Integration',
      description: 'Simple setup process with comprehensive documentation and dedicated support team',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      )
    },
    {
      title: 'Universal Compatibility',
      description: 'Works with virtually any system through our flexible integration framework',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
        </svg>
      )
    },
    {
      title: 'AI Intelligence',
      description: 'Powered by advanced AI for context-aware, intelligent responses across all platforms',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      )
    },
    {
      title: '24/7 Availability',
      description: 'Round-the-clock automated support ensuring no customer query goes unanswered',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    },
    {
      title: 'Scalable Solutions',
      description: 'Grow from startup to enterprise without changing your AI infrastructure',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
        </svg>
      )
    },
    {
      title: 'Data Security',
      description: 'Enterprise-grade security with encryption, compliance, and privacy protection',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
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
              Our Services
            </h1>
            <p className="text-lg md:text-xl text-blue-100 max-w-3xl mx-auto">
              One intelligent AI chatbot that integrates seamlessly across all your business systems and platforms
            </p>
          </div>
        </div>
      </section>

      {/* Our Services Section */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Our Core Services
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Comprehensive AI-powered solutions designed to transform your business operations
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="group relative bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-200 dark:border-gray-700 overflow-hidden"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>

                <div className="relative z-10">
                  <div className={`w-16 h-16 bg-gradient-to-br ${service.gradient} rounded-2xl flex items-center justify-center mb-6 text-white transform group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500`}>
                    {service.icon}
                  </div>

                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                    {service.title}
                  </h3>

                  <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                    {service.description}
                  </p>

                  <div className="space-y-3">
                    <p className="text-sm font-semibold text-gray-700 dark:text-gray-200 mb-3">Key Features:</p>
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start">
                        <svg className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        <span className="text-sm text-gray-600 dark:text-gray-300">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-800 dark:to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Industry Solutions
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Tailored AI chatbot solutions for specific industry needs and workflows
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {industries.map((industry, index) => (
              <div
                key={index}
                className="group bg-white dark:bg-gray-900 rounded-xl p-6 shadow-md hover:shadow-2xl transition-all duration-300 border border-gray-200 dark:border-gray-700 transform hover:-translate-y-2"
              >
                <div className={`w-14 h-14 bg-gradient-to-br ${industry.gradient} rounded-xl flex items-center justify-center text-3xl mb-4 transform group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300`}>
                  {industry.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{industry.name}</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4 text-sm">{industry.description}</p>
                <div className="space-y-2">
                  {industry.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start text-sm text-gray-600 dark:text-gray-300">
                      <svg className="w-4 h-4 text-green-500 mr-2 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      {feature}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Integration Platforms */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Seamless Integrations
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Connect with the tools and platforms you already use
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {integrationPlatforms.map((platform, index) => (
              <div
                key={index}
                className="group bg-gradient-to-br from-gray-50 to-white dark:from-gray-800 dark:to-gray-900 rounded-xl p-6 text-center border border-gray-200 dark:border-gray-700 hover:border-konayam-blue dark:hover:border-blue-500 transition-all duration-300 transform hover:scale-110 hover:shadow-lg flex flex-col items-center justify-center"
              >
                <img
                  src={platform.logo}
                  alt={platform.name}
                  className="w-12 h-12 object-contain mb-3 transition-transform duration-300 group-hover:scale-110"
                />
                <p className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                  {platform.name}
                </p>
              </div>
            ))}
          </div>


          <div className="text-center mt-10">
            <p className="text-gray-600 dark:text-gray-400">
              And 100+ more integrations available
            </p>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-gradient-to-br from-konayam-blue via-blue-600 to-purple-700 dark:from-blue-900 dark:via-blue-800 dark:to-purple-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Why Choose Konayam?</h2>
            <p className="text-xl text-blue-100 dark:text-blue-200 max-w-3xl mx-auto">
              Our comprehensive approach ensures your AI chatbot delivers maximum value across your organization
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="group bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center text-white mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  {benefit.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-3 text-center">{benefit.title}</h3>
                <p className="text-blue-100 dark:text-blue-200 text-center text-sm">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-10">
            Let's discuss how Konayam can transform your business operations with intelligent AI automation
          </p>
          <Link
            to="/contact"
            className="inline-block bg-gradient-to-r from-konayam-blue to-purple-600 text-white px-10 py-4 rounded-full text-lg font-bold hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300 transform hover:scale-105"
          >
            Contact Us Today
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Services;