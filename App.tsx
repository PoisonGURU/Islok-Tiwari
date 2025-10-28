import React, { useState, useCallback, useRef, useEffect } from 'react';
import type { ChangeEvent, FC } from 'react';
import { Step, ResumeData, PersonalInfo, Experience, Education } from './types';
import { generateSummary } from './services/geminiService';

// --- ICONS ---
const MailIcon: FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className || 'w-4 h-4'}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
  </svg>
);
const PhoneIcon: FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className || 'w-4 h-4'}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 6.75z" />
  </svg>
);
const LocationIcon: FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className || 'w-4 h-4'}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
    </svg>
);
const LinkedInIcon: FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className || 'w-4 h-4'}>
    <path d="M20.5 2h-17A1.5 1.5 0 002 3.5v17A1.5 1.5 0 003.5 22h17a1.5 1.5 0 001.5-1.5v-17A1.5 1.5 0 0020.5 2zM8 19H5v-9h3zM6.5 8.25A1.75 1.75 0 118.25 6.5 1.75 1.75 0 016.5 8.25zM19 19h-3v-4.75c0-1.4-.5-2.5-1.8-2.5-1 0-1.5.7-1.7 1.4-.1.2-.1.5-.1.8V19h-3v-9h3v1.3c.4-.7 1.1-1.3 2.7-1.3 2 0 3.5 1.3 3.5 4.2z" />
  </svg>
);
const LinkIcon: FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className || 'w-4 h-4'}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m13.35-.622l1.757-1.757a4.5 4.5 0 00-6.364-6.364l-4.5 4.5a4.5 4.5 0 001.242 7.244" />
  </svg>
);
const SparkleIcon: FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={className || "w-5 h-5"}>
        <path fillRule="evenodd" d="M10.868 2.884c.321.64.321 1.415 0 2.055L9.157 8.19c-1.11.442-2.316.03-3.036-1.028a.75.75 0 011.283-.783L7.8 5.275a.75.75 0 011.06.012l.781.782a.75.75 0 001.238-.51L10.868 2.884zM10 0a.75.75 0 01.75.75v2.268a.75.75 0 01-1.5 0V.75A.75.75 0 0110 0zM5.222 3.455a.75.75 0 011.06 0l1.591 1.59a.75.75 0 01-1.06 1.061L5.222 4.515a.75.75 0 010-1.06zM2.884 9.132a.75.75 0 010 1.06l-1.59 1.591a.75.75 0 01-1.061-1.06L2.884 9.132zM10 18a.75.75 0 01.75.75v2.268a.75.75 0 01-1.5 0V18.75A.75.75 0 0110 18zM14.778 16.545a.75.75 0 01-1.06 0l-1.591-1.59a.75.75 0 011.06-1.061l1.59 1.59a.75.75 0 010 1.06zM17.116 10.868a.75.75 0 010-1.06l1.59-1.591a.75.75 0 111.061 1.06l-1.59 1.591a.75.75 0 01-1.06 0z" clipRule="evenodd" />
    </svg>
);
const TrashIcon: FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={className || "w-5 h-5"}>
    <path fillRule="evenodd" d="M8.75 1A2.75 2.75 0 006 3.75v.443c-.795.077-1.58.22-2.365.468a.75.75 0 10.23 1.482l.149-.022.841 10.518A2.75 2.75 0 007.596 19h4.807a2.75 2.75 0 002.742-2.53l.841-10.52.149.023a.75.75 0 00.23-1.482A41.03 41.03 0 0014 4.193v-.443A2.75 2.75 0 0011.25 1h-2.5zM10 4c.84 0 1.673.025 2.5.075V3.75c0-.69-.56-1.25-1.25-1.25h-2.5c-.69 0-1.25.56-1.25 1.25v.325C8.327 4.025 9.16 4 10 4zM8.58 7.72a.75.75 0 00-1.5.06l.3 7.5a.75.75 0 101.5-.06l-.3-7.5zm4.34.06a.75.75 0 10-1.5-.06l-.3 7.5a.75.75 0 101.5.06l.3-7.5z" clipRule="evenodd" />
  </svg>
);
const PlusIcon: FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={className || "w-5 h-5"}>
    <path d="M10.75 4.75a.75.75 0 00-1.5 0v4.5h-4.5a.75.75 0 000 1.5h4.5v4.5a.75.75 0 001.5 0v-4.5h4.5a.75.75 0 000-1.5h-4.5v-4.5z" />
  </svg>
);
const MicrophoneIcon: FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={className || "w-5 h-5"}>
        <path d="M7 4a3 3 0 016 0v6a3 3 0 11-6 0V4z" />
        <path d="M5.5 4.75a.75.75 0 00-1.5 0v5.5a4 4 0 004 4h2a4 4 0 004-4v-5.5a.75.75 0 00-1.5 0V10a2.5 2.5 0 01-2.5 2.5h-2A2.5 2.5 0 017 10V4.75z" />
    </svg>
);

// --- SPEECH RECOGNITION HOOK ---
interface CustomWindow extends Window {
  SpeechRecognition: any;
  webkitSpeechRecognition: any;
}
declare const window: CustomWindow;

const useSpeechRecognition = () => {
    const [isListening, setIsListening] = useState(false);
    const [transcript, setTranscript] = useState('');
    const recognitionRef = useRef<any>(null);

    useEffect(() => {
        if (typeof window === 'undefined') return;

        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SpeechRecognition) {
            console.warn("Speech recognition not supported by this browser.");
            return;
        }

        const recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.lang = 'en-US';

        recognition.onresult = (event: any) => {
            const lastResult = event.results[event.results.length - 1];
            if(lastResult.isFinal) {
                setTranscript(lastResult[0].transcript);
            }
        };

        recognition.onstart = () => {
            setIsListening(true);
            setTranscript('');
        };
        
        recognition.onend = () => {
            setIsListening(false);
        };
        
        recognition.onerror = (event: any) => {
            console.error("Speech recognition error", event.error);
            setIsListening(false);
        };

        recognitionRef.current = recognition;

        return () => {
            recognition.stop();
        };
    }, []);

    const startListening = () => {
        if (recognitionRef.current && !isListening) {
            recognitionRef.current.start();
        }
    };

    const stopListening = () => {
        if (recognitionRef.current && isListening) {
            recognitionRef.current.stop();
        }
    };
    
    const hasRecognitionSupport = !!(typeof window !== 'undefined' && (window.SpeechRecognition || window.webkitSpeechRecognition));

    return { isListening, transcript, startListening, stopListening, hasRecognitionSupport };
};


// --- FORM COMPONENTS ---

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    onVoiceClick?: () => void;
    isVoiceListening?: boolean;
}
const Input: FC<InputProps> = ({ label, onVoiceClick, isVoiceListening, ...props }) => {
    const defaultClasses = `block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm ${label ? 'mt-1' : ''} ${onVoiceClick ? 'pr-10' : ''}`;
    const combinedClasses = `${defaultClasses} ${props.className || ''}`.trim();
    const { className, ...restProps } = props;

    return (
        <div>
            {label && <label className="block text-sm font-medium text-gray-700">{label}</label>}
            <div className="relative">
                <input {...restProps} className={combinedClasses} />
                {onVoiceClick && (
                    <button type="button" onClick={onVoiceClick} className="absolute inset-y-0 right-0 flex items-center pr-3" aria-label={isVoiceListening ? "Stop listening" : "Start voice input"}>
                        <MicrophoneIcon className={`w-5 h-5 ${isVoiceListening ? 'text-indigo-600 animate-pulse' : 'text-gray-400 hover:text-gray-600'}`} />
                    </button>
                )}
            </div>
        </div>
    );
};

interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
    label: string;
    onVoiceClick?: () => void;
    isVoiceListening?: boolean;
}
const TextArea: FC<TextAreaProps> = ({ label, onVoiceClick, isVoiceListening, ...props }) => {
    const defaultClasses = `mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm ${onVoiceClick ? 'pr-10' : ''}`;
    const combinedClasses = `${defaultClasses} ${props.className || ''}`.trim();
    const { className, ...restProps } = props;

    return (
        <div>
            <label className="block text-sm font-medium text-gray-700">{label}</label>
            <div className="relative">
                 <textarea {...restProps} className={combinedClasses} />
                 {onVoiceClick && (
                    <button type="button" onClick={onVoiceClick} className="absolute top-2.5 right-0 flex items-center pr-3" aria-label={isVoiceListening ? "Stop listening" : "Start voice input"}>
                        <MicrophoneIcon className={`w-5 h-5 ${isVoiceListening ? 'text-indigo-600 animate-pulse' : 'text-gray-400 hover:text-gray-600'}`} />
                    </button>
                )}
            </div>
        </div>
    );
};

const StepIndicator: FC<{ currentStep: Step }> = ({ currentStep }) => {
    const steps = ["Personal Info", "Experience", "Education", "Skills", "Summary"];
    return (
        <nav aria-label="Progress">
            <ol role="list" className="flex items-center">
                {steps.map((stepName, stepIdx) => (
                    <li key={stepName} className={`relative ${stepIdx !== steps.length - 1 ? 'pr-8 sm:pr-20' : ''}`}>
                        {currentStep > stepIdx ? (
                             <div className="absolute inset-0 flex items-center" aria-hidden="true">
                                <div className="h-0.5 w-full bg-indigo-600" />
                            </div>
                        ) : currentStep === stepIdx ? (
                             <div className="absolute inset-0 flex items-center" aria-hidden="true">
                                <div className="h-0.5 w-full bg-gray-200" />
                            </div>
                        ) : (
                            <div className="absolute inset-0 flex items-center" aria-hidden="true">
                                <div className="h-0.5 w-full bg-gray-200" />
                            </div>
                        )}
                        <a href="#" className="relative flex h-8 w-8 items-center justify-center rounded-full bg-white border-2 border-indigo-600"
                            style={{borderColor: currentStep >= stepIdx ? '' : '#D1D5DB', backgroundColor: currentStep > stepIdx ? '#4F46E5' : 'white'}}
                        >
                            { currentStep > stepIdx ? (
                                <svg className="h-5 w-5 text-white" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                                    <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.052-.143z" clipRule="evenodd" />
                                </svg>
                            ) : (
                                <span className={`h-2.5 w-2.5 rounded-full ${currentStep === stepIdx ? 'bg-indigo-600' : 'bg-transparent'}`} />
                            )}
                        </a>
                        <p className="text-sm font-semibold text-gray-600 absolute -bottom-6 w-max">{stepName}</p>
                    </li>
                ))}
            </ol>
        </nav>
    );
};

const PersonalInfoForm: FC<{ data: PersonalInfo; updateData: (field: keyof PersonalInfo, value: string) => void }> = ({ data, updateData }) => (
    <div className="space-y-4">
        <h2 className="text-2xl font-bold text-gray-800">Personal Information</h2>
        <p className="text-sm text-gray-500">Let's start with the basics.</p>
        <Input label="Full Name" value={data.name} onChange={(e) => updateData('name', e.target.value)} placeholder="John Doe" />
        <Input label="Email" type="email" value={data.email} onChange={(e) => updateData('email', e.target.value)} placeholder="john.doe@email.com" />
        <Input label="Phone Number" type="tel" value={data.phone} onChange={(e) => updateData('phone', e.target.value)} placeholder="(123) 456-7890" />
        <Input label="Address" value={data.address} onChange={(e) => updateData('address', e.target.value)} placeholder="City, State" />
        <Input label="LinkedIn Profile URL" value={data.linkedin} onChange={(e) => updateData('linkedin', e.target.value)} placeholder="linkedin.com/in/johndoe" />
        <Input label="Portfolio/Website URL" value={data.portfolio} onChange={(e) => updateData('portfolio', e.target.value)} placeholder="github.com/johndoe" />
    </div>
);

const ExperienceForm: FC<{ data: Experience[]; setData: (data: Experience[]) => void }> = ({ data, setData }) => {
    const updateField = <T extends keyof Experience,>(index: number, field: T, value: Experience[T]) => {
        const newData = [...data];
        newData[index] = { ...newData[index], [field]: value };
        setData(newData);
    };
    
    const addDescriptionPoint = (index: number) => {
        const newData = [...data];
        newData[index].description.push('');
        setData(newData);
    };

    const updateDescriptionPoint = (expIndex: number, descIndex: number, value: string) => {
        const newData = [...data];
        newData[expIndex].description[descIndex] = value;
        setData(newData);
    };

    const removeDescriptionPoint = (expIndex: number, descIndex: number) => {
        const newData = [...data];
        newData[expIndex].description.splice(descIndex, 1);
        setData(newData);
    };

    const addExperience = () => {
        setData([...data, { id: Date.now().toString(), company: '', role: '', startDate: '', endDate: '', description: [''] }]);
    };
    
    const removeExperience = (id: string) => {
        setData(data.filter(exp => exp.id !== id));
    };
    
    const DescriptionInput: FC<{ value: string; onChange: (e: ChangeEvent<HTMLInputElement>) => void; onRemove: () => void }> = ({ value, onChange, onRemove }) => {
        const { isListening, transcript, startListening, stopListening, hasRecognitionSupport } = useSpeechRecognition();

        useEffect(() => {
            if (transcript) {
                const newValue = value ? `${value} ${transcript}`.trim() : transcript;
                const syntheticEvent = { target: { value: newValue } } as ChangeEvent<HTMLInputElement>;
                onChange(syntheticEvent);
            }
        }, [transcript]);
        
        const handleVoiceClick = () => isListening ? stopListening() : startListening();

        return (
            <div className="flex items-center gap-2">
                <span className="text-gray-500">&bull;</span>
                <div className="flex-grow">
                     <Input 
                        value={value} 
                        onChange={onChange} 
                        placeholder="Developed a new feature..." 
                        className="!p-0 !shadow-none !rounded-none !mt-0 !border-0 !border-b !border-gray-300 !ring-0 focus:!border-indigo-500"
                        onVoiceClick={hasRecognitionSupport ? handleVoiceClick : undefined}
                        isVoiceListening={isListening}
                    />
                </div>
                <button onClick={onRemove} className="text-gray-400 hover:text-red-500">
                    <TrashIcon className="w-4 h-4" />
                </button>
            </div>
        );
    };

    return (
        <div>
            <h2 className="text-2xl font-bold text-gray-800">Work Experience</h2>
            <p className="text-sm text-gray-500 mb-4">Detail your professional journey.</p>
            <div className="space-y-6">
                {data.map((exp, index) => (
                    <div key={exp.id} className="p-4 border rounded-lg bg-white relative space-y-4">
                        <button onClick={() => removeExperience(exp.id)} className="absolute top-2 right-2 text-gray-400 hover:text-red-500">
                           <TrashIcon />
                        </button>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Input label="Company" value={exp.company} onChange={e => updateField(index, 'company', e.target.value)} placeholder="Innovate Corp." />
                            <Input label="Role / Title" value={exp.role} onChange={e => updateField(index, 'role', e.target.value)} placeholder="Lead Developer" />
                            <Input label="Start Date" value={exp.startDate} onChange={e => updateField(index, 'startDate', e.target.value)} placeholder="Jan 2020" />
                            <Input label="End Date" value={exp.endDate} onChange={e => updateField(index, 'endDate', e.target.value)} placeholder="Present" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Key Responsibilities / Achievements</label>
                            <div className="space-y-2">
                                {exp.description.map((point, pIndex) => (
                                     <DescriptionInput
                                        key={pIndex}
                                        value={point}
                                        onChange={e => updateDescriptionPoint(index, pIndex, e.target.value)}
                                        onRemove={() => removeDescriptionPoint(index, pIndex)}
                                     />
                                ))}
                            </div>
                            <button onClick={() => addDescriptionPoint(index)} className="mt-2 text-sm text-indigo-600 hover:text-indigo-800 font-medium flex items-center gap-1">
                                <PlusIcon className="w-4 h-4"/> Add Bullet Point
                            </button>
                        </div>
                    </div>
                ))}
            </div>
            <button onClick={addExperience} className="mt-4 flex items-center gap-2 px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
               <PlusIcon /> Add Experience
            </button>
        </div>
    );
};

const EducationForm: FC<{ data: Education[]; setData: (data: Education[]) => void }> = ({ data, setData }) => {
    const updateField = <T extends keyof Education,>(index: number, field: T, value: Education[T]) => {
        const newData = [...data];
        newData[index] = { ...newData[index], [field]: value };
        setData(newData);
    };

    const addEducation = () => {
        setData([...data, { id: Date.now().toString(), institution: '', degree: '', startDate: '', endDate: '', details: '' }]);
    };
    
    const removeEducation = (id: string) => {
        setData(data.filter(edu => edu.id !== id));
    };

    return (
        <div>
            <h2 className="text-2xl font-bold text-gray-800">Education</h2>
            <p className="text-sm text-gray-500 mb-4">Your academic background.</p>
            <div className="space-y-6">
                {data.map((edu, index) => (
                    <div key={edu.id} className="p-4 border rounded-lg bg-white relative space-y-4">
                         <button onClick={() => removeEducation(edu.id)} className="absolute top-2 right-2 text-gray-400 hover:text-red-500">
                           <TrashIcon />
                        </button>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Input label="Institution" value={edu.institution} onChange={e => updateField(index, 'institution', e.target.value)} placeholder="University of Technology" />
                            <Input label="Degree / Major" value={edu.degree} onChange={e => updateField(index, 'degree', e.target.value)} placeholder="B.S. in Computer Science" />
                            <Input label="Start Date" value={edu.startDate} onChange={e => updateField(index, 'startDate', e.target.value)} placeholder="Sep 2016" />
                            <Input label="End Date" value={edu.endDate} onChange={e => updateField(index, 'endDate', e.target.value)} placeholder="May 2020" />
                        </div>
                         <Input label="Relevant Coursework / Details" value={edu.details} onChange={e => updateField(index, 'details', e.target.value)} placeholder="e.g., Dean's List, Cum Laude" />
                    </div>
                ))}
            </div>
            <button onClick={addEducation} className="mt-4 flex items-center gap-2 px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
               <PlusIcon /> Add Education
            </button>
        </div>
    );
};

const SkillsForm: FC<{ skills: string[]; setSkills: (skills: string[]) => void }> = ({ skills, setSkills }) => {
    const [currentSkill, setCurrentSkill] = useState('');

    const handleAddSkill = () => {
        if (currentSkill && !skills.includes(currentSkill)) {
            setSkills([...skills, currentSkill]);
            setCurrentSkill('');
        }
    };
    
    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            handleAddSkill();
        }
    };

    const removeSkill = (skillToRemove: string) => {
        setSkills(skills.filter(skill => skill !== skillToRemove));
    };

    return (
        <div>
            <h2 className="text-2xl font-bold text-gray-800">Skills</h2>
            <p className="text-sm text-gray-500 mb-4">Highlight your key abilities.</p>
            <div className="flex items-center gap-2">
                <Input label="Add a skill" value={currentSkill} onChange={(e) => setCurrentSkill(e.target.value)} onKeyDown={handleKeyDown} placeholder="e.g., React" className="flex-grow" />
                <button onClick={handleAddSkill} className="mt-6 px-4 py-2 h-10 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700">Add</button>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
                {skills.map(skill => (
                    <span key={skill} className="flex items-center gap-2 bg-indigo-100 text-indigo-800 text-sm font-medium px-2.5 py-1 rounded-full">
                        {skill}
                        <button onClick={() => removeSkill(skill)} className="text-indigo-500 hover:text-indigo-800">
                            &times;
                        </button>
                    </span>
                ))}
            </div>
        </div>
    );
};

// Fix: Update prop type to allow function updater for summary state
const SummaryForm: FC<{ summary: string; updateSummary: (value: string | ((prevState: string) => string)) => void; resumeData: ResumeData }> = ({ summary, updateSummary, resumeData }) => {
    const [isLoading, setIsLoading] = useState(false);
    const { isListening, transcript, startListening, stopListening, hasRecognitionSupport } = useSpeechRecognition();

    useEffect(() => {
        if (transcript) {
            updateSummary(prevSummary => (prevSummary ? `${prevSummary} ${transcript}` : transcript).trim());
        }
    }, [transcript, updateSummary]);

    const handleGenerateSummary = async () => {
        setIsLoading(true);
        try {
            const newSummary = await generateSummary(resumeData);
            updateSummary(newSummary);
        } catch (error) {
            console.error(error);
            // Optionally, set an error message in the UI
        } finally {
            setIsLoading(false);
        }
    };
    
    const handleVoiceClick = () => {
        if (isListening) {
            stopListening();
        } else {
            startListening();
        }
    };

    return (
        <div className="space-y-4">
            <h2 className="text-2xl font-bold text-gray-800">Professional Summary</h2>
            <p className="text-sm text-gray-500">Write a brief overview of your career and skills. Or let AI do the work for you!</p>
            
            <button onClick={handleGenerateSummary} disabled={isLoading} className="w-full flex justify-center items-center gap-2 px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-indigo-300">
                <SparkleIcon />
                {isLoading ? 'Generating...' : 'Generate with AI'}
            </button>

            <TextArea 
                label="Summary" 
                value={summary} 
                onChange={e => updateSummary(e.target.value)} 
                rows={8} 
                placeholder="e.g., Highly motivated software engineer with 5+ years of experience in..." 
                onVoiceClick={hasRecognitionSupport ? handleVoiceClick : undefined}
                isVoiceListening={isListening}
            />
        </div>
    );
};

// --- PREVIEW COMPONENT ---

const ResumePreview: FC<{ data: ResumeData }> = ({ data }) => {
    const { personalInfo, summary, experience, education, skills } = data;
    return (
        <div className="bg-white shadow-lg rounded-lg p-8 A4-aspect-ratio">
            <header className="text-center mb-8">
                <h1 className="text-4xl font-bold text-gray-800">{personalInfo.name || 'Your Name'}</h1>
                <div className="flex justify-center items-center gap-x-4 gap-y-1 mt-2 text-sm text-gray-600 flex-wrap">
                    {personalInfo.email && <a href={`mailto:${personalInfo.email}`} className="flex items-center gap-1.5 hover:text-indigo-600"><MailIcon /> {personalInfo.email}</a>}
                    {personalInfo.phone && <a href={`tel:${personalInfo.phone}`} className="flex items-center gap-1.5 hover:text-indigo-600"><PhoneIcon /> {personalInfo.phone}</a>}
                    {personalInfo.address && <span className="flex items-center gap-1.5"><LocationIcon /> {personalInfo.address}</span>}
                    {personalInfo.linkedin && <a href={`https://${personalInfo.linkedin}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-indigo-600"><LinkedInIcon /> {personalInfo.linkedin}</a>}
                    {personalInfo.portfolio && <a href={`https://${personalInfo.portfolio}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-indigo-600"><LinkIcon /> {personalInfo.portfolio}</a>}
                </div>
            </header>

            {summary && (
                <section className="mb-6">
                    <h2 className="text-xl font-bold text-indigo-700 border-b-2 border-gray-200 pb-1 mb-2">Summary</h2>
                    <p className="text-gray-700 text-sm">{summary}</p>
                </section>
            )}

            {experience.length > 0 && (
                <section className="mb-6">
                    <h2 className="text-xl font-bold text-indigo-700 border-b-2 border-gray-200 pb-1 mb-2">Experience</h2>
                    <div className="space-y-4">
                        {experience.map(exp => (
                            <div key={exp.id}>
                                <div className="flex justify-between items-baseline">
                                    <h3 className="font-semibold text-gray-800">{exp.role}</h3>
                                    <p className="text-sm text-gray-500">{exp.startDate} - {exp.endDate}</p>
                                </div>
                                <p className="text-md text-gray-600 italic">{exp.company}</p>
                                <ul className="list-disc list-inside mt-1 text-sm text-gray-700 space-y-1">
                                    {exp.description.map((point, i) => point && <li key={i}>{point}</li>)}
                                </ul>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {education.length > 0 && (
                <section className="mb-6">
                    <h2 className="text-xl font-bold text-indigo-700 border-b-2 border-gray-200 pb-1 mb-2">Education</h2>
                    <div className="space-y-2">
                        {education.map(edu => (
                            <div key={edu.id}>
                                <div className="flex justify-between items-baseline">
                                    <h3 className="font-semibold text-gray-800">{edu.institution}</h3>
                                    <p className="text-sm text-gray-500">{edu.startDate} - {edu.endDate}</p>
                                </div>
                                <p className="text-md text-gray-600">{edu.degree}</p>
                                {edu.details && <p className="text-sm text-gray-500">{edu.details}</p>}
                            </div>
                        ))}
                    </div>
                </section>
            )}
            
            {skills.length > 0 && (
                 <section>
                    <h2 className="text-xl font-bold text-indigo-700 border-b-2 border-gray-200 pb-1 mb-2">Skills</h2>
                    <div className="flex flex-wrap gap-2 mt-2">
                        {skills.map(skill => (
                            <span key={skill} className="bg-gray-200 text-gray-800 text-xs font-medium px-2.5 py-1 rounded-full">{skill}</span>
                        ))}
                    </div>
                </section>
            )}
        </div>
    );
};


// --- MAIN APP COMPONENT ---

const initialResumeData: ResumeData = {
    personalInfo: {
        name: 'Jane Doe',
        email: 'jane.doe@example.com',
        phone: '123-456-7890',
        address: 'San Francisco, CA',
        linkedin: 'linkedin.com/in/janedoe',
        portfolio: 'github.com/janedoe',
    },
    summary: 'Dedicated and results-oriented Software Engineer with over 8 years of experience in designing, developing, and deploying scalable web applications. Proficient in JavaScript, React, and Node.js with a proven track record of delivering high-quality software solutions.',
    experience: [
        {
            id: 'exp1',
            company: 'Tech Solutions Inc.',
            role: 'Senior Software Engineer',
            startDate: 'Jan 2018',
            endDate: 'Present',
            description: [
                'Lead the development of a customer-facing dashboard using React, resulting in a 20% increase in user engagement.',
                'Architected and implemented a new microservices-based backend using Node.js and Express.',
                'Mentored junior engineers and conducted code reviews to maintain code quality.'
            ]
        },
        {
            id: 'exp2',
            company: 'Web Innovators',
            role: 'Software Engineer',
            startDate: 'Jun 2015',
            endDate: 'Dec 2017',
            description: [
                'Developed and maintained front-end components for a large-scale e-commerce platform.',
                'Collaborated with designers and product managers to create new user features.',
                'Improved application performance by optimizing API calls and reducing bundle size.'
            ]
        }
    ],
    education: [
        {
            id: 'edu1',
            institution: 'State University',
            degree: 'Bachelor of Science in Computer Science',
            startDate: 'Sep 2011',
            endDate: 'May 2015',
            details: 'Graduated Magna Cum Laude'
        }
    ],
    skills: ['JavaScript', 'TypeScript', 'React', 'Node.js', 'Express', 'HTML/CSS', 'SQL', 'Git', 'Agile Methodologies']
};

export default function App() {
    const [currentStep, setCurrentStep] = useState<Step>(Step.PersonalInfo);
    const [resumeData, setResumeData] = useState<ResumeData>(initialResumeData);

    const nextStep = () => setCurrentStep(prev => prev < Step.Summary ? prev + 1 : prev);
    const prevStep = () => setCurrentStep(prev => prev > Step.PersonalInfo ? prev - 1 : prev);
    
    const updatePersonalInfo = (field: keyof PersonalInfo, value: string) => {
        setResumeData(prev => ({ ...prev, personalInfo: { ...prev.personalInfo, [field]: value } }));
    };
    
    const updateSummary = useCallback((value: string | ((prevState: string) => string)) => {
        setResumeData(prev => ({...prev, summary: typeof value === 'function' ? value(prev.summary) : value}));
    }, []);

    const setExperience = (experience: Experience[]) => {
        setResumeData(prev => ({...prev, experience}));
    };
    
    const setEducation = (education: Education[]) => {
        setResumeData(prev => ({...prev, education}));
    };
    
    const setSkills = (skills: string[]) => {
        setResumeData(prev => ({...prev, skills}));
    };
    
    const renderCurrentStep = () => {
        switch (currentStep) {
            case Step.PersonalInfo:
                return <PersonalInfoForm data={resumeData.personalInfo} updateData={updatePersonalInfo} />;
            case Step.Experience:
                return <ExperienceForm data={resumeData.experience} setData={setExperience} />;
            case Step.Education:
                return <EducationForm data={resumeData.education} setData={setEducation} />;
            case Step.Skills:
                return <SkillsForm skills={resumeData.skills} setSkills={setSkills} />;
            case Step.Summary:
                return <SummaryForm summary={resumeData.summary} updateSummary={updateSummary} resumeData={resumeData} />;
            default:
                return null;
        }
    };

    return (
        <div className="min-h-screen">
            <header className="bg-white shadow-sm">
                <div className="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8">
                    <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                        <SparkleIcon className="text-indigo-600"/> AI Resume Maker
                    </h1>
                </div>
            </header>
            <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    <div className="flex flex-col gap-8">
                       <StepIndicator currentStep={currentStep} />
                       <div className="p-8 bg-gray-50 rounded-lg shadow-inner min-h-[400px]">
                            {renderCurrentStep()}
                       </div>
                       <div className="flex justify-between mt-4">
                           <button onClick={prevStep} disabled={currentStep === Step.PersonalInfo} className="px-6 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50">
                                Previous
                           </button>
                           <button onClick={nextStep} disabled={currentStep === Step.Summary} className="px-6 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50">
                                Next
                           </button>
                       </div>
                    </div>
                    <div className="sticky top-6 h-[calc(100vh-100px)] overflow-y-auto">
                        <ResumePreview data={resumeData} />
                    </div>
                </div>
            </main>
        </div>
    );
}
