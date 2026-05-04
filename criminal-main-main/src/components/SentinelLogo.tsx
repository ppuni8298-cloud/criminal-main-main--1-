import React from 'react';
import { motion } from 'framer-motion';

interface SentinelLogoProps {
  size?: number;
  className?: string;
  glow?: boolean;
}

const SentinelLogo: React.FC<SentinelLogoProps> = ({ size = 40, className = '', glow = true }) => {
  return (
    <div className={`relative flex items-center justify-center ${className}`} style={{ width: size, height: size }}>
      {/* Intense Core Glow */}
      {glow && (
        <motion.div
          animate={{
            scale: [1, 1.4, 1],
            opacity: [0.3, 0.7, 0.3],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute inset-0 bg-amber-500/30 blur-2xl rounded-full"
        />
      )}

      {/* Rotating outer targeting rings behind SVG */}
      {glow && (
        <motion.div
           animate={{ rotate: 360 }}
           transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
           className="absolute inset-0 border border-amber-500/30 rounded-full"
           style={{ borderStyle: 'dashed', borderWidth: '2px' }}
        />
      )}
      {glow && (
        <motion.div
           animate={{ rotate: -360 }}
           transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
           className="absolute inset-[15%] border border-amber-500/20 rounded-full"
           style={{ borderStyle: 'dotted', borderWidth: '2px' }}
        />
      )}

      <svg
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10 w-full h-full drop-shadow-[0_0_8px_rgba(245,158,11,0.6)]"
      >
        {/* Outer Tech Ring */}
        <motion.circle
          cx="60" cy="60" r="54"
          stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 12"
          animate={{ rotate: -360 }}
          style={{ transformOrigin: "center" }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        />
        
        {/* Outer HUD brackets */}
        <motion.path
          d="M 30,15 A 54,54 0 0,1 90,15 M 105,30 A 54,54 0 0,1 105,90 M 90,105 A 54,54 0 0,1 30,105 M 15,90 A 54,54 0 0,1 15,30"
          stroke="currentColor" strokeWidth="3" strokeLinecap="round" opacity="0.8"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, ease: "easeInOut" }}
        />

        {/* Inner Shield / Hexagon Frame */}
        <motion.polygon
          points="60,18 96,38 96,82 60,102 24,82 24,38"
          stroke="currentColor" strokeWidth="2" opacity="0.6"
          strokeDasharray="6 6"
          animate={{ rotate: 360 }}
          style={{ transformOrigin: "center" }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        />

        {/* Central Eye Hexagon Solid Frame */}
        <polygon points="60,26 82,42 82,78 60,94 38,78 38,42" fill="currentColor" fillOpacity="0.05" stroke="currentColor" strokeWidth="1.5" />

        {/* Camera Lens Outer */}
        <circle cx="60" cy="60" r="22" stroke="currentColor" strokeWidth="2" opacity="0.9" />
        <circle cx="60" cy="60" r="18" stroke="currentColor" strokeWidth="1" opacity="0.5" strokeDasharray="2 2" />

        {/* Camera Lens Iris */}
        <motion.circle 
          cx="60" cy="60" r="12" 
          fill="currentColor" 
          animate={{ scale: [1, 1.25, 0.85, 1] }}
          style={{ transformOrigin: "center" }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        />
        <circle cx="60" cy="60" r="4" fill="#020617" />

        {/* Small Data Nodes outer */}
        <motion.circle cx="60" cy="8" r="3" fill="currentColor" animate={{ opacity: [1, 0, 1] }} transition={{ duration: 1.5, repeat: Infinity }} />
        <motion.circle cx="60" cy="112" r="3" fill="currentColor" animate={{ opacity: [1, 0, 1] }} transition={{ duration: 1.5, delay: 0.5, repeat: Infinity }} />
        <motion.circle cx="8" cy="60" r="3" fill="currentColor" animate={{ opacity: [1, 0, 1] }} transition={{ duration: 1.5, delay: 1, repeat: Infinity }} />
        <motion.circle cx="112" cy="60" r="3" fill="currentColor" animate={{ opacity: [1, 0, 1] }} transition={{ duration: 1.5, delay: 1.5, repeat: Infinity }} />

        {/* Radar Scanning Sweep Pie */}
        <motion.path
          d="M 60,60 L 105,60 A 45,45 0 0,0 60,15 Z"
          fill="currentColor" fillOpacity="0.15"
          style={{ transformOrigin: "center" }}
          animate={{ rotate: 360 }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
        />
        
        {/* Horizontal Laser Sweep Line */}
        <motion.rect
          x="15" y="60" width="90" height="1.5" fill="currentColor"
          animate={{ y: [22, 98, 22], opacity: [0, 0.8, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />
      </svg>
    </div>
  );
};

export default SentinelLogo;
