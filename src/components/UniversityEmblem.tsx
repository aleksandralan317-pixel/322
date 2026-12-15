import React from 'react';

interface UniversityEmblemProps {
  className?: string;
}

export const UniversityEmblem: React.FC<UniversityEmblemProps> = ({ className = 'h-9 w-9' }) => {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M24 3L6 10V23C6 33.8 13.7 42.6 24 45C34.3 42.6 42 33.8 42 23V10L24 3Z"
        fill="#0B1F3A"
        stroke="#C89B3C"
        strokeWidth="2"
      />
      <path
        d="M24 8L12 13V15.5H36V13L24 8Z"
        fill="#C89B3C"
      />
      <path
        d="M15 18V30M21 18V30M27 18V30M33 18V30"
        stroke="#FFFFFF"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M12 32.5H36"
        stroke="#C89B3C"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M17 36.5C19.5 35.5 22 36 24 37.5C26 36 28.5 35.5 31 36.5"
        stroke="#FFFFFF"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
};
