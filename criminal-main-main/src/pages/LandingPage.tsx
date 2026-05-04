import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  Shield, 
  Target, 
  Zap, 
  Globe, 
  Cpu, 
  ArrowRight,
  ChevronRight,
  X,
  Play,
  Menu
} from 'lucide-react';
import { motion } from 'framer-motion';
import SentinelLogo from '../components/SentinelLogo';

const LandingPage = () => {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const features = [
    {
      icon: <Target className="text-amber-500" size={32} />,
      title: "Identity Continuity",
      description: "Advanced multi-node person tracking that maintains single identity integrity across thousands of cameras."
    },
    {
      icon: <Zap className="text-amber-500" size={32} />,
      title: "Instant Correlation",
      description: "Automated person-vehicle association using behavioral heuristics and neural trait matching."
    },
    {
      icon: <Globe className="text-amber-500" size={32} />,
      title: "Global Grid Sync",
      description: "Seamless synchronization of biometric data and tracking vectors across disparate city grids."
    },
    {
      icon: <Cpu className="text-amber-500" size={32} />,
      title: "Neural Forensics",
      description: "Execute complex natural language searches across archived footage to identify specific event patterns."
    },
    {
      icon: <Shield className="text-amber-500" size={32} />,
      title: "Blockchain Integrity",
      description: "All evidence logs are sealed with immutable hashes, ensuring 100% data integrity for legal audits."
    },
    {
      icon: <Play className="text-amber-500" size={32} />,
      title: "3D Virtual Perp Walk",
      description: "Synthesize witness reviews into dynamic 3D avatar reconstructions for advanced analysis."
    }
  ];

  return (
    <div className="min-h-screen bg-[#020617] text-white selection:bg-amber-500/30 font-['Inter']">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-amber-600/10 blur-[120px] rounded-full" />
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      </div>

      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-[#020617]/80 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
             <SentinelLogo size={40} className="text-amber-500" />
             <span className="text-xl font-black tracking-tighter font-['Orbitron']">SENTINEL_GRID</span>
          </div>

          <div className="hidden md:flex items-center gap-10">
             <a href="#features" className="text-sm font-bold text-slate-400 hover:text-white transition-colors uppercase tracking-widest">Capabilities</a>
             <a href="#about" className="text-sm font-bold text-slate-400 hover:text-white transition-colors uppercase tracking-widest">Architecture</a>
             <Link to="/app" className="bg-white text-black px-6 py-2.5 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-amber-400 transition-all shadow-xl shadow-white/5">
                Access Console
             </Link>
          </div>

          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden p-2 text-slate-400">
             {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      <main className="relative z-10 pt-32">
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-6 py-20 lg:py-40 text-center">
           <motion.div 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full mb-8"
           >
              <div className="w-2 h-2 bg-amber-500 rounded-full animate-pulse" />
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-amber-500">v4.0.2 Global Deployment Active</span>
           </motion.div>
           
           <motion.h1 
             initial={{ opacity: 0, scale: 0.95 }}
             animate={{ opacity: 1, scale: 1 }}
             className="text-6xl md:text-8xl lg:text-[100px] font-black tracking-tighter leading-none mb-10"
           >
              SEE EVERYTHING.<br />
              <span className="bg-gradient-to-r from-amber-200 via-amber-500 to-amber-200 bg-clip-text text-transparent">PREVENT ANYTHING.</span>
           </motion.h1>

           <motion.p 
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             transition={{ delay: 0.2 }}
             className="text-slate-400 text-lg md:text-xl max-w-3xl mx-auto mb-12 font-medium leading-relaxed"
           >
              The world's most advanced AI-driven urban surveillance platform. 
              Sentinel Grid leverages neural traits and behavior heuristics to protect cities in real-time.
           </motion.p>

           <motion.div 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.3 }}
             className="flex flex-col sm:flex-row items-center justify-center gap-6"
           >
              <button onClick={() => navigate('/app')} className="w-full sm:w-auto bg-white text-black px-10 py-5 rounded-[22px] font-black uppercase tracking-[0.2em] text-xs hover:bg-amber-400 transition-all flex items-center justify-center gap-3">
                 Deploy Mainframe <ArrowRight size={18} />
              </button>
              <button className="w-full sm:w-auto bg-white/5 border border-white/10 px-10 py-5 rounded-[22px] font-black uppercase tracking-[0.2em] text-xs hover:bg-white/10 transition-all">
                 Review Tech Stack
              </button>
           </motion.div>
        </section>

        {/* Features Grid */}
        <section id="features" className="max-w-7xl mx-auto px-6 py-40">
           <div className="text-center mb-24">
              <h2 className="text-xs font-black text-amber-500 uppercase tracking-[0.4em] mb-4">Core Capacities</h2>
              <h3 className="text-4xl md:text-5xl font-black tracking-tight uppercase">Next-Gen Surveillance Architecture</h3>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, i) => (
                <div key={i} className="group p-10 bg-white/5 border border-white/10 rounded-[40px] hover:bg-white/[0.08] transition-all hover:translate-y-[-10px] duration-500">
                   <div className="mb-8 p-4 bg-white/5 rounded-2xl w-max group-hover:scale-110 transition-transform duration-500">
                      {feature.icon}
                   </div>
                   <h4 className="text-2xl font-black mb-4 tracking-tight uppercase">{feature.title}</h4>
                   <p className="text-slate-400 font-medium leading-relaxed">{feature.description}</p>
                   <div className="mt-8 pt-8 border-t border-white/5 flex items-center gap-2 text-amber-500 text-[10px] font-black uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all">
                      Read Documentation <ChevronRight size={14} />
                   </div>
                </div>
              ))}
           </div>
        </section>

        {/* Tech Showcase */}
        <section id="about" className="py-40 bg-white/5 relative overflow-hidden">
           <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row items-center gap-20">
              <div className="lg:w-1/2">
                 <h2 className="text-5xl font-black tracking-tighter leading-none mb-10 uppercase">
                    Tactical Map & <br /> <span className="text-amber-500">Neural Sync.</span>
                 </h2>
                 <p className="text-slate-400 text-lg mb-12 font-medium">
                    Sentinel Grid's mapping engine provides sub-millimeter geospatial precision, visualizing every active node, person trail, and vehicle path 
                    in a single, unified interface.
                 </p>
                 <div className="space-y-6">
                    {[
                      "Real-time Identity Re-Identification",
                      "Predictive Movement Analysis",
                      "Automated Threat Escalation",
                      "Cross-Node Metadata Synchronization"
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-4">
                         <div className="p-1 bg-amber-500 rounded-full"><ChevronRight size={12} className="text-black" /></div>
                         <span className="font-bold text-slate-300 uppercase tracking-widest text-xs">{item}</span>
                      </div>
                    ))}
                 </div>
              </div>
              <div className="lg:w-1/2 relative">
                 <div className="aspect-square bg-gradient-to-br from-amber-500/20 to-blue-600/20 rounded-[60px] border border-white/10 p-2 shadow-2xl relative group overflow-hidden">
                    <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=800')] bg-cover opacity-40 grayscale group-hover:scale-110 transition-transform duration-1000" />
                    <div className="absolute inset-0 flex items-center justify-center">
                       <div className="bg-black/60 backdrop-blur-xl p-8 rounded-3xl border border-white/20 shadow-2xl text-center">
                          <Cpu size={48} className="text-amber-500 mx-auto mb-4 animate-pulse" />
                          <p className="font-black text-xs uppercase tracking-[0.3em]">AI Engine v4 Active</p>
                       </div>
                    </div>
                 </div>
              </div>
           </div>
        </section>

        {/* CTA Footer */}
        <footer className="py-40 text-center border-t border-white/5">
           <div className="max-w-4xl mx-auto px-6">
              <h2 className="text-4xl md:text-6xl font-black tracking-tighter uppercase mb-10">Secure Your Grid Today.</h2>
              <button onClick={() => navigate('/app')} className="bg-amber-500 text-black px-12 py-6 rounded-[32px] font-black uppercase tracking-[0.2em] text-sm hover:bg-amber-400 transition-all shadow-2xl shadow-amber-500/20 active:scale-95 mb-10">
                 Establish Global Node
              </button>
              <div className="flex justify-center gap-8 mb-10 text-[9px] font-black text-slate-500 uppercase tracking-widest">
                 <Link to="/login" className="hover:text-amber-500 transition-colors">Sentinel Authentication</Link>
                 <span className="text-white/5">|</span>
                 <a href="#" className="hover:text-white transition-colors">Privacy Protocol</a>
                 <span className="text-white/5">|</span>
                 <a href="#" className="hover:text-white transition-colors">Neural Assets</a>
              </div>
              <div className="text-slate-500 text-[10px] font-black uppercase tracking-[0.4em] pt-10 border-t border-white/5">
                 © 2024 Sentinel Grid Technologies — Secure Urban Protection
              </div>
           </div>
        </footer>
      </main>
    </div>
  );
};

export default LandingPage;
