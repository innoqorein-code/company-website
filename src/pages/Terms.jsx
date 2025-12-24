import { Link } from 'react-router-dom';
import { ArrowLeftIcon } from '@heroicons/react/24/outline';

function Terms() {
  return (
    <div className="bg-primary-900">
      <section className="relative bg-gradient-dark overflow-hidden pt-20 pb-12 md:pt-24 md:pb-16">
        <div className="container-custom text-center relative z-10">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="text-accent">Terms &</span> <span className="text-teal">Conditions</span>
          </h1>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto">
            Please read these terms carefully before using our services
          </p>
        </div>
      </section>

      <section className="section-padding bg-primary-900">
        <div className="container-custom max-w-4xl">
          <div className="card-premium space-y-8">
            <div>
              <h2 className="text-3xl font-bold mb-4 text-accent">1. Acceptance of Terms</h2>
              <p className="text-gray-200 leading-relaxed">
                By accessing and using INNOQORE's services, you accept and agree to be bound by 
                the terms and provision of this agreement. If you do not agree to these terms, 
                please do not use our services.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold mb-4 text-accent">2. Services</h2>
              <p className="text-gray-200 leading-relaxed mb-4">
                INNOQORE provides digital solutions including:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-200 ml-4">
                <li>Website development and design</li>
                <li>Mobile application development</li>
                <li>UI/UX design services</li>
                <li>Maintenance and support services</li>
              </ul>
            </div>

            <div>
              <h2 className="text-3xl font-bold mb-4 text-accent">3. Project Terms</h2>
              <p className="text-gray-200 leading-relaxed mb-4">
                All projects are subject to:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-200 ml-4">
                <li>Written agreement outlining scope, timeline, and pricing</li>
                <li>Client approval at each milestone</li>
                <li>Payment terms as specified in the project agreement</li>
                <li>Intellectual property rights as agreed upon</li>
              </ul>
            </div>

            <div>
              <h2 className="text-3xl font-bold mb-4 text-accent">4. Payment Terms</h2>
              <p className="text-gray-200 leading-relaxed">
                Payment terms will be specified in individual project agreements. Generally, 
                we require a deposit to begin work, with remaining payments due upon milestone 
                completion or project delivery.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold mb-4 text-accent">5. Intellectual Property</h2>
              <p className="text-gray-200 leading-relaxed">
                Upon full payment, clients receive ownership of the final deliverables as 
                specified in the project agreement. INNOQORE retains the right to use 
                completed work for portfolio and marketing purposes unless otherwise agreed.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold mb-4 text-accent">6. Warranty and Support</h2>
              <p className="text-gray-200 leading-relaxed">
                We provide a warranty period for bug fixes and technical issues as specified 
                in the project agreement. Ongoing support and maintenance are available 
                through separate support packages.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold mb-4 text-accent">7. Limitation of Liability</h2>
              <p className="text-gray-200 leading-relaxed">
                INNOQORE shall not be liable for any indirect, incidental, special, or 
                consequential damages arising from the use of our services.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold mb-4 text-accent">8. Changes to Terms</h2>
              <p className="text-gray-200 leading-relaxed">
                We reserve the right to modify these terms at any time. Changes will be 
                effective immediately upon posting. Continued use of our services after 
                changes constitutes acceptance of the new terms.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold mb-4 text-accent">9. Contact</h2>
              <p className="text-gray-200 leading-relaxed">
                For questions about these Terms & Conditions, please contact us:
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

export default Terms;

