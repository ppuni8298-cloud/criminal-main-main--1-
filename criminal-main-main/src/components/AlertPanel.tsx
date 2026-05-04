import React from 'react';
import { ShieldAlert, Info, AlertOctagon, CheckCircle2, MapPin } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { motion, AnimatePresence } from 'framer-motion';

const severityIcons = {
  LOW: { icon: Info, color: 'text-blue-600', bg: 'border-blue-100 bg-blue-50/50' },
  MEDIUM: { icon: Info, color: 'text-amber-600', bg: 'border-amber-100 bg-amber-50/50' },
  HIGH: { icon: ShieldAlert, color: 'text-orange-600', bg: 'border-orange-100 bg-orange-50/50' },
  CRITICAL: { icon: AlertOctagon, color: 'text-rose-600', bg: 'border-rose-100 bg-rose-50/50' },
};

const AlertPanel = () => {
  const { alerts, markAlertAsRead } = useAppContext();
  // Using a local state to filter if 'Clear All' is clicked, since the context is shared
  const [clearedIds, setClearedIds] = React.useState<string[]>([]);
  
  const visibleAlerts = alerts.filter(a => !clearedIds.includes(a.id));

  const handleClearAll = () => {
    setClearedIds(alerts.map(a => a.id));
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl flex flex-col h-full overflow-hidden shadow-sm">
      <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/30">
        <h3 className="font-['Orbitron'] text-xs font-bold tracking-widest flex items-center gap-3 text-slate-800 uppercase">
          Real-Time Alerts
          <span className="bg-rose-500 text-white text-[10px] px-2 py-0.5 rounded-full shadow-lg shadow-rose-500/20">
            {visibleAlerts.filter(a => !a.isRead).length}
          </span>
        </h3>
        <button 
          onClick={handleClearAll}
          className="text-[10px] font-bold text-slate-400 hover:text-slate-900 transition-all uppercase tracking-widest active:scale-95"
        >
          Clear All
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar bg-white">
        <AnimatePresence initial={false}>
          {visibleAlerts.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-slate-300 space-y-4 py-20 grayscale opacity-40">
              <CheckCircle2 size={64} strokeWidth={1} />
              <p className="text-sm font-bold uppercase tracking-widest">System Clear</p>
            </div>
          ) : (
            visibleAlerts.map((alert) => {
              const config = severityIcons[alert.severity as keyof typeof severityIcons] || severityIcons.LOW;
              return (
                <motion.div
                  key={alert.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, x: -20 }}
                  className={`border rounded-xl p-4 transition-all group hover:shadow-md ${config.bg} ${alert.isRead ? 'opacity-50 grayscale' : 'shadow-sm border-slate-100'}`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className={`${config.color} p-2 bg-white rounded-lg shadow-sm group-hover:scale-110 transition-transform`}>
                      <config.icon size={20} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <span className={`text-[10px] font-bold uppercase tracking-widest ${config.color}`}>
                          {alert.severity} Incident
                        </span>
                        <span className="text-[10px] font-bold text-slate-400 font-mono">
                          {new Date(alert.timestamp).toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                        </span>
                      </div>
                      <p className="text-sm font-bold text-slate-800 truncate leading-snug">{alert.type}</p>
                      <div className="flex items-center gap-2 mt-2 text-[10px] font-bold text-slate-500 uppercase tracking-tighter">
                        <MapPin size={10} className="text-slate-400" />
                        <span>Central Plaza • Zone 4</span>
                      </div>
                    </div>
                    {!alert.isRead && (
                       <button 
                        onClick={() => markAlertAsRead(alert.id)}
                        className="p-2 hover:bg-white rounded-lg transition-all shadow-sm border border-slate-100 group-hover:border-emerald-200 group-hover:text-emerald-500 text-slate-300"
                       >
                         <CheckCircle2 size={16} />
                       </button>
                    )}
                  </div>
                </motion.div>
              );
            })
          )}
        </AnimatePresence>
      </div>

      <div className="p-4 bg-slate-50 border-t border-slate-100">
        <button className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-bold text-[10px] uppercase tracking-[0.2em] transition-all shadow-lg shadow-slate-900/10 active:scale-[0.98]">
          Export Incident logs
        </button>
      </div>
    </div>
  );
};

export default AlertPanel;
