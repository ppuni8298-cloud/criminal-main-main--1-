import React, { useState } from 'react';
import { 
  Maximize2, 
  ShieldCheck, 
  Camera as CameraIcon, 
  Video, 
  Lock, 
  RefreshCcw, 
  Users, 
  Target, 
  Activity
} from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';

const feedImages = [
  "https://images.pexels.com/photos/5380642/pexels-photo-5380642.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1", // masked person
  "https://images.pexels.com/photos/60504/security-protection-anti-theft-software-60504.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1", // hacker/thief
  "https://images.pexels.com/photos/4481326/pexels-photo-4481326.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
  "https://images.pexels.com/photos/5063462/pexels-photo-5063462.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
];

const LiveFeeds = () => {
  const { cameras, detections, people, setSelectedSubject } = useAppContext();
  const [selectedCamId, setSelectedCamId] = useState(cameras[0].id);
  const [isRecording, setIsRecording] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const [feedImageIndex, setFeedImageIndex] = useState(0);
  const [showFlash, setShowFlash] = useState(false);

  const activeCamera = cameras.find(c => c.id === selectedCamId) || cameras[0];
  const lastDetection = detections.find(d => d.cameraId === activeCamera.id);
  
  // Find person related to detection
  const detectedPerson = lastDetection ? people.find(p => p.id === lastDetection.personId) : null;
  const isCriminal = detectedPerson && detectedPerson.criminalHistory.length > 0;

  // Cycle images to simulate live movement or switching
  React.useEffect(() => {
    const interval = setInterval(() => {
      setFeedImageIndex(prev => (prev + 1) % feedImages.length);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  const handleCameraAction = (action: string) => {
    if (action === 'RECORD') {
      setIsRecording(!isRecording);
      toast(isRecording ? 'Stopping encrypted recording...' : 'Neural recording initialized.', {
        description: isRecording ? 'Video archive stored in Sentinel cloud.' : 'All metadata being indexed.',
        icon: <Video size={16} className={isRecording ? 'text-slate-400' : 'text-rose-500'} />,
      });
      return;
    }

    if (action === 'SNAP') {
      setShowFlash(true);
      setTimeout(() => setShowFlash(false), 200);
      toast.success('High-Res Screenshot Captured', {
        description: `Stored in archive as SNAP_${Date.now()}.jpg`
      });
      return;
    }

    if (action === 'PTZ_UP' || action === 'REFRESH') {
      setIsSearching(true);
      setTimeout(() => setIsSearching(false), 1500);
      toast.info('Re-syncing Node Alignment...', {
        description: 'Calibrating PTZ motors and neural focus.'
      });
      return;
    }
    
    toast.success(`${action} command executed for ${activeCamera.id}`, {
      description: 'Node response received in 12ms.'
    });
  };

  return (
    <div className={`bg-slate-900 border border-slate-800 rounded-[32px] overflow-hidden flex flex-col h-full shadow-2xl relative group/main transition-all duration-300 ${isRecording ? 'ring-2 ring-rose-600/50' : ''}`}>
      {/* Photo Flash Overlay */}
      <AnimatePresence>
        {showFlash && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-white z-[60] pointer-events-none"
          />
        )}
      </AnimatePresence>

      {/* Header HUD */}
      <div className="absolute top-0 left-0 w-full p-8 z-20 flex items-start justify-between pointer-events-none">
        <div className="flex flex-col gap-4">
           <div className="flex items-center gap-3 bg-black/40 backdrop-blur-md px-4 py-2 rounded-xl border border-white/10 pointer-events-auto">
              <div className={`w-2 h-2 ${isSearching ? 'bg-amber-500 animate-ping' : 'bg-rose-500 animate-pulse'} rounded-full shadow-[0_0_10px_#ef4444]`} />
              <h3 className="font-['Orbitron'] text-[10px] font-black tracking-[0.2em] text-white uppercase">
                {isSearching ? 'Searching Grid...' : `Live Sentinel Node: ${activeCamera.id}`}
              </h3>
           </div>
           
           <div className="flex gap-2 pointer-events-auto">
              <div className="bg-emerald-500/10 backdrop-blur-md border border-emerald-500/20 px-3 py-1.5 rounded-lg flex items-center gap-2">
                 <ShieldCheck size={14} className="text-emerald-500" />
                 <span className="text-[9px] font-black text-emerald-500 uppercase tracking-widest">Encrypted Stream</span>
              </div>
              {isRecording && (
                 <motion.div 
                   initial={{ opacity: 0, x: -10 }}
                   animate={{ opacity: 1, x: 0 }}
                   className="bg-rose-600 px-3 py-1.5 rounded-lg flex items-center gap-2 shadow-lg shadow-rose-600/20"
                 >
                    <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                    <span className="text-[9px] font-black text-white uppercase tracking-widest">Recording</span>
                 </motion.div>
              )}
           </div>
        </div>

        <div className="flex flex-col items-end gap-3 pointer-events-auto">
           <div className="bg-black/60 backdrop-blur-xl border border-white/10 p-5 rounded-2xl shadow-2xl min-w-[200px]">
              <div className="flex items-center gap-3 mb-4 text-amber-500">
                 <Activity size={16} />
                 <span className="text-[10px] font-black uppercase tracking-[0.2em]">Biometric Heuristics</span>
              </div>
              <div className="space-y-4">
                 <div>
                    <div className="flex justify-between text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1.5">
                       <span>Pulse Trace</span>
                       <span className="text-white">{isSearching ? '---' : '72 BPM'}</span>
                    </div>
                    <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                       <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: isSearching ? '20%' : '70%' }}
                        className={`h-full ${isSearching ? 'bg-slate-600' : 'bg-amber-500'}`}
                       />
                    </div>
                 </div>
                 <div className="flex justify-between items-center text-[9px] font-black uppercase tracking-widest">
                    <span className="text-slate-400">Gait Analysis</span>
                    <span className={isSearching ? 'text-slate-600' : 'text-emerald-500'}>{isSearching ? 'LOCKING...' : 'Normal (92%)'}</span>
                 </div>
                 <div className="flex justify-between items-center text-[9px] font-black uppercase tracking-widest">
                    <span className="text-slate-400">Object Link</span>
                    <span className={isSearching ? 'text-slate-600' : 'text-sky-500'}>{isSearching ? 'ID_TRACE' : 'Mobile Device'}</span>
                 </div>
              </div>
           </div>

           <div className="flex bg-black/40 backdrop-blur-md p-1.5 rounded-2xl border border-white/5 gap-1 shadow-xl">
              <button onClick={() => handleCameraAction('REFRESH')} className="p-2 text-white/40 hover:text-white hover:bg-white/10 rounded-lg transition-all"><RefreshCcw size={14} /></button>
              <button onClick={() => handleCameraAction('LOCK_NODE')} className="p-2 text-white/40 hover:text-white hover:bg-white/10 rounded-lg transition-all"><Lock size={14} /></button>
              <button onClick={() => handleCameraAction('SNAP')} className="p-2 text-white/40 hover:text-white hover:bg-white/10 rounded-lg transition-all"><CameraIcon size={14} /></button>
              <button onClick={() => handleCameraAction('RECORD')} className={`p-2 rounded-lg transition-all ${isRecording ? 'text-rose-500 bg-rose-500/10' : 'text-white/40 hover:text-white hover:bg-white/10'}`}><Video size={14} /></button>
           </div>
        </div>
      </div>

      <div className="relative flex-1 bg-black overflow-hidden">
        {/* Main Feed Image */}
        <AnimatePresence mode="wait">
          {!isSearching ? (
            <motion.img 
              key={feedImageIndex}
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1 }}
              src={feedImages[feedImageIndex]} 
              className="w-full h-full object-cover grayscale-[0.2]"
              alt="Surveillance Feed"
            />
          ) : (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex items-center justify-center bg-black z-10"
            >
               <div className="flex flex-col items-center gap-6">
                  <div className="relative">
                    <RefreshCcw size={48} className="text-amber-500 animate-spin" />
                    <div className="absolute inset-0 blur-lg bg-amber-500/20 animate-pulse" />
                  </div>
                  <p className="font-['Orbitron'] text-xs font-black text-amber-500 tracking-[0.4em] animate-pulse">SEARCHING_NODE_SIGNAL</p>
               </div>
               {/* Noise/Static Overlay */}
               <div className="absolute inset-0 opacity-[0.15] bg-[url('https://media.giphy.com/media/oEI9uWUicG5pI8lHAt/giphy.gif')] mix-blend-screen pointer-events-none" />
            </motion.div>
          )}
        </AnimatePresence>
        
        {/* Scanning Grids */}
        <div className="absolute inset-0 pointer-events-none">
           <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_#fff_1px,_transparent_1px)] bg-[size:40px_40px]" />
           <div className="absolute top-0 left-0 w-full h-[1px] bg-amber-500/50 shadow-[0_0_20px_#f59e0b] blur-[1px] animate-[scan_6s_linear_infinite]" />
           {/* Scanline Effect */}
           <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%] pointer-events-none" />
        </div>

        {/* Identity Continuity Overlay (Thief Tracker) */}
        <AnimatePresence mode="wait">
          {!isSearching && (
            <React.Fragment key={lastDetection?.id || 'static-box'}>
              <motion.div 
                initial={{ opacity: 0, scale: 0.9, rotateY: 30 }}
                animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                className={`absolute top-[40%] left-[35%] w-60 h-60 border ${isCriminal || !lastDetection ? 'border-rose-600/80 bg-rose-600/10' : 'border-amber-500/40'} pointer-events-none shadow-[0_0_50px_rgba(0,0,0,0.5)]`}
                style={{ perspective: '1000px' }}
              >
                 <div className={`absolute -top-[1px] -left-[1px] w-8 h-8 border-t-2 border-l-2 ${isCriminal || !lastDetection ? 'border-rose-600' : 'border-amber-500'} shadow-[0_0_15px_${isCriminal || !lastDetection ? '#e11d48' : '#f59e0b'}]`} />
                 <div className={`absolute -top-[1px] -right-[1px] w-8 h-8 border-t-2 border-r-2 ${isCriminal || !lastDetection ? 'border-rose-600' : 'border-amber-500'} shadow-[0_0_15px_${isCriminal || !lastDetection ? '#e11d48' : '#f59e0b'}]`} />
                 <div className={`absolute -bottom-[1px] -left-[1px] w-8 h-8 border-b-2 border-l-2 ${isCriminal || !lastDetection ? 'border-rose-600' : 'border-amber-500'} shadow-[0_0_15px_${isCriminal || !lastDetection ? '#e11d48' : '#f59e0b'}]`} />
                 <div className={`absolute -bottom-[1px] -right-[1px] w-8 h-8 border-b-2 border-r-2 ${isCriminal || !lastDetection ? 'border-rose-600' : 'border-amber-500'} shadow-[0_0_15px_${isCriminal || !lastDetection ? '#e11d48' : '#f59e0b'}]`} />
                
                 {/* Crosshair Center */}
                 <div className="absolute inset-0 flex items-center justify-center opacity-50">
                    <Target size={40} className={isCriminal || !lastDetection ? 'text-rose-500 animate-pulse' : 'text-amber-500'} />
                 </div>
                 
                 {/* ID Tag */}
                 <motion.div 
                   initial={{ rotateX: 45, y: -20, opacity: 0 }}
                   animate={{ rotateX: 0, y: 0, opacity: 1 }}
                   whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
                   onClick={() => detectedPerson && setSelectedSubject(detectedPerson)}
                   transition={{ delay: 0.2, duration: 0.6 }}
                   className={`absolute -bottom-20 left-1/2 -translate-x-1/2 ${isCriminal || !lastDetection ? 'bg-rose-600' : 'bg-amber-500'} text-white p-4 rounded-2xl shadow-[0_20px_40px_rgba(0,0,0,0.4)] flex items-center justify-center gap-4 border border-white/20 cursor-pointer pointer-events-auto group min-w-max`}
                 >
                    <div className="p-2 bg-black/20 rounded-lg">
                       <Users size={20} />
                    </div>
                    <div>
                       <p className="text-[10px] font-black uppercase tracking-widest leading-none mb-1 text-center">
                         {isCriminal || !lastDetection ? 'TARGET LOCKED: THIEF' : 'Subject Identified'}
                       </p>
                       <p className="text-xs font-black uppercase font-mono tracking-tighter text-center">
                         {detectedPerson ? detectedPerson.name : `UNKNOWN HOSTILE`}
                       </p>
                    </div>
                 </motion.div>

                 {/* Scan Animation */}
                 <motion.div 
                   animate={{ top: ['0%', '100%', '0%'] }}
                   transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                   className={`absolute inset-x-0 h-[1px] ${isCriminal || !lastDetection ? 'bg-rose-400' : 'bg-amber-300'} opacity-50 shadow-[0_0_10px_${isCriminal || !lastDetection ? '#fb7185' : '#fcd34d'}]`}
                 />
              </motion.div>
            </React.Fragment>
          )}
        </AnimatePresence>

        {/* HUD Data */}
        <div className="absolute bottom-10 left-10 right-10 flex items-end justify-between pointer-events-none text-white/40 text-[9px] font-black font-mono tracking-widest uppercase">
           <div className="space-y-1">
              <p>GPS: {activeCamera.coordinates[0].toFixed(4)} N, {activeCamera.coordinates[1].toFixed(4)} E</p>
              <p>NODE_STATUS: {isSearching ? 'INITIALIZING...' : 'NOMINAL_Grid_Sync'}</p>
              <p>LATENCY: {isSearching ? '---' : '42.1ms'}</p>
           </div>
           <div className="text-right space-y-1">
              <p>FPS: {isSearching ? '0' : Math.floor(Math.random() * (62 - 58) + 58)}</p>
              <p>AI_ENGINE: SENTINEL_V4_NEURAL</p>
              <p>EPOCH: {Date.now()}</p>
           </div>
        </div>
      </div>

      {/* Camera Selection */}
      <div className="p-6 grid grid-cols-4 gap-4 bg-slate-900/50 border-t border-slate-800 pointer-events-auto">
        {cameras.slice(0, 4).map((cam, idx) => (
          <button 
            key={cam.id} 
            onClick={() => {
              if (cam.id !== selectedCamId) {
                setSelectedCamId(cam.id);
                handleCameraAction('REFRESH');
              }
            }}
            className={`cursor-pointer group relative rounded-[20px] overflow-hidden border-2 transition-all p-0 ${cam.id === selectedCamId ? 'border-amber-500 scale-100 shadow-[0_0_20px_rgba(245,158,11,0.2)]' : 'border-slate-800 opacity-40 hover:opacity-100 hover:border-slate-700'}`}
          >
            <div className="h-20 w-full overflow-hidden">
              <img 
                 src={feedImages[idx]} 
                 className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                 alt={cam.location} 
              />
            </div>
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
               <Maximize2 size={24} className="text-white" />
            </div>
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950 p-2.5">
              <span className="text-[10px] font-black text-white block truncate uppercase tracking-tighter">{cam.id}</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default LiveFeeds;
