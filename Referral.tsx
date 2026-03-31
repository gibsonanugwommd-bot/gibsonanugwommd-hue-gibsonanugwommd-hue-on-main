
import React from 'react';

const Referral: React.FC = () => {
  return (
    <section className="py-20 bg-brand-light">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-brand-dark">Refer a Patient</h2>
          <p className="mt-4 max-w-3xl mx-auto text-lg text-brand-gray">
            We value our partnerships with other healthcare providers. To refer a patient, please fill out the interest form below. As we approach our launch, we will provide more secure clinical referral channels.
          </p>
        </div>

        <div className="max-w-4xl mx-auto bg-white p-8 md:p-12 rounded-xl shadow-lg border border-gray-200">
             <form className="space-y-6">
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-brand-gray mb-1">Referring Provider Name</label>
                        <input type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-brand-gold focus:border-brand-gold bg-white" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-brand-gray mb-1">Provider Practice Name</label>
                        <input type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-brand-gold focus:border-brand-gold bg-white" />
                    </div>
                 </div>

                 <div className="border-t border-gray-200 pt-6">
                    <h3 className="text-lg font-bold text-brand-blue mb-4">Patient Interest Information</h3>
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-brand-gray mb-1">Patient Initials</label>
                            <input type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-brand-gold focus:border-brand-gold bg-white" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-brand-gray mb-1">Anticipated Service Needed</label>
                            <input type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-brand-gold focus:border-brand-gold bg-white" placeholder="e.g., MDD, TMS, Evaluation" />
                        </div>
                     </div>
                 </div>

                 <div>
                    <label className="block text-sm font-medium text-brand-gray mb-1">Notes / Additional Interest</label>
                    <textarea rows={4} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-brand-gold focus:border-brand-gold bg-white" placeholder="Describe the general treatment goals..."></textarea>
                 </div>

                 <button type="button" className="w-full bg-brand-blue text-white font-bold py-3 px-4 rounded-lg hover:bg-brand-blue/90 transition-colors">
                    Submit Interest
                 </button>
             </form>
        </div>
      </div>
    </section>
  );
};

export default Referral;
