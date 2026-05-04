import { useAppContext } from '../context/AppContext';
import { MapPin, Shield, ExternalLink, ChevronRight } from 'lucide-react';
import { toast } from 'sonner';

const DetectionTable = () => {
  const { detections, people, setSelectedSubject } = useAppContext();

  const handleRowClick = (personId: string) => {
    const person = people.find(p => p.id === personId);
    if (person) {
      setSelectedSubject(person);
      toast.info(`Retrieving full forensic audit for ${person.name}...`);
    } else {
      toast.error('Identity core not found for this detection index.');
    }
  };

  return (
    <div className="bg-white rounded-[32px] overflow-hidden flex flex-col h-full shadow-sm">
      <div className="p-8 border-b border-slate-100 flex items-center justify-between bg-slate-50/30">
        <div className="flex items-center gap-4">
           <div className="p-2 bg-slate-900 text-white rounded-xl">
              <ExternalLink size={18} />
           </div>
           <h3 className="font-['Orbitron'] text-xs font-black tracking-widest text-slate-800 uppercase">
             Neural Detection Logs
           </h3>
        </div>
        <span className="text-[10px] bg-slate-100 text-slate-600 px-4 py-2 rounded-xl font-black tracking-wider shadow-sm border border-slate-200 uppercase">Archive Count: {detections.length}</span>
      </div>

      <div className="flex-1 overflow-x-auto overflow-y-auto custom-scrollbar">
        <table className="w-full text-left border-collapse">
          <thead className="sticky top-0 bg-white/95 backdrop-blur-md z-10 border-b border-slate-100 shadow-sm">
            <tr>
              <th className="px-8 py-5 text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] first:pl-10">Target Subject</th>
              <th className="px-8 py-5 text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Node / Geo-Zone</th>
              <th className="px-8 py-5 text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] text-center">Confidence</th>
              <th className="px-8 py-5 text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Risk Profile</th>
              <th className="px-8 py-5 text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] text-right last:pr-10">Timestamp</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {detections.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-8 py-24 text-center text-slate-400 text-sm font-bold uppercase tracking-widest italic">Monitoring global sentinel grid... No visual matches acquired.</td>
              </tr>
            ) : (
              detections.map((det) => {
                const person = people.find(p => p.id === det.personId);
                
                return (
                  <tr 
                    key={det.id} 
                    onClick={() => det.personId && handleRowClick(det.personId)}
                    className="hover:bg-slate-50 transition-all group cursor-pointer active:bg-slate-100"
                  >
                    <td className="px-8 py-5 first:pl-10">
                      <div className="flex items-center gap-5">
                        <div className="w-12 h-12 rounded-2xl border border-slate-200 overflow-hidden bg-slate-100 shadow-sm group-hover:scale-105 transition-transform duration-500">
                          <img src={det.thumbnail} alt="Target" className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <div className="text-sm font-black text-slate-900 group-hover:text-amber-600 transition-colors flex items-center gap-2">
                            {person?.name || 'Unknown Subject'}
                            <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                          </div>
                          <div className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest mt-1">ID-SYNC: {det.id.slice(0, 8)}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-5">
                      <div className="flex flex-col">
                        <div className="text-xs font-black text-slate-800 mb-1.5">{det.cameraId}</div>
                        <div className="text-[10px] text-slate-400 font-bold flex items-center gap-2 uppercase tracking-widest">
                          <MapPin size={12} className="text-amber-500" />
                          Geo-Zone {Math.floor(Math.random() * 12) + 1}
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-5 text-center">
                      <div className="inline-block px-4 py-2 rounded-xl bg-slate-50 border border-slate-100 shadow-sm">
                        <span className={`text-xs font-black font-mono tracking-tighter ${det.confidence > 0.9 ? 'text-emerald-600' : 'text-amber-600'}`}>
                          {Math.round(det.confidence * 100)}%
                        </span>
                      </div>
                    </td>
                    <td className="px-8 py-5">
                        <div className={`text-[9px] font-black px-4 py-2 rounded-xl border flex items-center gap-2 w-max shadow-sm uppercase tracking-[0.1em]
                          ${det.riskLevel === 'CRITICAL' ? 'border-rose-200 text-rose-600 bg-rose-50' : 
                            det.riskLevel === 'HIGH' ? 'border-orange-200 text-orange-600 bg-orange-50' :
                            det.riskLevel === 'MEDIUM' ? 'border-amber-200 text-amber-600 bg-amber-50' :
                            'border-emerald-200 text-emerald-600 bg-emerald-50'}`}
                        >
                          <Shield size={14} className="opacity-80" />
                          {det.riskLevel}
                        </div>
                    </td>
                    <td className="px-8 py-5 text-right last:pr-10">
                      <div className="flex flex-col">
                        <span className="text-xs font-black text-slate-900 tracking-tight">
                           {new Date(det.timestamp).toLocaleTimeString()}
                        </span>
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mt-1">
                           {new Date(det.timestamp).toLocaleDateString()}
                        </span>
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
  );
};

export default DetectionTable;
