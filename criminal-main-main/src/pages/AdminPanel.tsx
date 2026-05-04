import { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  Cpu, 
  Database, 
  Settings, 
  AlertTriangle, 
  Terminal,
  Activity,
  UserCheck,
  Server,
  Lock,
  Zap,
  RefreshCw,
  X,
  Radio,
  Power,
  Fingerprint,
  Smartphone,
  Globe
} from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'framer-motion';

const AdminPanel = () => {
  const { cameras, broadcastAlert, logout, isLockdown, setIsLockdown } = useAppContext();
  const [showConfig, setShowConfig] = useState(false);
  const [broadcastMessage, setBroadcastMessage] = useState('');
  const [activeTab, setActiveTab] = useState<'SYSTEM' | 'SECURITY' | 'USERS'>('SYSTEM');
  const [systemLoad, setSystemLoad] = useState(24);
  const [configOptions, setConfigOptions] = useState([
    { title: 'Neural Re-ID Engine', desc: 'Predictive identity continuity (CPU Heavy)', active: true },
    { title: 'Privacy Redaction', desc: 'Auto-masking of non-target faces', active: false },
    { title: 'Legal Authority Link', desc: 'Direct uplink to Central Bureau', active: true },
  ]);

  // Simulate dynamic load
  useEffect(() => {
    const interval = setInterval(() => {
      setSystemLoad(prev => Math.max(10, Math.min(95, prev + (Math.random() * 10 - 5))));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const systemStats = [
    { label: 'Uptime', value: '24d 13h', icon: Activity, color: 'text-emerald-500', bg: 'bg-emerald-50' },
    { label: 'Signal Integrity', value: '99.98%', icon: ShieldCheck, color: 'text-blue-500', bg: 'bg-blue-50' },
    { label: 'Neural Load', value: `${Math.round(systemLoad)}%`, icon: Cpu, color: 'text-amber-500', bg: 'bg-amber-50' },
    { label: 'Data Throughput', value: '1.2 GB/s', icon: Database, color: 'text-purple-500', bg: 'bg-purple-50' },
  ];

  const handleBroadcast = (e: React.FormEvent) => {
    e.preventDefault();
    if (!broadcastMessage.trim()) return;
    broadcastAlert(broadcastMessage);
    setBroadcastMessage('');
    toast.success('Broadcast Transmitted', {
      description: 'Message synchronized across all field terminals.'
    });
  };

  const toggleLockdown = () => {
    const newState = !isLockdown;
    setIsLockdown(newState);
    if (newState) {
      toast.error('G-LOCKDOWN ACTIVATED', {
        description: 'All field terminals entering secure read-only mode.',
        duration: 5000
      });
    } else {
      toast.success('Lockdown Terminated', {
        description: 'Normal operational privileges restored.'
      });
    }
  };

  return (
    <div className={`flex-1 overflow-y-auto p-6 md:p-10 space-y-10 custom-scrollbar font-['Inter'] relative transition-colors duration-500 ${isLockdown ? 'bg-rose-50/20' : 'bg-slate-50/50'}`}>
      <AnimatePresence>
        {isLockdown && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 pointer-events-none z-[100] border-[12px] border-rose-600/30 ring-[24px] ring-inset ring-rose-600/10"
          />
        )}
      </AnimatePresence>

      <header className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div>
          <div className="flex items-center gap-3 mb-3 text-rose-600">
             <Radio size={18} className={isLockdown ? 'animate-pulse' : 'animate-ping'} />
             <span className="text-[10px] font-black uppercase tracking-[0.4em]">{isLockdown ? 'GRID ISOLATION ACTIVE' : 'Root Control Established'}</span>
          </div>
          <h1 className="text-4xl font-black font-['Orbitron'] text-slate-900 tracking-tighter uppercase leading-none">Global Console</h1>
          <p className="text-slate-500 text-sm font-medium mt-2">Centralized command for Sentinel autonomous surveillance infrastructure.</p>
        </div>
        <div className="flex flex-wrap gap-4">
           <button 
            onClick={logout}
            className="flex items-center gap-3 bg-white border border-slate-200 text-slate-600 px-8 py-4 rounded-[22px] text-xs font-black hover:text-rose-600 hover:border-rose-200 transition-all shadow-sm active:scale-95 uppercase tracking-widest"
          >
            <Power size={18} />
            Sever Link
          </button>
          <button 
            onClick={toggleLockdown}
            className={`flex items-center gap-3 px-8 py-4 rounded-[22px] text-xs font-black transition-all shadow-2xl active:scale-95 uppercase tracking-widest ${
              isLockdown ? 'bg-rose-600 text-white shadow-rose-600/30' : 'bg-rose-50 border border-rose-200 text-rose-600 hover:bg-rose-100 shadow-rose-600/10'
            }`}
          >
            {isLockdown ? <ShieldCheck size={18} /> : <Lock size={18} />}
            {isLockdown ? 'Lift Isolation' : 'Initialize Lockdown'}
          </button>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="flex gap-2 bg-white p-2 rounded-[28px] border border-slate-200 w-max shadow-sm">
         {(['SYSTEM', 'SECURITY', 'USERS'] as const).map(tab => (
           <button
             key={tab}
             onClick={() => setActiveTab(tab)}
             className={`px-8 py-4 rounded-[22px] text-[10px] font-black uppercase tracking-[0.2em] transition-all ${activeTab === tab ? 'bg-slate-900 text-white shadow-xl' : 'text-slate-400 hover:text-slate-600'}`}
           >
             {tab}
           </button>
         ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-10">
        <div className="xl:col-span-2 space-y-10">
           {activeTab === 'SYSTEM' && (
             <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-10">
                {/* Hero Stats */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {systemStats.map((stat, i) => (
                    <div key={i} className="bg-white border border-slate-200 p-8 rounded-[32px] relative overflow-hidden group shadow-sm hover:shadow-xl transition-all">
                      <div className={`absolute top-0 left-0 w-2 h-full ${stat.color.replace('text', 'bg')} opacity-80`} />
                      <div className="flex flex-col gap-4">
                        <div className={`${stat.bg} ${stat.color} p-4 rounded-2xl w-max group-hover:scale-110 transition-transform`}>
                          <stat.icon size={28} />
                        </div>
                        <div>
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{stat.label}</p>
                          <p className="text-3xl font-black text-slate-900 font-['Orbitron'] tracking-tighter">{stat.value}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="bg-white border border-slate-200 rounded-[40px] overflow-hidden shadow-sm">
                  <div className="p-8 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                       <div className="p-2 bg-slate-900 text-white rounded-xl">
                          <Server size={20} />
                       </div>
                       <h3 className="font-['Orbitron'] text-xs font-black tracking-widest text-slate-800 uppercase">Hardware Infrastructure</h3>
                    </div>
                    <span className="text-[9px] bg-emerald-100 text-emerald-600 px-4 py-2 rounded-xl font-black uppercase tracking-widest border border-emerald-200">Synchronization Table Nominal</span>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left">
                      <thead>
                        <tr className="border-b border-slate-50">
                          <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] first:pl-12">Node Interface</th>
                          <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Geospatial Node</th>
                          <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Signal Array</th>
                          <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Operational Status</th>
                          <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] text-right last:pr-12">Logic-Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-50">
                        {cameras.map((cam) => (
                          <tr key={cam.id} className="hover:bg-slate-50 transition-all group group-hover:cursor-pointer">
                            <td className="px-10 py-6 font-mono text-[11px] font-black text-slate-900 first:pl-12">{cam.id}</td>
                            <td className="px-8 py-6 text-xs font-bold text-slate-600 uppercase tracking-tight">{cam.location}</td>
                            <td className="px-8 py-6">
                              <div className="flex gap-1.5">
                                {[1, 2, 3, 4, 5].map((i) => (
                                  <div key={i} className={`w-2 h-5 rounded-full ${i <= (cam.status === 'ONLINE' ? 4 : 0) ? 'bg-amber-500 shadow-[0_0_12px_rgba(245,158,11,0.4)]' : 'bg-slate-200'}`} />
                                ))}
                              </div>
                            </td>
                            <td className="px-8 py-6">
                              <div className={`text-[9px] font-black px-4 py-2 rounded-xl border flex items-center gap-2 w-max uppercase tracking-widest ${
                                cam.status === 'ONLINE' ? 'bg-emerald-50 border-emerald-100 text-emerald-600 shadow-sm' : 'bg-rose-50 border-rose-100 text-rose-600 shadow-sm'
                              }`}>
                                <div className={`w-1.5 h-1.5 rounded-full ${cam.status === 'ONLINE' ? 'bg-emerald-500 animate-pulse' : 'bg-rose-500'}`} />
                                {cam.status}
                              </div>
                            </td>
                            <td className="px-10 py-6 text-right last:pr-12">
                              <button onClick={() => toast.info(`Power cycle initiated for node ${cam.id}`)} className="text-slate-400 hover:text-slate-900 text-[10px] font-black uppercase tracking-[0.2em] transition-all font-['Orbitron'] flex items-center justify-end gap-2 ml-auto group-hover:translate-x-[-4px]">
                                Reboot <RefreshCw size={14} className="group-hover:rotate-180 transition-transform duration-700" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
             </motion.div>
           )}

           {activeTab === 'SECURITY' && (
             <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-10">
                <div className="bg-slate-900 rounded-[48px] p-12 text-white relative overflow-hidden shadow-2xl">
                   <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
                     <Radio size={200} />
                   </div>
                   <div className="relative z-10 space-y-8">
                      <div className="flex items-center gap-6">
                         <div className="p-5 bg-amber-500/10 rounded-3xl border border-amber-500/20 text-amber-500">
                           <Radio size={32} className="animate-pulse" />
                         </div>
                         <div>
                            <h3 className="text-2xl font-black font-['Orbitron'] tracking-tighter uppercase">Global Broadcast Node</h3>
                            <p className="text-slate-400 text-sm font-medium mt-1">Transmit priority metadata or directives to all authenticated field terminals.</p>
                         </div>
                      </div>

                      <form onSubmit={handleBroadcast} className="space-y-6">
                         <textarea 
                           value={broadcastMessage}
                           onChange={(e) => setBroadcastMessage(e.target.value)}
                           placeholder="Enter transmission content (e.g. 'EXTREME CAUTION: SUBJECT P-001 ACTIVE IN ZONE 7')..."
                           className="w-full bg-white/5 border border-white/10 rounded-[32px] px-8 py-8 text-sm font-bold text-white focus:outline-none focus:border-amber-500/50 transition-all placeholder:text-slate-600 h-40 resize-none"
                         />
                         <button 
                           type="submit"
                           className="w-full py-6 bg-amber-500 text-black rounded-[28px] font-black uppercase tracking-[0.4em] text-xs shadow-2xl shadow-amber-500/20 active:scale-95 transition-all flex items-center justify-center gap-3"
                         >
                           Initiate Broadcast Transmission <Zap size={18} />
                         </button>
                      </form>
                   </div>
                </div>

                <div className="bg-rose-50 border-2 border-rose-100 rounded-[40px] p-10 flex flex-col md:flex-row items-center gap-8 shadow-xl shadow-rose-600/5">
                   <div className="p-6 bg-rose-600 text-white rounded-[28px] shadow-2xl shadow-rose-600/20">
                     <AlertTriangle size={40} className="animate-bounce" />
                   </div>
                   <div className="flex-1 text-center md:text-left">
                      <h4 className="text-xl font-black text-slate-900 uppercase tracking-tighter mb-2">Nuclear Erasure Protocol</h4>
                      <p className="text-sm text-slate-500 font-medium leading-relaxed">
                        Instantly purge all local forensic data and disconnect from the global grid. This action is **irreversible** and requires immediate re-authentication.
                      </p>
                   </div>
                   <button onClick={() => toast.success('Grid data purged successfully. Re-authentication required.')} className="px-10 py-5 bg-rose-600 text-white rounded-[22px] font-black text-[10px] uppercase tracking-widest shadow-2xl shadow-rose-600/30 active:scale-95 transition-all">
                      Purge Grid Data
                   </button>
                </div>
             </motion.div>
           )}

           {activeTab === 'USERS' && (
             <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white border border-slate-200 rounded-[40px] p-10 shadow-sm relative overflow-hidden">
                <div className="flex items-center justify-between mb-10">
                   <div className="flex items-center gap-4">
                      <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl">
                         <UserCheck size={24} />
                      </div>
                      <h3 className="font-['Orbitron'] text-xs font-black tracking-widest text-slate-800 uppercase">Operational User Management</h3>
                   </div>
                   <div className="px-4 py-2 bg-slate-50 border border-slate-100 rounded-xl">
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Active Sessions: 8</span>
                   </div>
                </div>

                <div className="space-y-4">
                   {[
                     { name: 'Admin Terminal', role: 'Super Admin', status: 'Owner', id: '001', device: 'Mainframe' },
                     { name: 'Field Cmdr. J. Blake', role: 'Tactical Lead', status: 'Active', id: '042', device: 'Sent-Tablet v4' },
                     { name: 'Officer M. Chen', role: 'Security Node', status: 'Active', id: '112', device: 'Sent-Phone v7' },
                     { name: 'Analytics Node 07', role: 'AI Surrogate', status: 'AI Pulse', id: 'AI-7', device: 'Cloud Cluster' },
                     { name: 'Det. Sarah Connor', role: 'Lead Forensics', status: 'Offline', id: '003', device: 'Workstation' },
                   ].map((user, i) => (
                     <div key={i} className="group p-6 bg-slate-50 border border-slate-100 rounded-[28px] hover:border-slate-300 transition-all flex items-center justify-between">
                        <div className="flex items-center gap-6">
                           <div className="w-16 h-16 bg-white border border-slate-200 rounded-2xl flex items-center justify-center text-xl font-black text-slate-900 shadow-sm group-hover:scale-110 transition-transform">
                              {user.name[0]}
                           </div>
                           <div>
                              <div className="flex items-center gap-3 mb-1">
                                 <p className="text-base font-black text-slate-900 uppercase tracking-tight">{user.name}</p>
                                 <span className="text-[9px] font-black text-blue-600 uppercase tracking-widest border border-blue-100 bg-blue-50 px-2 py-0.5 rounded-lg">{user.role}</span>
                              </div>
                              <div className="flex items-center gap-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                                 <span className="flex items-center gap-1.5"><Smartphone size={12} /> {user.device}</span>
                                 <span className="flex items-center gap-1.5"><Fingerprint size={12} /> ID: {user.id}</span>
                              </div>
                           </div>
                        </div>
                        <div className="flex items-center gap-4">
                           <div className="text-right hidden md:block">
                              <p className={`text-[9px] font-black uppercase tracking-[0.2em] ${user.status === 'Active' ? 'text-emerald-500' : user.status === 'Offline' ? 'text-slate-400' : 'text-blue-500'}`}>{user.status}</p>
                              <p className="text-[8px] font-bold text-slate-300 uppercase mt-1">LAST SYNC: 2m ago</p>
                           </div>
                           <button onClick={() => setShowConfig(true)} className="p-4 bg-white border border-slate-200 hover:bg-slate-900 hover:text-white rounded-2xl text-slate-400 transition-all shadow-sm active:scale-90">
                              <Settings size={20} />
                           </button>
                        </div>
                     </div>
                   ))}
                </div>

                <div className="absolute -bottom-20 -right-20 opacity-[0.02] pointer-events-none">
                   <ShieldCheck size={400} />
                </div>
             </motion.div>
           )}
        </div>

        <div className="space-y-10">
          <div className="bg-slate-950 rounded-[48px] overflow-hidden flex flex-col h-[550px] shadow-2xl border border-white/10 relative">
             <div className="p-6 bg-white/5 border-b border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-4">
                   <Terminal size={18} className="text-amber-500" />
                   <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Neural Interface v4.0.2</span>
                </div>
                <div className="flex gap-2">
                   <div className="w-2.5 h-2.5 rounded-full bg-rose-500 shadow-[0_0_10px_#f43f5e]" />
                   <div className="w-2.5 h-2.5 rounded-full bg-amber-500 shadow-[0_0_10px_#f59e0b]" />
                   <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-[0_0_10px_#10b981]" />
                </div>
             </div>
             <div className="flex-1 p-8 font-mono text-[11px] text-amber-500/90 space-y-3 overflow-y-auto custom-scrollbar leading-relaxed">
                <p className="text-emerald-500">{'>'} SYSTEM_CHECK: PRIMARY_LINK... STABLE</p>
                <p className="text-emerald-500">{'>'} AUTH_VALIDATION: ROOT_USER_IDENTIFIED</p>
                <p className="text-sky-400">{'>'} LOADING_HEURISTIC_ARRAYS... 100%</p>
                <p className="mt-6 text-white bg-white/5 p-3 rounded-xl border border-white/10">{'>'} sentinel --status-all --auth-hint</p>
                <p className="text-slate-500 mt-4 italic">// Master Access Key: admin123</p>
                <p className="text-emerald-400 font-black uppercase tracking-[0.2em] py-2 border-y border-emerald-500/20 my-4 bg-emerald-500/5 px-4 rounded-lg">OPERATIONAL_MODE: UNRESTRICTED</p>
                <p>{'>'} Active Camera Nodes: 160 / 160 Online</p>
                <p>{'>'} Tracking Subjects: 4 High Priority</p>
                <p className="text-rose-400 font-bold">{'>'} ALERT: Subject P-001 vector identified in Sector 7</p>
                <p className="text-blue-400">{'>'} Automated Pattern Recognition: 99.2% Conf.</p>
                <p className="text-slate-500">{'>'} Database Sync: Completed at {new Date().toLocaleTimeString()}</p>
                <p className="text-amber-500 animate-pulse mt-8 flex items-center gap-2">
                   <span className="w-2 h-2 bg-amber-500 rounded-full" />
                   Awaiting logic input...
                </p>
             </div>
             <div className="p-4 bg-white/5 border-t border-white/5 flex items-center justify-between text-[9px] font-black text-slate-500 uppercase tracking-widest px-8">
                <span>Core: 8-Node Virtual</span>
                <span className="text-amber-500">Latency: 4.2ms</span>
             </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-[40px] p-10 shadow-sm relative overflow-hidden group hover:shadow-2xl transition-all duration-500">
             <div className="absolute top-0 right-0 p-8 opacity-5 grayscale group-hover:rotate-45 transition-transform duration-1000">
               <Globe size={100} />
             </div>
             <h3 className="font-['Orbitron'] text-xs font-black text-slate-500 tracking-[0.3em] mb-10 flex items-center gap-4">
                <Activity className="text-amber-500" size={18} />
                Global Node Map
             </h3>
             <div className="space-y-6 relative z-10">
                {[
                  { label: 'Indira Gandhi Airport', load: 82, status: 'Online' },
                  { label: 'Vasant Kunj Grid', load: 45, status: 'Online' },
                  { label: 'Delhi Metro Red Line', load: 12, status: 'Restricted' },
                  { label: 'Connaught Place', load: 94, status: 'Online' },
                ].map((node, i) => (
                  <div key={i} className="space-y-3 p-4 bg-slate-50 border border-slate-100 rounded-2xl hover:bg-white transition-colors">
                     <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-tight">
                        <span className="text-slate-900 group-hover:text-amber-600 transition-colors uppercase">{node.label}</span>
                        <span className={node.status === 'Online' ? 'text-emerald-500' : 'text-rose-500'}>{node.status}</span>
                     </div>
                     <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden shadow-inner">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${node.load}%` }}
                          transition={{ duration: 1.5, delay: i * 0.2 }}
                          className={`h-full rounded-full ${node.load > 90 ? 'bg-rose-500' : node.load > 70 ? 'bg-amber-500' : 'bg-emerald-500'}`} 
                        />
                     </div>
                  </div>
                ))}
             </div>
             <button onClick={() => toast.info('Geospatial nodes resynchronized.')} className="w-full mt-10 py-5 border border-slate-200 hover:bg-slate-900 hover:text-white rounded-[24px] text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 transition-all flex items-center justify-center gap-3 active:scale-95">
                <RefreshCw size={16} />
                Resync Nodes
             </button>
          </div>
        </div>
      </div>

      {/* Config Modal */}
      <AnimatePresence>
      {showConfig && (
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
              <h3 className="font-['Orbitron'] font-black text-slate-900 uppercase tracking-widest text-sm">Grid Logic Configuration</h3>
              <button onClick={() => setShowConfig(false)} className="p-3 hover:bg-slate-200 rounded-full transition-all text-slate-400">
                <X size={24} />
              </button>
            </div>
            <div className="p-10 space-y-8">
               <div className="space-y-6">
                  {configOptions.map((conf, i) => (
                    <div key={i} className="flex items-center justify-between p-6 bg-slate-50 rounded-[28px] border border-slate-100 hover:border-slate-300 transition-all">
                       <div>
                          <p className="text-sm font-black text-slate-900 uppercase tracking-tight">{conf.title}</p>
                          <p className="text-[10px] text-slate-500 font-bold uppercase mt-1">{conf.desc}</p>
                       </div>
                       <div 
                         onClick={() => {
                           const newOptions = [...configOptions];
                           newOptions[i].active = !newOptions[i].active;
                           setConfigOptions(newOptions);
                         }}
                         className={`w-12 h-6 rounded-full relative shadow-inner cursor-pointer transition-colors ${conf.active ? 'bg-emerald-500' : 'bg-slate-300'}`}
                       >
                          <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-all ${conf.active ? 'right-1' : 'left-1'}`} />
                       </div>
                    </div>
                  ))}
               </div>
               <button onClick={() => {
                  toast.success('Grid logic preferences updated and cache flushed.');
                  setShowConfig(false);
               }} className="w-full py-6 bg-slate-900 text-white rounded-[28px] font-black uppercase tracking-[0.4em] text-[10px] shadow-2xl active:scale-95 transition-all">
                Save & Flush Cache
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
      </AnimatePresence>
    </div>
  );
};

export default AdminPanel;
