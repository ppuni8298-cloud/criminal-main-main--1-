import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { 
  UserPlus, 
  Search, 
  Filter, 
  ShieldAlert, 
  ShieldCheck, 
  X, 
  Fingerprint,
  Download,
  Database
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';

const SubjectDatabase = () => {
  const { people, setPeople, setSelectedSubject } = useAppContext();
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [formData, setFormData] = useState({ name: '', age: '', gender: 'Male', history: '', image: '' });

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    const newPerson = {
      id: `P-00${people.length + 1}`,
      name: formData.name,
      age: parseInt(formData.age) || 30,
      gender: formData.gender.toLowerCase() as 'male' | 'female',
      image: formData.image.trim() !== '' ? formData.image : `https://images.pexels.com/photos/${Math.floor(Math.random() * 2000000)}/pexels-photo-${Math.floor(Math.random() * 2000000)}.jpeg?auto=compress&cs=tinysrgb&w=300`,
      criminalHistory: formData.history ? formData.history.split(',').map(s => s.trim()) : [],
    };
    
    setPeople(prev => [...prev, newPerson]);
    setShowRegisterModal(false);
    setFormData({ name: '', age: '', gender: 'Male', history: '', image: '' });
    toast.success('Subject registered successfully. Sentinel nodes updated globally.');
  };

  const handleExport = (name: string) => {
    toast.promise(new Promise((resolve) => setTimeout(resolve, 2000)), {
      loading: `Generating forensic report for ${name}...`,
      success: `Report for ${name} exported as encrypted PDF.`,
      error: 'Export failed.',
    });
  };

  return (
    <div className="flex-1 overflow-y-auto p-6 md:p-10 space-y-12 custom-scrollbar bg-slate-50/50 font-['Inter']">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Database size={14} className="text-slate-400" />
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Identity Governance Node</span>
          </div>
          <h1 className="text-4xl font-black font-['Orbitron'] text-slate-900 tracking-tighter uppercase leading-none">Subjects</h1>
          <p className="text-slate-500 text-sm font-medium mt-2">Core repository for multi-biometric signatures and criminal heuristics.</p>
        </div>
        <div className="flex gap-4">
          <button 
            onClick={() => toast.info('Accessing archives... Synchronizing node metadata.')}
            className="flex items-center justify-center gap-3 bg-white border border-slate-200 text-slate-600 px-8 py-4 rounded-[20px] font-black text-xs transition-all shadow-sm active:scale-95 uppercase tracking-widest"
          >
            <Download size={18} />
            Global Export
          </button>
          <button 
            onClick={() => setShowRegisterModal(true)}
            className="flex items-center justify-center gap-3 bg-slate-900 hover:bg-slate-800 text-white px-8 py-4 rounded-[20px] font-black text-xs transition-all shadow-2xl shadow-slate-900/20 active:scale-95 uppercase tracking-widest"
          >
            <UserPlus size={18} />
            Register Identity
          </button>
        </div>
      </header>

      {/* Most Wanted Ticker */}
      <div className="bg-rose-600 py-4 overflow-hidden flex whitespace-nowrap shadow-2xl shadow-rose-600/10 rounded-[28px] relative">
        <div className="absolute inset-0 bg-white/5 pointer-events-none" />
        <div className="flex animate-[ticker_40s_linear_infinite] gap-16">
          {[1,2,3].map(i => (
            <div key={i} className="flex items-center gap-12">
              <span className="text-white font-black text-[10px] tracking-[0.3em] uppercase flex items-center gap-3">
                <div className="w-2.5 h-2.5 bg-white rounded-full animate-pulse shadow-[0_0_12px_#fff]" />
                BOLO ALERT — HIGH PRIORITY
              </span>
              <span className="text-rose-100 font-mono text-sm font-black tracking-tight uppercase">Vikram Singh spotted near Rail Bhawan — Zone 7 — ARMED & DANGEROUS</span>
              <span className="text-white font-black text-[10px] tracking-[0.3em] uppercase flex items-center gap-3">
                <div className="w-2.5 h-2.5 bg-white rounded-full animate-pulse" />
                ACTIVE RE-ID SUCCESSFUL
              </span>
              <span className="text-rose-100 font-mono text-sm font-black tracking-tight uppercase">P-004: Rajesh Kumar — Fraud Archive Scan</span>
            </div>
          ))}
        </div>
      </div>

      {/* Advanced Filter Bar */}
      <div className="bg-white border border-slate-200 rounded-[32px] p-8 flex flex-col lg:flex-row gap-8 shadow-sm">
        <div className="relative flex-1 group">
          <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-slate-900 transition-colors" size={22} />
          <input 
            type="text" 
            placeholder="Search by biometric signature, gait pattern, or case indices..." 
            className="w-full bg-slate-50 border border-slate-100 rounded-2xl pl-16 pr-6 py-5 text-sm font-bold text-slate-900 focus:outline-none focus:border-slate-400 focus:bg-white transition-all placeholder:text-slate-400"
          />
        </div>
        <div className="flex flex-wrap gap-4">
          <button className="flex items-center gap-3 bg-white border border-slate-200 px-8 py-5 rounded-[22px] text-xs font-black text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-all active:scale-95 shadow-sm uppercase tracking-[0.15em]">
            <Filter size={18} />
            Architect Filters
          </button>
          <div className="flex bg-slate-100 p-2 rounded-[22px] border border-slate-200">
             <button className="px-6 py-3 bg-white shadow-xl rounded-xl text-[10px] font-black text-slate-900 uppercase tracking-widest">Grid System</button>
             <button className="px-6 py-3 text-[10px] font-black text-slate-400 uppercase tracking-widest hover:text-slate-700 transition-colors">Forensic List</button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10 perspective-2000">
        {people.map((person) => (
          <motion.div 
            key={person.id} 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ 
              y: -15, 
              rotateY: 12, 
              rotateX: 5,
              scale: 1.05,
              transition: { duration: 0.4, ease: 'easeOut' } 
            }}
            className="bg-white border border-slate-200 rounded-[48px] overflow-hidden group hover:border-slate-500 hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.2)] transition-all duration-700 flex flex-col relative transform-gpu shadow-xl"
          >
            <div className="h-72 relative overflow-hidden">
              <img src={person.image} alt={person.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
              
              <div className="absolute top-6 right-6">
                 {person.criminalHistory.length > 0 ? (
                    <div className="bg-rose-600 text-white text-[9px] font-black px-5 py-2.5 rounded-full shadow-2xl shadow-rose-600/40 flex items-center gap-3 uppercase tracking-widest backdrop-blur-md border border-white/20">
                      <ShieldAlert size={14} className="animate-pulse" />
                      Priority-1
                    </div>
                 ) : (
                    <div className="bg-emerald-600 text-white text-[9px] font-black px-5 py-2.5 rounded-full shadow-2xl shadow-emerald-600/40 flex items-center gap-3 uppercase tracking-widest backdrop-blur-md border border-white/20">
                      <ShieldCheck size={14} />
                      Verified
                    </div>
                 )}
              </div>

              <div className="absolute bottom-6 left-8 text-white">
                 <h3 className="font-black text-3xl tracking-tighter leading-none mb-1.5">{person.name}</h3>
                 <p className="text-[10px] font-black font-mono tracking-widest uppercase opacity-60">SENTINEL-ID: SEC-{person.id.slice(0, 8)}</p>
              </div>
            </div>

            <div className="p-10 flex-1 flex flex-col">
              <div className="grid grid-cols-2 gap-8 mb-8">
                <div className="space-y-1.5">
                   <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Core Bio</p>
                   <p className="text-sm font-black text-slate-800 tracking-tight">{person.age}y / {person.gender}</p>
                </div>
                <div className="space-y-1.5">
                   <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Grid Scan</p>
                   <p className="text-sm font-black text-emerald-600 tracking-tight">Active Trace</p>
                </div>
              </div>

              <div className="space-y-6 flex-1">
                <div>
                  <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-4">Conflict Registry</p>
                  <div className="flex flex-wrap gap-2">
                    {person.criminalHistory.length > 0 ? (
                      person.criminalHistory.slice(0, 3).map((h, i) => (
                        <span key={i} className="bg-slate-50 text-slate-900 text-[9px] font-black px-4 py-2 rounded-xl border border-slate-100 shadow-sm uppercase tracking-tight">
                          {h}
                        </span>
                      ))
                    ) : (
                      <span className="text-[10px] text-slate-400 font-bold uppercase italic tracking-widest">Forensic Background Clear</span>
                    )}
                    {person.criminalHistory.length > 3 && (
                       <span className="bg-slate-50 text-slate-400 text-[9px] font-black px-4 py-2 rounded-xl border border-slate-100 shadow-sm uppercase tracking-tight">
                        +{person.criminalHistory.length - 3} More
                       </span>
                    )}
                  </div>
                </div>

                <div className="p-5 bg-slate-50 rounded-[28px] border border-slate-100 flex items-center justify-between">
                   <div className="flex items-center gap-4">
                      <div className="p-2.5 bg-white rounded-xl border border-slate-200 text-slate-400">
                         <Fingerprint size={18} />
                      </div>
                      <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Neural Match</span>
                   </div>
                   <span className="text-[11px] font-black text-emerald-600 font-mono">99.2%</span>
                </div>
              </div>

              <div className="mt-10 flex gap-4">
                <button 
                  onClick={() => setSelectedSubject(person)}
                  className="flex-1 py-5 bg-slate-900 border border-slate-900 hover:bg-slate-800 text-white rounded-[24px] text-[10px] font-black uppercase tracking-[0.2em] transition-all active:scale-95 shadow-2xl shadow-slate-900/20"
                >
                  Deep Analysis
                </button>
                <button 
                  onClick={() => handleExport(person.name)}
                  className="p-5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-400 hover:text-slate-900 rounded-[24px] transition-all shadow-sm active:scale-95"
                >
                  <Download size={20} />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Register Modal */}
      <AnimatePresence>
      {showRegisterModal && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm"
        >
          <motion.div 
            initial={{ scale: 0.9, y: 30 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 30 }}
            className="bg-white rounded-[48px] w-full max-w-lg shadow-[0_40px_100px_rgba(0,0,0,0.5)] overflow-hidden border border-slate-200"
          >
            <div className="p-10 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <h3 className="font-['Orbitron'] font-black text-slate-900 uppercase tracking-[0.2em] text-sm">Target Identity Setup</h3>
              <button onClick={() => setShowRegisterModal(false)} className="p-3 hover:bg-slate-200 rounded-full transition-all">
                <X size={24} />
              </button>
            </div>
            <form onSubmit={handleRegister} className="p-12 space-y-10">
                <div className="space-y-6">
                  <div>
                    <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-3">Full Legal Name</label>
                    <input 
                      type="text" 
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-slate-900/5 transition-all" 
                      placeholder="e.g. John Doe"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-3">Age</label>
                      <input 
                        type="number" 
                        required
                        value={formData.age}
                        onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 text-sm font-bold focus:outline-none transition-all" 
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-3">Gender</label>
                      <select 
                        value={formData.gender}
                        onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 text-sm font-bold focus:outline-none transition-all"
                      >
                        <option>Male</option>
                        <option>Female</option>
                        <option>Other</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-3">Known Criminal History (Comma separated)</label>
                    <textarea 
                      value={formData.history}
                      onChange={(e) => setFormData({ ...formData, history: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 text-sm font-bold focus:outline-none h-24 resize-none transition-all" 
                      placeholder="Armed Robbery, Espionage..."
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-3">Upload Photo (Image URL)</label>
                    <input 
                      type="url" 
                      value={formData.image}
                      onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-slate-900/5 transition-all" 
                      placeholder="Optional Custom Photo URL (e.g. https://...)"
                    />
                  </div>
                </div>
              <button type="submit" className="w-full py-6 bg-slate-900 text-white rounded-[28px] font-black uppercase tracking-[0.4em] text-[10px] shadow-[0_20px_40px_-10px_rgba(0,0,0,0.3)] active:scale-95 transition-all">
                Synchronize Node Indices
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
      </AnimatePresence>
    </div>
  );
};

export default SubjectDatabase;
