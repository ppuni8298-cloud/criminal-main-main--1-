export type RiskLevel = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';

export interface Person {
  id: string;
  name: string;
  age: number;
  gender: 'male' | 'female' | 'other';
  image: string;
  criminalHistory: string[];
  lastSeen?: string;
  vehicle?: string;
}

export interface Camera {
  id: string;
  location: string;
  coordinates: [number, number]; // [lat, lng]
  status: 'ONLINE' | 'OFFLINE';
  lastActivity: string;
}

export interface Detection {
  id: string;
  personId: string | null; // null if unknown
  cameraId: string;
  timestamp: string;
  confidence: number;
  riskLevel: RiskLevel;
  thumbnail: string;
  location: [number, number];
  behavior: string;
}

export interface Alert {
  id: string;
  detectionId: string;
  type: string;
  severity: RiskLevel;
  timestamp: string;
  isRead: boolean;
}
