import React from 'react';
import { Section } from '../types';

interface HeroProps {
  setActiveSection: (section: Section) => void;
}

const Hero: React.FC<HeroProps> = ({ setActiveSection }) => {
  return (
    <section className="bg-brand-blue py-24 md:py-48 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none hidden lg:block">
        <svg width="600" height="600" viewBox="0 0 40 40" fill="none">
          <circle cx="20" cy="20" r="20" fill="#c09a58"/>
        </svg>
      </div>
      <div className="absolute -bottom-24 -left-24 opacity-10 pointer-events-none">
        <div className="w-96 h-96 border-[40px] border-brand-gold rounded-full"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-block bg-brand-gold/20 border border-brand-gold/30 text-brand-gold px-6 py-2 rounded-full text-xs font-black uppercase tracking-[0.3em] mb-10">
            Excellence in Psychiatry
          </div>
          <h1 className="text-6xl md:text-8xl font-black tracking-tight text-white leading-[1.05]">
            Elevating <span className="text-brand-gold italic">Mental</span> Excellence.
          </h1>
          <p className="mt-10 text-xl md:text-3xl text-gray-200 leading-relaxed font-light max-w-3xl mx-auto">
            Goldstone Psychiatry and Interventions provides a safe space for personalized, evidence-based psychiatric care and advanced therapeutic interventions.
          </p>
          <div className="mt-16 flex flex-col sm:flex-row justify-center items-center gap-8">
            <button 
              onClick={() => setActiveSection(Section.Services)} 
              className="bg-brand-gold text-brand-dark font-black py-5 px-14 rounded-xl text-xl shadow-2xl hover:bg-yellow-500 transition-all duration-300 transform hover:-translate-y-1 w-full sm:w-auto text-center"
            >
              Our Services
            </button>
            <button 
              onClick={() => setActiveSection(Section.BookAppointment)} 
              className="border-2 border-white/30 text-white font-bold py-5 px-14 rounded-xl text-xl hover:bg-white/10 transition-all duration-300 w-full sm:w-auto text-center"
            >
              Book appointment
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;