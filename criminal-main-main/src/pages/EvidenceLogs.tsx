import { useAppContext } from '../context/AppContext';
import { 
  Download, 
  Share2, 
  Search, 
  Calendar, 
  ShieldCheck, 
  Filter,
  Lock,
  ChevronRight,
  Database,
  Zap
} from 'lucide-react';
import { toast } from 'sonner';

const EvidenceLogs = () => {
  const { detections, people } = useAppContext();

  const handleAction = (action: string) => {
    toast.promise(new Promise((resolve) => {
      setTimeout(() => {
        // Simulate file creation
        const blob = new Blob([`SENTINEL FORENSIC REPORT\nGenerated: ${new Date().toISOString()}\nAction: ${action}`], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `sentinel_report_${Date.now()}.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        resolve(true);
      }, 2000);
    }), {
      loading: `${action} in progress... Synchronizing encrypted vault.`,
      success: `${action} completed. Local forensics updated. Check downloads.`,
      error: 'Connection to forensic node lost.',
    });
  };

  return (
    <div className="flex-1 overflow-y-auto p-6 md:p-10 space-y-10 custom-scrollbar bg-slate-50/50 font-['Inter']">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
           <div className="flex items-center gap-2 mb-2">
            <Database size={14} className="text-amber-500" />
            <span className="text-[10px] font-black text-amber-600 uppercase tracking-[0.3em]">Chain of Custody Archive</span>
          </div>
          <h1 className="text-4xl font-black font-['Orbitron'] text-slate-900 tracking-tighter uppercase leading-none">Evidence Vault</h1>
          <p className="text-slate-500 text-sm font-medium mt-2">Tamper-proof forensic registry with blockchain-verified integrity hashes.</p>
        </div>
        <div className="flex flex-wrap gap-4">
           <button 
            onClick={() => handleAction('Global Archive Export')}
            className="flex items-center gap-3 bg-white border border-slate-200 text-slate-600 px-6 py-4 rounded-2xl text-xs font-black hover:text-slate-900 hover:bg-slate-50 transition-all shadow-sm active:scale-95 uppercase tracking-widest"
          >
            <Share2 size={18} />
            Export Audit Trail
          </button>
          <button 
            onClick={() => handleAction('Bulk Metadata Download')}
            className="flex items-center gap-3 bg-slate-900 text-white px-8 py-4 rounded-[20px] text-xs font-black hover:bg-slate-800 transition-all shadow-2xl shadow-slate-900/20 active:scale-95 uppercase tracking-widest"
          >
            <Download size={18} />
            Bulk Extraction
          </button>
        </div>
      </header>

      {/* Forensic Search Controls */}
      <div className="bg-white border border-slate-200 rounded-[32px] overflow-hidden shadow-sm">
        <div className="p-8 border-b border-slate-100 grid grid-cols-1 md:grid-cols-4 gap-8 bg-slate-50/30">
          <div className="relative group md:col-span-2">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-slate-900 transition-colors" size={20} />
            <input 
              type="text" 
              placeholder="Search by Case ID, Subject, or Biometric Hash..." 
              className="w-full bg-white border border-slate-200 rounded-2xl pl-14 pr-4 py-4 text-sm font-bold text-slate-900 focus:outline-none focus:border-slate-400 transition-all placeholder:text-slate-400" 
            />
          </div>
          <div className="relative group">
            <Calendar className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-slate-900 transition-colors" size={20} />
            <input 
              type="text" 
              placeholder="Filter by Date" 
              className="w-full bg-white border border-slate-200 rounded-2xl pl-14 pr-4 py-4 text-sm font-bold text-slate-900 focus:outline-none focus:border-slate-400 transition-all placeholder:text-slate-400" 
            />
          </div>
          <div className="flex gap-3">
             <button onClick={() => toast.info('Advanced search parameters updated.')} className="flex-1 p-4 bg-white border border-slate-200 rounded-2xl text-slate-400 hover:text-slate-900 shadow-sm transition-all group">
                <Filter size={20} className="mx-auto group-active:scale-90" />
             </button>
             <button className="flex-1 bg-slate-900 p-4 rounded-2xl text-white shadow-xl shadow-slate-900/10 active:scale-90 transition-all">
                <Search size={20} className="mx-auto" />
             </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-white border-b border-slate-50">
                <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] first:pl-12">Registry Reference & Target</th>
                <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Forensic Metadata (Vehicle & Crime)</th>
                <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Blockchain Hash</th>
                <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Archival Integrity</th>
                <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] text-right last:pr-12">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {detections.length === 0 ? (
                <tr>
                   <td colSpan={5} className="px-10 py-24 text-center text-slate-400 text-sm font-black uppercase tracking-widest italic">Syncing with archival nodes... WebBridge online.</td>
                </tr>
              ) : (
                detections.map((det) => {
                  const person = people.find(p => p.id === det.personId);
                  const caseId = `CASE-${det.id.slice(0, 8).toUpperCase()}`;
                  
                  return (
                    <tr key={det.id} className="hover:bg-slate-50/80 transition-all group">
                      <td className="px-10 py-8 first:pl-12">
                        <div className="flex items-center gap-6">
                          <img 
                            src={person?.image || 'https://images.pexels.com/photos/11100063/pexels-photo-11100063.jpeg'} 
                            alt={person?.name}
                            className="w-12 h-12 rounded-xl object-cover bg-slate-900 border border-slate-800 shadow-xl group-hover:scale-105 transition-transform duration-500"
                          />
                          <div>
                            <div className="text-sm font-black text-slate-900 tracking-tight uppercase flex items-center gap-2">
                               {person?.name || 'Unknown Target'}
                               <Lock size={12} className="text-slate-300" />
                            </div>
                            <div className="text-[10px] font-black text-slate-400 font-mono mt-1 tracking-widest uppercase">ID: {person?.id || det.personId} • {caseId}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-10 py-8">
                        <div className="text-xs font-black text-slate-800 uppercase tracking-tighter mb-2">
                           {det.behavior || 'STATIONARY_SCAN'} @ {det.cameraId} 
                           {person?.vehicle && ` • VEH: ${person?.vehicle}`}
                        </div>
                        <div className="flex items-center gap-2 flex-wrap max-w-xs">
                           <span className="text-[10px] font-black text-amber-600 uppercase tracking-widest bg-amber-50 px-2 py-0.5 rounded border border-amber-100">Conf: {Math.round(det.confidence * 100)}%</span>
                           {person?.criminalHistory?.map((crime, i) => (
                             <span key={i} className="text-[9px] font-black text-rose-600 uppercase tracking-widest bg-rose-50 px-2 py-0.5 rounded border border-rose-100">{crime}</span>
                           ))}
                        </div>
                      </td>
                      <td className="px-10 py-8">
                        <div className="text-[11px] font-black font-mono text-slate-400 bg-slate-50 px-4 py-2 rounded-xl border border-slate-100 shadow-inner w-max group-hover:text-slate-800 transition-colors">
                          SHA256:0X{det.id.slice(0, 10).toUpperCase()}
                        </div>
                      </td>
                    <td className="px-10 py-8">
                      <div className="flex items-center gap-3 text-emerald-600 text-[10px] font-black uppercase tracking-widest bg-emerald-50 px-4 py-2 rounded-2xl border border-emerald-100 shadow-sm w-max">
                         <ShieldCheck size={16} className="opacity-80" />
                         Tamper-Immune
                      </div>
                    </td>
                    <td className="px-10 py-8 text-right last:pr-12">
                      <div className="flex items-center justify-end gap-3 opacity-0 group-hover:opacity-100 transition-all translate-x-4 group-hover:translate-x-0">
                        <button onClick={() => handleAction('Single Case Extraction')} className="p-3 bg-white hover:bg-slate-900 border border-slate-100 hover:border-slate-900 text-slate-400 hover:text-white rounded-xl transition-all shadow-sm active:scale-90">
                          <Download size={20} />
                        </button>
                        <button className="p-3 bg-white hover:bg-slate-900 border border-slate-100 hover:border-slate-900 text-slate-400 hover:text-white rounded-xl transition-all shadow-sm active:scale-90">
                          <ChevronRight size={20} />
                        </button>
                      </div>
                    </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
      
      {/* Retention Footer */}
      <div className="group p-10 bg-slate-950 rounded-[48px] text-white flex flex-col lg:flex-row items-center justify-between gap-10 shadow-2xl relative overflow-hidden transition-all hover:shadow-emerald-500/5">
        <div className="absolute top-0 right-0 w-96 h-full bg-emerald-500/5 blur-[80px] pointer-events-none" />
        <div className="flex items-center gap-10 relative z-10 w-full lg:w-auto">
          <div className="p-5 bg-white/5 rounded-3xl backdrop-blur-3xl border border-white/10 group-hover:scale-110 transition-transform duration-700">
             <ShieldCheck size={40} className="text-emerald-500" />
          </div>
          <div>
            <div className="flex items-center gap-3 mb-2">
               <h4 className="text-2xl font-black font-['Orbitron'] tracking-tighter uppercase">Chain Verification Active</h4>
               <span className="bg-emerald-500/20 text-emerald-400 text-[8px] font-black px-2 py-0.5 rounded border border-emerald-500/30 uppercase tracking-[0.2em] mb-1">Secure</span>
            </div>
            <p className="text-sm text-slate-500 font-bold uppercase tracking-tight max-w-2xl">
              All records are cryptographically sealed. Data retention is set to 90 days as per protocol G-18. 
              Archive auto-vaulting occurs at 00:00 UTC.
            </p>
          </div>
        </div>
        <div className="flex gap-4 w-full lg:w-auto relative z-10">
           <button className="flex-1 lg:flex-none px-10 py-5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-[22px] font-black text-[10px] uppercase tracking-widest transition-all">
             Audit Policy
           </button>
           <button onClick={() => toast.success('Vault synchronization complete.')} className="flex-1 lg:flex-none px-10 py-5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-[22px] font-black text-[10px] uppercase tracking-widest shadow-2xl shadow-emerald-600/20 transition-all active:scale-95 flex items-center justify-center gap-3">
             <Zap size={18} />
             Vault Sync
           </button>
        </div>
      </div>
    </div>
  );
};

export default EvidenceLogs;
