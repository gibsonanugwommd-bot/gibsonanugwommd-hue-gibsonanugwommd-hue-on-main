
import React from 'react';

const About: React.FC = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center mb-24">
          <h2 className="text-4xl md:text-6xl font-black text-brand-dark tracking-tight">About Goldstone Psychiatry & Interventions</h2>
          <div className="w-24 h-1 bg-brand-gold mx-auto mt-8"></div>
          <p className="mt-10 text-3xl text-brand-blue font-bold leading-relaxed">
            You deserve to be seen for who you are — not just your symptoms.
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
            <div className="bg-brand-light p-10 md:p-16 rounded-[3rem] border border-gray-100 relative overflow-hidden">
                 {/* Decorative Accent */}
                 <div className="absolute top-0 right-0 w-32 h-32 bg-brand-gold/5 rounded-full -mr-16 -mt-16"></div>
                 
                 <div className="flex flex-col lg:flex-row gap-12 items-start">
                   {/* Image Column */}
                   <div className="w-full lg:w-2/5 flex-shrink-0">
                     <div className="rounded-lg overflow-hidden">
                       <img 
                         src="/Gibson1PNG.PNG" 
                         alt="Dr. Gibson Anugwom" 
                         className="w-full h-auto object-cover"
                         referrerPolicy="no-referrer"
                       />
                     </div>
                   </div>

                   {/* Content Column */}
                   <div className="w-full lg:w-3/5">
                     <div className="inline-block bg-brand-blue/5 text-brand-blue px-4 py-1 rounded-md text-xs font-bold uppercase tracking-widest mb-6">
                        Founder & Clinical Director
                     </div>
                     <h3 className="text-5xl font-black text-brand-blue mb-2">Dr. "Gibson" Anugwom</h3>
                     <h4 className="text-2xl font-bold text-brand-gold mb-12 flex items-center gap-4">
                        Psychiatrist
                        <span className="w-12 h-px bg-brand-gold/30"></span>
                     </h4>
                     
                     <div className="space-y-8 text-brand-gray leading-relaxed text-xl">
                        <p>
                            Goldstone Psychiatry & Interventions was founded on a simple belief: that meaningful healing starts with truly listening. Before any treatment plan is discussed, before any diagnosis is considered, we sit with you and hear your story.
                        </p>
                        <p>
                            Here, you are never reduced to a diagnosis. Whether you're seeking support for the first time or searching for answers after other treatments have fallen short, you'll find a warm, respectful, and confidential space where your concerns are heard and your goals guide every decision.
                        </p>
                        <p>
                            Our founder, Dr. "Gibson" Anugwom, is a nationally recognized, award-winning psychiatrist trained at the prestigious Menninger Department of Psychiatry and Behavioral Sciences at Baylor College of Medicine. His growing body of research — with over 50 peer-reviewed publications to date, multiple book chapters, and authored books — ensures that the care you receive here is grounded in the latest science, not just convention. That commitment to science-driven, evidence-based care is woven into every interaction at Goldstone.
                        </p>
                        <p>
                            Dr. Gibson specializes in both adult and interventional psychiatry, offering thoughtful care across a wide range of mental health needs alongside advanced treatments for more complex or treatment-resistant conditions. His interventional expertise includes TMS and ketamine therapy, provided conveniently in-office, with Electroconvulsive Therapy (ECT), Deep Brain Stimulation (DBS), and Vagus Nerve Stimulation (VNS) available through trusted affiliate sites to ensure seamless, high-quality care when needed.
                        </p>
                        <p>
                            Our approach is holistic by design. We look at the full picture — biological, psychological, and social — because lasting recovery doesn't come from treating one piece in isolation. Every treatment plan is built collaboratively, at your pace, with one aim: helping you move toward clarity, balance, and a quality of life that feels like yours again.
                        </p>
                        <p className="font-bold text-brand-blue text-2xl mt-8">
                            Your next step doesn't have to be overwhelming. It just has to be the first one.
                        </p>
                     </div>
                     
                     <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 gap-10 border-t border-brand-gold/20 pt-12">
                        <div>
                            <h5 className="text-brand-gold font-black uppercase text-xs tracking-widest mb-3">Specialization</h5>
                            <p className="text-brand-dark text-xl font-bold">Adult & Interventional Psychiatry</p>
                        </div>
                        <div>
                            <h5 className="text-brand-gold font-black uppercase text-xs tracking-widest mb-3">Education</h5>
                            <p className="text-brand-dark text-xl font-bold">Baylor College of Medicine</p>
                        </div>
                     </div>

                     <div className="mt-10">
                        <a 
                          href="https://scholar.google.com/citations?hl=en&user=Jn417rIAAAAJ" 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 bg-brand-blue text-white font-bold py-3 px-6 rounded-lg hover:bg-brand-blue/90 transition-colors shadow-md"
                        >
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path d="M12 24a7 7 0 1 1 0-14 7 7 0 0 1 0 14zm0-24L0 9.5l4.838 3.94A8.953 8.953 0 0 1 12 9a8.953 8.953 0 0 1 7.162 4.44L24 9.5z" />
                          </svg>
                          View Research Publications
                        </a>
                     </div>
                   </div>
                 </div>
            </div>
        </div>

        {/* Clinic Environment Section */}
        <div className="mt-32">
          <div className="text-center mb-16">
            <h3 className="text-3xl md:text-5xl font-black text-brand-dark tracking-tight">A Welcoming Environment</h3>
            <div className="w-16 h-1 bg-brand-gold mx-auto mt-6"></div>
            <p className="mt-6 text-xl text-brand-gray font-light max-w-2xl mx-auto">
              A peaceful, confidential space designed for your comfort and peace of mind.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
