import { Link } from 'react-router-dom';
import { ArrowLeftIcon } from '@heroicons/react/24/outline';

function Privacy() {
  return (
    <div className="bg-primary-900">
      <section className="relative bg-gradient-dark overflow-hidden pt-20 pb-12 md:pt-24 md:pb-16">
        <div className="container-custom text-center relative z-10">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="text-accent">Privacy</span> <span className="text-teal">Policy</span>
          </h1>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto">
            Your privacy is important to us
          </p>
        </div>
      </section>

      <section className="section-padding bg-primary-900">
        <div className="container-custom max-w-4xl">
          <div className="card-premium space-y-8">
            <div>
              <h2 className="text-3xl font-bold mb-4 text-accent">1. Information We Collect</h2>
              <p className="text-gray-200 leading-relaxed mb-4">
                We collect information that you provide directly to us, including:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-200 ml-4">
                <li>Name and contact information (email, phone number)</li>
                <li>Project details and requirements</li>
                <li>Communication preferences</li>
                <li>Any other information you choose to provide</li>
              </ul>
            </div>

            <div>
              <h2 className="text-3xl font-bold mb-4 text-accent">2. How We Use Your Information</h2>
              <p className="text-gray-200 leading-relaxed mb-4">
                We use the information we collect to:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-200 ml-4">
                <li>Respond to your inquiries and provide services</li>
                <li>Send you project updates and communications</li>
                <li>Improve our services and website</li>
                <li>Comply with legal obligations</li>
              </ul>
            </div>

            <div>
              <h2 className="text-3xl font-bold mb-4 text-accent">3. Information Sharing</h2>
              <p className="text-gray-200 leading-relaxed">
                We do not sell, trade, or rent your personal information to third parties. 
                We may share your information only with trusted service providers who assist 
                us in operating our business, conducting our business, or serving our users, 
                so long as those parties agree to keep this information confidential.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold mb-4 text-accent">4. Data Security</h2>
              <p className="text-gray-200 leading-relaxed">
                We implement appropriate security measures to protect your personal information. 
                However, no method of transmission over the Internet or electronic storage is 
                100% secure, and we cannot guarantee absolute security.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold mb-4 text-accent">5. Your Rights</h2>
              <p className="text-gray-200 leading-relaxed mb-4">
                You have the right to:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-200 ml-4">
                <li>Access your personal information</li>
                <li>Correct inaccurate information</li>
                <li>Request deletion of your information</li>
                <li>Opt-out of marketing communications</li>
              </ul>
            </div>

            <div>
              <h2 className="text-3xl font-bold mb-4 text-accent">6. Contact Us</h2>
              <p className="text-gray-200 leading-relaxed">
                If you have any questions about this Privacy Policy, please contact us at:
              </p>
              <p className="text-accent-400 mt-4">
                Email: info@innoqore.com<br />
                Phone: +91 XXXXXXXXXX
              </p>
            </div>

            <div>
              <p className="text-gray-400 text-sm">
                Last updated: {new Date().toLocaleDateString()}
              </p>
            </div>

            <div className="pt-8">
              <Link to="/" className="btn-secondary inline-flex items-center">
                <ArrowLeftIcon className="h-5 w-5 mr-2" />
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Privacy;

