import { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import AlertPanel from '../components/AlertPanel';
import { Trash2, Download, AlertTriangle, ShieldCheck, CheckCircle, Video, Filter, X, Target } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const IncidentAlerts = () => {
  const { alerts, markAlertAsRead } = useAppContext();
  const [filter, setFilter] = useState('ALL');
  const [activeLiveFeed, setActiveLiveFeed] = useState<string | null>(null);

  const filteredAlerts = alerts.filter(a => {
    if (filter === 'ALL') return true;
    if (filter === 'UNREAD') return !a.isRead;
    if (filter === 'CRITICAL') return a.severity === 'CRITICAL';
    return true;
  });

  return (
    <div className="flex-1 overflow-y-auto p-6 md:p-10 space-y-8 custom-scrollbar bg-slate-50/50">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold font-['Orbitron'] text-slate-900 tracking-tight">INCIDENT ALERTS</h1>
          <p className="text-slate-500 text-sm font-medium">Review and respond to real-time security breaches and anomalies.</p>
        </div>
        <div className="flex flex-wrap gap-3">
           <button className="flex items-center gap-2 bg-white border border-slate-200 text-slate-500 px-5 py-3 rounded-xl text-xs font-bold hover:text-slate-900 transition-all shadow-sm active:scale-95 uppercase tracking-widest">
            <Trash2 size={18} />
            Clear All
          </button>
          <button className="flex items-center gap-2 bg-slate-900 text-white px-6 py-3 rounded-xl text-xs font-bold hover:bg-slate-800 transition-all shadow-xl shadow-slate-900/10 active:scale-95 uppercase tracking-widest">
            <Download size={18} />
            Export History
          </button>
        </div>
      </header>

      <div className="bg-white border border-slate-200 rounded-2xl p-2 flex flex-wrap gap-2 shadow-sm max-w-max">
        <button 
          onClick={() => setFilter('ALL')}
          className={`px-6 py-2.5 rounded-xl text-xs font-bold transition-all uppercase tracking-widest ${filter === 'ALL' ? 'bg-slate-900 text-white shadow-lg shadow-slate-900/10' : 'text-slate-500 hover:bg-slate-50'}`}
        >
          All Alerts
        </button>
        <button 
          onClick={() => setFilter('UNREAD')}
          className={`px-6 py-2.5 rounded-xl text-xs font-bold transition-all uppercase tracking-widest ${filter === 'UNREAD' ? 'bg-amber-500 text-white shadow-lg shadow-amber-500/10' : 'text-slate-500 hover:bg-slate-50'}`}
        >
          Unread
        </button>
        <button 
          onClick={() => setFilter('CRITICAL')}
          className={`px-6 py-2.5 rounded-xl text-xs font-bold transition-all uppercase tracking-widest ${filter === 'CRITICAL' ? 'bg-rose-500 text-white shadow-lg shadow-rose-500/10' : 'text-slate-500 hover:bg-slate-50'}`}
        >
          Critical
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pb-10">
        <div className="lg:col-span-2 space-y-6">
          {filteredAlerts.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-3xl p-24 flex flex-col items-center justify-center text-slate-300 space-y-6 shadow-sm">
              <CheckCircle size={80} strokeWidth={1} className="opacity-40" />
              <div className="text-center">
                <p className="text-xl font-bold text-slate-900">System Clear</p>
                <p className="text-sm font-medium text-slate-500 mt-1">No incidents match your current filters.</p>
              </div>
            </div>
          ) : (
            filteredAlerts.map((alert) => (
              <div 
                key={alert.id} 
                className={`bg-white border border-slate-200 rounded-3xl p-6 hover:shadow-xl transition-all duration-300 flex flex-col md:flex-row gap-6 items-start ${alert.isRead ? 'opacity-50 grayscale' : 'shadow-sm'}`}
              >
                <div className={`p-4 rounded-2xl shadow-sm ${
                   alert.severity === 'CRITICAL' ? 'bg-rose-50 text-rose-600 border border-rose-100' :
                   alert.severity === 'HIGH' ? 'bg-orange-50 text-orange-600 border border-orange-100' :
                   'bg-blue-50 text-blue-600 border border-blue-100'
                }`}>
                  <AlertTriangle size={32} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-4 mb-2">
                     <span className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] font-mono">{alert.id} • {new Date(alert.timestamp).toLocaleString()}</span>
                     <span className={`text-[10px] font-bold px-3 py-1 rounded-lg border uppercase tracking-widest ${
                        alert.severity === 'CRITICAL' ? 'bg-rose-500 text-white border-rose-500' :
                        alert.severity === 'HIGH' ? 'bg-orange-500 text-white border-orange-500' :
                        'bg-blue-500 text-white border-blue-500'
                     }`}>
                       {alert.severity}
                     </span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 uppercase tracking-tight mb-2">{alert.type}</h3>
                  <p className="text-sm text-slate-500 font-medium leading-relaxed">Automated anomaly detection triggered at Central Surveillance Node. Real-time behavior analysis indicates potential security violation in Zone 4. Subject identity verification in progress.</p>
                  
                  <div className="flex flex-wrap gap-3 mt-6">
                    {!alert.isRead && (
                      <button 
                        onClick={() => markAlertAsRead(alert.id)}
                        className="flex items-center gap-2 bg-emerald-50 text-emerald-600 border border-emerald-100 px-4 py-2 rounded-xl text-[10px] font-bold hover:bg-emerald-600 hover:text-white transition-all uppercase tracking-widest shadow-sm active:scale-95"
                      >
                        <ShieldCheck size={16} />
                        Verify Incident
                      </button>
                    )}
                    <button onClick={() => setActiveLiveFeed(alert.id)} className="flex items-center gap-2 bg-slate-50 text-slate-700 border border-slate-200 px-4 py-2 rounded-xl text-[10px] font-bold hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-all uppercase tracking-widest shadow-sm active:scale-95">
                      <Video size={16} />
                      Live Feed
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="space-y-8">
           <AlertPanel />
           
           <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
             <h3 className="font-['Orbitron'] text-xs font-bold tracking-[0.2em] text-slate-900 mb-6 uppercase flex items-center justify-between">
                Response Metrics
                <Filter size={14} className="text-slate-400" />
             </h3>
             <div className="space-y-6">
               <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <div className="flex justify-between text-[10px] font-bold mb-3">
                    <span className="text-slate-400 uppercase tracking-widest">Avg Response Time</span>
                    <span className="text-slate-900 font-mono">1.2s</span>
                  </div>
                  <div className="h-1.5 bg-slate-200 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-500 w-[85%] rounded-full shadow-[0_0_8px_rgba(59,130,246,0.5)]" />
                  </div>
               </div>
               <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <div className="flex justify-between text-[10px] font-bold mb-3">
                    <span className="text-slate-400 uppercase tracking-widest">Verification Rate</span>
                    <span className="text-slate-900 font-mono">94.2%</span>
                  </div>
                  <div className="h-1.5 bg-slate-200 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 w-[94%] rounded-full shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                  </div>
               </div>
               <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <div className="flex justify-between text-[10px] font-bold mb-3">
                    <span className="text-slate-400 uppercase tracking-widest">False Positive Rate</span>
                    <span className="text-slate-900 font-mono">2.1%</span>
                  </div>
                  <div className="h-1.5 bg-slate-200 rounded-full overflow-hidden">
                    <div className="h-full bg-rose-500 w-[12%] rounded-full shadow-[0_0_8px_rgba(244,63,94,0.5)]" />
                  </div>
               </div>
             </div>
           </div>
        </div>
      </div>

      <AnimatePresence>
        {activeLiveFeed && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm" onClick={() => setActiveLiveFeed(null)}>
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} onClick={e => e.stopPropagation()} className="bg-black border border-slate-800 rounded-3xl overflow-hidden w-full max-w-4xl shadow-2xl relative">
              <div className="p-4 border-b border-white/10 flex justify-between items-center bg-black/50 absolute top-0 inset-x-0 z-10">
                 <span className="text-white font-bold text-xs uppercase tracking-widest flex items-center gap-2">
                   <div className="w-2 h-2 bg-rose-500 rounded-full animate-pulse" /> Live Feed Active
                 </span>
                 <button className="text-white/50 hover:text-white transition-colors" onClick={() => setActiveLiveFeed(null)}><X size={20}/></button>
              </div>
              <img src="https://images.pexels.com/photos/5473955/pexels-photo-5473955.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" className="w-full h-[60vh] object-cover opacity-80" alt="Feed" />
              <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black to-transparent pointer-events-none">
                 <div className="flex gap-4">
                   <span className="bg-rose-500/20 text-rose-500 px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest border border-rose-500/50 flex gap-2 items-center shadow-lg"><Target size={14}/> Target Locked</span>
                   <span className="bg-black/80 text-white px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest border border-white/20 shadow-lg font-mono">NODE-{activeLiveFeed.slice(0, 4)}</span>
                 </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default IncidentAlerts;
