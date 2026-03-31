import React, { useState, useEffect } from 'react';
import { Section } from './types';
import Header from './components/Header';
import Footer from './components/Footer';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import ForPatients from './components/ForPatients';
import ConditionsWeTreat from './components/ConditionsWeTreat';
import PatientIntakeForm from './components/PatientIntakeForm';
import BookAppointment from './components/BookAppointment';
import Insurance from './components/Insurance';
import CommunityResources from './components/CommunityResources';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<Section>(Section.Home);

  const renderSection = () => {
    switch (activeSection) {
      case Section.Home:
        return <Hero setActiveSection={setActiveSection} />;
      case Section.About:
        return <About />;
      case Section.Services:
        return <Services />;
      case Section.ConditionsWeTreat:
        return <ConditionsWeTreat />;
      case Section.ForPatients:
        return <ForPatients />;
      case Section.Insurance:
        return <Insurance />;
      case Section.PatientIntakeForm:
        return <PatientIntakeForm />;
      case Section.BookAppointment:
        return <BookAppointment />;
      case Section.CommunityResources:
        return <CommunityResources />;
      default:
        return <Hero setActiveSection={setActiveSection} />;
    }
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [activeSection]);


  return (
    <div className="bg-brand-light font-sans text-brand-gray min-h-screen flex flex-col">
      <Header activeSection={activeSection} setActiveSection={setActiveSection} />
      <main className="flex-grow">
        {renderSection()}
      </main>
      <Footer setActiveSection={setActiveSection}/>
    </div>
  );
};

export default App;