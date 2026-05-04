import { Person, Camera, Detection, RiskLevel } from '../types';

export const MOCK_PEOPLE: Person[] = [
  {
    id: 'P-001',
    name: 'Vikram Singh',
    age: 42,
    gender: 'male',
    image: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=600',
    criminalHistory: ['Grand Theft Auto', 'Armed Robbery'],
  },
  {
    id: 'P-002',
    name: 'Anjali Sharma',
    age: 34,
    gender: 'female',
    image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=600',
    criminalHistory: ['Espionage', 'Data Breach'],
  },
  {
    id: 'P-003',
    name: 'Unknown Subject',
    age: 0,
    gender: 'male',
    image: 'https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=600',
    criminalHistory: [],
  },
  {
    id: 'P-004',
    name: 'Rajesh Kumar',
    age: 29,
    gender: 'male',
    image: 'https://images.pexels.com/photos/428364/pexels-photo-428364.jpeg?auto=compress&cs=tinysrgb&w=600',
    criminalHistory: ['Digital Fraud', 'Identity Theft'],
  },
  {
    id: 'P-005',
    name: 'Priyanka Chopra',
    age: 38,
    gender: 'female',
    image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=600',
    criminalHistory: ['Tax Evasion'],
  },
  {
    id: 'P-006',
    name: 'Arjun Reddy',
    age: 31,
    gender: 'male',
    image: 'https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=600',
    criminalHistory: ['Money Laundering', 'Cyber Extortion'],
  },
  {
    id: 'P-007',
    name: 'Saira Banu',
    age: 27,
    gender: 'female',
    image: 'https://images.pexels.com/photos/712513/pexels-photo-712513.jpeg?auto=compress&cs=tinysrgb&w=600',
    criminalHistory: ['Smuggling'],
  }
];

export const MOCK_CAMERAS: Camera[] = [
  {
    id: 'CAM-DEL-01',
    location: 'New Delhi - Terminal 3',
    coordinates: [28.5562, 77.1000],
    status: 'ONLINE',
    lastActivity: new Date().toISOString(),
  },
  {
    id: 'CAM-MUM-01',
    location: 'Mumbai - Marine Drive',
    coordinates: [18.9431, 72.8236],
    status: 'ONLINE',
    lastActivity: new Date().toISOString(),
  },
  {
    id: 'CAM-BLR-01',
    location: 'Bengaluru - MG Road',
    coordinates: [12.9756, 77.6067],
    status: 'ONLINE',
    lastActivity: new Date().toISOString(),
  },
  {
    id: 'CAM-KOL-01',
    location: 'Kolkata - Howrah Bridge',
    coordinates: [22.5851, 88.3468],
    status: 'ONLINE',
    lastActivity: new Date().toISOString(),
  },
  {
    id: 'CAM-HYD-01',
    location: 'Hyderabad - Charminar',
    coordinates: [17.3616, 78.4747],
    status: 'ONLINE',
    lastActivity: new Date().toISOString(),
  },
  {
    id: 'CAM-CHE-01',
    location: 'Chennai - Marina Beach',
    coordinates: [13.0475, 80.2824],
    status: 'ONLINE',
    lastActivity: new Date().toISOString(),
  }
];

const BEHAVIORS = [
  'Normal walking pattern',
  'Suspicious loitering detected',
  'Rapid movement (Running)',
  'Restricted zone entry attempt',
  'Following another individual',
  'Feed tampering attempt'
];

export const generateDetection = (camera: Camera): Detection => {
  const isIdentified = Math.random() > 0.4;
  const person = isIdentified ? MOCK_PEOPLE[Math.floor(Math.random() * (MOCK_PEOPLE.length - 1))] : MOCK_PEOPLE[2];
  const behavior = BEHAVIORS[Math.floor(Math.random() * BEHAVIORS.length)];
  
  let riskLevel: RiskLevel = 'LOW';
  if (behavior.includes('Restricted') || behavior.includes('Tampering')) riskLevel = 'CRITICAL';
  else if (behavior.includes('Loitering') || behavior.includes('Running')) riskLevel = 'HIGH';
  else if (isIdentified && person.criminalHistory.length > 0) riskLevel = 'MEDIUM';

  return {
    id: `DET-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
    personId: person.id,
    cameraId: camera.id,
    timestamp: new Date().toISOString(),
    confidence: Math.random() * 0.2 + 0.75, // 0.75 - 0.95
    riskLevel,
    thumbnail: person.image,
    location: camera.coordinates,
    behavior
  };
};
