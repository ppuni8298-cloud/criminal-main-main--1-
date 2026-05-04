import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Person, Camera, Detection, Alert } from '../types';
import { MOCK_PEOPLE, MOCK_CAMERAS, generateDetection } from '../utils/simulation';
import { toast } from 'sonner';

interface AppContextType {
  people: Person[];
  setPeople: React.Dispatch<React.SetStateAction<Person[]>>;
  cameras: Camera[];
  setCameras: React.Dispatch<React.SetStateAction<Camera[]>>;
  detections: Detection[];
  alerts: Alert[];
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  addDetection: (detection: Detection) => void;
  markAlertAsRead: (alertId: string) => void;
  selectedSubject: Person | null;
  setSelectedSubject: (person: Person | null) => void;
  isAdmin: boolean;
  isLockdown: boolean;
  setIsLockdown: (locked: boolean) => void;
  login: (password: string) => boolean;
  logout: () => void;
  broadcastAlert: (message: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [people, setPeople] = useState<Person[]>(MOCK_PEOPLE);
  const [cameras, setCameras] = useState<Camera[]>(MOCK_CAMERAS);
  const [detections, setDetections] = useState<Detection[]>([]);
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [selectedSubject, setSelectedSubject] = useState<Person | null>(null);
  const [isAdmin, setIsAdmin] = useState(() => localStorage.getItem('sentinel_admin') === 'true');
  const [isLockdown, setIsLockdown] = useState(false);

  const addDetection = (detection: Detection) => {
    // If lockdown is active, ignore new detections (simulating isolation)
    if (isLockdown) return;
    
    setDetections(prev => [detection, ...prev].slice(0, 100));
    
    // Create alert if risk level is medium or higher
    if (detection.riskLevel !== 'LOW') {
      const newAlert: Alert = {
        id: `ALT-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
        detectionId: detection.id,
        type: detection.behavior,
        severity: detection.riskLevel,
        timestamp: detection.timestamp,
        isRead: false
      };
      setAlerts(prev => [newAlert, ...prev]);
    }
  };

  const markAlertAsRead = (alertId: string) => {
    setAlerts(prev => prev.map(a => a.id === alertId ? { ...a, isRead: true } : a));
  };

  const login = (password: string) => {
    if (password === 'admin123') { // Simple simulation for demo
      setIsAdmin(true);
      localStorage.setItem('sentinel_admin', 'true');
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAdmin(false);
    setIsLockdown(false);
    localStorage.removeItem('sentinel_admin');
    toast.message('Session Terminated', {
      description: 'Admin access revoked from current terminal.'
    });
  };

  const broadcastAlert = (message: string) => {
    toast.error('GLOBAL BROADCAST', {
      description: message,
      duration: 10000,
    });
  };

  // Simulate real-time detections
  useEffect(() => {
    const interval = setInterval(() => {
      const activeCameras = cameras.filter(c => c.status === 'ONLINE');
      if (activeCameras.length > 0) {
        const randomCamera = activeCameras[Math.floor(Math.random() * activeCameras.length)];
        const detection = generateDetection(randomCamera);
        addDetection(detection);
      }
    }, 5000); // New detection every 5 seconds

    return () => clearInterval(interval);
  }, [cameras, isLockdown]);

  return (
    <AppContext.Provider value={{
      people,
      cameras,
      setPeople,
      setCameras,
      detections,
      alerts,
      sidebarOpen,
      setSidebarOpen,
      addDetection,
      markAlertAsRead,
      selectedSubject,
      setSelectedSubject,
      isAdmin,
      isLockdown,
      setIsLockdown,
      login,
      logout,
      broadcastAlert
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppContext must be used within AppProvider');
  return context;
};
