
import React from 'react';
import { Section } from '../types';
import { LogoIcon } from './icons';

interface FooterProps {
  setActiveSection: (section: Section) => void;
}

const Footer: React.FC<FooterProps> = ({ setActiveSection }) => {
  const navItems = Object.values(Section).filter(s => s !== Section.PatientIntakeForm);

  return (
    <footer className="bg-brand-dark text-brand-light">
      <div className="container mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-span-5">
             <div 
                className="flex items-center gap-4 cursor-pointer mb-8"
                onClick={() => setActiveSection(Section.Home)}
              >
                <LogoIcon className="h-12 w-12" />
                <div>
                    <h3 className="text-2xl font-black text-white leading-none">
                        Goldstone Psychiatry
                    </h3>
                    <p className="text-brand-gold text-[10px] uppercase font-black tracking-widest mt-1">& Interventions</p>
                </div>
            </div>
            <p className="text-lg text-gray-400 leading-relaxed max-w-md">
              Advancing the standard of mental health through innovation and compassionate clinical expertise. Join us as we build the future of interventional psychiatry in Houston.
            </p>
            <div className="mt-8 p-5 border border-red-900/40 bg-red-950/20 rounded-xl max-w-md">
              <p className="text-[10px] text-red-400 font-bold uppercase tracking-widest mb-1">Emergency Safety Notice</p>
              <p className="text-xs text-gray-400">
                Goldstone Psychiatry is under construction and not currently providing medical services. In a medical or psychiatric emergency, please call 911 or visit your nearest emergency department.
              </p>
            </div>
          </div>
          
          <div className="md:col-span-3">
            <h4 id="footer-links" className="font-black text-xs text-brand-gold uppercase tracking-[0.3em] mb-8">Navigation</h4>
            <nav aria-labelledby="footer-links">
              <ul className="space-y-4">
                {navItems.map(item => (
                  <li key={item}>
                    <button 
                        onClick={() => setActiveSection(item)} 
                        className="text-gray-400 hover:text-brand-gold transition-colors duration-300 text-base font-medium"
                    >
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          
          <div className="md:col-span-4">
            <h4 className="font-black text-xs text-brand-gold uppercase tracking-[0.3em] mb-8">Project Status</h4>
            <div className="space-y-6">
                <div className="bg-white/5 border border-white/10 p-4 rounded-xl">
                    <p className="text-xs text-gray-500 uppercase font-bold tracking-widest mb-1">Operational Status</p>
                    <p className="text-brand-gold font-black text-lg">Under Construction</p>
                </div>
                <div className="bg-white/5 border border-white/10 p-4 rounded-xl">
                    <p className="text-xs text-gray-500 uppercase font-bold tracking-widest mb-1">Launch Window</p>
                    <p className="text-white font-black text-lg italic">Coming Soon</p>
                </div>
            </div>
          </div>
        </div>
        
        <div className="mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-[10px] text-gray-600 uppercase tracking-widest font-bold gap-4">
          <p>&copy; {new Date().getFullYear()} Goldstone Psychiatry & Interventions. All Rights Reserved.</p>
          <div className="flex gap-8">
            <button className="hover:text-white transition-colors">Privacy Policy</button>
            <button className="hover:text-white transition-colors">Terms of Use</button>
            <button className="hover:text-white transition-colors">Legal Credits</button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
