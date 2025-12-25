import React from "react";

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Page Container */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <header className="mb-10">
          <p className="text-xs uppercase tracking-[0.2em] text-purple-500 mb-2">
            Legal
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
            Privacy Policy
          </h1>
          <p className="text-sm text-gray-500">
            Last Updated: <span className="font-medium">10 December 2025</span>
          </p>
        </header>

        {/* Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
          {/* Scrollable content on small screens */}
          <div className="p-6 sm:p-10 space-y-8 max-h-[80vh] overflow-y-auto">
            {/* Intro */}
            <section className="space-y-3">
              <p className="text-gray-700 leading-relaxed">
                Welcome to <span className="font-semibold">[Your Company Name]</span>. 
                We are committed to protecting your personal information and respecting your
                privacy in accordance with applicable data protection laws.
              </p>
              <p className="text-gray-700 leading-relaxed">
                This Privacy Policy explains how we collect, use, disclose, and safeguard your
                information when you use our website, products, and consulting services.
                By using our services, you agree to the terms outlined in this Privacy Policy.
              </p>
            </section>

            {/* 1. Information We Collect */}
            <section className="space-y-3">
              <h2 className="text-xl font-semibold text-gray-900 flex items-center gap-2">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-purple-100 text-xs font-bold text-purple-700">
                  1
                </span>
                Information We Collect
              </h2>
              <p className="text-gray-700">
                We may collect the following types of information:
              </p>

              <div className="space-y-2">
                <h3 className="font-semibold text-gray-900">a. Personal Information</h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1">
                  <li>Name</li>
                  <li>Phone number</li>
                  <li>Email address</li>
                  <li>Company / Organization details</li>
                  <li>Address or location</li>
                  <li>Billing details when purchasing services</li>
                </ul>
              </div>

              <div className="space-y-2">
                <h3 className="font-semibold text-gray-900">b. Technical Data</h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1">
                  <li>IP address</li>
                  <li>Browser type and device information</li>
                  <li>Cookies and usage data from visiting our website</li>
                </ul>
              </div>

              <div className="space-y-2">
                <h3 className="font-semibold text-gray-900">c. Project-Related Data</h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1">
                  <li>Business requirements</li>
                  <li>Application or software details</li>
                  <li>Documentation shared with us for consulting purposes</li>
                </ul>
              </div>
            </section>

            {/* 2. How We Use Your Information */}
            <section className="space-y-3">
              <h2 className="text-xl font-semibold text-gray-900 flex items-center gap-2">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-purple-100 text-xs font-bold text-purple-700">
                  2
                </span>
                How We Use Your Information
              </h2>
              <p className="text-gray-700">
                We use the data collected for the following purposes:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-1">
                <li>Providing and improving our consulting services</li>
                <li>Responding to inquiries and customer support</li>
                <li>Sending project updates and service-related communication</li>
                <li>Billing and financial accounting</li>
                <li>Marketing communication (only with your consent)</li>
                <li>Website performance analysis and security improvement</li>
              </ul>
            </section>

            {/* 3. Sharing & Disclosure */}
            <section className="space-y-3">
              <h2 className="text-xl font-semibold text-gray-900 flex items-center gap-2">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-purple-100 text-xs font-bold text-purple-700">
                  3
                </span>
                Sharing &amp; Disclosure
              </h2>
              <p className="text-gray-700">
                We <span className="font-semibold">do not sell</span> or{" "}
                <span className="font-semibold">trade</span> your personal data.
              </p>
              <p className="text-gray-700">We may share your information only with:</p>
              <ul className="list-disc list-inside text-gray-700 space-y-1">
                <li>Our internal team for service delivery</li>
                <li>Authorized third-party partners (hosting providers, payment gateways, analytics tools)</li>
                <li>Legal authorities only if required to comply with law</li>
              </ul>
            </section>

            {/* 4. Data Protection & Security */}
            <section className="space-y-3">
              <h2 className="text-xl font-semibold text-gray-900 flex items-center gap-2">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-purple-100 text-xs font-bold text-purple-700">
                  4
                </span>
                Data Protection &amp; Security
              </h2>
              <p className="text-gray-700">
                We take strict organizational and technical measures to protect your data from:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-1">
                <li>Unauthorized access</li>
                <li>Loss or misuse</li>
                <li>Alteration or disclosure</li>
              </ul>
              <p className="text-gray-700">
                However, no system is 100% secure, and we encourage you to protect your login credentials.
              </p>
            </section>

            {/* 5. Data Retention */}
            <section className="space-y-3">
              <h2 className="text-xl font-semibold text-gray-900 flex items-center gap-2">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-purple-100 text-xs font-bold text-purple-700">
                  5
                </span>
                Data Retention
              </h2>
              <p className="text-gray-700">
                We retain your data only as long as needed for:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-1">
                <li>Legal obligations</li>
                <li>Service delivery</li>
                <li>Business requirements</li>
              </ul>
              <p className="text-gray-700">
                You may request data deletion at any time (see <span className="font-semibold">Your Rights</span>).
              </p>
            </section>

            {/* 6. Cookies Policy */}
            <section className="space-y-3">
              <h2 className="text-xl font-semibold text-gray-900 flex items-center gap-2">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-purple-100 text-xs font-bold text-purple-700">
                  6
                </span>
                Cookies Policy
              </h2>
              <p className="text-gray-700">
                We use cookies to:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-1">
                <li>Improve browsing experience</li>
                <li>Analyze website performance</li>
                <li>Enable essential website functions</li>
              </ul>
              <p className="text-gray-700">
                You can disable cookies in your browser settings, but some features may not work properly afterward.
              </p>
            </section>

            {/* 7. Third-Party Links */}
            <section className="space-y-3">
              <h2 className="text-xl font-semibold text-gray-900 flex items-center gap-2">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-purple-100 text-xs font-bold text-purple-700">
                  7
                </span>
                Third-Party Links
              </h2>
              <p className="text-gray-700">
                Our website may contain links to external websites. We are not responsible for the
                privacy practices, content, or security of these third-party sites.
              </p>
            </section>

            {/* 8. Your Rights */}
            <section className="space-y-3">
              <h2 className="text-xl font-semibold text-gray-900 flex items-center gap-2">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-purple-100 text-xs font-bold text-purple-700">
                  8
                </span>
                Your Rights
              </h2>
              <p className="text-gray-700">
                You have the right to:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-1">
                <li>Access the information we store about you</li>
                <li>Request correction of incorrect data</li>
                <li>Request deletion of your personal data</li>
                <li>Withdraw consent for marketing anytime</li>
              </ul>
              <p className="text-gray-700">
                To exercise these rights, contact us at{" "}
                <span className="font-semibold">[your-email@example.com]</span>.
              </p>
            </section>

            {/* 9. Children’s Privacy */}
            <section className="space-y-3">
              <h2 className="text-xl font-semibold text-gray-900 flex items-center gap-2">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-purple-100 text-xs font-bold text-purple-700">
                  9
                </span>
                Children’s Privacy
              </h2>
              <p className="text-gray-700">
                Our services are not intended for children under 16 years of age, and we do not knowingly
                collect their information.
              </p>
            </section>

            {/* 10. Policy Updates */}
            <section className="space-y-3">
              <h2 className="text-xl font-semibold text-gray-900 flex items-center gap-2">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-purple-100 text-xs font-bold text-purple-700">
                  10
                </span>
                Policy Updates
              </h2>
              <p className="text-gray-700">
                We may modify this policy from time to time. The updated version will always have the
                latest “Last Updated” date. We encourage you to review this page regularly.
              </p>
            </section>

            {/* Contact Section */}
            <section className="space-y-3 border-t border-gray-100 pt-6">
              <h2 className="text-xl font-semibold text-gray-900">
                Contact Us
              </h2>
              <p className="text-gray-700">
                If you have any questions or concerns regarding this Privacy Policy, contact us:
              </p>
              <div className="text-gray-800">
                <p className="font-semibold">[Your Company Name]</p>
                <p>Email: <span className="font-medium">[your-email@example.com]</span></p>
                <p>Address: <span className="font-medium">[Your Business Location]</span></p>
                <p>Phone: <span className="font-medium">[Your Contact Number]</span></p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
