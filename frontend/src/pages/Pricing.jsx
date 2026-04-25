import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Pricing = () => {
  const [billingCycle, setBillingCycle] = useState('monthly'); // 'monthly' or 'annual'

  const pricingTiers = [
    {
      name: 'Starter',
      description: 'Perfect for small businesses getting started with AI chatbots',
      monthlyPrice: '$49',
      annualPrice: '$39',
      features: [
        '1,000 conversations/month',
        'Basic integrations (HR, CRM)',
        'Email support',
        'Basic analytics',
        'Single platform deployment'
      ],
      integrationOptions: ['HR Systems', 'CRMs'],
      mostPopular: false,
      buttonText: 'Get Started',
      buttonVariant: 'outline'
    },
    {
      name: 'Pro',
      description: 'For growing businesses needing advanced AI capabilities',
      monthlyPrice: '$149',
      annualPrice: '$119',
      features: [
        '10,000 conversations/month',
        'Advanced integrations (HR, CRM, ERP)',
        'Priority support',
        'Advanced analytics',
        'Multi-platform deployment',
        'Custom branding',
        'API access'
      ],
      integrationOptions: ['HR Systems', 'CRMs', 'ERPs'],
      mostPopular: true,
      buttonText: 'Start Free Trial',
      buttonVariant: 'primary'
    },
    {
      name: 'Enterprise',
      description: 'For large enterprises with complex integration needs',
      monthlyPrice: 'Custom',
      annualPrice: 'Custom',
      features: [
        'Unlimited conversations',
        'All integrations (HR, CRM, ERP, Custom)',
        '24/7 dedicated support',
        'Enterprise-grade analytics',
        'Multi-region deployment',
        'White-label solution',
        'SLA guarantees',
        'Custom AI training',
        'On-premise deployment options'
      ],
      integrationOptions: ['HR Systems', 'CRMs', 'ERPs', 'Custom Systems'],
      mostPopular: false,
      buttonText: 'Contact Sales',
      buttonVariant: 'outline'
    }
  ];

  const integrationPricing = [
    {
      name: 'HR Systems Integration',
      price: '$29/month',
      description: 'Seamless integration with Workday, SAP SuccessFactors, Oracle HCM, and more'
    },
    {
      name: 'CRM Integration',
      price: '$25/month',
      description: 'Connect with Salesforce, HubSpot, Zoho CRM, Microsoft Dynamics, etc.'
    },
    {
      name: 'ERP Integration',
      price: '$39/month',
      description: 'Enterprise resource planning integration for SAP, Oracle, Microsoft Dynamics'
    },
    {
      name: 'Custom System Integration',
      price: 'Custom Pricing',
      description: 'Tailored solutions for unique enterprise requirements and legacy systems'
    }
  ];

  return (
    <div className="min-h-screen py-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-konayam-light-blue to-white dark:from-gray-900 dark:to-gray-800 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              Simple, Transparent Pricing
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Choose the plan that works best for your business. All plans include our powerful AI chatbot powered by AI.
            </p>
            
            {/* Billing Toggle */}
            <div className="flex justify-center items-center mt-8">
              <span className={`text-sm font-medium ${billingCycle === 'monthly' ? 'text-konayam-blue' : 'text-gray-500 dark:text-gray-400'}`}>
                Monthly
              </span>
              <button
                onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'annual' : 'monthly')}
                className="mx-4 relative inline-flex h-6 w-11 items-center rounded-full bg-gray-300 dark:bg-gray-600 transition-colors focus:outline-none focus:ring-2 focus:ring-konayam-blue focus:ring-offset-2"
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    billingCycle === 'annual' ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
              <span className={`text-sm font-medium ${billingCycle === 'annual' ? 'text-konayam-blue' : 'text-gray-500 dark:text-gray-400'}`}>
                Annual (20% off)
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Tiers */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricingTiers.map((tier, index) => (
              <div
                key={index}
                className={`relative rounded-2xl p-8 ${
                  tier.mostPopular
                    ? 'ring-2 ring-konayam-blue bg-white dark:bg-gray-800 shadow-xl'
                    : 'bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700'
                }`}
              >
                {tier.mostPopular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-konayam-blue text-white px-4 py-1 rounded-full text-sm font-medium">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{tier.name}</h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-6">{tier.description}</p>
                  
                  <div className="mb-6">
                    <span className="text-4xl font-bold text-gray-900 dark:text-white">
                      {billingCycle === 'monthly' ? tier.monthlyPrice : tier.annualPrice}
                    </span>
                    {tier.monthlyPrice !== 'Custom' && (
                      <span className="text-gray-600 dark:text-gray-300">/{billingCycle === 'monthly' ? 'month' : 'year'}</span>
                    )}
                  </div>

                  <Link
                    to={tier.name === 'Enterprise' ? '/contact' : '/contact'}
                    className={`w-full block text-center py-3 px-4 rounded-lg font-semibold ${
                      tier.buttonVariant === 'primary'
                        ? 'bg-konayam-blue text-white hover:bg-blue-700'
                        : 'border-2 border-konayam-blue text-konayam-blue hover:bg-konayam-blue hover:text-white'
                    } transition duration-200`}
                  >
                    {tier.buttonText}
                  </Link>
                </div>

                <div className="mt-8">
                  <h4 className="text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wide mb-4">
                    Included Features
                  </h4>
                  <ul className="space-y-3">
                    {tier.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center">
                        <svg className="h-5 w-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-gray-600 dark:text-gray-300">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6">
                  <h4 className="text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wide mb-4">
                    Integration Options
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {tier.integrationOptions.map((integration, idx) => (
                      <span key={idx} className="bg-konayam-light-blue dark:bg-blue-800 text-konayam-blue dark:text-blue-200 px-3 py-1 rounded-full text-xs font-medium">
                        {integration}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Integration Pricing */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Additional Integration Pricing</h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              Add specialized integrations to enhance your chatbot capabilities
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {integrationPricing.map((integration, index) => (
              <div key={index} className="bg-white dark:bg-gray-700 rounded-2xl p-6 shadow-sm">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">{integration.name}</h3>
                <p className="text-2xl font-bold text-konayam-blue mb-3">{integration.price}</p>
                <p className="text-gray-600 dark:text-gray-300">{integration.description}</p>
                <div className="mt-4">
                  <Link
                    to="/contact"
                    className="text-konayam-blue hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 font-medium text-sm"
                  >
                    Learn more →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Can I change plans later?</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Is there a free trial?</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Yes! We offer a 14-day free trial for all plans with full access to all features.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">What integrations are included?</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Each plan includes different integration options. Check the pricing table above for details.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Do you offer custom pricing?</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Yes, we offer custom pricing for Enterprise plans and specific integration needs. Contact our sales team for details.
              </p>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link
              to="/contact"
              className="bg-konayam-blue text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition duration-200"
            >
              Get Started Today
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Pricing;