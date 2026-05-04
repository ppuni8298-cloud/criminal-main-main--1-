import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useAppContext } from '../context/AppContext';
import { Share2, Crosshair, Map as MapIcon } from 'lucide-react';
import { toast } from 'sonner';

// Custom dive icons used for markers instead of default leaflet icons
const CityMap = () => {
  const { detections, cameras } = useAppContext();
  const mapRef = useRef<L.Map | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const markersRef = useRef<L.LayerGroup | null>(null);
  const tileLayerRef = useRef<L.TileLayer | null>(null);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    // Initialize map - Centered on India
    mapRef.current = L.map(containerRef.current, {
      center: [20.5937, 78.9629],
      zoom: 5,
      zoomControl: false,
      attributionControl: false
    });

    // Add Light TileLayer (CartoDB Positron)
    tileLayerRef.current = L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
      maxZoom: 19,
      attribution: '&copy; OpenStreetMap contributors &copy; CARTO'
    }).addTo(mapRef.current);

    // Add LayerGroup for markers
    markersRef.current = L.layerGroup().addTo(mapRef.current);

    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (tileLayerRef.current) {
      tileLayerRef.current.setUrl(isDarkMode ? 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png' : 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png');
    }
  }, [isDarkMode]);

  // Update markers when detections or cameras change
  useEffect(() => {
    if (!mapRef.current || !markersRef.current) return;

    // Clear existing markers
    markersRef.current.clearLayers();

    // Add Camera Markers
    cameras.forEach(cam => {
      const customCamIcon = L.divIcon({
        className: 'custom-div-icon',
        html: `<div class="w-2 h-2 bg-slate-800 border-2 border-white rounded-full shadow-lg"></div>`,
        iconSize: [8, 8],
        iconAnchor: [4, 4]
      });

      const marker = L.marker(cam.coordinates, { icon: customCamIcon })
        .bindPopup(`
          <div class="p-2 min-w-[120px]">
            <h3 class="font-bold text-slate-800 text-xs uppercase tracking-wider mb-1">${cam.id}</h3>
            <p class="text-[10px] text-slate-500 font-medium mb-1">${cam.location}</p>
            <span class="inline-block px-2 py-0.5 rounded text-[8px] font-bold uppercase ${cam.status === 'ONLINE' ? 'bg-emerald-100 text-emerald-600' : 'bg-rose-100 text-rose-600'}">
              ${cam.status}
            </span>
          </div>
        `);
      markersRef.current?.addLayer(marker);
    });

    // Add Recent Detection Markers
    detections.slice(0, 10).forEach(det => {
      const customIcon = L.divIcon({
        className: 'custom-div-icon',
        html: '<div class="w-4 h-4 bg-amber-500 border-2 border-white rounded-full shadow-[0_0_12px_rgba(245,158,11,0.6)] animate-pulse"></div>',
        iconSize: [16, 16],
        iconAnchor: [8, 8]
      });

      const marker = L.marker(det.location, { icon: customIcon })
        .bindPopup(`
          <div class="text-[10px] p-1">
            <span class="font-bold text-amber-600 uppercase tracking-widest block mb-1">Target Detection</span>
            <div class="flex items-center gap-2">
              <span class="font-bold text-slate-800">ID: ${det.personId || 'Unknown'}</span>
              <span class="text-slate-400">• ${Math.round(det.confidence * 100)}% Match</span>
            </div>
          </div>
        `);
      markersRef.current?.addLayer(marker);
    });

    // Handle polyline for featured subject
    const featuredPersonId = detections.find(d => d.personId && d.personId !== 'P-003')?.personId;
    const movementPath = detections
      .filter(d => d.personId === featuredPersonId)
      .sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime())
      .map(d => d.location) as [number, number][];

    if (movementPath.length > 1) {
      const polyline = L.polyline(movementPath, {
        color: '#f59e0b',
        weight: 3,
        opacity: 0.8,
        dashArray: '8, 8'
      });
      markersRef.current?.addLayer(polyline);
    }
  }, [detections, cameras]);

  return (
    <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col h-full relative group shadow-sm">
      <div className="absolute top-4 right-4 z-[400] flex flex-col gap-2">
        <button 
          onClick={() => mapRef.current?.setView([20.5937, 78.9629], 5)}
          className="bg-white border border-slate-200 p-2.5 rounded-xl text-slate-400 hover:text-slate-900 hover:border-slate-400 transition-all shadow-lg active:scale-95"
        >
          <Crosshair size={18} />
        </button>
        <button 
          onClick={() => toast.success('Coordinates copied to clipboard & shared to dispatch.')}
          className="bg-white border border-slate-200 p-2.5 rounded-xl text-slate-400 hover:text-slate-900 transition-all shadow-lg active:scale-95"
        >
          <Share2 size={18} />
        </button>
      </div>

      <div className="absolute bottom-6 left-6 z-[400] bg-white/90 backdrop-blur-xl border border-slate-200 p-5 rounded-2xl min-w-[220px] shadow-2xl">
        <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-4 flex items-center justify-between">
          <span className="flex items-center gap-2">
            <MapIcon size={12} className="text-amber-500" />
            Tactical Map
          </span>
          <button onClick={() => setIsDarkMode(!isDarkMode)} className="text-slate-900 font-bold hover:underline">Toggle Layer</button>
        </h4>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-500 font-bold uppercase tracking-tight">Status</span>
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 bg-emerald-500 rounded-full" />
              <span className="text-xs font-bold text-slate-800 tracking-tighter shrink-0 uppercase">Operational</span>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-500 font-bold uppercase tracking-tight">Active Nodes</span>
            <span className="text-xs font-bold text-slate-900 font-mono">{cameras.filter(c => c.status === 'ONLINE').length}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-500 font-bold uppercase tracking-tight">Targets</span>
            <span className="text-xs font-bold text-amber-600 font-mono">{new Set(detections.map(d => d.personId)).size}</span>
          </div>
        </div>
      </div>

      <div 
        ref={containerRef}
        className="flex-1 z-0 grayscale-[0.2] transition-all duration-500"
        style={{ height: '100%', width: '100%' }}
      />
    </div>
  );
};

export default CityMap;
