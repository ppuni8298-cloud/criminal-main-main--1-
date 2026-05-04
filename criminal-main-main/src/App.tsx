import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import SubjectDatabase from './pages/SubjectDatabase';
import EvidenceLogs from './pages/EvidenceLogs';
import CityMapTracking from './pages/CityMapTracking';
import IncidentAlerts from './pages/IncidentAlerts';
import IoTSecurity from './pages/IoTSecurity';
import AdminPanel from './pages/AdminPanel';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import SubjectProfileModal from './components/SubjectProfileModal';
import SplashScreen from './components/SplashScreen';
import { AppProvider, useAppContext } from './context/AppContext';
import { Toaster } from 'sonner';
import { useState, useEffect } from 'react';

const AppContent = () => {
  const { selectedSubject, setSelectedSubject, isAdmin } = useAppContext();
  const [isBooting, setIsBooting] = useState(false);
  const location = useLocation();

  useEffect(() => {
    // Trigger splash screen on first entry to /app or related routes
    if (location.pathname.startsWith('/app') && !sessionStorage.getItem('sentinel_booted')) {
      setIsBooting(true);
    }
  }, [location.pathname]);

  const handleBootComplete = () => {
    setIsBooting(false);
    sessionStorage.setItem('sentinel_booted', 'true');
  };

  return (
    <>
      {isBooting && <SplashScreen onComplete={handleBootComplete} />}
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        
        {/* Protected Application Routes */}
        <Route path="/app" element={<DashboardLayout><Dashboard /></DashboardLayout>} />
        <Route path="/subjects" element={<DashboardLayout><SubjectDatabase /></DashboardLayout>} />
        <Route path="/map" element={<DashboardLayout><CityMapTracking /></DashboardLayout>} />
        <Route path="/alerts" element={<DashboardLayout><IncidentAlerts /></DashboardLayout>} />
        <Route path="/security" element={<DashboardLayout><IoTSecurity /></DashboardLayout>} />
        <Route path="/evidence" element={<DashboardLayout><EvidenceLogs /></DashboardLayout>} />
        
        {/* Admin Explicit Route - Protected */}
        <Route 
          path="/admin" 
          element={
            isAdmin ? (
              <DashboardLayout><AdminPanel /></DashboardLayout>
            ) : (
              <Navigate to="/login" replace />
            )
          } 
        />
        
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      {/* Global Subject Profile Modal */}
      {selectedSubject && (
        <SubjectProfileModal 
          person={selectedSubject} 
          onClose={() => setSelectedSubject(null)} 
        />
      )}
      
      <Toaster richColors position="top-right" closeButton />
    </>
  );
};

// Layout for the main application pages
const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex h-screen bg-white text-slate-900 overflow-hidden font-['Inter']">
      <Sidebar />
      <main className="flex-1 flex flex-col min-w-0 relative bg-[#f8fafc]">
        {/* Subtle Grid Background */}
        <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.4]" 
          style={{
            backgroundImage: 'radial-gradient(#e2e8f0 1px, transparent 1.5px)',
            backgroundSize: '32px 32px'
          }} 
        />
        
        <div className="relative z-10 flex flex-col h-full overflow-hidden">
          {children}
        </div>
      </main>
    </div>
  );
};

function App() {
  return (
    <AppProvider>
      <Router>
        <AppContent />
      </Router>
    </AppProvider>
  );
}

export default App;
