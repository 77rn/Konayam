import React from 'react';

const PrivacyPolicy = () => {
  return (
    <div className="py-20 px-6 md:px-16 bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-100">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-extrabold text-center mb-8 text-gray-900 dark:text-white">Privacy Policy</h1>
        <p className="text-center text-gray-600 dark:text-gray-300 mb-12">
          Last Updated: October 7, 2025
        </p>

        <section className="space-y-8">
          <div>
            <h2 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">1. Introduction</h2>
            <p>
              Welcome to Konayam ("we", "our", or "us"). We specialize in AI automation services including custom chatbot integration, lead generation, and marketing automation. This Privacy Policy explains how we collect, use, and protect your personal information when you use our website and services.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">2. Information We Collect</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Personal Information:</strong> Name, email, phone number, company name, and other details you provide via forms or inquiries.</li>
              <li><strong>Usage Data:</strong> Browser type, IP address, device information, and website usage statistics.</li>
              <li><strong>Cookies and Tracking:</strong> We use cookies and analytics tools (like Google Analytics) to improve user experience and website performance.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">3. How We Use Your Information</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>To provide, maintain, and improve our AI automation services.</li>
              <li>To respond to inquiries and provide customer support.</li>
              <li>To send updates, newsletters, or promotional communications (only with your consent).</li>
              <li>To analyze trends and optimize user experience.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">4. How We Share Your Information</h2>
            <p>
              We do not sell your data. We may share your information with trusted service providers for operations like hosting, analytics, or communication. We may also disclose information if required by law or to protect our legal rights.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">5. Cookies and Tracking Technologies</h2>
            <p>
              Our website uses cookies to enhance user experience, analyze traffic, and personalize content. You can disable cookies in your browser settings, but some site features may not function properly.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">6. Data Retention</h2>
            <p>
              We retain personal data only as long as necessary to provide our services and comply with legal obligations. When data is no longer needed, we securely delete or anonymize it.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">7. Your Rights</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>Access, update, or delete your personal information.</li>
              <li>Opt-out of marketing emails anytime.</li>
              <li>Withdraw consent for data collection where applicable.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">8. Data Security</h2>
            <p>
              We employ industry-standard security measures to protect your personal data from unauthorized access, disclosure, or alteration.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">9. Third-Party Links</h2>
            <p>
              Our website may contain links to third-party websites. We are not responsible for their privacy practices or content. Please review their policies separately.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">10. Children’s Privacy</h2>
            <p>
              Our services are not directed at children under 13, and we do not knowingly collect data from them.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">11. Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. All updates will be posted on this page with a revised date.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">12. Contact Us</h2>
            <p>
              For any privacy concerns, questions, or requests, contact us at:
            </p>
            <p className="mt-2 font-semibold text-blue-600 dark:text-blue-400">support@konayam.com</p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default PrivacyPolicy;