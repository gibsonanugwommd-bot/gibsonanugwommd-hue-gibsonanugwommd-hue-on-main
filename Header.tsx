import React, { useState } from 'react';
import { Section } from '../types';
import { LogoIcon } from './icons';

interface HeaderProps {
  activeSection: Section;
  setActiveSection: (section: Section) => void;
}

const Header: React.FC<HeaderProps> = ({ activeSection, setActiveSection }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navItems = Object.values(Section).filter(s => 
    s !== Section.PatientIntakeForm
  );

  const NavLink: React.FC<{ section: Section }> = ({ section }) => (
    <button
      onClick={() => {
        setActiveSection(section);
        setIsMenuOpen(false);
      }}
      className={`font-sans text-sm lg:text-base py-2 md:py-0 md:px-3 lg:px-4 block text-left transition-colors duration-300 ${
        activeSection === section ? 'text-brand-gold font-bold' : 'text-brand-dark hover:text-brand-gold'
      }`}
    >
      {section}
    </button>
  );

  return (
    <header className="bg-white/95 backdrop-blur-sm sticky top-0 z-50 shadow-sm border-b border-gray-200">
      <div className="container mx-auto px-6 py-3 flex justify-between items-center">
        <div 
          className="flex items-center gap-3 cursor-pointer"
          onClick={() => setActiveSection(Section.Home)}
        >
          <LogoIcon className="h-10 w-10 shadow-sm rounded-lg" />
          <div className="flex flex-col">
            <span className="text-brand-dark text-lg lg:text-xl font-bold leading-none">Goldstone</span>
            <span className="text-[10px] uppercase tracking-tighter text-brand-gold font-black">Psychiatry</span>
          </div>
        </div>
        <nav aria-label="Main navigation" className="hidden md:flex items-center space-x-1 lg:space-x-2">
          {navItems.map((item) => (
            <NavLink key={item} section={item} />
          ))}
        </nav>
        <div className="md:hidden">
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)} 
            className="text-brand-dark focus:outline-none"
            aria-controls="mobile-menu"
            aria-expanded={isMenuOpen}
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"}></path>
            </svg>
          </button>
        </div>
      </div>
      {isMenuOpen && (
        <div id="mobile-menu" className="md:hidden bg-white border-t border-gray-100">
          <div className="container mx-auto px-6 py-4 flex flex-col items-start space-y-4">
            {navItems.map((item) => (
              <NavLink key={item} section={item} />
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;