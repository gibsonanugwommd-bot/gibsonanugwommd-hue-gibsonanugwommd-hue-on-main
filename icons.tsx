import React from 'react';

interface IconProps {
  className?: string;
}

export const LogoIcon: React.FC<IconProps> = ({ className }) => (
    <svg className={className} width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect width="40" height="40" rx="8" fill="#1a3a6b"/>
        <text x="50%" y="50%" dominantBaseline="central" textAnchor="middle" fontFamily="serif" fontSize="20" fontWeight="bold" fill="#c09a58" dy=".1em">
            GP
        </text>
    </svg>
);


export const BrainIcon: React.FC<IconProps> = ({ className }) => (
  <svg aria-hidden="true" focusable="false" className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.9-3.35 2.5 2.5 0 0 1 3.12-3.45 2.5 2.5 0 0 1 3.8-2.58 2.5 2.5 0 0 1 4.1-2.22 2.5 2.5 0 0 1 3.83.33 2.5 2.5 0 0 1 .15 4.25 2.5 2.5 0 0 1-2.82 3.52 2.5 2.5 0 0 1-3.14-3.17 2.5 2.5 0 0 1-3.47-3.47 2.5 2.5 0 0 1-1.39-4.26"/>
    <path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.9-3.35 2.5 2.5 0 0 0-3.12-3.45 2.5 2.5 0 0 0-3.8-2.58 2.5 2.5 0 0 0-4.1-2.22 2.5 2.5 0 0 0-3.83.33 2.5 2.5 0 0 0-.15 4.25 2.5 2.5 0 0 0 2.82 3.52 2.5 2.5 0 0 0 3.14-3.17 2.5 2.5 0 0 0 3.47-3.47 2.5 2.5 0 0 0 1.39-4.26"/>
  </svg>
);

export const PillIcon: React.FC<IconProps> = ({ className }) => (
  <svg aria-hidden="true" focusable="false" className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z"/>
    <path d="m8.5 8.5 7 7"/>
  </svg>
);

export const PlusIcon: React.FC<IconProps> = ({ className }) => (
  <svg aria-hidden="true" focusable="false" className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19"></line>
    <line x1="5" y1="12" x2="19" y2="12"></line>
  </svg>
);

export const MinusIcon: React.FC<IconProps> = ({ className }) => (
    <svg aria-hidden="true" focusable="false" className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="5" y1="12" x2="19" y2="12"></line>
    </svg>
);

export const MinusCircleIcon: React.FC<IconProps> = ({ className }) => (
    <svg aria-hidden="true" focusable="false" className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"></circle>
        <line x1="8" y1="12" x2="16" y2="12"></line>
    </svg>
);

export const MicrophoneIcon: React.FC<IconProps> = ({ className }) => (
    <svg aria-hidden="true" focusable="false" className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path>
        <path d="M19 10v2a7 7 0 0 1-14 0v-2"></path>
        <line x1="12" y1="19" x2="12" y2="23"></line>
        <line x1="8" y1="23" x2="16" y2="23"></line>
    </svg>
);

export const ShieldIcon: React.FC<IconProps> = ({ className }) => (
    <svg aria-hidden="true" focusable="false" className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
    </svg>
);

export const SearchIcon: React.FC<IconProps> = ({ className }) => (
    <svg aria-hidden="true" focusable="false" className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8"/>
        <line x1="21" y1="21" x2="16.65" y2="16.65"/>
    </svg>
);

export const BriefcaseIcon: React.FC<IconProps> = ({ className }) => (
    <svg aria-hidden="true" focusable="false" className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
    </svg>
);

export const CompassIcon: React.FC<IconProps> = ({ className }) => (
    <svg aria-hidden="true" focusable="false" className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/>
        <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>
    </svg>
);

export const SunriseIcon: React.FC<IconProps> = ({ className }) => (
    <svg aria-hidden="true" focusable="false" className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 10V2M5 5l2 2m10 0l-2 2" />
        <path d="M2 18h20" />
        <path d="M22 10a10.3 10.3 0 0 1-20 0" />
    </svg>
);

