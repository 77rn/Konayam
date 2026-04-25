import React from 'react';

const TermsOfService = () => {
  return (
    <div className="py-20 px-6 md:px-16 bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-100 transition-colors duration-300">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-extrabold text-center mb-8 text-gray-900 dark:text-white">Terms of Service</h1>
        <p className="text-center text-gray-600 dark:text-gray-300 mb-12">
          Last Updated: October 7, 2025
        </p>

        <section className="space-y-8">
          <div>
            <h2 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">1. Acceptance of Terms</h2>
            <p>
              By accessing or using Konayam (“we”, “our”, or “us”), including all related platforms, services, and products, you agree to be bound by these Terms of Service (“Terms”). These Terms govern your use of all AI automation services, tools, and applications provided by Konayam. If you do not agree to these Terms, you may not access or use the platform.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">2. Description of Services</h2>
            <p>
              Konayam provides intelligent automation solutions such as AI chatbot development, lead generation, email automation, and marketing automation across industries. Our services aim to help businesses streamline operations, improve engagement, and drive efficiency through AI-powered tools. We continuously enhance our platform, and new features may be added or existing ones modified or discontinued without prior notice.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">3. User Responsibilities</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>You agree to use the platform solely for lawful business purposes.</li>
              <li>You must provide accurate, current, and complete information during registration and throughout your use of the platform.</li>
              <li>You are responsible for maintaining the confidentiality of your login credentials and any activity under your account.</li>
              <li>Any misuse of the platform, including attempts to reverse-engineer or breach security, is strictly prohibited.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">4. Intellectual Property</h2>
            <p>
              All content, branding, design, source code, logos, and other materials provided on Konayam are the exclusive intellectual property of Konayam or its licensors. You are not permitted to copy, modify, distribute, or create derivative works without prior written consent. Unauthorized use may result in legal action.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">5. Privacy</h2>
            <p>
              Your privacy is important to us. Please review our <a href="/privacy-policy" className="text-blue-600 dark:text-blue-400 underline">Privacy Policy</a> to understand how we collect, use, and protect your personal information. By using our services, you consent to the collection and use of your data as outlined therein.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">6. Service Availability and Modifications</h2>
            <p>
              While we strive to ensure uninterrupted access, Konayam does not guarantee that the platform will always be available, error-free, or secure. We reserve the right to update, suspend, or discontinue services at any time for maintenance, upgrades, or operational reasons.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">7. Payment and Subscription</h2>
            <p>
              Certain features or services may be offered on a paid or subscription basis. You agree to pay all applicable fees in accordance with the pricing and payment terms presented to you. Subscriptions may automatically renew unless cancelled before the renewal date.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">8. Limitation of Liability</h2>
            <p>
              To the maximum extent permitted by law, Konayam shall not be liable for any indirect, incidental, special, or consequential damages arising from your use or inability to use our services. Our total liability shall not exceed the amount paid by you for the services in the preceding 12 months.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">9. Indemnification</h2>
            <p>
              You agree to indemnify and hold harmless Konayam, its affiliates, employees, and partners from any claims, damages, or expenses arising from your violation of these Terms or misuse of the platform.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">10. Third-Party Integrations</h2>
            <p>
              Konayam integrates with third-party platforms such as CRMs, ERPs, and HR systems. We are not responsible for data handling practices or service interruptions caused by these external services. Users are advised to review their respective policies.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">11. Confidentiality</h2>
            <p>
              Both parties agree to maintain the confidentiality of any non-public business or technical information shared during engagements. This obligation survives termination of these Terms.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">12. Termination</h2>
            <p>
              Konayam reserves the right to suspend or terminate your account without notice for violations of these Terms, fraudulent activity, or misuse of services. Upon termination, your access to all associated data and services will cease immediately.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">13. Dispute Resolution</h2>
            <p>
              Any disputes arising under these Terms shall first be attempted to resolve amicably. If unresolved, disputes will be subject to the jurisdiction of courts located in Bengaluru, Karnataka, India.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">14. Changes to Terms</h2>
            <p>
              Konayam may update these Terms periodically to reflect new features, regulatory requirements, or changes in business practices. We will notify users of significant updates via email or by posting an updated version on our website.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">15. Contact Us</h2>
            <p>
              For any inquiries, clarifications, or feedback regarding these Terms, please contact our support team:
            </p>
            <p className="mt-2 font-semibold text-blue-600 dark:text-blue-400">support@konayam.com</p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default TermsOfService;