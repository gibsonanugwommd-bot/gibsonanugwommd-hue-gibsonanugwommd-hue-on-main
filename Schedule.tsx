
import React from 'react';
import { Section } from '../types';

interface ScheduleProps {
  setActiveSection: (section: Section) => void;
}

const Schedule: React.FC<ScheduleProps> = ({ setActiveSection }) => {
  return (
    <section className="py-24 bg-brand-light">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
           <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-black text-brand-dark">Join the Waitlist</h2>
            <p className="mt-6 text-xl text-brand-gray">
              Goldstone Psychiatry is scheduled to launch in the near future. Submit your information below to be prioritized when our scheduling books officially open.
            </p>
          </div>

          <div className="bg-white p-8 md:p-12 rounded-3xl shadow-2xl border border-gray-100 mb-12">
             <form className="space-y-6">
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-bold text-brand-dark mb-2">Full Name</label>
                        <input type="text" className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-gold focus:border-transparent bg-white" placeholder="John Doe" />
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-brand-dark mb-2">Estimated Date of Birth</label>
                        <input type="date" className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-gold focus:border-transparent bg-white" />
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-brand-dark mb-2">Phone Number</label>
                        <input type="tel" className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-gold focus:border-transparent bg-white" placeholder="(713) 555-0100" />
                    </div>
                     <div>
                        <label className="block text-sm font-bold text-brand-dark mb-2">Email Address</label>
                        <input type="email" className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-gold focus:border-transparent bg-white" placeholder="you@example.com" />
                    </div>
                 </div>

                 <div>
                    <label className="block text-sm font-bold text-brand-dark mb-2">Interest / Reason for Inquiry</label>
                    <textarea rows={4} className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-gold focus:border-transparent bg-white" placeholder="Briefly describe your interest in our upcoming services..."></textarea>
                 </div>

                 <div className="flex items-start space-x-3 bg-brand-light p-4 rounded-xl">
                    <input type="checkbox" id="terms" className="mt-1 text-brand-gold focus:ring-brand-gold rounded" />
                    <label htmlFor="terms" className="text-xs text-brand-gray leading-relaxed">
                        I understand that Goldstone Psychiatry is currently under construction and not yet providing medical services. I consent to being contacted regarding the upcoming launch.
                    </label>
                 </div>

                 <button type="button" className="w-full bg-brand-gold text-brand-dark font-black py-5 px-4 rounded-xl hover:bg-yellow-500 transition-all shadow-xl text-lg uppercase tracking-widest">
                    Notify Me on Launch
                 </button>
             </form>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default Schedule;
