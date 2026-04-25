import React from 'react';

const CookiesPolicy = () => {
  return (
    <div className="py-20 px-6 md:px-16 bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-100 transition-colors duration-300">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-extrabold text-center mb-8 text-gray-900 dark:text-white">Cookies Policy</h1>
        <p className="text-center text-gray-600 dark:text-gray-300 mb-12">
          Last Updated: October 7, 2025
        </p>

        <section className="space-y-8">
          <div>
            <h2 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">1. Introduction</h2>
            <p>
              This Cookies Policy explains how Konayam (“we,” “our,” or “us”) uses cookies and similar technologies to
              enhance your browsing experience, improve our website’s performance, and deliver personalized content. By
              continuing to use our website, you agree to the use of cookies as outlined in this policy.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">2. What Are Cookies?</h2>
            <p>
              Cookies are small text files stored on your device when you visit a website. They help websites remember
              user preferences, track analytics, and improve functionality. Cookies can be “session cookies,” which are
              deleted when you close your browser, or “persistent cookies,” which remain on your device until they expire
              or are manually deleted.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">3. How We Use Cookies</h2>
            <p>Konayam uses cookies for the following purposes:</p>
            <ul className="list-disc pl-6 space-y-2 mt-2">
              <li><strong>Essential Cookies:</strong> Required for the basic operation of the website, enabling features like page navigation and secure access.</li>
              <li><strong>Performance Cookies:</strong> Help us understand how visitors use our site, allowing us to enhance usability and content relevance.</li>
              <li><strong>Functional Cookies:</strong> Remember your preferences (such as language or theme) to improve user experience.</li>
              <li><strong>Analytics Cookies:</strong> Used to collect insights about site traffic and user interactions through tools such as Google Analytics.</li>
              <li><strong>Marketing Cookies:</strong> Deliver personalized advertisements and track marketing campaign effectiveness.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">4. Third-Party Cookies</h2>
            <p>
              We may allow trusted third parties, such as analytics and advertising partners (e.g., Google Analytics,
              Meta, LinkedIn), to place cookies on your device. These partners may use cookies to collect information
              about your browsing activity across websites to provide personalized services or advertisements. Each
              third party manages its cookies under its own privacy policy.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">5. Managing Cookies</h2>
            <p>
              You have control over your cookie preferences. Most browsers allow you to manage or delete cookies by
              adjusting their settings. However, disabling cookies may affect website performance or limit functionality.
              Below are some common options available in browsers:
            </p>
            <ul className="list-disc pl-6 space-y-2 mt-2">
              <li>View and delete cookies stored on your device.</li>
              <li>Block all cookies or restrict specific types.</li>
              <li>Receive notifications before cookies are placed.</li>
            </ul>
            <p className="mt-2">
              For more details, please refer to your browser’s help documentation on managing cookies.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">6. Updates to This Policy</h2>
            <p>
              Konayam may update this Cookies Policy periodically to reflect changes in technology, regulations, or our
              practices. Any updates will be posted on this page, and the “Last Updated” date will be revised accordingly.
              We encourage you to review this page regularly to stay informed about how we use cookies.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">7. Contact Us</h2>
            <p>
              If you have any questions, concerns, or feedback regarding this Cookies Policy or how we use cookies,
              please contact our support team at:
            </p>
            <p className="mt-2 font-semibold text-blue-600 dark:text-blue-400">support@konayam.com</p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default CookiesPolicy;