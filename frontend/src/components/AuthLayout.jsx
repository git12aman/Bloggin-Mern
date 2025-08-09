import React from "react";

export default function AuthLayout({ children }) {
  return (
    <div className="relative min-h-screen flex items-center justify-center bg-gradient-to-tr from-[#7f41f7] via-[#a855f7] to-[#5414b5] px-2 overflow-hidden">
      {/* Mountains */}
      <svg
        className="absolute bottom-0 left-0 w-full"
        height="260"
        viewBox="0 0 1440 260"
        fill="none"
      >
        <path
          d="M0 220L320 180L520 210L740 150L980 220L1440 130V260H0V220Z"
          fill="#775AF3"
          fillOpacity="0.14"
        />
        <path
          d="M0 200L320 160L580 190L900 140L1140 210L1440 100V260H0V200Z"
          fill="#7047BF"
          fillOpacity="0.18"
        />
      </svg>
      {/* Stars */}
      <div className="absolute top-16 left-48 w-1 h-1 bg-white/80 rounded-full shadow-lg"></div>
      <div className="absolute top-8 left-96 w-0.5 h-6 bg-gradient-to-b from-white/90 to-transparent rotate-12"></div>
      <div className="absolute top-32 right-36 w-1 h-1 bg-white/70 rounded-full shadow-md"></div>
      <div className="absolute top-44 left-1/2 w-0.5 h-8 bg-gradient-to-b from-white/80 to-transparent rotate-12"></div>
      <div className="relative z-10 w-full flex justify-center items-center">
        {children}
      </div>
    </div>
  );
}
