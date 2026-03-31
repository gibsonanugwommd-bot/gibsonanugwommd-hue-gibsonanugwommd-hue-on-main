import React from 'react';

const Insurance: React.FC = () => {
  return (
    <section className="py-24 bg-white min-h-screen">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-black text-brand-dark tracking-tight">Pricing & Insurance</h2>
          <div className="w-24 h-1 bg-brand-gold mx-auto mt-8"></div>
        </div>
        
        <div className="max-w-4xl mx-auto space-y-12">
          {/* Credentialing in Progress */}
          <div className="bg-brand-light p-8 md:p-12 rounded-3xl shadow-xl border border-gray-100 text-center">
            <div className="inline-block bg-brand-gold/10 p-4 rounded-full mb-6">
              <svg className="w-10 h-10 text-brand-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
              </svg>
            </div>
            <h3 className="text-3xl font-bold text-brand-blue mb-6">Credentialing in Progress</h3>
            <p className="text-xl text-brand-gray leading-relaxed">
              We are currently in the process of credentialing with major insurance providers to better serve our community.
            </p>
          </div>

          {/* Self-Pay / Cash Services */}
          <div className="bg-brand-light p-8 md:p-12 rounded-3xl shadow-xl border border-gray-100">
            <h3 className="text-3xl font-bold text-brand-blue mb-6">Self-Pay / Cash Services</h3>
            <p className="text-xl text-brand-gray leading-relaxed mb-8">
              We offer transparent, upfront pricing with no hidden fees. Payment is due at the time of service. If we are out-of-network with your insurance, we can provide a <strong>superbill</strong> for potential reimbursement.
            </p>

            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-200 mb-8">
              <h4 className="text-2xl font-bold text-brand-dark mb-2">Initial Psychiatric Evaluation <span className="text-brand-gold">(45–60 minutes)</span> – $399</h4>
              <ul className="list-disc pl-6 space-y-2 text-brand-gray text-lg mt-4 mb-6">
                <li>Comprehensive evaluation</li>
                <li>Thorough review of your history, symptoms, and prior treatments</li>
                <li>Detailed diagnostic assessment and personalized treatment plan</li>
                <li>Discussion of medication options, therapy recommendations, and advanced interventional treatments (such as TMS or ketamine when appropriate)</li>
              </ul>
              <p className="text-brand-gray italic">
                This one-time fee reflects the depth of the initial visit and our specialized expertise.
              </p>
            </div>

            <h4 className="text-2xl font-bold text-brand-dark mb-6">Follow-Up Management Visits</h4>
            <p className="text-brand-gray text-lg mb-6">
              We offer tiered pricing based on the length and complexity of the visit so you only pay for the time and level of care you need.
            </p>

            <div className="space-y-4 mb-8">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <h5 className="text-xl font-bold text-brand-blue mb-2">Standard Med Check <span className="text-brand-gold">(20 minutes)</span> — $199</h5>
                <p className="text-brand-gray">For stable patients needing routine medication monitoring and adjustments.</p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <h5 className="text-xl font-bold text-brand-blue mb-2">Extended Follow-Up <span className="text-brand-gold">(30–40 minutes)</span> — $249</h5>
                <p className="text-brand-gray">Includes medication changes, deeper discussion of symptoms, or integration of brief supportive therapy.</p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <h5 className="text-xl font-bold text-brand-blue mb-2">Complex / Interventional Evaluation <span className="text-brand-gold">(45–60 minutes)</span> — $399</h5>
                <p className="text-brand-gray">For treatment-resistant cases, significant medication adjustments, evaluation for advanced treatments (TMS, ketamine), or combined medication management with psychotherapy elements.</p>
              </div>
            </div>

            <div className="bg-brand-blue/5 p-6 rounded-xl border border-brand-blue/10 mb-8">
              <h5 className="text-xl font-bold text-brand-dark mb-2">Why tiered pricing?</h5>
              <p className="text-brand-gray">
                Our model is designed to match the level of care to your needs. Most patients require brief, focused follow-ups, while others benefit from more in-depth visits. This approach keeps routine care accessible while allowing the flexibility to provide more comprehensive support when needed.
              </p>
            </div>

            <h4 className="text-2xl font-bold text-brand-dark mb-6">Follow-Up Packages <span className="text-lg font-normal text-brand-gray">(Recommended for Ongoing Care)</span></h4>
            <p className="text-brand-gray text-lg mb-4">Designed for patients engaged in ongoing treatment:</p>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 mb-4">
              <h5 className="text-xl font-bold text-brand-blue mb-2">4 Standard 20-minute Follow-Ups — $697</h5>
              <p className="text-brand-gray italic mb-2">(A reduced rate compared to individual visits; approximately $99 in savings)</p>
              <p className="text-brand-gray mb-2">Ideal for patients seen approximately monthly.</p>
              <p className="text-brand-gray font-medium text-sm">Package must be used within 6 months of purchase.</p>
            </div>
            <p className="text-brand-gray italic mb-8">Custom packages for mixed visit lengths are also available upon request.</p>

            <h4 className="text-2xl font-bold text-brand-dark mb-6">Additional Notes</h4>
            <ul className="list-disc pl-6 space-y-4 text-brand-gray text-lg mb-8">
              <li><strong>Cancellation Policy:</strong> We ask for at least 48 hours’ notice for cancellations or rescheduling. Late cancellations or missed appointments may be charged the full visit fee.</li>
              <li><strong>Payment Methods:</strong> Credit/debit cards, cash, check, Zelle, or bank transfer.</li>
              <li><strong>Interventional Services:</strong> TMS, ketamine-assisted treatment, and other advanced options are billed separately. Pricing and details provided during your evaluation or complex visit.</li>
            </ul>

            <div className="border-t border-gray-200 pt-8 mt-8">
              <p className="text-xl text-brand-dark font-medium leading-relaxed mb-8 text-center">
                Our goal is to deliver exceptional value: thorough evaluations, timely, thoughtful ongoing management, and access to cutting-edge treatments when standard approaches aren’t enough.
              </p>
              
              <div className="text-center bg-white p-8 rounded-2xl shadow-sm border border-brand-gold/30">
                <h4 className="text-2xl font-bold text-brand-blue mb-4">Ready to get started?</h4>
                <p className="text-brand-gray mb-6">Schedule your initial evaluation to begin personalized, high-quality psychiatric care.</p>
                <a href="/schedule" className="inline-block bg-brand-gold text-brand-dark font-bold py-4 px-8 rounded-lg hover:bg-yellow-500 transition-colors shadow-lg">
                  Book appointment
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Insurance;
