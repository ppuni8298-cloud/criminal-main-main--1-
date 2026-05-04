import { useState } from 'react';
import CityMap from '../components/CityMap';
import { 
  Layers, 
  Settings, 
  Plus, 
  Minus, 
  Info, 
  X, 
  Map as MapIcon, 
  Shield, 
  Eye, 
  Target, 
  Zap,
  Globe
} from 'lucide-react';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'framer-motion';

const CityMapTracking = () => {
  const [showLayers, setShowLayers] = useState(false);
  const [showConfig, setShowConfig] = useState(false);
  const [activeLayers, setActiveLayers] = useState([
    { id: 'HEATMAP', label: 'Identity Heatmap', active: true },
    { id: 'TRAFFIC', label: 'Vehicle Association', active: false },
    { id: 'SATELLITE', label: 'Satellite Hybrid', active: false },
    { id: 'GRID', label: 'Coordinate Grids', active: true },
  ]);

  const toggleLayer = (id: string) => {
    setActiveLayers(layers => layers.map(l => 
      l.id === id ? { ...l, active: !l.active } : l
    ));
    const layer = activeLayers.find(l => l.id === id);
    toast.success(`${layer?.label} ${!layer?.active ? 'Activated' : 'Suspended'}`);
  };

  const handleConfigUpdate = () => {
    toast.promise(new Promise((resolve) => setTimeout(resolve, 1500)), {
      loading: 'Recalibrating mapping coordinates...',
      success: 'Global GPS Sync established at 0.5m precision.',
      error: 'Sync failed.',
    });
    setShowConfig(false);
  };

  return (
    <div className="flex-1 flex flex-col items-stretch overflow-hidden bg-slate-50 font-['Inter']">
      <header className="p-8 bg-white border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between z-20 shadow-sm gap-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Globe size={14} className="text-blue-500" />
            <span className="text-[10px] font-black text-blue-600 uppercase tracking-[0.3em]">Geospatial Intelligence Hub</span>
          </div>
          <h1 className="text-3xl font-black font-['Orbitron'] text-slate-900 tracking-tight">CITY TELEMETRY</h1>
          <p className="text-slate-500 text-sm font-medium mt-1">Real-time geospatial overview of active sentinel nodes and tracked targets.</p>
        </div>
        <div className="flex gap-3">
           <button 
            onClick={() => setShowLayers(!showLayers)}
            className={`flex items-center gap-3 px-6 py-3.5 rounded-2xl text-xs font-black transition-all shadow-sm active:scale-95 uppercase tracking-widest border ${showLayers ? 'bg-slate-900 text-white border-slate-900' : 'bg-white border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50'}`}
          >
            <Layers size={18} />
            Map Layers
            {activeLayers.filter(l => l.active).length > 0 && (
               <span className="bg-amber-500 text-black text-[9px] px-2 py-0.5 rounded-full">{activeLayers.filter(l => l.active).length}</span>
            )}
          </button>
          <button 
            onClick={() => setShowConfig(!showConfig)}
            className="flex items-center gap-3 bg-slate-900 text-white px-6 py-3.5 rounded-2xl text-xs font-black hover:bg-slate-800 transition-all shadow-xl shadow-slate-900/10 active:scale-95 uppercase tracking-widest"
          >
            <Settings size={18} />
            System Config
          </button>
        </div>
      </header>

      <div className="flex-1 relative flex overflow-hidden">
        {/* Left Tactical Toolbar */}
        <div className="w-24 bg-white border-r border-slate-100 flex flex-col items-center py-10 gap-8 z-20 shadow-2xl">
           <button onClick={() => toast.info('Awaiting tactical target selection...')} className="p-4 bg-slate-900 rounded-[20px] text-white shadow-xl shadow-slate-900/20 active:scale-90 transition-all">
             <Target size={24} />
           </button>
           <button onClick={() => toast('Scanning for nearby anomalies...')} className="p-4 text-slate-400 hover:text-slate-900 hover:bg-slate-50 rounded-[20px] transition-all">
             <Eye size={24} />
           </button>
           <div className="w-12 h-[1px] bg-slate-100 my-2" />
           <button className="p-4 text-slate-400 hover:text-slate-900 hover:bg-slate-50 rounded-[20px] transition-all">
             <Plus size={24} />
           </button>
           <button className="p-4 text-slate-400 hover:text-slate-900 hover:bg-slate-50 rounded-[20px] transition-all">
             <Minus size={24} />
           </button>
           <div className="flex-1" />
           <button className="p-4 text-slate-400 hover:text-slate-900 hover:bg-slate-50 rounded-[20px] transition-all mb-4">
             <Info size={24} />
           </button>
        </div>

        {/* Main Map Content with Overlays */}
        <div className="flex-1 relative bg-slate-100 overflow-hidden">
           <div className="absolute inset-0">
             <CityMap />
           </div>
           
           {/* Dynamic Data Overlay */}
           <div className="absolute bottom-10 left-10 z-10 flex gap-6">
              <div className="bg-slate-950/80 backdrop-blur-xl border border-white/10 p-6 rounded-[32px] text-white shadow-2xl min-w-[240px]">
                 <div className="flex items-center gap-3 mb-4 text-amber-500">
                    <Zap size={18} />
                    <span className="text-[10px] font-black uppercase tracking-[0.2em]">Signal Processing</span>
                 </div>
                 <div className="space-y-4">
                    <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-slate-400">
                       <span>Active Nodes</span>
                       <span className="text-white">152 / 160</span>
                    </div>
                    <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-slate-400">
                       <span>Total Area</span>
                       <span className="text-white">142.5 KM²</span>
                    </div>
                 </div>
              </div>
           </div>
        </div>

        {/* Right HUD: Legend & Layers */}
        <div className="absolute top-8 right-8 z-30 w-80 flex flex-col gap-6">
           <AnimatePresence>
           {showLayers && (
             <motion.div 
               initial={{ opacity: 0, x: 20 }}
               animate={{ opacity: 1, x: 0 }}
               exit={{ opacity: 0, x: 20 }}
               className="bg-white/95 backdrop-blur-2xl border border-slate-200 p-8 rounded-[40px] shadow-2xl space-y-8"
             >
                <div className="flex items-center justify-between">
                  <h4 className="text-[10px] font-black text-slate-900 uppercase tracking-[0.3em]">Tactical Layers</h4>
                  <button onClick={() => setShowLayers(false)} className="p-2 hover:bg-slate-100 rounded-full transition-all text-slate-400"><X size={16} /></button>
                </div>
                <div className="space-y-4">
                   {activeLayers.map((layer) => (
                     <button 
                       key={layer.id}
                       onClick={() => toggleLayer(layer.id)}
                       className={`w-full flex items-center justify-between p-4 rounded-2xl border transition-all ${layer.active ? 'bg-slate-900 border-slate-900 shadow-xl shadow-slate-900/10' : 'bg-slate-50 border-slate-100 hover:border-slate-200'}`}
                     >
                        <span className={`text-xs font-black uppercase tracking-tight ${layer.active ? 'text-white' : 'text-slate-600'}`}>{layer.label}</span>
                        <div className={`w-10 h-5 rounded-full relative transition-colors ${layer.active ? 'bg-amber-500' : 'bg-slate-300'}`}>
                           <div className={`absolute top-1 w-3 h-3 bg-white rounded-full shadow-sm transition-all ${layer.active ? 'right-1' : 'left-1'}`} />
                        </div>
                     </button>
                   ))}
                </div>
             </motion.div>
           )}
           </AnimatePresence>

           <div className="bg-white/90 backdrop-blur-2xl border border-slate-200 p-8 rounded-[40px] shadow-2xl">
              <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-8">Navigation Legend</h4>
              <div className="space-y-6">
                 <div className="flex items-center gap-4">
                   <div className="w-4 h-4 bg-amber-500 rounded-full shadow-[0_0_12px_#f59e0b]" />
                   <div className="flex flex-col">
                      <span className="text-xs font-black text-slate-800 uppercase tracking-tight">Tracked Subject</span>
                      <span className="text-[9px] font-bold text-slate-400 uppercase">Vector active</span>
                   </div>
                 </div>
                 <div className="flex items-center gap-4">
                   <div className="w-3.5 h-3.5 bg-slate-900 rounded-full shadow-lg" />
                   <div className="flex flex-col">
                      <span className="text-xs font-black text-slate-800 uppercase tracking-tight">Sentinel Node</span>
                      <span className="text-[9px] font-bold text-slate-400 uppercase">Operational</span>
                   </div>
                 </div>
                 <div className="flex items-center gap-4">
                   <div className="w-10 h-1 bg-amber-500/40 border-t border-dashed border-amber-500" />
                   <div className="flex flex-col">
                      <span className="text-xs font-black text-slate-800 uppercase tracking-tight">Projected Path</span>
                      <span className="text-[9px] font-bold text-slate-400 uppercase">AI Extrapolation</span>
                   </div>
                 </div>
              </div>
           </div>
        </div>
      </div>

      {/* Advanced Config Modal */}
      <AnimatePresence>
      {showConfig && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm"
        >
          <motion.div 
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            className="bg-white rounded-[40px] w-full max-w-lg shadow-[0_40px_100px_rgba(0,0,0,0.4)] overflow-hidden border border-slate-200"
          >
            <div className="p-8 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <h3 className="font-['Orbitron'] font-black text-slate-900 uppercase tracking-widest text-sm">G-Mapping Calibration</h3>
              <button onClick={() => setShowConfig(false)} className="p-3 hover:bg-slate-100 rounded-full transition-all text-slate-400">
                <X size={20} />
              </button>
            </div>
            <div className="p-10 space-y-8">
               <div className="space-y-6">
                  <div className="bg-slate-50 p-6 rounded-[24px] border border-slate-100 flex items-center gap-6">
                     <div className="p-3 bg-white rounded-2xl shadow-sm text-blue-500">
                        <MapIcon size={24} />
                     </div>
                     <div className="flex-1">
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5">Universal Coordinate System</p>
                        <select className="w-full bg-transparent text-sm font-black text-slate-900 outline-none pb-1 border-b border-slate-200">
                           <option>WGS 84 (GPS STANDARD)</option>
                           <option>UTM ZONE 43N (TACTICAL)</option>
                           <option>ISRO BHUVAN (VRS)</option>
                        </select>
                     </div>
                  </div>
                  <div className="bg-slate-50 p-6 rounded-[24px] border border-slate-100 flex items-center gap-6">
                     <div className="p-3 bg-white rounded-2xl shadow-sm text-emerald-500">
                        <Shield size={24} />
                     </div>
                     <div className="flex-1">
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Precision Refinement</p>
                        <div className="flex items-center justify-between mt-2">
                           <p className="text-xs font-black text-slate-800 uppercase tracking-tight">Quantum Correction (0.5m)</p>
                           <div className="w-12 h-6 bg-emerald-500 rounded-full relative">
                              <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm" />
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
               <button onClick={handleConfigUpdate} className="w-full py-5 bg-slate-900 text-white rounded-[24px] font-black uppercase tracking-[0.3em] text-[10px] shadow-2xl shadow-slate-900/30 active:scale-95 transition-all">
                Synchronize Global Grid
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
      </AnimatePresence>
    </div>
  );
};

export default CityMapTracking;
