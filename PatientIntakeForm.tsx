
import React, { useState, useEffect, useRef } from 'react';
import { MicrophoneIcon } from './icons';

declare global {
    interface Window {
        SpeechRecognition: any;
        webkitSpeechRecognition: any;
    }
}

const phq9Questions = [
    "Little interest or pleasure in doing things",
    "Feeling down, depressed, or hopeless",
    "Trouble falling or staying asleep, or sleeping too much",
    "Feeling tired or having little energy",
    "Poor appetite or overeating",
    "Feeling bad about yourself — or that you are a failure or have let yourself or your family down",
    "Trouble concentrating on things, such as reading the newspaper or watching television",
    "Moving or speaking so slowly that other people could have noticed? Or the opposite — being so fidgety or restless that you have been moving around a lot more than usual",
    "Thoughts that you would be better off dead or of hurting yourself in some way"
];

const gad7Questions = [
    "Feeling nervous, anxious, or on edge",
    "Not being able to stop or control worrying",
    "Worrying too much about different things",
    "Trouble relaxing",
    "Being so restless that it's hard to sit still",
    "Becoming easily annoyed or irritable",
    "Feeling afraid as if something awful might happen"
];

const questionnaireOptions = [
    { label: "Not at all", value: 0 },
    { label: "Several days", value: 1 },
    { label: "More than half the days", value: 2 },
    { label: "Nearly every day", value: 3 }
];

interface QuestionnaireProps {
    title: string;
    questions: string[];
    answers: Record<number, number | null>;
    setAnswers: React.Dispatch<React.SetStateAction<Record<number, number | null>>>;
    score: number;
}

const Questionnaire: React.FC<QuestionnaireProps> = ({ title, questions, answers, setAnswers, score }) => {
    const handleAnswerChange = (questionIndex: number, value: number) => {
        setAnswers(prev => ({ ...prev, [questionIndex]: value }));
    };

    return (
        <div className="bg-white p-4 sm:p-6 rounded-lg border border-gray-200 shadow-sm mt-6">
            <h4 className="text-xl font-bold text-brand-blue mb-4">{title}</h4>
            <p className="text-sm text-brand-gray mb-6">Over the last 2 weeks, how often have you been bothered by any of the following problems?</p>
            <div className="overflow-x-auto">
                <table className="w-full min-w-[500px]">
                    <thead>
                        <tr className="border-b">
                            <th className="text-left text-sm font-semibold text-brand-gray pb-2">Question</th>
                            {questionnaireOptions.map(opt => <th key={opt.value} className="text-center text-xs font-semibold text-brand-gray pb-2 px-2">{opt.label}</th>)}
                        </tr>
                    </thead>
                    <tbody>
                        {questions.map((q, i) => (
                            <tr key={i} className="border-b last:border-b-0">
                                <td className="py-4 pr-4 text-sm text-brand-gray">{i + 1}. {q}</td>
                                {questionnaireOptions.map(opt => (
                                    <td key={opt.value} className="text-center py-4 px-2">
                                        <input
                                            type="radio"
                                            name={`${title}-${i}`}
                                            value={opt.value}
                                            checked={answers[i] === opt.value}
                                            onChange={() => handleAnswerChange(i, opt.value)}
                                            className="h-4 w-4 text-brand-blue focus:ring-brand-gold border-gray-300"
                                            aria-label={`${opt.label} for question ${i+1}`}
                                        />
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <div className="mt-6 text-right">
                <p className="text-lg font-bold text-brand-dark">Total Score: <span className="text-brand-blue">{score}</span></p>
            </div>
        </div>
    );
};


const PatientIntakeForm: React.FC = () => {
    const [formData, setFormData] = useState({
        fullName: '',
        dob: '',
        phone: '',
        chiefComplaint: '',
        hpi: '',
        pastPsychHistory: '',
        pastMedicalHistory: '',
        medications: '',
        allergies: '',
        familyHistory: '',
        socialHistory: '',
        substanceUse: ''
    });
    const [result, setResult] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [isListening, setIsListening] = useState(false);
    const [listeningField, setListeningField] = useState<string | null>(null);
    const [speechSupported, setSpeechSupported] = useState(false);
    const [phq9Answers, setPhq9Answers] = useState<Record<number, number | null>>({});
    const [gad7Answers, setGad7Answers] = useState<Record<number, number | null>>({});
    const [phq9Score, setPhq9Score] = useState(0);
    const [gad7Score, setGad7Score] = useState(0);

    const recognitionRef = useRef<any | null>(null);
    const finalTranscriptRef = useRef('');
    const originalTextRef = useRef('');

    const listeningFieldRef = useRef(listeningField);
    useEffect(() => {
        listeningFieldRef.current = listeningField;
    }, [listeningField]);
    
    useEffect(() => {
        const score = Object.values(phq9Answers).reduce((sum: number, val) => sum + ((val as number) || 0), 0);
        setPhq9Score(score);
    }, [phq9Answers]);

    useEffect(() => {
        const score = Object.values(gad7Answers).reduce((sum: number, val) => sum + ((val as number) || 0), 0);
        setGad7Score(score);
    }, [gad7Answers]);

    useEffect(() => {
        const SpeechRecognitionAPI = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SpeechRecognitionAPI) {
            setSpeechSupported(false);
            return;
        }
        setSpeechSupported(true);
        const recognition = new SpeechRecognitionAPI();
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.lang = 'en-US';
        recognitionRef.current = recognition;

        recognition.onresult = (event: any) => {
            const currentField = listeningFieldRef.current;
            if (!currentField) return;

            let interimTranscript = '';
            let finalTranscriptSegment = '';
            for (let i = event.resultIndex; i < event.results.length; ++i) {
                const transcript = event.results[i][0].transcript;
                if (event.results[i].isFinal) {
                    finalTranscriptSegment += transcript;
                } else {
                    interimTranscript += transcript;
                }
            }

            if (finalTranscriptSegment) {
                finalTranscriptRef.current += finalTranscriptSegment + ' ';
            }
            
            const fullText = (originalTextRef.current + finalTranscriptRef.current + interimTranscript).trim();
            setFormData(prev => ({ ...prev, [currentField]: fullText }));
        };

        recognition.onend = () => {
            const currentField = listeningFieldRef.current;
            if (currentField) {
                const fullText = (originalTextRef.current + finalTranscriptRef.current).trim();
                setFormData(prev => ({ ...prev, [currentField]: fullText }));
            }
            setIsListening(false);
            setListeningField(null);
        };

        recognition.onerror = (event: any) => {
            console.error('Speech recognition error:', event.error);
            setIsListening(false);
            setListeningField(null);
        };

        return () => {
            if (recognitionRef.current) {
                recognitionRef.current.stop();
            }
        };
    }, []);

    const handleListen = (fieldName: string) => {
        const recognition = recognitionRef.current;
        if (!recognition) return;

        if (isListening) {
            recognition.stop();
        } else {
            setListeningField(fieldName);
            setIsListening(true);
            const existingText = formData[fieldName as keyof typeof formData];
            originalTextRef.current = existingText ? existingText.trim() + ' ' : '';
            finalTranscriptRef.current = '';
            recognition.start();
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        
        const getScoreInterpretation = (score: number, type: 'phq9' | 'gad7'): string => {
            if (type === 'phq9') {
                if (score <= 4) return "Minimal depression";
                if (score <= 9) return "Mild depression";
                if (score <= 14) return "Moderate depression";
                if (score <= 19) return "Moderately severe depression";
                return "Severe depression";
            } else { // gad7
                if (score <= 4) return "Minimal anxiety";
                if (score <= 9) return "Mild anxiety";
                if (score <= 14) return "Moderate anxiety";
                return "Severe anxiety";
            }
        };

        const summary = `
**PATIENT INTAKE SUMMARY**
---

**IDENTIFYING INFORMATION:**
- Name: ${formData.fullName || 'Not Provided'}
- DOB: ${formData.dob || 'Not Provided'}
- Phone: ${formData.phone || 'Not Provided'}

**CHIEF COMPLAINT:**
${formData.chiefComplaint || 'Not Provided'}

**HISTORY OF PRESENT ILLNESS (HPI):**
${formData.hpi || 'Not Provided'}

**SCREENING SCORES:**
- PHQ-9 Score: ${phq9Score} (Interpretation: ${getScoreInterpretation(phq9Score, 'phq9')})
- GAD-7 Score: ${gad7Score} (Interpretation: ${getScoreInterpretation(gad7Score, 'gad7')})

**PAST PSYCHIATRIC HISTORY:**
${formData.pastPsychHistory || 'Not Provided'}

**PAST MEDICAL HISTORY:**
${formData.pastMedicalHistory || 'Not Provided'}

**CURRENT MEDICATIONS:**
${formData.medications || 'Not Provided'}

**ALLERGIES (with reactions):**
${formData.allergies || 'Not Provided'}

**FAMILY PSYCHIATRIC HISTORY:**
${formData.familyHistory || 'Not Provided'}

**SOCIAL HISTORY:**
${formData.socialHistory || 'Not Provided'}

**SUBSTANCE USE HISTORY:**
${formData.substanceUse || 'Not Provided'}

---
End of Summary
    `;

        setResult(summary.trim().replace(/^ +/gm, ''));
        setIsLoading(false);
    };

    const copyToClipboard = () => {
        navigator.clipboard.writeText(result).then(() => {
            alert('Intake summary copied to clipboard!');
        }, (err) => {
            console.error('Could not copy text: ', err);
            alert('Failed to copy text.');
        });
    };
    

    return (
        <section className="py-20 bg-brand-light">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-brand-dark">Patient Intake Form</h2>
                    <p className="mt-4 max-w-3xl mx-auto text-lg text-brand-gray">
                        Please complete this form to the best of your ability. All information remains on your device and is not saved or transmitted.
                    </p>
                </div>

                <div className="max-w-4xl mx-auto bg-amber-50 p-8 md:p-12 rounded-xl shadow-lg border border-amber-200">
                    <div className="p-4 bg-blue-100 border-l-4 border-blue-500 text-blue-800 rounded-r-lg mb-8">
                        <h4 className="font-bold">HIPAA Compliance & Data Privacy</h4>
                        <p className="text-sm">This is a secure, local-only tool. All information you enter remains in your browser and is **never** transmitted to our servers or any third party. After you complete the form, a summary will be generated for you to copy and paste into your own secure system. No data is saved by this website.</p>
                    </div>
                    
                    {!result ? (
                        <form onSubmit={handleSubmit} className="space-y-8">
                            <Fieldset legend="Personal Information">
                                <FormInput label="Full Name" name="fullName" value={formData.fullName} onChange={handleChange} speechSupported={speechSupported} isListening={isListening} listeningField={listeningField} onListen={handleListen} required />
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <FormInput label="Date of Birth" name="dob" type="date" value={formData.dob} onChange={handleChange} speechSupported={false} isListening={isListening} listeningField={listeningField} onListen={handleListen} required />
                                    <FormInput label="Phone Number" name="phone" type="tel" value={formData.phone} onChange={handleChange} speechSupported={speechSupported} isListening={isListening} listeningField={listeningField} onListen={handleListen} required />
                                </div>
                            </Fieldset>

                            <Fieldset legend="Reason for Visit">
                                <FormTextarea label="What is the main reason you are seeking help today? (Chief Complaint)" name="chiefComplaint" value={formData.chiefComplaint} onChange={handleChange} rows={2} speechSupported={speechSupported} isListening={isListening} listeningField={listeningField} onListen={handleListen} required />
                                <FormTextarea label="Please describe your current symptoms in more detail. (History of Present Illness)" name="hpi" value={formData.hpi} onChange={handleChange} rows={5} placeholder="When did they start? How often do they occur? What makes them better or worse?" speechSupported={speechSupported} isListening={isListening} listeningField={listeningField} onListen={handleListen} />
                            </Fieldset>
                            
                            <Fieldset legend="Screening Questionnaires">
                                <Questionnaire
                                    title="PHQ-9 (Depression Screening)"
                                    questions={phq9Questions}
                                    answers={phq9Answers}
                                    setAnswers={setPhq9Answers}
                                    score={phq9Score}
                                />
                                <Questionnaire
                                    title="GAD-7 (Anxiety Screening)"
                                    questions={gad7Questions}
                                    answers={gad7Answers}
                                    setAnswers={setGad7Answers}
                                    score={gad7Score}
                                />
                            </Fieldset>

                            <Fieldset legend="Health History">
                                <FormTextarea label="Past Psychiatric History" name="pastPsychHistory" value={formData.pastPsychHistory} onChange={handleChange} placeholder="Include any previous diagnoses, hospitalizations, medications, or therapy." speechSupported={speechSupported} isListening={isListening} listeningField={listeningField} onListen={handleListen} />
                                <FormTextarea label="Past Medical History" name="pastMedicalHistory" value={formData.pastMedicalHistory} onChange={handleChange} placeholder="List any significant medical conditions, surgeries, or illnesses." speechSupported={speechSupported} isListening={isListening} listeningField={listeningField} onListen={handleListen} />
                                <FormTextarea label="Current Medications" name="medications" value={formData.medications} onChange={handleChange} placeholder="List all medications you are currently taking, including dosage." speechSupported={speechSupported} isListening={isListening} listeningField={listeningField} onListen={handleListen} />
                                <FormInput label="Allergies (Please include your reaction)" name="allergies" value={formData.allergies} onChange={handleChange} placeholder="e.g., Penicillin (Hives), Peanuts (Anaphylaxis)" speechSupported={speechSupported} isListening={isListening} listeningField={listeningField} onListen={handleListen} />
                            </Fieldset>

                            <Fieldset legend="Background Information">
                                <FormTextarea label="Family Psychiatric History" name="familyHistory" value={formData.familyHistory} onChange={handleChange} placeholder="Does anyone in your family have a history of mental health conditions?" speechSupported={speechSupported} isListening={isListening} listeningField={listeningField} onListen={handleListen} />
                                <FormTextarea label="Social History" name="socialHistory" value={formData.socialHistory} onChange={handleChange} placeholder="Tell us about your living situation, relationships, occupation, education, etc." speechSupported={speechSupported} isListening={isListening} listeningField={listeningField} onListen={handleListen} />
                                <FormTextarea label="Substance Use History" name="substanceUse" value={formData.substanceUse} onChange={handleChange} placeholder="Describe your current and past use of alcohol, tobacco, caffeine, and other substances." speechSupported={speechSupported} isListening={isListening} listeningField={listeningField} onListen={handleListen} />
                            </Fieldset>
                            
                             <div className="pt-4 border-t border-gray-300">
                                <button type="submit" disabled={isLoading} className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-lg font-bold text-white bg-brand-blue hover:bg-brand-blue/90 disabled:bg-brand-blue/50 transition-colors duration-300">
                                    {isLoading ? 'Generating...' : 'Generate Local Summary'}
                                </button>
                             </div>
                        </form>
                    ) : (
                        <div>
                            <h3 className="text-3xl font-bold text-brand-dark mb-4">Your Intake Summary</h3>
                            <p className="text-brand-gray mb-6">Thank you. The summary below was generated securely in your browser. Please copy this text and paste it into your secure EMR system.</p>
                            <div className="prose max-w-none bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
                                <pre className="whitespace-pre-wrap font-sans text-brand-gray text-sm">{result}</pre>
                            </div>
                             <div className="mt-6 flex justify-end">
                                <button onClick={copyToClipboard} className="bg-brand-gold text-brand-dark font-bold py-2 px-6 rounded-lg hover:bg-yellow-500 transition-colors duration-300">
                                    Copy Summary to Clipboard
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

const Fieldset: React.FC<{ legend: string; children: React.ReactNode }> = ({ legend, children }) => (
    <fieldset className="space-y-6">
        <legend className="text-2xl font-bold text-brand-dark mb-4 border-b border-gray-300 pb-2 w-full">{legend}</legend>
        {children}
    </fieldset>
);

interface FormInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label: string;
    speechSupported: boolean;
    isListening: boolean;
    listeningField: string | null;
    onListen: (fieldName: string) => void;
}
const FormInput: React.FC<FormInputProps> = ({ label, name, speechSupported, isListening, listeningField, onListen, ...props }) => (
    <div>
        <label htmlFor={name} className="block text-sm font-medium text-brand-gray mb-1">{label}</label>
        <div className="relative">
            <input id={name} name={name} {...props} className="block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-brand-gold focus:border-brand-gold bg-white pr-12" />
            <div className="absolute right-2 top-1/2 -translate-y-1/2">
                {speechSupported && props.type !== 'date' && (
                    <button
                        type="button"
                        onClick={() => onListen(name!)}
                        title={isListening && listeningField === name ? `Stop recording` : `Start recording`}
                        className={`p-2 rounded-full transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-brand-blue ${
                            isListening && listeningField === name ? 'bg-red-500 text-white animate-pulse' : 'bg-gray-100 text-brand-gray hover:bg-gray-200'
                        }`}
                        aria-label={isListening && listeningField === name ? `Stop recording for ${label}` : `Start recording for ${label}`}
                    >
                        <MicrophoneIcon className="w-5 h-5" />
                    </button>
                )}
            </div>
        </div>
    </div>
);

interface FormTextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
    label: string;
    speechSupported: boolean;
    isListening: boolean;
    listeningField: string | null;
    onListen: (fieldName: string) => void;
}
const FormTextarea: React.FC<FormTextareaProps> = ({ label, name, speechSupported, isListening, listeningField, onListen, ...props }) => (
    <div>
        <label htmlFor={name} className="block text-sm font-medium text-brand-gray mb-1">{label}</label>
        <div className="relative">
            <textarea id={name} name={name} rows={4} {...props} className="block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-brand-gold focus:border-brand-gold bg-white"></textarea>
            <div className="absolute right-3 top-2">
                 {speechSupported && (
                    <button
                        type="button"
                        onClick={() => onListen(name!)}
                        title={isListening && listeningField === name ? `Stop recording` : `Start recording`}
                        className={`p-2 rounded-full transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-brand-blue ${
                            isListening && listeningField === name ? 'bg-red-500 text-white animate-pulse' : 'bg-gray-100 text-brand-gray hover:bg-gray-200'
                        }`}
                        aria-label={isListening && listeningField === name ? `Stop recording for ${label}` : `Start recording for ${label}`}
                    >
                        <MicrophoneIcon className="w-5 h-5" />
                    </button>
                )}
            </div>
        </div>
    </div>
);

export default PatientIntakeForm;
