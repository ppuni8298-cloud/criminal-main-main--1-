import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, Lock, Cpu, ArrowRight, Zap, Fingerprint } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { toast } from 'sonner';
import { motion } from 'framer-motion';

const LoginPage = () => {
  const [password, setPassword] = useState('');
  const [isSyncing, setIsSyncing] = useState(false);
  const { login } = useAppContext();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSyncing(true);

    // Simulate "Neural Link" establishment
    await new Promise(resolve => setTimeout(resolve, 2000));

    if (login(password)) {
      toast.success('Access Granted', {
        description: 'Neural link established. Authenticated as Field Admin.'
      });
      navigate('/app');
    } else {
      toast.error('Access Denied', {
        description: 'Invalid decryption key. Unauthorized access attempt logged.'
      });
      setIsSyncing(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#020617] text-white flex items-center justify-center p-6 relative overflow-hidden selection:bg-amber-500/30 font-['Inter']">
      {/* Dynamic Grid Background */}
      <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-blue-600/10 blur-[150px] rounded-full animate-pulse" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-amber-600/10 blur-[150px] rounded-full animate-pulse" style={{ animationDelay: '2s' }} />

      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-lg z-10"
      >
        <div className="text-center mb-12">
           <motion.div 
             initial={{ scale: 0.8 }}
             animate={{ scale: 1 }}
             className="inline-flex p-5 bg-gradient-to-br from-amber-400 to-amber-600 rounded-[32px] shadow-2xl shadow-amber-500/20 mb-8"
           >
              <Shield size={48} className="text-black" />
           </motion.div>
           <h1 className="text-5xl font-black font-['Orbitron'] tracking-tighter mb-4">TERMINAL LOGIN</h1>
           <p className="text-slate-500 font-medium uppercase tracking-[0.3em] text-[10px]">Secure Gateway • Sentinel Grid v4.0.2</p>
        </div>

        <div className="bg-white/5 backdrop-blur-3xl border border-white/10 p-10 md:p-12 rounded-[48px] shadow-2xl relative group">
           <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent pointer-events-none rounded-[48px]" />
           
           <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
              <div className="space-y-6">
                 <div className="relative group">
                    <Lock className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-amber-500 transition-colors" size={20} />
                    <input 
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Access Token / Neural Key"
                      className="w-full bg-white/[0.03] border border-white/10 rounded-[28px] pl-16 pr-6 py-6 text-sm font-black tracking-widest focus:outline-none focus:border-amber-500/50 focus:bg-white/[0.05] transition-all placeholder:text-slate-600"
                      required
                      disabled={isSyncing}
                    />
                 </div>
              </div>

              <div className="flex items-center gap-4 text-[9px] font-black text-slate-500 uppercase tracking-widest px-2">
                 <Fingerprint size={14} className="text-amber-500" />
                 <span>Biometric Bypass Required for Level 5</span>
              </div>

              <button 
                type="submit" 
                disabled={isSyncing}
                className="w-full py-6 bg-white text-black rounded-[28px] font-black uppercase tracking-[0.3em] text-[11px] shadow-2xl shadow-white/5 hover:bg-amber-400 hover:shadow-amber-500/20 transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 overflow-hidden"
              >
                {isSyncing ? (
                  <>
                    <Cpu className="animate-spin" size={18} />
                    Establishing Neural Link...
                  </>
                ) : (
                  <>
                    Authorize Connection <ArrowRight size={18} />
                  </>
                )}
              </button>

              <div className="text-center">
                 <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest">
                    Access Key Hint: <span className="text-amber-500/50">admin123</span>
                 </p>
              </div>
           </form>
           
           <div className="mt-10 flex items-center justify-between text-[9px] font-black text-slate-600 uppercase tracking-widest border-t border-white/5 pt-10">
              <div className="flex items-center gap-2">
                 <Zap size={14} className="text-amber-500" />
                 Grid Status: Stable
              </div>
              <div className="text-slate-400 underline cursor-pointer hover:text-white transition-colors">Emergency Offline Mode</div>
           </div>
        </div>

        <p className="text-center mt-12 text-slate-600 text-[10px] font-bold uppercase tracking-[0.4em] px-10 leading-relaxed italic">
           All activities within this terminal are encrypted and logged for auditing purposes. 
           Unauthorised access attempts will trigger local node suspension.
        </p>
      </motion.div>
    </div>
  );
};

export default LoginPage;
