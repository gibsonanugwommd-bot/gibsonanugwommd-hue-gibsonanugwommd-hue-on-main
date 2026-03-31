import React from 'react';

const CommunityResources: React.FC = () => {
  return (
    <section className="py-24 bg-brand-light min-h-screen">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-brand-dark tracking-tight">Community Resource Links</h2>
          <div className="w-24 h-1 bg-brand-gold mx-auto mt-8"></div>
        </div>

        <div className="max-w-4xl mx-auto space-y-8">
          {/* Emergency Section */}
          <div className="bg-red-50 p-8 rounded-3xl shadow-md border border-red-100">
            <h3 className="text-2xl font-bold text-red-700 mb-4">Experiencing a psychiatric emergency?</h3>
            <p className="text-lg text-red-900 mb-4">
              In cases of immediate danger call <strong>911</strong>. Be sure to tell the operator that it is a “mental health emergency” and ask for emergency responders with Crisis Intervention Team (CIT) training. Many first responders will approach a mental health situation differently if they know what to expect.
            </p>
            <p className="text-lg text-red-900 mb-6">
              If you need suicide or mental health-related crisis support or are worried about someone else, please call or text <strong>988</strong>.
            </p>
            
            <div className="bg-white p-6 rounded-xl shadow-sm border border-red-100">
              <h4 className="text-xl font-bold text-brand-dark mb-2">Go to a MHMRA Neuropsychiatric Center</h4>
              <p className="text-brand-gray"><strong>Services:</strong> 24-hour emergency psychiatric facility</p>
              <p className="text-brand-gray"><strong>Address:</strong> 1502 Taub Loop Houston, TX 77030</p>
              <p className="text-brand-gray"><strong>Phone:</strong> <a href="tel:713-970-7070" className="text-brand-blue hover:underline">713-970-7070</a></p>
            </div>
          </div>

          {/* Urgent Situations */}
          <div className="bg-white p-8 rounded-3xl shadow-md border border-gray-100">
            <h3 className="text-2xl font-bold text-brand-blue mb-6">Other Resources for Urgent Situations</h3>
            <ul className="space-y-4 text-lg text-brand-gray">
              <li className="flex flex-col sm:flex-row sm:justify-between border-b border-gray-50 pb-2">
                <span className="font-medium text-brand-dark">HPD Crisis Intervention Welfare Check & ER Transport</span>
                <a href="tel:713-884-3131" className="text-brand-blue hover:underline">713-884-3131</a>
              </li>
              <li className="flex flex-col sm:flex-row sm:justify-between border-b border-gray-50 pb-2">
                <span className="font-medium text-brand-dark">Houston Police Department (non-emergency)</span>
                <a href="tel:713-884-3131" className="text-brand-blue hover:underline">713-884-3131</a>
              </li>
              <li className="flex flex-col sm:flex-row sm:justify-between border-b border-gray-50 pb-2">
                <span className="font-medium text-brand-dark">Houston Area Women’s Center</span>
                <a href="tel:713-528-6798" className="text-brand-blue hover:underline">713-528-6798</a>
              </li>
              <li className="flex flex-col sm:flex-row sm:justify-between border-b border-gray-50 pb-2">
                <span className="font-medium text-brand-dark">Domestic Violence Hotline</span>
                <a href="tel:713-528-2121" className="text-brand-blue hover:underline">713-528-2121</a>
              </li>
              <li className="flex flex-col sm:flex-row sm:justify-between border-b border-gray-50 pb-2">
                <span className="font-medium text-brand-dark">Rape Crisis Hotline</span>
                <a href="tel:713-528-7273" className="text-brand-blue hover:underline">713-528-7273</a>
              </li>
            </ul>
          </div>

          {/* Reduced Fee Options */}
          <div className="bg-white p-8 rounded-3xl shadow-md border border-gray-100">
            <h3 className="text-2xl font-bold text-brand-blue mb-6">Houston Area Mental Health Reduced Fee Options</h3>
            <ul className="space-y-4 text-lg text-brand-gray">
              <li className="flex flex-col sm:flex-row sm:justify-between border-b border-gray-50 pb-2">
                <span className="font-medium text-brand-dark">Legacy Community Health</span>
                <a href="tel:832-548-5000" className="text-brand-blue hover:underline">832-548-5000</a>
              </li>
              <li className="flex flex-col sm:flex-row sm:justify-between border-b border-gray-50 pb-2">
                <span className="font-medium text-brand-dark">Harris Health Behavioral Health Program (eligibility)</span>
                <a href="tel:713-566-6509" className="text-brand-blue hover:underline">713-566-6509</a>
              </li>
              <li className="flex flex-col sm:flex-row sm:justify-between border-b border-gray-50 pb-2">
                <span className="font-medium text-brand-dark">Harris Health Behavioral Health Program (appointments)</span>
                <a href="tel:713-526-4243" className="text-brand-blue hover:underline">713-526-4243</a>
              </li>
              <li className="flex flex-col sm:flex-row sm:justify-between border-b border-gray-50 pb-2">
                <span className="font-medium text-brand-dark">Catholic Charities</span>
                <a href="tel:713-874-6590" className="text-brand-blue hover:underline">713-874-6590</a>
              </li>
              <li className="flex flex-col sm:flex-row sm:justify-between border-b border-gray-50 pb-2">
                <span className="font-medium text-brand-dark">Jewish Family Service</span>
                <a href="tel:713-986-7825" className="text-brand-blue hover:underline">713-986-7825</a>
              </li>
              <li className="flex flex-col sm:flex-row sm:justify-between border-b border-gray-50 pb-2">
                <span className="font-medium text-brand-dark">Baylor Department of Psychiatry</span>
                <a href="tel:713-798-4857" className="text-brand-blue hover:underline">713-798-4857</a>
              </li>
              <li className="flex flex-col sm:flex-row sm:justify-between border-b border-gray-50 pb-2">
                <span className="font-medium text-brand-dark">Memorial Hermann Counseling Center</span>
                <a href="tel:713-868-2908" className="text-brand-blue hover:underline">713-868-2908</a>
              </li>
            </ul>
          </div>

          {/* Support Groups */}
          <div className="bg-white p-8 rounded-3xl shadow-md border border-gray-100">
            <h3 className="text-2xl font-bold text-brand-blue mb-6">Support Groups</h3>
            <ul className="space-y-4 text-lg text-brand-gray">
              <li className="flex flex-col sm:flex-row sm:justify-between border-b border-gray-50 pb-2">
                <span className="font-medium text-brand-dark">Alcoholics Anonymous – AA Info and Houston Meetings</span>
                <a href="tel:866-210-1303" className="text-brand-blue hover:underline">866-210-1303</a>
              </li>
              <li className="flex flex-col sm:flex-row sm:justify-between border-b border-gray-50 pb-2">
                <span className="font-medium text-brand-dark">The Council On Recovery</span>
                <a href="tel:713-942-4100" className="text-brand-blue hover:underline">713-942-4100</a>
              </li>
              <li className="flex flex-col sm:flex-row sm:justify-between border-b border-gray-50 pb-2">
                <span className="font-medium text-brand-dark">Depression and Bipolar Support Groups in Houston</span>
                <a href="tel:713-600-1131" className="text-brand-blue hover:underline">713-600-1131</a>
              </li>
              <li className="flex flex-col sm:flex-row sm:justify-between border-b border-gray-50 pb-2">
                <span className="font-medium text-brand-dark">Bo’s Place: Grief & Loss Support Groups in Houston</span>
                <a href="tel:713-942-8339" className="text-brand-blue hover:underline">713-942-8339</a>
              </li>
              <li className="flex flex-col sm:flex-row sm:justify-between border-b border-gray-50 pb-2">
                <span className="font-medium text-brand-dark">Support Groups at St. Luke’s Nick Finnegan Counseling Center</span>
                <a href="tel:713-402-5046" className="text-brand-blue hover:underline">713-402-5046</a>
              </li>
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
};

export default CommunityResources;
