import React, { useEffect } from 'react';
import { motion } from 'motion/react';

interface SplashScreenProps {
  onComplete: () => void;
}

export default function SplashScreen({ onComplete }: SplashScreenProps) {
  useEffect(() => {
    // Disable scrolling when the splash screen is active
    document.body.style.overflow = 'hidden';
    
    // Auto complete the splash screen after the main animations play
    const timer = setTimeout(() => {
      onComplete();
    }, 1400); //snappy transition complete after 1.4s

    return () => {
      // Re-enable scrolling on cleanup
      document.body.style.overflow = '';
    };
  }, [onComplete]);

  return (
    <motion.div
      id="splash-screen-container"
      initial={{ opacity: 1 }}
      exit={{ 
        opacity: 0,
        filter: 'blur(8px)',
        scale: 1.01,
        transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] } 
      }}
      className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-[#050816] w-screen h-screen overflow-hidden select-none"
    >
      {/* Premium ambient backdrop glow orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Soft cyan center-top glow */}
        <div className="absolute top-[30%] left-[50%] -translate-x-[50%] -translate-y-[50%] w-[350px] sm:w-[500px] h-[350px] sm:h-[500px] rounded-full bg-blue-500/10 dark:bg-blue-600/10 blur-[100px] sm:blur-[130px] opacity-70" />
        {/* Soft violet center-bottom glow */}
        <div className="absolute bottom-[20%] left-[50%] -translate-x-[50%] -translate-y-[50%] w-[250px] sm:w-[400px] h-[250px] sm:h-[400px] rounded-full bg-indigo-500/5 dark:bg-indigo-600/10 blur-[80px] sm:blur-[110px] opacity-50" />
        
        {/* Modern dark gradient background overlay */}
        <div className="absolute inset-0 bg-gradient-to-tr from-[#050816] via-[#090d22] to-[#0f172a] mix-blend-overlay" />
      </div>

      {/* Main Centered Content Wrapper */}
      <div className="relative z-10 flex flex-col items-center justify-center px-4 w-full text-center">
        
        {/* 1. Custom futuristic glowing "MS" logo */}
        <motion.div
          id="splash-logo-wrapper"
          initial={{ opacity: 0, scale: 0.85, filter: 'blur(5px)' }}
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          transition={{
            duration: 0.65,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="relative mb-6 w-24 h-24 sm:w-32 sm:h-32 flex items-center justify-center"
        >
          {/* Rotating soft glow disk behind the logo */}
          <div className="absolute inset-0 rounded-full bg-blue-500/10 blur-xl animate-pulse" />
          
          <svg 
            width="100%" 
            height="100%" 
            viewBox="0 0 100 100" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
            className="filter drop-shadow-[0_0_25px_rgba(59,130,246,0.55)]"
          >
            <defs>
              <linearGradient id="glowBlueWhiteGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="60%" stopColor="#60A5FA" />
                <stop offset="100%" stopColor="#2563EB" />
              </linearGradient>
              <linearGradient id="glowIceCyanGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#E0F2FE" />
                <stop offset="50%" stopColor="#38BDF8" />
                <stop offset="100%" stopColor="#0EA5E9" />
              </linearGradient>
              <radialGradient id="ringShadow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#1E40AF" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#050816" stopOpacity="0" />
              </radialGradient>
            </defs>
            
            {/* Elegant outer geometric bracket system - dual rotating rings */}
            <motion.circle 
              cx="50" 
              cy="50" 
              r="44" 
              stroke="url(#glowBlueWhiteGrad)" 
              strokeWidth="0.75" 
              strokeDasharray="12 6" 
              opacity="0.35"
              animate={{ rotate: 360 }}
              transition={{ duration: 15, ease: "linear", repeat: Infinity }}
              style={{ originX: "50px", originY: "50px" }}
            />
            <motion.circle 
              cx="50" 
              cy="50" 
              r="39" 
              stroke="url(#glowIceCyanGrad)" 
              strokeWidth="0.5" 
              strokeDasharray="6 4" 
              opacity="0.25"
              animate={{ rotate: -360 }}
              transition={{ duration: 10, ease: "linear", repeat: Infinity }}
              style={{ originX: "50px", originY: "50px" }}
            />
            
            {/* The structural M - Sleek clean geometric path on the left */}
            <motion.path 
              d="M24,64 L24,36 L36,49 L48,36 L48,64" 
              stroke="url(#glowBlueWhiteGrad)" 
              strokeWidth="5" 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.05 }}
            />
            
            {/* The structural S - Perfectly smooth geometric path on the right */}
            <motion.path 
              d="M74,38 C74,33 54,33 54,43 C54,49 74,51 74,57 C74,67 54,67 54,62" 
              stroke="url(#glowIceCyanGrad)" 
              strokeWidth="5" 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            />

            {/* Glowing terminal design points */}
            <circle cx="24" cy="64" r="1.5" fill="#FFFFFF" opacity="0.9" />
            <circle cx="74" cy="38" r="1.5" fill="#60A5FA" opacity="0.9" />
          </svg>
        </motion.div>

        {/* 2. Premium Uppercase Name with custom hi-tech graphics & staggered characters */}
        <div className="relative mt-2 px-12 py-5 overflow-visible flex flex-col items-center justify-center">
          
          {/* Futuristic HUD Corner Ticks Framing the Name Area */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.25, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 border border-blue-500/10 rounded-sm pointer-events-none"
          >
            {/* Corner Ticks */}
            <div className="absolute -top-[1.5px] -left-[1.5px] w-2.5 h-2.5 border-t-2 border-l-2 border-blue-400 shadow-[0_0_8px_rgba(96,165,250,0.5)]" />
            <div className="absolute -top-[1.5px] -right-[1.5px] w-2.5 h-2.5 border-t-2 border-r-2 border-blue-400 shadow-[0_0_8px_rgba(96,165,250,0.5)]" />
            <div className="absolute -bottom-[1.5px] -left-[1.5px] w-2.5 h-2.5 border-b-2 border-l-2 border-blue-400 shadow-[0_0_8px_rgba(96,165,250,0.5)]" />
            <div className="absolute -bottom-[1.5px] -right-[1.5px] w-2.5 h-2.5 border-b-2 border-r-2 border-blue-400 shadow-[0_0_8px_rgba(96,165,250,0.5)]" />
            
            {/* Subtle center marker axes */}
            <div className="absolute left-1/2 top-0 -translate-x-1/2 w-8 h-[1px] bg-blue-400/30" />
            <div className="absolute left-1/2 bottom-0 -translate-x-1/2 w-8 h-[1px] bg-blue-400/30" />
          </motion.div>

          {/* Glowing Backplate behind the text */}
          <div className="absolute inset-x-8 inset-y-2 bg-[#2563eb]/5 blur-md rounded-full pointer-events-none filter" />

          <h1
            id="splash-name-title"
            className="text-xl sm:text-3xl font-black font-display tracking-[0.25em] sm:tracking-[0.35em] select-none uppercase font-sans flex flex-wrap justify-center gap-x-4 gap-y-1 relative z-10"
          >
            {/* Word 1: MARUTHI */}
            <span className="flex overflow-hidden">
              {"MARUTHI".split("").map((char, index) => (
                <motion.span
                  key={index}
                  initial={{ y: "110%", opacity: 0, filter: 'blur(3px)' }}
                  animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
                  transition={{
                    delay: 0.1 + index * 0.025,
                    duration: 0.45,
                    ease: [0.16, 1, 0.3, 1]
                  }}
                  className="inline-block bg-gradient-to-b from-white via-slate-100 to-blue-200 bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(255,255,255,0.15)]"
                >
                  {char}
                </motion.span>
              ))}
            </span>

            {/* Word 2: SANNAPANENI */}
            <span className="flex overflow-hidden">
              {"SANNAPANENI".split("").map((char, index) => (
                <motion.span
                  key={index}
                  initial={{ y: "110%", opacity: 0, filter: 'blur(3px)' }}
                  animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
                  transition={{
                    delay: 0.3 + index * 0.02,
                    duration: 0.45,
                    ease: [0.16, 1, 0.3, 1]
                  }}
                  className="inline-block bg-gradient-to-b from-white via-blue-100 to-blue-300 bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(59,130,246,0.2)]"
                >
                  {char}
                </motion.span>
              ))}
            </span>
          </h1>
          
          {/* Subtle elegant horizontal line under the name inside the micro frame */}
          <motion.div 
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 0.6 }}
            transition={{ delay: 0.55, duration: 0.4 }}
            className="w-16 h-[1px] bg-gradient-to-r from-transparent via-blue-400 to-transparent mt-2"
          />

          {/* Supplementary role indicator */}
          <motion.p
            id="splash-subtitle"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 0.8, scale: 1 }}
            transition={{ delay: 0.65, duration: 0.4 }}
            className="text-[10px] sm:text-xs tracking-[0.3em] text-blue-300 uppercase mt-2.5 font-mono font-medium drop-shadow-[0_0_8px_rgba(147,197,253,0.3)]"
          >
            Data Analyst & Scientist
          </motion.p>
        </div>

        {/* 3. Thin glowing expanding lines underneath the name */}
        <div className="mt-8 w-44 sm:w-64 h-[1px] bg-slate-900 relative overflow-hidden flex justify-center">
          <motion.div
            id="splash-glowing-line"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{
              delay: 0.5,
              duration: 0.6,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-400 to-transparent shadow-[0_0_10px_rgba(59,130,246,0.9)] origin-center w-full h-full"
          />
        </div>
      </div>
    </motion.div>
  );
}
