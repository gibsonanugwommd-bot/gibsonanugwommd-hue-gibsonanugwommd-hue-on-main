import React, { useState } from 'react';
import { PlusIcon, MinusIcon } from './icons';

const conditionsWithDefs = [
  { 
    name: 'Major Depressive Disorder (MDD)', 
    definition: 'A mood disorder causing a persistent feeling of sadness and a loss of interest in activities you once enjoyed, affecting how you feel, think, and behave.' 
  },
  { 
    name: 'Generalized Anxiety Disorder (GAD)', 
    definition: 'Characterized by persistent and excessive worry about various things, even when there is little or no reason to worry about them.' 
  },
  { 
    name: 'Panic Disorder', 
    definition: 'Involves recurrent, unexpected panic attacks—sudden periods of intense fear that may include palpitations, pounding heart, or accelerated heart rate.' 
  },
  { 
    name: 'Social Anxiety Disorder', 
    definition: 'An intense, persistent fear of being watched and judged by others, which can affect work, school, and other day-to-day activities.' 
  },
  { 
    name: 'Post-Traumatic Stress Disorder (PTSD)', 
    definition: 'A condition triggered by a terrifying event. Symptoms may include flashbacks, nightmares, severe anxiety, and uncontrollable thoughts about the event.' 
  },
  { 
    name: 'Obsessive-Compulsive Disorder (OCD)', 
    definition: 'A pattern of unwanted thoughts and fears (obsessions) that lead you to do repetitive behaviors (compulsions).' 
  },
  { 
    name: 'Bipolar I & II Disorders', 
    definition: 'A mental health condition causing extreme mood swings that include emotional highs (mania or hypomania) and lows (depression).' 
  },
  { 
    name: 'Attention-Deficit/Hyperactivity Disorder (ADHD)', 
    definition: 'A chronic condition including a combination of persistent problems, such as difficulty sustaining attention, hyperactivity, and impulsive behavior.' 
  },
  { 
    name: 'Schizophrenia & Psychotic Disorders', 
    definition: 'Serious mental disorders where people interpret reality abnormally, which may result in hallucinations, delusions, and disordered thinking.' 
  },
  { 
    name: 'Personality Disorders (e.g., BPD)', 
    definition: 'A type of mental disorder in which you have a rigid and unhealthy pattern of thinking, functioning, and behaving that makes it difficult to relate to situations and people.' 
  },
  { 
    name: 'Substance Use Disorders', 
    definition: 'A disease affecting a person\'s brain and behavior, leading to an inability to control the use of legal or illegal drugs or medication.' 
  },
  { 
    name: 'Eating Disorders', 
    definition: 'Serious conditions related to persistent eating behaviors that negatively impact your health, emotions, and ability to function in important areas of life.' 
  },
  { 
    name: 'Insomnia & Sleep Disorders', 
    definition: 'Conditions that disrupt normal sleep patterns, affecting overall health, safety, and quality of life.' 
  },
  { 
    name: 'Adjustment Disorders', 
    definition: 'A group of symptoms like stress, feeling sad or hopeless, and physical symptoms that can occur after you go through a stressful life event.' 
  },
  { 
    name: 'Dual Diagnosis', 
    definition: 'The condition of having both a mental health disorder and a co-occurring substance use disorder.' 
  },
  { 
    name: 'Treatment-Resistant Conditions', 
    definition: 'Refers to mental health conditions that do not respond adequately to standard treatments, requiring more advanced therapeutic approaches.' 
  },
];

const ConditionAccordionItem: React.FC<{ condition: { name: string; definition: string }; index: number; }> = ({ condition, index }) => {
  const [isOpen, setIsOpen] = useState(false);
  const buttonId = `condition-button-${index}`;
  const panelId = `condition-panel-${index}`;

  return (
    <div className="border-b border-gray-200 last:border-b-0">
      <button
        id={buttonId}
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center text-left py-5 px-6 focus:outline-none group"
        aria-expanded={isOpen}
        aria-controls={panelId}
      >
        <span className="text-lg font-semibold text-brand-gray group-hover:text-brand-blue transition-colors duration-300">{condition.name}</span>
        <div className="transform transition-transform duration-300 text-brand-blue">
          {isOpen ? <MinusIcon className="w-6 h-6" /> : <PlusIcon className="w-6 h-6" />}
        </div>
      </button>
      <div 
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        className={`overflow-hidden transition-all duration-500 ease-in-out ${isOpen ? 'max-h-96' : 'max-h-0'}`}>
        <div className="px-6 pb-5 pt-0 text-brand-gray leading-relaxed">
          {condition.definition}
        </div>
      </div>
    </div>
  );
};


const ConditionsWeTreat: React.FC = () => {
  return (
    <section className="py-20 bg-brand-light">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-brand-dark">Comprehensive Care for a Range of Conditions</h2>
          <p className="mt-4 max-w-3xl mx-auto text-lg text-brand-gray">
            We provide expert diagnosis and treatment for a wide spectrum of psychiatric conditions. Click on a condition below to learn more.
          </p>
        </div>
        <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg border border-gray-200">
          {conditionsWithDefs.map((condition, index) => (
            <ConditionAccordionItem key={index} condition={condition} index={index} />
          ))}
        </div>

        <div className="max-w-4xl mx-auto mt-16 relative">
            <div className="bg-white p-8 md:p-12 rounded-xl shadow-lg border border-gray-200 text-center relative overflow-hidden">
                <div className="absolute top-0 right-0 bg-brand-dark text-white px-6 py-2 text-xs font-black uppercase tracking-widest shadow-sm">
                    Coming Soon
                </div>
                <div className="inline-block bg-brand-gold/10 p-4 rounded-full mb-6">
                    <PlusIcon className="w-10 h-10 text-brand-gold" />
                </div>
                <h3 className="text-3xl font-bold text-brand-blue">Interventional Treatments for Treatment-Resistant Conditions</h3>
                <p className="mt-4 text-lg text-brand-gray max-w-3xl mx-auto">
                    For individuals who have not found relief with traditional treatments, we are preparing to offer advanced interventional therapies. These include Transcranial Magnetic Stimulation (TMS), Ketamine therapy, and Electroconvulsive Therapy (ECT), Deep Brain Stimulation (DBS), and Vagus Nerve Stimulation (VNS) (at our affiliate hospitals), providing new avenues for hope and recovery.
                </p>
            </div>
        </div>

        <div className="max-w-4xl mx-auto mt-16">
            <div className="text-center mb-12">
                <h3 className="text-3xl font-bold text-brand-dark">Understanding Our Interventional Treatments</h3>
                <p className="mt-2 text-lg text-brand-gray italic">We provide TMS and Ketamine therapy directly, while ECT, DBS, and VNS can be provided through our affiliate and partner institutions.</p>
            </div>
            <div className="space-y-8">
                <div className="bg-white p-8 rounded-xl shadow-md border border-gray-200 relative">
                    <div className="absolute top-4 right-4 text-[10px] font-bold text-brand-gold uppercase tracking-widest">Provided By Us</div>
                    <h4 className="text-2xl font-bold text-brand-blue mb-3">Transcranial Magnetic Stimulation (TMS)</h4>
                    <p className="text-brand-gray leading-relaxed">
                        Provided directly by our team, TMS is a non-invasive treatment that uses gentle magnetic pulses to stimulate specific areas of the brain involved in mood and behavior. It's an office-based procedure that doesn't require anesthesia and is FDA-approved for treating various conditions, including Major Depressive Disorder, Obsessive-Compulsive Disorder (OCD), and Anxious Depression.
                    </p>
                </div>
                <div className="bg-white p-8 rounded-xl shadow-md border border-gray-200 relative">
                    <div className="absolute top-4 right-4 text-[10px] font-bold text-brand-gold uppercase tracking-widest">Provided By Us</div>
                    <h4 className="text-2xl font-bold text-brand-blue mb-3">Ketamine Therapy</h4>
                    <p className="text-brand-gray leading-relaxed">
                        Provided directly by our team, Ketamine therapy is a fast-acting treatment for severe or treatment-resistant depression. Administered in a controlled clinical setting, it works differently than traditional antidepressants by helping to create new neural pathways in the brain. This can lead to rapid improvements in mood and outlook.
                    </p>
                </div>
                <div className="bg-white p-8 rounded-xl shadow-md border border-gray-200 relative">
                    <div className="absolute top-4 right-4 text-[10px] font-bold text-brand-blue uppercase tracking-widest">Via Affiliate Partners</div>
                    <h4 className="text-2xl font-bold text-brand-blue mb-3">ECT, DBS, and VNS</h4>
                    <p className="text-brand-gray leading-relaxed">
                        Electroconvulsive Therapy (ECT) is one of the most effective treatments available for severe depression and other serious mental health conditions. It is a safe medical procedure performed under general anesthesia. Electroconvulsive Therapy (ECT), Deep Brain Stimulation (DBS), and Vagus Nerve Stimulation (VNS) can be provided through our affiliate and partner institutions. These advanced neuromodulation therapies provide critical options for treatment-resistant conditions, helping to rebalance brain chemistry and restore quality of life.
                    </p>
                </div>
            </div>
        </div>

      </div>
    </section>
  );
};

export default ConditionsWeTreat;