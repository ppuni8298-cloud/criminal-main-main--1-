import React from 'react';
import { ShieldCheck, ShieldAlert, Cpu, Network, Lock, Zap, Activity, Bug, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import { useAppContext } from '../context/AppContext';

const IoTSecurity = () => {
  const { isLockdown, setIsLockdown, isAdmin } = useAppContext();
  const [isScanning, setIsScanning] = React.useState(false);
  const [scanProgress, setScanProgress] = React.useState(0);

  const handleLockdown = () => {
    if (!isAdmin) {
      toast.error('Access Denied', {
        description: 'Multi-sig authorization required. Contact Root Admin.'
      });
      return;
    }
    const newState = !isLockdown;
    setIsLockdown(newState);
    if (newState) {
      toast.error('G-LOCKDOWN ACTIVATED', {
        description: 'All field terminals entering secure read-only mode.',
      });
    } else {
      toast.success('Lockdown Terminated', {
        description: 'Normal operational privileges restored.'
      });
    }
  };

  const handleMeshScan = () => {
    if (isScanning) return;
    setIsScanning(true);
    setScanProgress(0);
    
    toast.info('Starting Smart Mesh Scan...', {
      description: 'Mapping all connected sentinel nodes across the global grid.'
    });

    const interval = setInterval(() => {
      setScanProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsScanning(false);
          toast.success('Mesh Scan Complete', {
            description: '160 nodes verified. Zero vulnerabilities identified.'
          });
          return 100;
        }
        return prev + 2;
      });
    }, 100);
  };

  const securityMetrics = [
    { label: 'Network Firewall', status: isLockdown ? 'LOCKED' : 'ACTIVE', icon: ShieldCheck, color: isLockdown ? 'text-rose-600' : 'text-emerald-600', bg: isLockdown ? 'bg-rose-50' : 'bg-emerald-50', detail: 'Packet Inspection: Enabled' },
    { label: 'Encryption', status: 'AES-256', icon: Lock, color: 'text-blue-600', bg: 'bg-blue-50', detail: 'RSA-4096 Keys Active' },
    { label: 'AI Model Integrity', status: '99.98%', icon: Cpu, color: 'text-purple-600', bg: 'bg-purple-50', detail: 'Zero tampering detected' },
    { label: 'Threat Shield', status: isScanning ? 'SCANNING...' : 'STANDBY', icon: Zap, color: 'text-amber-600', bg: 'bg-amber-50', detail: isScanning ? `${scanProgress}% Complete` : 'Last attempt: 4h ago' },
  ];

  const systemLogs = [
    { time: '14:22:05', event: 'New device "CAM-05" attempted connection', status: 'BLOCKED', detail: 'Invalid Handshake' },
    { time: '14:20:12', event: 'Database backup synchronized', status: 'SUCCESS', detail: 'Encrypted: RSA-4096' },
    { time: '14:15:44', event: 'Anomaly detected in Node-12', status: 'INVESTIGATING', detail: 'Traffic spike +200%' },
    { time: '14:02:11', event: 'Sentinel AI Core updated', status: 'SUCCESS', detail: 'Version 2.4.1-stable' },
    { time: '13:55:30', event: 'Unauthorized access attempt - HQ Entrance', status: 'DENIED', detail: 'IP: 192.168.1.105' },
  ];

  return (
    <div className={`flex-1 overflow-y-auto p-6 md:p-10 space-y-10 custom-scrollbar transition-all duration-700 relative ${isLockdown ? 'bg-rose-950/20' : 'bg-slate-50/50'}`}>
      {/* Cybersecurity Matrix Overlay */}
      <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_95%,rgba(0,0,0,0.1)_95%),linear-gradient(transparent_95%,rgba(0,0,0,0.1)_95%)] bg-[length:50px_50px]" />
        <motion.div 
          animate={{ y: [0, -100] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-x-0 h-1 bg-blue-500/20 blur-xl"
        />
      </div>

      <header className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 relative z-10">
        <div>
          <div className="flex items-center gap-3 mb-3">
            <div className={`p-2 rounded-lg ${isLockdown ? 'bg-rose-600 shadow-[0_0_15px_rgba(225,29,72,0.4)]' : 'bg-slate-900 shadow-xl'} text-white`}>
               <Lock size={16} className={isLockdown ? 'animate-pulse' : ''} />
            </div>
            <span className={`text-[10px] font-black uppercase tracking-[0.4em] ${isLockdown ? 'text-rose-600' : 'text-slate-400'}`}>
               {isLockdown ? 'G-LOCKDOWN PROTOCOL ENGAGED' : 'Autonomous Grid Defense'}
            </span>
          </div>
          <h1 className="text-5xl font-black font-['Orbitron'] text-slate-900 tracking-tighter uppercase leading-none">Security Node</h1>
          <p className="text-slate-500 text-sm font-medium mt-3 max-w-xl">Real-time heuristic analysis and hardware-level mitigation for the distributed sentinel mesh.</p>
        </div>
        
        <div className="flex flex-wrap items-center gap-6">
           {/* 3D Security Score Card */}
           <motion.div 
             whileHover={{ rotateY: 15, rotateX: -5, scale: 1.02 }}
             className="flex items-center gap-6 px-10 py-6 bg-white border border-slate-200 rounded-[32px] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.1)] perspective-1000 transform-gpu transition-all"
           >
             <div className="flex flex-col items-end">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Grid Health</span>
                <span className="text-3xl font-black text-slate-900 font-['Orbitron'] tracking-tighter">99.2<span className="text-blue-600 text-sm">%</span></span>
             </div>
             <div className="w-14 h-14 rounded-2xl bg-slate-950 flex items-center justify-center text-blue-400 border border-white/10 shadow-inner group">
                <ShieldCheck size={28} className="group-hover:scale-110 transition-transform" />
             </div>
          </motion.div>

          <div className={`flex items-center gap-4 px-8 py-5 rounded-[28px] border shadow-xl transition-all duration-500 ${isLockdown ? 'bg-rose-600 text-white border-rose-500 shadow-rose-600/30' : 'bg-emerald-600 text-white border-emerald-500 shadow-emerald-600/20'}`}>
             <div className={`w-2.5 h-2.5 rounded-full bg-white shadow-[0_0_10px_white] ${isLockdown ? 'animate-pulse' : ''}`} />
             <span className="text-[10px] font-black uppercase tracking-[0.3em]">{isLockdown ? 'GRID ISOLATED' : 'LINK STABLE'}</span>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10 perspective-1000">
        {securityMetrics.map((metric, i) => (
          <motion.div 
            key={i} 
            whileHover={{ y: -10, rotateY: 10, rotateX: 5 }}
            className="bg-white border border-slate-200 p-8 rounded-[32px] flex flex-col gap-6 shadow-[0_15px_40px_-10px_rgba(0,0,0,0.05)] hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.15)] transition-all group relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-4 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity">
               <metric.icon size={80} />
            </div>
            <div className={`${metric.color} ${metric.bg} p-5 rounded-2xl w-max group-hover:scale-110 transition-transform shadow-sm`}>
              <metric.icon size={30} />
            </div>
            <div>
              <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] mb-2">{metric.label}</p>
              <h3 className="text-2xl font-black text-slate-900 tracking-tight">{metric.status}</h3>
              <div className="flex items-center gap-2 mt-3">
                 <div className={`w-1.5 h-1.5 rounded-full ${metric.color.replace('text', 'bg')} animate-pulse`} />
                 <p className="text-[10px] text-slate-500 font-bold uppercase tracking-tight">{metric.detail}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
            <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/30">
              <h3 className="font-['Orbitron'] text-xs font-bold tracking-[0.2em] flex items-center gap-3 text-slate-900 uppercase">
                <Activity size={18} className="text-slate-400" />
                Threat Mitigation Logs
              </h3>
              <button className="text-[10px] font-bold text-blue-600 hover:text-blue-700 bg-blue-50 px-3 py-1.5 rounded-lg border border-blue-100 transition-all uppercase tracking-widest">Generate Report</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-white border-b border-slate-50">
                  <tr>
                    <th className="px-8 py-5 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Timestamp</th>
                    <th className="px-8 py-5 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Event Description</th>
                    <th className="px-8 py-5 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Status</th>
                    <th className="px-8 py-5 text-[10px] font-bold text-slate-400 uppercase tracking-widest">ActionTaken</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {systemLogs.map((log, i) => (
                    <tr key={i} className="hover:bg-slate-50/50 transition-colors group">
                      <td className="px-8 py-5 text-xs font-bold font-mono text-slate-400 group-hover:text-slate-600 transition-colors uppercase tracking-tight">{log.time}</td>
                      <td className="px-8 py-5 text-sm font-bold text-slate-800">{log.event}</td>
                      <td className="px-8 py-5">
                        <span className={`text-[10px] font-bold px-3 py-1 rounded-lg border uppercase tracking-widest shadow-sm ${
                          log.status === 'SUCCESS' ? 'bg-emerald-50 border-emerald-100 text-emerald-600' :
                          log.status === 'BLOCKED' ? 'bg-amber-50 border-amber-100 text-amber-600' :
                          'bg-blue-50 border-blue-100 text-blue-600'
                        }`}>
                          {log.status}
                        </span>
                      </td>
                      <td className="px-8 py-5 text-[10px] font-bold text-slate-500 uppercase tracking-tight">{log.detail}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Neural Engine Card */}
          <div className="bg-white border border-slate-200 rounded-3xl p-8 relative overflow-hidden group shadow-sm hover:shadow-md transition-all">
             <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-slate-50 rounded-full blur-3xl opacity-50 transition-all duration-1000 group-hover:scale-110" />
             
             <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
               <div className="flex-1">
                 <div className="flex items-center gap-3 mb-4">
                    <div className="p-3 bg-slate-900 text-white rounded-xl shadow-lg">
                       <Cpu size={24} />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 font-['Orbitron'] tracking-tight">AI THREAT DETECTION CORE</h3>
                 </div>
                 <p className="text-sm text-slate-500 font-medium leading-relaxed max-w-lg italic">"The sentinel node engine is currently executing high-precision heuristic scans across the distributed IoT mesh to preemptively identify zero-day vulnerabilities."</p>
                 <div className="flex items-center gap-10 mt-8">
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Grid Fidelity</p>
                      <p className="text-3xl font-bold text-slate-900 tracking-tighter">99.92%</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Network Load</p>
                      <p className="text-3xl font-bold text-blue-600 tracking-tighter">Minimal</p>
                    </div>
                 </div>
               </div>
               <div className="hidden md:block">
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                    className="relative"
                  >
                    <Network size={160} className="text-slate-100" strokeWidth={0.5} />
                    <div className="absolute inset-0 flex items-center justify-center">
                       <Activity size={48} className="text-slate-900 opacity-20" />
                    </div>
                  </motion.div>
               </div>
             </div>
          </div>
        </div>

        <div className="space-y-8 pb-10">
          <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm">
             <h3 className="font-['Orbitron'] text-xs font-bold tracking-[0.2em] text-slate-900 mb-8 uppercase flex items-center justify-between">
               Hardware Integrity
               <ArrowUpRight size={16} className="text-slate-400" />
             </h3>
             <div className="space-y-6">
               {[
                 { label: 'CPU Cluster Load', value: 24, color: 'bg-blue-600 shadow-lg shadow-blue-500/20' },
                 { label: 'Neural Memory', value: 42, color: 'bg-emerald-600 shadow-lg shadow-emerald-500/20' },
                 { label: 'Data Registry', value: 68, color: 'bg-purple-600 shadow-lg shadow-purple-500/20' },
                 { label: 'Encryption Latency', value: 12, color: 'bg-amber-500 shadow-lg shadow-amber-500/20' },
               ].map((item, i) => (
                 <div key={i}>
                   <div className="flex justify-between text-[10px] font-bold mb-3">
                     <span className="text-slate-500 uppercase tracking-tight">{item.label}</span>
                     <span className="text-slate-900 font-mono">{item.value}%</span>
                   </div>
                   <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden border border-slate-50 shadow-inner">
                     <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${item.value}%` }}
                        transition={{ duration: 1.5, delay: i * 0.1 }}
                        className={`h-full rounded-full ${item.color}`}
                      />
                   </div>
                 </div>
               ))}
             </div>
          </div>

          <div className={`rounded-3xl p-8 shadow-xl transition-all duration-500 ${isLockdown ? 'bg-rose-600 shadow-rose-600/40' : 'bg-rose-50 border border-rose-100 shadow-rose-500/5'}`}>
            <div className={`flex items-center gap-4 mb-4 ${isLockdown ? 'text-white' : 'text-rose-600'}`}>
              <div className="p-3 bg-white rounded-xl shadow-sm border border-rose-100 text-rose-600">
                {isLockdown ? <ShieldCheck size={24} /> : <ShieldAlert size={24} />}
              </div>
              <h3 className="font-bold text-sm uppercase font-['Orbitron'] tracking-wider">{isLockdown ? 'Lockdown Active' : 'Critical Lockdown'}</h3>
            </div>
            <p className={`text-xs font-medium leading-relaxed mb-6 ${isLockdown ? 'text-rose-100' : 'text-slate-500'}`}>
               {isLockdown ? 'All system nodes are currently in isolation. Secure bridge is providing limited field visibility.' : 'Immediately sever all external network connections and initiate local air-gap protocols.'}
            </p>
            <button 
               onClick={handleLockdown}
               className={`w-full py-4 rounded-xl font-bold text-[10px] tracking-[0.2em] transition-all shadow-xl active:scale-95 uppercase ${isLockdown ? 'bg-white text-rose-600 shadow-white/20' : 'bg-rose-600 hover:bg-rose-700 text-white shadow-rose-600/20'}`}
            >
              {isLockdown ? 'Deactivate Lockdown' : 'Initiate Lockdown'}
            </button>
          </div>

          <div className="bg-slate-900 rounded-3xl p-8 shadow-2xl relative overflow-hidden group">
            {isScanning && (
               <motion.div 
                 initial={{ y: '-100%' }}
                 animate={{ y: '100%' }}
                 transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                 className="absolute inset-x-0 h-1 bg-amber-500/50 blur-[2px] z-20"
               />
            )}
            <div className="absolute top-0 right-0 p-8 opacity-10">
               <Bug size={64} className="text-white" />
            </div>
            <div className="flex items-center gap-4 text-amber-500 mb-4">
               <div className="p-3 bg-white/5 rounded-xl border border-white/10">
                 <Bug size={24} />
               </div>
               <h3 className="font-bold text-sm uppercase font-['Orbitron'] tracking-wider">Pen-Test Protocol</h3>
            </div>
            <p className="text-xs text-slate-400 font-medium leading-relaxed mb-6">Run scheduled high-precision scans across the IoT mesh nodes to identify potential exploit vectors.</p>
            <div className="relative">
               {isScanning && (
                  <div className="mb-4">
                     <div className="flex justify-between text-[8px] font-black text-amber-500 uppercase tracking-widest mb-1">
                        <span>Scanning Mesh Nodes...</span>
                        <span>{scanProgress}%</span>
                     </div>
                     <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                        <motion.div className="h-full bg-amber-500" style={{ width: `${scanProgress}%` }} />
                     </div>
                  </div>
               )}
               <button 
                  onClick={handleMeshScan}
                  disabled={isScanning}
                  className={`w-full py-4 rounded-xl font-bold text-[10px] tracking-[0.2em] transition-all active:scale-95 uppercase ${isScanning ? 'bg-slate-800 text-slate-500 cursor-not-allowed' : 'bg-amber-500 hover:bg-amber-400 text-slate-900 shadow-xl shadow-amber-500/20'}`}
               >
                 {isScanning ? 'Scanning...' : 'Start Mesh Scan'}
               </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IoTSecurity;
