import { motion } from 'framer-motion';
import { Shield, Cpu, Zap, Radio } from 'lucide-react';
import { useState, useEffect } from 'react';

const SplashScreen = ({ onComplete }: { onComplete: () => void }) => {
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState('Initializing Neural Core...');

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 500);
          return 100;
        }
        return prev + 1;
      });
    }, 30);

    const statusUpdates = [
      { p: 10, text: 'Synchronizing Sentinel Nodes...' },
      { p: 30, text: 'Calibrating Biometric Heuristics...' },
      { p: 50, text: 'Establishing Encrypted Uplink...' },
      { p: 75, text: 'Booting Tactical Tracking Grid...' },
      { p: 90, text: 'Neural Interface Ready.' },
    ];

    statusUpdates.forEach(update => {
      if (progress >= update.p) setStatus(update.text);
    });

    return () => clearInterval(timer);
  }, [progress, onComplete]);

  return (
    <div className="fixed inset-0 z-[1000] bg-[#020617] flex items-center justify-center font-['Inter']">
      <div className="max-w-md w-full p-10 text-center space-y-12">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="relative inline-block"
        >
          <div className="w-24 h-24 bg-gradient-to-br from-amber-400 to-amber-600 rounded-[32px] flex items-center justify-center shadow-[0_0_50px_rgba(245,158,11,0.3)] relative z-10 transition-transform hover:scale-105">
            <Shield size={48} className="text-black" />
          </div>
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-[-20px] border border-amber-500/20 rounded-full border-dashed"
          />
        </motion.div>

        <div className="space-y-6">
          <div className="flex flex-col gap-2">
            <h1 className="text-3xl font-black font-['Orbitron'] text-white tracking-widest uppercase">Sentinel Grid</h1>
            <p className="text-[10px] font-black text-amber-500 uppercase tracking-[0.4em] mb-4">Autonomous Urban Protection</p>
          </div>

          <div className="space-y-3">
             <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-slate-500">
                <span className="flex items-center gap-2"><Cpu size={12} className="text-amber-500" /> {status}</span>
                <span className="text-white">{progress}%</span>
             </div>
             <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-amber-500 shadow-[0_0_10px_#f59e0b]"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                />
             </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
           {[Zap, Radio, Cpu].map((Icon, i) => (
             <div key={i} className="flex flex-col items-center gap-2 opacity-20">
                <Icon size={16} className="text-white" />
                <div className="w-8 h-0.5 bg-white/20 rounded-full" />
             </div>
           ))}
        </div>
      </div>
    </div>
  );
};

export default SplashScreen;
