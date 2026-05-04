import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { 
  X, 
  Rotate3d, 
  TrendingUp, 
  Car, 
  MapPin, 
  Download, 
  Share2, 
  Trash2, 
  ExternalLink,
  Users,
  ShieldAlert,
  Database,
  Maximize2,
  Phone,
  MessageSquare,
  Globe
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';
import { Person } from '../types';

interface SubjectProfileModalProps {
  person: Person;
  onClose: () => void;
}

const SubjectProfileModal: React.FC<SubjectProfileModalProps> = ({ person, onClose }) => {
  const [viewMode, setViewMode] = useState<'DETAILS' | '3D_AVATAR' | 'TRACKING' | 'ADMIN'>('DETAILS');
  const { isAdmin } = useAppContext();

  const handleExport = () => {
    toast.promise(new Promise((resolve) => setTimeout(resolve, 2000)), {
      loading: `Generating forensic report for ${person.name}...`,
      success: `Report for ${person.name} exported as encrypted PDF.`,
      error: 'Export failed.',
    });
  };

  return (
    <div 
      className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-slate-950/95 backdrop-blur-2xl overflow-y-auto custom-scrollbar cursor-pointer"
      onClick={onClose}
    >
      <motion.div 
        initial={{ scale: 0.9, opacity: 0, rotateX: 20 }}
        animate={{ scale: 1, opacity: 1, rotateX: 0 }}
        exit={{ scale: 0.9, opacity: 0, rotateX: -20 }}
        transition={{ type: 'spring', damping: 20, stiffness: 100 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-[48px] w-full max-w-6xl shadow-[0_40px_120px_-20px_rgba(0,0,0,1)] overflow-hidden border border-slate-200 relative my-10 cursor-default flex flex-col h-[90vh] max-h-[800px]"
      >
        {/* Fixed Close Button at Top Right */}
        <button 
          onClick={onClose} 
          className="absolute top-10 right-10 z-[100] p-4 bg-slate-900 text-white rounded-full transition-all active:scale-90 shadow-2xl hover:bg-slate-800"
        >
          <X size={24} strokeWidth={3} />
        </button>

        <div className="flex flex-col lg:flex-row h-full overflow-hidden">
          {/* Left Column: Media & Visual Analysis */}
          <div className="lg:w-1/2 bg-slate-950 relative min-h-[400px] lg:h-full overflow-hidden">
             <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20" />
             
             {viewMode === 'DETAILS' && (
               <motion.div 
                 initial={{ opacity: 0, scale: 1.1 }}
                 animate={{ opacity: 1, scale: 1 }}
                 className="w-full h-full"
               >
                 <img 
                    src={person.image} 
                    className="w-full h-full object-contain grayscale-[0.2]" 
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40" />
               </motion.div>
             )}

             {viewMode === '3D_AVATAR' && (
               <div className="w-full h-full flex flex-col items-center justify-center relative overflow-hidden">
                  <div className="relative z-10 text-center">
                     <motion.div 
                       animate={{ rotateY: 360 }}
                       transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
                       className="w-72 h-72 border border-emerald-500/20 rounded-full flex items-center justify-center relative"
                     >
                        <div className="absolute inset-0 border-t-2 border-emerald-500/60 rounded-full animate-spin" />
                        <Users size={140} className="text-emerald-500 opacity-60" />
                        
                        {/* Biometric points */}
                        <div className="absolute top-1/4 left-1/4 w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping" />
                        <div className="absolute bottom-1/3 right-1/4 w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping" style={{ animationDelay: '0.5s' }} />
                     </motion.div>
                     <div className="mt-10 space-y-3">
                       <p className="text-emerald-500 font-black font-['Orbitron'] tracking-[0.3em] uppercase text-sm">3D VIRTUAL PERP WALK</p>
                       <p className="text-slate-500 text-[10px] font-bold uppercase tracking-[0.2em]">Neural Synthesis Grid Hash: 0x82...1A</p>
                     </div>
                  </div>
                  <div className="absolute top-10 right-10 flex flex-col gap-2 text-white/40 font-mono text-[8px] tracking-widest leading-relaxed">
                     <p>P-CLOUD_SYNC: SUCCESS</p>
                     <p>GAIT_METRIC: {(0.95 + (parseInt(person.id.slice(-2), 16) || 0) % 5 * 0.01).toFixed(3)}</p>
                     <p>POSE_STABILITY: 100%</p>
                  </div>
               </div>
             )}

             {viewMode === 'TRACKING' && (
               <div className="w-full h-full p-12 flex flex-col">
                  <div className="flex-1 border border-white/5 rounded-[32px] p-8 relative bg-black/20 backdrop-blur-sm">
                     <div className="flex items-center gap-3 mb-10">
                        <div className="w-2.5 h-2.5 bg-amber-500 rounded-full animate-ping" />
                        <span className="text-[10px] font-black text-amber-500 uppercase tracking-[0.3em]">Identity Continuity Active</span>
                     </div>
                     
                     <div className="space-y-10">
                        {[
                          { cam: 'SENTINEL-04', time: '14:22', loc: 'Airport South Exit', node: 'ASN-28' },
                          { cam: 'SENTINEL-12', time: '14:45', loc: 'Central Metro Corridor', node: 'ASN-11' },
                          { cam: 'SENTINEL-01', time: '15:12', loc: 'Zone 7 Grid Alpha', node: 'ASN-04' },
                        ].map((node, i) => (
                          <div key={i} className="flex gap-8 relative">
                             {i < 2 && <div className="absolute left-3 top-10 w-[1px] h-12 bg-white/10" />}
                             <div className="w-6 h-6 rounded-full bg-slate-800 border border-white/10 flex items-center justify-center shrink-0 shadow-lg">
                                <div className="w-2 h-2 bg-white rounded-full" />
                             </div>
                             <div className="flex-1">
                                <div className="flex items-center justify-between text-[10px] font-black text-white uppercase tracking-[0.2em] mb-2">
                                   <span>{node.cam} <span className="text-white/20 ml-2">[{node.node}]</span></span>
                                   <span className="text-slate-500">{node.time}</span>
                                </div>
                                <p className="text-xs font-bold text-slate-400 font-mono">{node.loc}</p>
                             </div>
                          </div>
                        ))}
                     </div>
                  </div>
                  <div className="mt-8 p-5 bg-amber-500/10 border border-amber-500/20 rounded-2xl flex items-center gap-4">
                     <TrendingUp className="text-amber-500" size={20} />
                     <div>
                        <p className="text-[10px] font-black text-amber-500 uppercase tracking-widest">Trajectory Projection</p>
                        <p className="text-xs font-bold text-slate-300">Expected presence in <span className="text-white">North-East Grid</span> within 12 mins.</p>
                     </div>
                  </div>
               </div>
             )}
             
             {/* Navigation inside Modal */}
             <div className="absolute top-10 left-10 flex flex-wrap gap-4 text-white z-50">
                <button onClick={() => setViewMode('DETAILS')} className={`px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest border transition-all active:scale-95 ${viewMode === 'DETAILS' ? 'bg-white text-slate-900 border-white shadow-xl' : 'bg-black/40 border-white/10 hover:bg-black/60'}`}>Photo Profile</button>
                <button onClick={() => setViewMode('3D_AVATAR')} className={`px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest border transition-all active:scale-95 ${viewMode === '3D_AVATAR' ? 'bg-white text-slate-900 border-white shadow-xl' : 'bg-black/40 border-white/10 hover:bg-black/60'}`}>
                  <div className="flex items-center gap-2"><Rotate3d size={14} /> 3D Avatar</div>
                </button>
                <button onClick={() => setViewMode('TRACKING')} className={`px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest border transition-all active:scale-95 ${viewMode === 'TRACKING' ? 'bg-white text-slate-900 border-white shadow-xl' : 'bg-black/40 border-white/10 hover:bg-black/60'}`}>
                  <div className="flex items-center gap-2"><MapPin size={14} /> Re-ID Continuity</div>
                </button>
                {isAdmin && (
                  <button onClick={() => setViewMode('ADMIN')} className={`px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest border transition-all active:scale-95 ${viewMode === 'ADMIN' ? 'bg-rose-600 text-white border-rose-600 shadow-xl shadow-rose-600/20' : 'bg-rose-950/40 border-rose-500/20 hover:bg-rose-900/60 text-rose-400'}`}>
                    <div className="flex items-center gap-2"><ShieldAlert size={14} /> Admin Node</div>
                  </button>
                )}
             </div>

             <div className="absolute bottom-10 right-10">
                <button onClick={() => toast.info('Expanding visualization...') } className="p-4 bg-white/5 hover:bg-white text-white/60 hover:text-black rounded-2xl backdrop-blur-md transition-all border border-white/10 group">
                   <Maximize2 size={24} className="group-active:scale-90 transition-transform" />
                </button>
             </div>
          </div>

          {/* Right Column: Forensic Hub */}
          <div className="lg:w-1/2 p-14 lg:p-20 overflow-y-auto custom-scrollbar flex flex-col h-full bg-white">
            <div className="flex items-start justify-between mb-12">
               <div className="flex items-center gap-8">
                  <div className="relative">
                    <div className="w-24 h-24 rounded-2xl overflow-hidden border-2 border-slate-900 shadow-xl group cursor-pointer relative">
                       <img src={person.image} className="w-full h-full object-cover" alt={person.name} />
                       <div className="absolute inset-0 bg-amber-500/10 mix-blend-overlay" />
                    </div>
                    <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-slate-900 rounded-lg flex items-center justify-center border border-white/20 shadow-lg">
                       <ShieldAlert size={14} className="text-amber-500" />
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                       <div className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-[0.2em] ${person.criminalHistory.length > 0 ? 'bg-rose-600 text-white' : 'bg-emerald-600 text-white'}`}>
                          {person.criminalHistory.length > 0 ? 'CRIMINAL ARCHIVE' : 'VERIFIED CIVILIAN'}
                       </div>
                       <span className="text-[10px] font-bold text-slate-300 font-mono">HASH: {Math.random().toString(16).slice(2, 10).toUpperCase()}</span>
                    </div>
                    <h2 className="text-5xl font-black text-slate-900 tracking-tighter leading-none mb-3">{person.name}</h2>
                    <div className="flex items-center gap-6">
                       <p className="text-[10px] font-black font-mono text-slate-400 tracking-[0.3em] uppercase">CITIZEN_ID: {person.id}</p>
                       <div className="w-1.5 h-1.5 bg-slate-200 rounded-full" />
                       <p className="text-[10px] font-black text-slate-400 tracking-[0.3em] uppercase">{person.age} / {person.gender}</p>
                    </div>
                  </div>
               </div>
            </div>

            <div className="grid grid-cols-2 gap-8 mb-12">
               <div className="p-8 bg-slate-50 border border-slate-100 rounded-[40px]">
                  <div className="flex items-center gap-4 text-rose-600 mb-2">
                    <ShieldAlert size={20} />
                    <span className="text-[10px] font-black uppercase tracking-widest">Threat Heuristic</span>
                  </div>
                  <p className="text-4xl font-black text-slate-900 tracking-tighter">{person.criminalHistory.length > 0 ? 'LEVEL 4' : 'LEVEL 0'}</p>
                  <p className="text-[9px] font-bold text-slate-400 uppercase mt-2">Active interception enabled</p>
               </div>
               <div className="p-8 bg-slate-50 border border-slate-100 rounded-[40px]">
                  <div className="flex items-center gap-4 text-emerald-600 mb-2 font-black">
                    <Globe size={20} />
                    <span className="text-[10px] font-black uppercase tracking-widest">Global ID Sync</span>
                  </div>
                  <p className="text-4xl font-black text-slate-900 tracking-tighter">SUCCESS</p>
                  <p className="text-[9px] font-bold text-slate-400 uppercase mt-2">Match Confidence: 99.82%</p>
               </div>
            </div>

             <div className="space-y-12 flex-1 relative">
               <AnimatePresence mode="wait">
                 {viewMode !== 'ADMIN' ? (
                   <motion.div
                     key="general"
                     initial={{ opacity: 0, x: 20 }}
                     animate={{ opacity: 1, x: 0 }}
                     exit={{ opacity: 0, x: -20 }}
                     className="space-y-12 pb-20"
                   >
                     {/* Person-Vehicle Audit */}
                     <div className="bg-slate-950 p-10 rounded-[48px] text-white relative overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.3)] group/card hover:shadow-[0_40px_80px_rgba(0,0,0,0.5)] transition-all duration-500">
                        <div className="absolute top-0 right-0 w-40 h-full bg-amber-500/5 blur-[50px] pointer-events-none group-hover/card:bg-amber-500/10 transition-colors" />
                        <div className="relative z-10">
                           <div className="flex items-center gap-4 mb-8">
                              <Car className="text-amber-500" size={28} />
                              <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-amber-500">Person–Vehicle Association</h4>
                           </div>
                           <div className="flex items-center gap-10">
                              <div className="w-24 h-24 bg-white/5 rounded-3xl border border-white/10 flex items-center justify-center group hover:bg-white/10 transition-all cursor-crosshair shadow-inner">
                                 <Car size={40} className="text-slate-500 group-hover:text-amber-500 transition-colors" />
                              </div>
                              <div className="flex-1">
                                 <p className="text-xl font-bold mb-2 tracking-tight">SUV Fortuner — Polar White</p>
                                 <div className="flex items-center gap-4">
                                    <span className="text-xs font-bold font-mono text-slate-400">PLATE: DL 8C AK 1204</span>
                                    <div className="w-1.5 h-1.5 bg-rose-500 rounded-full animate-pulse" />
                                    <span className="text-[9px] font-black text-rose-500 uppercase tracking-widest">Flagged: Stolen</span>
                                 </div>
                                 <p className="text-[10px] text-slate-500 mt-6 leading-relaxed font-bold uppercase tracking-tight opacity-70">
                                    Sentinel Archive: Correlation identified at 14:35 via ASN-11. Sub-millimeter tracking links the gait profile to this vehicle's entry point.
                                 </p>
                              </div>
                           </div>
                        </div>
                     </div>

                     {/* Digital Footprint / Contacts */}
                     <div className="grid grid-cols-2 gap-6">
                        <div className="p-6 border border-slate-100 rounded-3xl flex items-center gap-5 hover:bg-slate-50 transition-all hover:shadow-lg shadow-sm">
                           <div className="p-3 bg-slate-900 text-white rounded-2xl shadow-xl"><Phone size={18} /></div>
                           <div>
                              <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Contact Trace</p>
                              <p className="text-sm font-bold text-slate-900">+91 98xx-xxx-210</p>
                           </div>
                        </div>
                        <div className="p-6 border border-slate-100 rounded-3xl flex items-center gap-5 hover:bg-slate-50 transition-all hover:shadow-lg shadow-sm">
                           <div className="p-3 bg-slate-900 text-white rounded-2xl shadow-xl"><MessageSquare size={18} /></div>
                           <div>
                              <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Network Link</p>
                              <p className="text-sm font-bold text-slate-900">Encrypted Bridge</p>
                           </div>
                        </div>
                     </div>

                     {/* Record Table */}
                     <div>
                        <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-8 flex items-center gap-3">
                           <Database className="text-slate-300" size={18} />
                           Forensic History Ledger
                        </h4>
                        <div className="space-y-4">
                          {person.criminalHistory.length > 0 ? (
                             person.criminalHistory.map((h, i) => (
                               <div key={i} className="group p-6 bg-white border border-slate-100 rounded-3xl hover:border-slate-900 transition-all flex items-center justify-between shadow-sm hover:shadow-xl">
                                  <div className="flex items-center gap-5">
                                     <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 group-hover:bg-slate-900 group-hover:text-white transition-all shadow-inner">
                                        <ExternalLink size={20} />
                                     </div>
                                     <div>
                                        <p className="text-sm font-black text-slate-900 uppercase tracking-tight">{h}</p>
                                        <p className="text-[10px] font-bold text-slate-400 uppercase">Archived via Node {person.id.slice(0, 4)} — {new Date().toLocaleDateString()}</p>
                                     </div>
                                  </div>
                                  <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                     <button className="p-2.5 text-slate-400 hover:text-slate-900 transition-colors"><Share2 size={16} /></button>
                                     <button className="p-2.5 text-slate-400 hover:text-rose-600 transition-colors"><Trash2 size={16} /></button>
                                  </div>
                               </div>
                             ))
                          ) : (
                            <div className="p-16 border-2 border-dashed border-slate-100 rounded-[40px] text-center bg-slate-50/50">
                               <div className="bg-emerald-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 border border-emerald-100 shadow-inner">
                                  <ShieldAlert size={24} className="text-emerald-500" />
                               </div>
                               <p className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">Zero historical violations detected.</p>
                            </div>
                          )}
                        </div>
                     </div>
                   </motion.div>
                 ) : (
                   <motion.div
                     key="admin"
                     initial={{ opacity: 0, scale: 0.9, rotateY: 30 }}
                     animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                     exit={{ opacity: 0, scale: 0.9, rotateY: -30 }}
                     transition={{ type: 'spring', damping: 20 }}
                     className="space-y-10 py-10"
                   >
                     <div className="p-12 bg-rose-50 border border-rose-100 rounded-[56px] shadow-[0_40px_100px_-20px_rgba(225,29,72,0.15)]">
                        <div className="flex items-center gap-6 text-rose-600 mb-10">
                           <div className="p-4 bg-white rounded-3xl shadow-xl border border-rose-100">
                             <ShieldAlert size={40} />
                           </div>
                           <div>
                              <h4 className="text-3xl font-black uppercase tracking-tighter text-slate-900 leading-none">Root Operations</h4>
                              <p className="text-[10px] font-bold text-rose-500 uppercase tracking-[0.3em] mt-2">Administrative Override Mode Active</p>
                           </div>
                        </div>
                        
                        <div className="grid grid-cols-1 gap-6">
                           <button onClick={handleExport} className="w-full py-8 bg-slate-900 hover:bg-slate-800 text-white rounded-[32px] font-black uppercase tracking-[0.2em] text-[10px] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.5)] active:scale-95 flex items-center justify-center gap-4 transition-all">
                              <Download size={22} />
                              Generate Primary forensic report
                           </button>
                           
                           <div className="grid grid-cols-2 gap-6">
                              <button onClick={() => toast.warning('Target priority escalation sent to Field Units.')} className="py-8 bg-white text-rose-600 border border-rose-200 hover:bg-rose-600 hover:text-white rounded-[32px] font-black uppercase tracking-[0.2em] text-[10px] transition-all active:scale-95 shadow-xl shadow-rose-600/5">
                                 Initialize BOLO
                              </button>
                              <button onClick={() => toast.error('Neural extraction sequence started.')} className="py-8 bg-white text-slate-900 border border-slate-200 hover:bg-slate-900 hover:text-white rounded-[32px] font-black uppercase tracking-[0.2em] text-[10px] transition-all active:scale-95 shadow-xl shadow-slate-900/5">
                                 Sync DNA Matrix
                              </button>
                           </div>
                        </div>
                     </div>

                     <div className="p-12 bg-slate-950 rounded-[56px] text-white shadow-2xl relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 blur-[80px] group-hover:bg-blue-600/20 transition-colors" />
                        <div className="relative z-10">
                           <div className="flex items-center gap-4 mb-10">
                              <Database className="text-blue-500" size={24} />
                              <h4 className="text-xs font-black uppercase tracking-widest text-blue-500">Blockchain Audit Ledger</h4>
                           </div>
                           <div className="space-y-6">
                              <div className="flex justify-between items-center text-[11px] font-mono border-b border-white/5 pb-6">
                                 <span className="text-slate-500">TX_HASH: 0x9f...a2</span>
                                 <span className="text-emerald-500 font-bold px-3 py-1 bg-emerald-500/10 rounded-lg">VERIFIED</span>
                              </div>
                              <div className="flex justify-between items-center text-[11px] font-mono border-b border-white/5 pb-6">
                                 <span className="text-slate-500">AUDIT_NODE: HQ-SENTINEL-01</span>
                                 <span className="text-blue-500 font-bold px-3 py-1 bg-blue-500/10 rounded-lg">LOGGED</span>
                              </div>
                           </div>
                        </div>
                     </div>
                   </motion.div>
                 )}
               </AnimatePresence>
             </div>
           </div>
         </div>
       </motion.div>
    </div>
  );
};

export default SubjectProfileModal;
