import { Shield, Users, AlertTriangle, Camera } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const StatsOverview = () => {
  const { cameras, alerts, people } = useAppContext();
  
  const stats = [
    { label: 'Network Nodes', value: cameras.length, icon: Camera, color: 'text-dark-blue-600', bg: 'bg-slate-100', borderColor: 'border-slate-200' },
    { label: 'Tracked Subjects', value: people.length, icon: Users, color: 'text-amber-600', bg: 'bg-amber-50', borderColor: 'border-amber-100' },
    { label: 'Risk Alerts', value: alerts.filter(a => a.severity === 'CRITICAL' || a.severity === 'HIGH').length, icon: AlertTriangle, color: 'text-rose-600', bg: 'bg-rose-50', borderColor: 'border-rose-100' },
    { label: 'System Coverage', value: '88.2%', icon: Shield, color: 'text-emerald-600', bg: 'bg-emerald-50', borderColor: 'border-emerald-100' },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {stats.map((stat, i) => (
        <div key={i} className="bg-white border border-slate-200 p-6 rounded-2xl flex items-center gap-5 hover:border-slate-300 hover:shadow-md transition-all group">
          <div className={`${stat.bg} ${stat.color} p-4 rounded-xl group-hover:scale-105 transition-transform shadow-sm`}>
            <stat.icon size={26} />
          </div>
          <div>
            <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest mb-1">{stat.label}</p>
            <h3 className="text-3xl font-bold text-slate-900 font-['Orbitron']">{stat.value}</h3>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatsOverview;
