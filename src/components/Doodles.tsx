import React from 'react';

// Hand-drawn arrow pointing from speech bubble to cards
export const CurlyArrow: React.FC<{ className?: string }> = ({ className }) => {
  return (
    <svg 
      className={className} 
      viewBox="0 0 100 60" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      <path 
        d="M10 10C25 8 50 15 65 30C75 40 78 52 68 53C58 54 52 42 62 34C70 28 85 38 90 45" 
        stroke="#4A3E3D" 
        strokeWidth="2.5" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
      />
      <path 
        d="M80 44L91 46L88 35" 
        stroke="#4A3E3D" 
        strokeWidth="2.5" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
      />
    </svg>
  );
};

// Hand-drawn highlight scribble line under headline
export const RoughUnderline: React.FC<{ className?: string }> = ({ className }) => {
  return (
    <svg 
      className={className} 
      viewBox="0 0 200 15" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
    >
      <path 
        d="M5 10C45 6.5 95 4 195 8C140 10 70 8 15 12" 
        stroke="#4A3E3D" 
        strokeWidth="3.5" 
        strokeLinecap="round" 
      />
    </svg>
  );
};

// Adhesive papery tape sticker
export const PaperTape: React.FC<{ className?: string }> = ({ className }) => {
  return (
    <div className={`relative ${className}`}>
      {/* Tape background */}
      <div 
        className="h-7 w-24 bg-[#ECE5DD]/70 border-x border-[#4A3E3D]/20 shadow-xs"
        style={{
          clipPath: 'polygon(0% 15%, 8% 0%, 15% 15%, 23% 0%, 30% 12%, 38% 0%, 45% 15%, 53% 0%, 60% 10%, 68% 0%, 75% 15%, 83% 0%, 90% 12%, 98% 0%, 100% 15%, 100% 85%, 92% 100%, 85% 85%, 77% 100%, 70% 88%, 62% 100%, 55% 85%, 47% 100%, 40% 88%, 32% 100%, 25% 85%, 17% 100%, 10% 88%, 0% 100%)',
          backdropFilter: 'blur(1px)'
        }}
      />
    </div>
  );
};

// Sparkles doodle
export const SparklesDoodle: React.FC<{ className?: string }> = ({ className }) => {
  return (
    <svg 
      className={className} 
      viewBox="0 0 40 40" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      <path 
        d="M20 5C20 13 27 20 35 20C27 20 20 27 20 35C20 27 13 20 5 20C13 20 20 13 20 5Z" 
        fill="#FFE066" 
        stroke="#4A3E3D" 
        strokeWidth="2" 
        strokeLinejoin="round" 
      />
      <circle cx="8" cy="8" r="2" fill="#4A3E3D" />
      <circle cx="32" cy="32" r="1.5" fill="#4A3E3D" />
    </svg>
  );
};

// Handdrawn little stars
export const MiniStar: React.FC<{ className?: string; color?: string }> = ({ className, color = '#F59E0B' }) => {
  return (
    <svg 
      className={className} 
      viewBox="0 0 24 24" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      <path 
        d="M12 2L14.5 9H22L16 13L18.5 20L12 16L5.5 20L8 13L2 9H9.5L12 2Z" 
        fill={color} 
        stroke="#4A3E3D" 
        strokeWidth="1.5" 
        strokeLinejoin="round" 
      />
    </svg>
  );
};

// Handrawn cute face sticker
export const SmileyDoodle: React.FC<{ className?: string }> = ({ className }) => {
  return (
    <svg 
      className={className} 
      viewBox="0 0 50 50" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="25" cy="25" r="21" stroke="#4A3E3D" strokeWidth="2.5" fill="#FFEAA7" />
      {/* Eyes */}
      <circle cx="18" cy="20" r="3" fill="#4A3E3D" />
      <circle cx="32" cy="20" r="3" fill="#4A3E3D" />
      {/* Smile path */}
      <path 
        d="M16 28C16 28 21 35 25 35C29 35 34 28 34 28" 
        stroke="#4A3E3D" 
        strokeWidth="2.5" 
        strokeLinecap="round" 
      />
      {/* Rosy cheeks */}
      <circle cx="12" cy="26" r="2.5" fill="#FF7675" opacity="0.6" />
      <circle cx="38" cy="26" r="2.5" fill="#FF7675" opacity="0.6" />
    </svg>
  );
};

// Handwired arrow pointing down-right
export const SmallDownArrow: React.FC<{ className?: string }> = ({ className }) => {
  return (
    <svg 
      className={className} 
      viewBox="0 0 50 50" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      <path 
        d="M15 15C20 20 30 30 35 35" 
        stroke="#4A3E3D" 
        strokeWidth="3.5" 
        strokeLinecap="round" 
      />
      <path 
        d="M23 35L36 36L35 23" 
        stroke="#4A3E3D" 
        strokeWidth="3.5" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
      />
    </svg>
  );
};
