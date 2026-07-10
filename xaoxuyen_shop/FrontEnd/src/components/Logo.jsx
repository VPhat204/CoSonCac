import React from 'react';

export default function Logo({ className = "h-12 w-auto" }) {
  return (
    <div className={`flex items-center ${className}`}>
      <svg
        viewBox="0 0 100 100"
        className="h-full w-auto fill-none stroke-current"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Outer Ring - Dong Son Bronze Drum Motif */}
        <circle cx="50" cy="50" r="45" strokeWidth="3" className="stroke-primary" />
        <circle cx="50" cy="50" r="40" strokeWidth="1" strokeDasharray="3 3" className="stroke-secondary" />
        
        {/* Outer geometric rays */}
        <path
          d="M 50 5 L 50 10 M 50 90 L 50 95 M 5 50 L 10 50 M 90 50 L 95 50 M 18 18 L 22 22 M 78 78 L 82 82 M 18 82 L 22 78 M 78 18 L 82 22"
          strokeWidth="1.5"
          className="stroke-primary"
        />

        {/* Traditional Lotus Flower */}
        <path
          d="M 50 30 C 44 45 42 65 50 75 C 58 65 56 45 50 30 Z"
          fill="currentColor"
          className="text-secondary fill-secondary"
        />
        <path
          d="M 50 45 C 32 50 30 70 47 75 C 40 68 42 55 50 50"
          fill="currentColor"
          className="text-primary fill-primary"
          strokeWidth="1"
          stroke="currentColor"
        />
        <path
          d="M 50 45 C 68 50 70 70 53 75 C 60 68 58 55 50 50"
          fill="currentColor"
          className="text-primary fill-primary"
          strokeWidth="1"
          stroke="currentColor"
        />
        
        {/* Needle and golden thread curve */}
        <path
          d="M 25 70 Q 50 90 75 70 Q 85 60 85 45 C 85 30 65 20 45 25 Q 35 28 32 35"
          strokeWidth="2"
          className="stroke-secondary"
        />
        {/* The needle */}
        <path
          d="M 28 32 L 35 38"
          strokeWidth="2.5"
          className="stroke-primary"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
