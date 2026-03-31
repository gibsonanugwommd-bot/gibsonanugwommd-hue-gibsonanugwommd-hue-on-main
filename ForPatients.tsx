
import React, { useState } from 'react';
import { PlusIcon, MinusIcon } from './icons';

const faqData = [
  {
    question: "When will Goldstone Psychiatry officially open?",
    answer: "We are currently targeting an opening date in the near future. This allows us to finalize our state-of-the-art facility and ensure all interventional suites are fully equipped to provide the highest standard of care."
  },
  {
    question: "How can I be notified of the official launch?",
    answer: "Please check back on this website regularly. We will post more information regarding our progress and when we will begin accepting initial consults."
  },
  {
    question: "What treatments will you offer initially?",
    answer: "At launch, we plan to provide comprehensive psychiatric evaluations, medication management, and specialized treatment programs as listed on services. Our interventional suite (TMS, Ketamine) is expected to follow shortly after our initial opening phase."
  },
  {
    question: "What is your philosophy on patient care?",
    answer: "Our team believes in a 'gold standard' approach—combining clinical rigor with an attentive, human presence. Our goal is to create a sanctuary where patients feel heard, understood, and empowered on their journey to wellness."
  }
];

const AccordionItem: React.FC<{ question: string; answer: string; index: number; }> = ({ question, answer, index }) => {
  const [isOpen, setIsOpen] = useState(false);
  const buttonId = `accordion-button-${index}`;
  const panelId = `accordion-panel-${index}`;

  return (
    <div className="border-b border-gray-100 last:border-0">
      <button
        id={buttonId}
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center text-left py-6 px-6 focus:outline-none group"
        aria-expanded={isOpen}
        aria-controls={panelId}
      >
        <span className="text-xl font-bold text-brand-dark group-hover:text-brand-gold transition-colors duration-300">{question}</span>
        <div className={`transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
          {isOpen ? <MinusIcon className="w-6 h-6 text-brand-gold" /> : <PlusIcon className="w-6 h-6 text-brand-gold" />}
        </div>
      </button>
      <div 
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        className={`overflow-hidden transition-all duration-500 ease-in-out ${isOpen ? 'max-h-96' : 'max-h-0'}`}>
        <div className="px-6 pb-6 text-brand-gray text-lg leading-relaxed">
          {answer}
        </div>
      </div>
    </div>
  );
};

const ForPatients: React.FC = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-black text-brand-dark">Future Patient Information</h2>
          <p className="mt-6 max-w-3xl mx-auto text-xl text-brand-gray">
            Answering common questions as we prepare for our debut.
          </p>
        </div>
        <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
          {faqData.map((item, index) => (
            <AccordionItem key={index} {...item} index={index}/>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ForPatients;
