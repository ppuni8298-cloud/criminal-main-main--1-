import StatsOverview from '../components/StatsOverview';
import LiveFeeds from '../components/LiveFeeds';
import AlertPanel from '../components/AlertPanel';
import CityMap from '../components/CityMap';
import DetectionTable from '../components/DetectionTable';
import { 
  Search, 
  Wifi, 
  Map as MapIcon, 
  Zap, 
  Car, 
  Video, 
  Crosshair,
  TrendingUp,
  History,
  Smartphone,
  ChevronRight,
  Filter,
  ShieldCheck
} from 'lucide-react';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

const Dashboard = () => {
  const [showTrafficLogs, setShowTrafficLogs] = useState(false);
  const [forensicSearchActive, setForensicSearchActive] = useState(false);
  const handleAction = (msg: string) => {
    toast.promise(new Promise((resolve) => setTimeout(resolve, 1500)), {
      loading: 'Initiating tactical deployment...',
      success: msg,
      error: 'Signal lost. Re-establishing connection.',
    });
  };

  return (
    <div className="flex-1 flex flex-col p-6 lg:p-10 overflow-y-auto custom-scrollbar space-y-8 bg-slate-50/50">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <div className="w-2 h-2 bg-rose-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(244,63,94,0.6)]" />
            <span className="text-[10px] font-black text-rose-600 uppercase tracking-[0.3em]">Sentinel Active: Sector 7-Delta</span>
          </div>
          <h1 className="text-4xl font-black font-['Orbitron'] text-slate-900 tracking-tighter uppercase leading-none">Command Pulse</h1>
          <p className="text-slate-500 text-sm font-medium mt-2">Strategic re-identification and autonomous criminal pattern analysis.</p>
        </div>
        
        <div className="flex flex-wrap items-center gap-6">
          {/* 3D Security Score Card */}
          <motion.div 
            whileHover={{ rotateY: 10, rotateX: -5 }}
            className="flex items-center gap-6 px-10 py-5 bg-white border border-slate-200 rounded-[32px] shadow-[0_20px_50px_-15px_rgba(0,0,0,0.1)] perspective-1000 transform-gpu transition-all"
          >
             <div className="flex flex-col">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-1">Grid Security Score</span>
                <div className="flex items-end gap-2">
                   <span className="text-4xl font-black text-slate-900 font-['Orbitron'] tracking-tighter">98.4<span className="text-emerald-500 text-sm italic">%</span></span>
                   <div className="flex gap-0.5 mb-2">
                      {[1,2,3].map(i => <div key={i} className="w-1.5 h-3 bg-emerald-500 rounded-full" />)}
                   </div>
                </div>
             </div>
             <div className="w-16 h-16 rounded-[22px] bg-slate-950 flex items-center justify-center text-emerald-400 border border-white/10 shadow-2xl relative overflow-hidden group">
                <div className="absolute inset-0 bg-emerald-500/10 animate-pulse" />
                <ShieldCheck size={32} className="relative z-10 group-hover:scale-125 transition-transform" />
             </div>
          </motion.div>

          <div className="hidden lg:flex items-center gap-6 px-8 py-4 bg-white border border-slate-200 rounded-[28px] shadow-sm">
             <div className="flex items-center gap-3">
                <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_8px_#10b981]" />
                <span className="text-[10px] uppercase font-black text-slate-700 tracking-widest">Neural Link: Stable</span>
             </div>
             <div className="w-px h-6 bg-slate-200" />
             <div className="flex items-center gap-3">
                <Wifi size={16} className="text-slate-400" />
                <span className="text-[10px] uppercase font-black text-slate-700 tracking-widest">Uptime: 99.9%</span>
             </div>
          </div>
          <button onClick={() => toast.info('Advanced search filters applied.')} className="p-4 bg-white border border-slate-200 rounded-2xl text-slate-400 hover:text-slate-900 hover:bg-slate-50 transition-all shadow-sm active:scale-90">
            <Search size={22} />
          </button>
        </div>
      </header>

      {/* BOLO Banner with CRT effect */}
      <motion.div 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-slate-950 p-0 rounded-[32px] shadow-2xl relative overflow-hidden group border border-slate-800"
      >
        <div className="absolute inset-0 bg-rose-600/5 blur-[60px] pointer-events-none" />
        <div className="flex flex-col md:flex-row h-full">
           {/* CRT Target Display */}
           <div className="w-full md:w-1/3 h-48 md:h-auto relative overflow-hidden bg-black border-r border-slate-800">
              <motion.div
                animate={{ 
                  opacity: [0.4, 0.7, 0.4],
                  filter: ["grayscale(1) contrast(1.2)", "grayscale(1) contrast(1.5)", "grayscale(1) contrast(1.2)"]
                }}
                transition={{ duration: 0.1, repeat: Infinity, repeatType: "mirror" }}
                className="w-full h-full"
              >
                <img 
                  src="https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=600" 
                  className="w-full h-full object-cover scale-110"
                  alt="Target"
                />
              </motion.div>
              <div className="absolute inset-0 crt-overlay opacity-40 pointer-events-none" />
              <div className="absolute inset-x-0 h-[2px] bg-rose-500/50 shadow-[0_0_15px_#f43f5e] z-10 animate-[scan_3s_linear_infinite]" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_rgba(0,0,0,0.4)_100%)]" />
              <div className="absolute top-4 left-4 flex gap-2">
                 <div className="w-2 h-2 bg-rose-500 rounded-full animate-pulse" />
                 <span className="text-[8px] font-black text-rose-500 uppercase tracking-widest">Target_ID: P-001</span>
              </div>
              <div className="absolute bottom-4 left-4 right-4">
                 <div className="h-0.5 bg-rose-500/20 w-full mb-2" />
                 <div className="flex justify-between text-[7px] font-mono text-rose-500/60 uppercase">
                    <span>Searching Grid...</span>
                    <span>Dist: 1.2km</span>
                 </div>
              </div>
           </div>
           
           <div className="flex-1 p-8 relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-6">
              <div className="bg-rose-600 p-4 rounded-full text-white shadow-xl shadow-rose-600/20 animate-pulse outline outline-4 outline-rose-600/20">
                 <Crosshair size={28} />
              </div>
              <div>
                <div className="flex items-center gap-3 mb-2">
                   <h4 className="text-xs font-black text-rose-500 uppercase tracking-[0.3em]">Priority Target Identified</h4>
                   <span className="bg-rose-600/20 text-rose-500 text-[8px] font-bold px-2 py-0.5 rounded border border-rose-500/20 uppercase tracking-widest">Critical Level 4</span>
                </div>
                <p className="text-2xl font-black text-white tracking-tighter uppercase font-['Orbitron']">Vikram Singh <span className="text-rose-600">— Rail Bhawan</span></p>
                <div className="flex items-center gap-3 mt-2">
                   <div className="w-40 h-1 bg-white/5 rounded-full overflow-hidden">
                      <motion.div initial={{ x: '-100%' }} animate={{ x: '100%' }} transition={{ duration: 2, repeat: Infinity, ease: 'linear' }} className="w-1/3 h-full bg-rose-600" />
                   </div>
                   <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">Active Triangulation...</span>
                </div>
              </div>
            </div>
            <div className="flex gap-4">
               <button onClick={() => handleAction('Dispatching Intercept Team "Alpha-6" to Sector 7.')} className="whitespace-nowrap bg-rose-600 hover:bg-rose-500 text-white px-8 py-5 rounded-2xl text-[10px] font-black transition-all shadow-2xl shadow-rose-600/30 active:scale-95 uppercase tracking-widest border border-rose-400/20">
                Deploy Intercept Team
              </button>
              <button className="p-5 bg-white/5 text-white/40 hover:text-white rounded-2xl border border-white/5 transition-all group">
                 <History size={20} className="group-active:rotate-[-45deg] transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </motion.div>

      <StatsOverview />

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
        <div className="xl:col-span-3 space-y-8">
          <div className="h-[600px]">
            <LiveFeeds />
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
             {/* Vehicle Behavior Analysis */}
             <div className="bg-white border border-slate-200 rounded-[32px] p-8 shadow-sm">
                <div className="flex items-center justify-between mb-8">
                   <div className="flex items-center gap-4">
                      <div className="p-3 bg-amber-50 text-amber-600 rounded-2xl">
                         <Car size={24} />
                      </div>
                      <h3 className="font-['Orbitron'] text-xs font-black tracking-widest text-slate-800 uppercase">Vehicle Intelligence</h3>
                   </div>
                   <span className="text-[10px] font-black text-amber-600 uppercase">3 Alerts</span>
                </div>
                
                <div className="space-y-4">
                   {[
                     { plate: 'DL 8C AK 1204', type: 'White SUV', behavior: 'Circling Block (3x)', risk: 'Elevated' },
                     { plate: 'MH 12 BN 4567', type: 'Black Sedan', behavior: 'Plate Swap Detected', risk: 'Critical' },
                   ].map((v, i) => (
                     <div key={i} className="p-5 bg-slate-50 border border-slate-100 rounded-2xl hover:border-amber-500 transition-all cursor-default group">
                        <div className="flex justify-between items-start mb-3">
                           <div>
                              <p className="text-sm font-black text-slate-900">{v.plate}</p>
                              <p className="text-[10px] font-bold text-slate-500 uppercase">{v.type}</p>
                           </div>
                           <span className={`text-[9px] font-black px-2 py-1 rounded-lg uppercase ${v.risk === 'Critical' ? 'bg-rose-100 text-rose-600' : 'bg-amber-100 text-amber-600'}`}>{v.risk}</span>
                        </div>
                        <p className="text-xs font-bold text-slate-600 flex items-center gap-2">
                           <TrendingUp size={14} className="text-amber-500" />
                           {v.behavior}
                        </p>
                     </div>
                   ))}
                </div>
                <button 
                  onClick={() => setShowTrafficLogs(true)}
                  className="w-full mt-6 py-4 border border-slate-100 hover:bg-slate-50 rounded-2xl text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-slate-900 transition-all"
                >
                  View All Traffic Logs
                </button>
             </div>

             {/* Event-Based Video Search */}
             <div className="bg-slate-900 rounded-[32px] p-8 shadow-2xl relative overflow-hidden group">
                <div className="relative z-10">
                   <div className="flex items-center gap-4 mb-8 text-white">
                      <div className="p-3 bg-white/10 rounded-2xl border border-white/10">
                         <History size={24} />
                      </div>
                      <h3 className="font-['Orbitron'] text-xs font-black tracking-widest uppercase">Forensic Video Search</h3>
                   </div>
                   
                   <div className="space-y-6">
                      <div className="p-4 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-between">
                         <div className="flex items-center gap-4">
                            <Video size={20} className="text-slate-500" />
                            <span className="text-xs font-bold text-slate-300">Target: Blue Jacket</span>
                         </div>
                         <ChevronRight size={16} className="text-slate-600" />
                      </div>
                      <div className="p-4 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-between">
                         <div className="flex items-center gap-4">
                            <MapIcon size={20} className="text-slate-500" />
                            <span className="text-xs font-bold text-slate-300">Zone: Sector 7 Exit</span>
                         </div>
                         <ChevronRight size={16} className="text-slate-600" />
                      </div>
                      <div className="p-4 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-between text-slate-500">
                         <div className="flex items-center gap-4">
                            <Filter size={20} />
                            <span className="text-xs font-bold transition-all">Add Query Parameter...</span>
                         </div>
                      </div>
                   </div>

                   <button 
                     onClick={() => setForensicSearchActive(true)}
                     className="w-full mt-8 py-5 bg-white text-slate-900 rounded-[22px] font-black uppercase tracking-[0.2em] text-xs shadow-xl active:scale-95 transition-all hover:bg-sky-50"
                   >
                     Execute Forensic Search
                   </button>
                </div>
                <div className="absolute -bottom-10 -right-10 opacity-5 group-hover:opacity-10 transition-opacity">
                   <Video size={160} className="text-white" />
                </div>
             </div>
          </div>

          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
            <DetectionTable />
          </div>
        </div>

        <div className="flex flex-col gap-8">
          <div className="h-[450px] bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden p-1 group">
             <div className="relative h-full">
                <CityMap />
                <div className="absolute top-6 left-6 z-20 flex gap-2">
                   <div className="bg-white/80 backdrop-blur-md px-3 py-1.5 rounded-lg border border-slate-200 shadow-xl pointer-events-none">
                      <span className="text-[9px] font-black text-slate-900 uppercase">Tactical Map</span>
                   </div>
                </div>
                <button 
                  onClick={() => toast.info('Map telemetry synchronized with global GPS.')}
                  className="absolute bottom-6 right-6 z-20 p-2.5 bg-white border border-slate-200 rounded-xl shadow-xl hover:bg-slate-50 transition-all text-slate-600"
                >
                   <MapIcon size={18} />
                </button>
             </div>
          </div>
          
          <div className="h-[600px]">
            <AlertPanel />
          </div>

          <div className="bg-slate-950 rounded-[40px] p-8 text-white space-y-8 relative overflow-hidden">
             <div className="flex items-center gap-4">
                <div className="p-3 bg-white/10 rounded-2xl border border-white/10">
                   <Zap className="text-amber-500" size={24} />
                </div>
                <div>
                   <h4 className="text-xs font-black uppercase tracking-[0.2em] text-white">System Status</h4>
                   <p className="text-[10px] text-slate-500 font-bold uppercase mt-0.5">Global Grid v4.0.2</p>
                </div>
             </div>

             <div className="space-y-4">
                {[
                  { label: 'Re-ID Precision', val: '99.2%', color: 'text-emerald-500' },
                  { label: 'Latency Node', val: '42ms', color: 'text-sky-500' },
                  { label: 'Storage Cluster', val: '86%', color: 'text-amber-500' },
                ].map((s, i) => (
                  <div key={i} className="flex justify-between items-center py-3 border-b border-white/5">
                     <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{s.label}</span>
                     <span className={`text-sm font-black ${s.color}`}>{s.val}</span>
                  </div>
                ))}
             </div>

             <div className="bg-white/5 border border-white/10 p-4 rounded-2xl flex items-center gap-4">
                <Smartphone size={20} className="text-slate-400" />
                <p className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter italic">Mobile bridge active for Field Officers.</p>
             </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {showTrafficLogs && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm" onClick={() => setShowTrafficLogs(false)}>
            <motion.div initial={{ scale: 0.9, y: 30 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 30 }} onClick={e => e.stopPropagation()} className="bg-white rounded-[48px] w-full max-w-3xl shadow-[0_40px_100px_rgba(0,0,0,0.5)] overflow-hidden border border-slate-200">
               <div className="p-10 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                  <h3 className="font-['Orbitron'] font-black text-slate-900 uppercase tracking-widest text-sm flex items-center gap-3"><Car className="text-amber-500" /> Full Traffic Analysis</h3>
               </div>
               <div className="p-10 h-96 overflow-y-auto custom-scrollbar space-y-4">
                  {[...Array(10)].map((_, i) => (
                     <div key={i} className="p-5 border border-slate-100 rounded-2xl flex items-center justify-between hover:bg-slate-50">
                        <div className="flex items-center gap-4">
                           <div className="p-3 bg-amber-50 text-amber-600 rounded-xl"><Car size={20} /></div>
                           <div>
                              <p className="font-bold text-slate-900">DL 8C AK 1204</p>
                              <p className="text-xs text-slate-500 uppercase">White SUV • Node-MUM-0{i+1}</p>
                           </div>
                        </div>
                        <span className="text-xs font-black text-emerald-500 bg-emerald-50 px-3 py-1 rounded-lg">VERIFIED</span>
                     </div>
                  ))}
               </div>
            </motion.div>
          </div>
        )}

        {forensicSearchActive && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm" onClick={() => setForensicSearchActive(false)}>
            <motion.div initial={{ scale: 0.9, y: 30 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 30 }} onClick={e => e.stopPropagation()} className="bg-slate-900 rounded-[48px] w-full max-w-4xl shadow-[0_40px_100px_rgba(0,0,0,0.5)] overflow-hidden border border-slate-800 text-white">
               <div className="p-10 border-b border-slate-800 flex items-center justify-between bg-black/20">
                  <h3 className="font-['Orbitron'] font-black text-blue-400 uppercase tracking-widest text-sm flex items-center gap-3"><Search /> Search Results</h3>
               </div>
               <div className="p-10 grid grid-cols-2 md:grid-cols-3 gap-6">
                  {[...Array(6)].map((_, i) => (
                     <div key={i} onClick={() => toast.success(`Viewing Archive Point ${i+1}. Footage loading...`)} className="group relative rounded-2xl overflow-hidden border border-slate-800 bg-black cursor-pointer">
                        <img src={`https://images.pexels.com/photos/${5473955 + i}/pexels-photo-${5473955 + i}.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=1`} alt="Result" className="w-full h-40 object-cover opacity-60 group-hover:opacity-100 transition-opacity" />
                        <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black to-transparent">
                           <p className="text-xs font-bold text-sky-400">Match {90 - i*2}%</p>
                           <p className="text-[10px] text-slate-400">Node {i+1} • 14:{12 + i}</p>
                        </div>
                     </div>
                  ))}
               </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Dashboard;
