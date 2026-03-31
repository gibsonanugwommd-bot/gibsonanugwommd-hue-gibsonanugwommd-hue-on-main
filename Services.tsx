
import React from 'react';
import { BrainIcon, PillIcon, PlusIcon, ShieldIcon, SearchIcon, BriefcaseIcon, CompassIcon, MinusCircleIcon, SunriseIcon } from './icons';

type ServiceStatus = 'Launching Soon';

interface Service {
  icon: React.FC<{className?: string}>;
  title: string;
  description: string;
  status: ServiceStatus;
}

const services: Service[] = [
  {
    icon: BrainIcon,
    title: "Psychiatric Evaluation",
    status: "Launching Soon",
    description: "Comprehensive assessments tailored to your unique journey, focused on establishing accurate diagnosis and long-term treatment planning."
  },
  {
    icon: BrainIcon,
    title: "Treatment-Resistant Depression Consultations",
    status: "Launching Soon",
    description: "Specialized evaluations and innovative treatment planning for individuals who have not found relief with standard depression therapies."
  },
  {
    icon: PillIcon,
    title: "Medication Management",
    status: "Launching Soon",
    description: "Expert, evidence-based oversight of psychiatric medications to optimize effectiveness while minimizing side effects."
  },
  {
    icon: MinusCircleIcon,
    title: "Medication Simplification & “Deprescribing” Consultations",
    status: "Launching Soon",
    description: "Consultations aimed at streamlining complex regimens, reducing polypharmacy, and focusing on wellness and safety."
  },
  {
    icon: BrainIcon,
    title: "Telepsychiatry",
    status: "Launching Soon",
    description: "Secure and convenient virtual consultations aimed to improve access to care and make life easier for our patients."
  },
  {
    icon: PlusIcon,
    title: "Interventional Treatments",
    status: "Launching Soon",
    description: "Advanced therapies including in-office TMS and Ketamine Therapy, with Electroconvulsive Therapy (ECT), DBS, and VNS available through our affiliate partners for individuals seeking alternatives to traditional treatments."
  },
  {
    icon: SearchIcon,
    title: "Second-Opinion & Diagnostic Clarification",
    status: "Launching Soon",
    description: "In-depth evaluations for those seeking clarity on symptoms, current diagnoses, or treatment direction."
  },
  {
    icon: BriefcaseIcon,
    title: "Executive, Professional & Athlete Support",
    status: "Launching Soon",
    description: "High-level care for high-performing individuals managing burnout, stress, and leadership demands."
  },
  {
    icon: ShieldIcon,
    title: "First Responder & Healthcare Worker Support",
    status: "Launching Soon",
    description: "Confidential and specialized support addressing the trauma and psychological demands of high-stress essential roles."
  },
  {
    icon: CompassIcon,
    title: "Young Adult GPS Program",
    status: "Launching Soon",
    description: "Guidance for young adults navigating major life transitions, identity, and the road to independence."
  },
  {
    icon: SunriseIcon,
    title: "Retirement Transition Support",
    status: "Launching Soon",
    description: "Mental health support designed for navigating the identity shifts and emotional challenges of retirement."
  }
];

const ServiceCard: React.FC<Service> = ({ icon: Icon, title, description, status }) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 flex flex-col p-8 items-start h-full relative overflow-hidden group">
      <div className="absolute top-0 right-0 bg-brand-gold text-brand-dark px-4 py-1 text-[9px] font-black uppercase tracking-[0.2em]">
        {status}
      </div>
      <div className="bg-brand-blue/5 p-4 rounded-xl mb-6 group-hover:bg-brand-gold/10 transition-colors duration-500">
          <Icon className="w-10 h-10 text-brand-blue group-hover:text-brand-gold transition-colors duration-500" />
      </div>
      <h3 className="text-2xl font-bold text-brand-blue leading-tight mb-4">{title}</h3>
      <p className="text-brand-gray flex-grow leading-relaxed text-sm lg:text-base opacity-80">{description}</p>
    </div>
  );
};

const Services: React.FC = () => {
  return (
    <section className="py-24 bg-brand-light">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-black text-brand-dark">Planned Specializations</h2>
          <p className="mt-6 max-w-3xl mx-auto text-xl text-brand-gray">
            Our practice is currently under construction. Upon our launch, we will provide a spectrum of evidence-based treatments.
          </p>
          <p className="mt-4 text-sm text-brand-gray/60 italic font-medium uppercase tracking-widest">
            * Private Pay and select payment options to be announced closer to launch
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={index} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
