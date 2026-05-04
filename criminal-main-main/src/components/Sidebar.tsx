import { 
  LayoutDashboard, 
  Users, 
  Map as MapIcon, 
  Bell, 
  ShieldAlert, 
  Settings, 
  Activity,
  ChevronLeft,
  ChevronRight,
  Database,
  Power,
  X,
  User,
  Monitor,
  Volume2
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { toast } from 'sonner';
import SentinelLogo from './SentinelLogo';
import { useAppContext } from '../context/AppContext';
import { useLocation, Link } from 'react-router-dom';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const navItems = [
  { icon: LayoutDashboard, label: 'Control Center', path: '/app' },
  { icon: Users, label: 'Subject Database', path: '/subjects' },
  { icon: MapIcon, label: 'City Map Tracking', path: '/map' },
  { icon: Bell, label: 'Incident Alerts', path: '/alerts' },
  { icon: ShieldAlert, label: 'IoT Security', path: '/security' },
  { icon: Database, label: 'Evidence Logs', path: '/evidence' },
  { icon: Settings, label: 'Admin Console', path: '/admin' },
];

const Sidebar = () => {
  const { sidebarOpen, setSidebarOpen, isAdmin, logout, isLockdown } = useAppContext();
  const location = useLocation();
  const pathname = location.pathname;
  const [showSettings, setShowSettings] = useState(false);
  const [uiConfig, setUiConfig] = useState({ darkMode: false, audio: true });

  return (
    <div 
      className={cn(
        "h-screen transition-all duration-300 flex flex-col z-50",
        isLockdown ? "bg-rose-950 border-r border-rose-800" : "sidebar-gradient border-r border-slate-800",
        sidebarOpen ? "w-64" : "w-20"
      )}
    >
      <div className="p-6 flex items-center justify-between relative">
        {sidebarOpen && (
          <div className="flex items-center gap-3">
            <SentinelLogo size={32} className="text-amber-500" />
            <div className="flex flex-col">
               <span className="font-['Orbitron'] font-bold text-lg tracking-wider text-white">SENTINEL</span>
               {isAdmin && <span className="text-[8px] font-black bg-rose-600 text-white px-2 py-0.5 rounded-full w-max uppercase tracking-widest mt-0.5">Field Admin</span>}
            </div>
          </div>
        )}
        {!sidebarOpen && (
          <div className="flex items-center justify-center mx-auto">
            <SentinelLogo size={40} className="text-amber-500" />
          </div>
        )}
        <button 
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-1 hover:bg-slate-700 text-slate-400 hover:text-white rounded transition-colors absolute -right-3 top-7 bg-[#0f172a] border border-slate-700"
        >
          {sidebarOpen ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}
        </button>
      </div>

      <nav className="flex-1 px-4 mt-8">
        <ul className="space-y-2">
          {navItems.filter(item => item.path !== '/admin' || isAdmin).map((item) => (
            <li key={item.path}>
              <Link
                to={item.path}
                className={cn(
                  "flex items-center gap-4 p-3 rounded-lg transition-all duration-200 group",
                  pathname === item.path 
                    ? "bg-amber-500 text-[#0f172a] font-bold shadow-lg shadow-amber-500/10" 
                    : "text-slate-400 hover:text-white hover:bg-white/5"
                )}
              >
                <div className="relative">
                   <item.icon size={22} className={cn(
                     "shrink-0",
                     pathname === item.path ? "text-[#0f172a]" : "group-hover:text-amber-500"
                   )} />
                </div>
                {sidebarOpen && (
                  <span className="text-sm border-none whitespace-nowrap">{item.label}</span>
                )}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="p-4 border-t border-slate-800 bg-black/10">
        <div className={cn(
          "flex items-center gap-4 p-3 text-slate-400 cursor-pointer hover:text-white hover:bg-white/5 rounded-lg transition-colors",
          !sidebarOpen && "justify-center"
        )}>
          <Activity size={20} className="text-emerald-500" />
          {sidebarOpen && <span className="text-xs font-semibold uppercase tracking-wider">Health: 98%</span>}
        </div>
        {isAdmin ? (
           <div 
             onClick={logout}
             className={cn(
               "flex items-center gap-4 p-3 text-rose-500 cursor-pointer hover:bg-rose-500/10 rounded-lg transition-colors",
               !sidebarOpen && "justify-center"
             )}
           >
             <Power size={20} />
             {sidebarOpen && <span className="text-xs font-black uppercase tracking-widest">Terminate Session</span>}
           </div>
        ) : (
          <div onClick={() => setShowSettings(true)} className={cn(
            "flex items-center gap-4 p-3 text-slate-400 cursor-pointer hover:text-white hover:bg-white/5 rounded-lg transition-colors",
            !sidebarOpen && "justify-center"
          )}>
            <Settings size={20} className="text-slate-500" />
            {sidebarOpen && <span className="text-xs font-semibold uppercase tracking-wider">Settings</span>}
          </div>
        )}
      </div>

      <AnimatePresence>
        {showSettings && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm shadow-2xl" onClick={() => setShowSettings(false)}>
            <motion.div initial={{ scale: 0.9, y: 30 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 30 }} onClick={e => e.stopPropagation()} className="bg-white rounded-[48px] w-full max-w-lg shadow-[0_40px_100px_rgba(0,0,0,0.5)] overflow-hidden border border-slate-200 text-slate-900">
               <div className="p-10 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                  <h3 className="font-['Orbitron'] font-black text-slate-900 uppercase tracking-widest text-sm flex items-center gap-3"><Settings className="text-amber-500" /> Application Settings</h3>
                  <button onClick={() => setShowSettings(false)} className="p-3 hover:bg-slate-200 rounded-full transition-all text-slate-400"><X size={24} /></button>
               </div>
               <div className="p-10 space-y-6">
                  <div className="flex items-center justify-between p-6 bg-slate-50 rounded-2xl border border-slate-100">
                     <div className="flex items-center gap-4">
                        <User size={20} className="text-slate-400" />
                        <div>
                           <p className="text-sm font-bold uppercase tracking-tight">Active Identity</p>
                           <p className="text-xs text-slate-500 uppercase mt-1">Field Operative 07</p>
                        </div>
                     </div>
                  </div>
                  <div className="flex items-center justify-between p-6 bg-slate-50 rounded-2xl border border-slate-100">
                     <div className="flex items-center gap-4">
                        <Monitor size={20} className="text-slate-400" />
                        <div>
                           <p className="text-sm font-bold uppercase tracking-tight">Dark UI Matrix</p>
                           <p className="text-xs text-slate-500 uppercase mt-1">Immersive console aesthetics</p>
                        </div>
                     </div>
                     <div 
                        onClick={() => setUiConfig({ ...uiConfig, darkMode: !uiConfig.darkMode })}
                        className={`w-12 h-6 rounded-full relative shadow-inner cursor-pointer transition-colors ${uiConfig.darkMode ? 'bg-emerald-500' : 'bg-slate-300'}`}
                     >
                        <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-all ${uiConfig.darkMode ? 'right-1' : 'left-1'}`} />
                     </div>
                  </div>
                  <div className="flex items-center justify-between p-6 bg-slate-50 rounded-2xl border border-slate-100">
                     <div className="flex items-center gap-4">
                        <Volume2 size={20} className="text-slate-400" />
                        <div>
                           <p className="text-sm font-bold uppercase tracking-tight">Audio Notifications</p>
                           <p className="text-xs text-slate-500 uppercase mt-1">Global alert chimes</p>
                        </div>
                     </div>
                     <div 
                        onClick={() => setUiConfig({ ...uiConfig, audio: !uiConfig.audio })}
                        className={`w-12 h-6 rounded-full relative shadow-inner cursor-pointer transition-colors ${uiConfig.audio ? 'bg-emerald-500' : 'bg-slate-300'}`}
                     >
                        <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-all ${uiConfig.audio ? 'right-1' : 'left-1'}`} />
                     </div>
                  </div>
                  <button onClick={() => {
                     toast.success('Local preferences saved successfully.');
                     setShowSettings(false);
                  }} className="w-full py-5 bg-slate-900 text-white rounded-[24px] font-black uppercase tracking-widest text-[10px] active:scale-95 transition-transform">
                     Save Preferences
                  </button>
               </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Sidebar;
