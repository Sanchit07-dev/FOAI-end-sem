import { useEffect, useRef } from "react";
import { MapContainer, TileLayer, Marker, Polyline, Tooltip as LeafletTooltip, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { useISS } from "../../context/ISSContext";
import L from "leaflet";
import { FaSyncAlt, FaExclamationTriangle } from "react-icons/fa";

// Create a glowing, pulsating custom icon for the ISS
const createCustomIcon = () => {
  return L.divIcon({
    className: "custom-iss-icon",
    html: `
      <div class="relative flex items-center justify-center w-10 h-10">
        <div class="absolute w-full h-full bg-blue-500 rounded-full opacity-30 animate-ping"></div>
        <div class="relative w-5 h-5 bg-blue-600 border-2 border-white rounded-full shadow-[0_0_20px_rgba(37,99,235,0.9)] flex items-center justify-center">
          <div class="w-1.5 h-1.5 bg-white rounded-full"></div>
        </div>
      </div>
    `,
    iconSize: [40, 40],
    iconAnchor: [20, 20],
  });
};

const RecenterMap = ({ position }) => {
  const map = useMap();
  useEffect(() => {
    if (position) {
      map.setView([position.lat, position.lon], map.getZoom(), {
        animate: true,
        duration: 1
      });
    }
  }, [position, map]);
  return null;
};

const ISSMap = () => {
  const { position, history, loading, error, refreshISS, totalTracked } = useISS();
  const mapRef = useRef(null);
  const issIcon = useRef(createCustomIcon());

  // Split history into segments to handle Antimeridian (Date Line) crossings
  const getSegments = () => {
    if (history.length < 2) return [];
    const segments = [];
    let currentSegment = [[history[0].lat, history[0].lon]];

    for (let i = 1; i < history.length; i++) {
      const prev = history[i - 1];
      const curr = history[i];

      // If the longitude jump is more than 180 degrees, it crossed the date line
      if (Math.abs(curr.lon - prev.lon) > 180) {
        segments.push(currentSegment);
        currentSegment = [];
      }
      currentSegment.push([curr.lat, curr.lon]);
    }
    segments.push(currentSegment);
    return segments;
  };

  if (loading && !position) {
    return (
      <div className="h-96 w-full flex flex-col items-center justify-center bg-[#f8f4ec] border border-[#d8cfc0] shadow-sm dark:bg-[#14213d] dark:border-slate-700 rounded-2xl transition-colors duration-300">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-500/20 border-b-blue-600 mb-4"></div>
        <p className="text-[#6b7280] dark:text-slate-400 text-[10px] font-bold uppercase tracking-widest animate-pulse">Synchronizing Orbit...</p>
      </div>
    );
  }

  if (error && !position) {
    return (
      <div className="h-96 w-full flex flex-col items-center justify-center bg-[#f8f4ec] border border-[#d8cfc0] shadow-sm dark:bg-[#14213d] dark:border-slate-700 rounded-2xl p-8 text-center transition-colors duration-300">
        <FaExclamationTriangle className="text-4xl text-amber-500 mb-4" />
        <h3 className="text-lg font-bold text-[#1f2937] dark:text-white mb-2">Telemetry Lost</h3>
        <p className="text-[#6b7280] dark:text-slate-400 text-sm mb-6 max-w-xs">{error}</p>
        <button
          onClick={refreshISS}
          className="flex items-center px-6 py-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 active:scale-95 transition-all font-semibold shadow-lg shadow-blue-500/20"
        >
          <FaSyncAlt className={`mr-2 ${loading ? 'animate-spin' : ''}`} /> Re-acquire Signal
        </button>
      </div>
    );
  }

  const segments = getSegments();

  return (
    <div className="relative h-[450px] w-full bg-[#f8f4ec] border border-[#d8cfc0] shadow-sm dark:bg-[#14213d] dark:border-slate-700 rounded-2xl overflow-hidden group transition-colors duration-300">
      {/* HUD Overlay */}
      <div className="absolute top-4 left-4 z-[400] bg-[#f8f4ec]/95 dark:bg-[#081028]/95 backdrop-blur-md p-4 rounded-xl shadow-xl border border-[#d8cfc0] dark:border-slate-700 text-[10px] font-bold text-[#1f2937] dark:text-slate-200 transition-all pointer-events-none">
        <div className="flex justify-between gap-8 mb-2 pb-2 border-b border-[#d8cfc0]/50 dark:border-slate-700/50">
          <span className="text-[#6b7280] dark:text-slate-400 uppercase tracking-widest">Latitudinal</span>
          <span className="font-mono text-blue-600 dark:text-blue-400">{position?.lat?.toFixed(6)}°</span>
        </div>
        <div className="flex justify-between gap-8 mb-3">
          <span className="text-[#6b7280] dark:text-slate-400 uppercase tracking-widest">Longitudinal</span>
          <span className="font-mono text-blue-600 dark:text-blue-400">{position?.lon?.toFixed(6)}°</span>
        </div>
        <div className="flex items-center gap-2 pt-1">
          <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
          <span className="uppercase tracking-widest opacity-70">Uplink Active: {totalTracked} Packets</span>
        </div>
      </div>
      
      {/* Control Buttons */}
      <div className="absolute bottom-4 right-4 z-[400] flex flex-col gap-2">
        <button 
          onClick={refreshISS}
          className="p-3 bg-[#f3ede2] dark:bg-[#081028] rounded-xl shadow-lg hover:bg-[#e8dfd1] dark:hover:bg-slate-800 transition-all border border-[#d8cfc0] dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 text-[#1f2937] dark:text-slate-300 group"
          title="Manual Sync"
        >
          <FaSyncAlt className={`${loading ? 'animate-spin' : ''} group-hover:rotate-180 transition-transform duration-500`} />
        </button>
      </div>

      {position && (
        <MapContainer 
          center={[position.lat, position.lon]} 
          zoom={3} 
          scrollWheelZoom={true}
          style={{ height: "100%", width: "100%", zIndex: 10 }}
          ref={mapRef}
          zoomControl={false}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
            className="dark:filter dark:invert-[.9] dark:hue-rotate-180 dark:contrast-[.8]"
          />
          
          {segments.map((segment, idx) => (
            <Polyline 
              key={idx}
              positions={segment} 
              color="#3b82f6" 
              weight={4} 
              opacity={0.8}
              dashArray="1, 10"
              lineCap="round"
            />
          ))}

          <Marker position={[position.lat, position.lon]} icon={issIcon.current}>
            <LeafletTooltip direction="top" offset={[0, -15]} opacity={1} permanent={false}>
              <div className="px-2 py-1 font-black text-[10px] uppercase tracking-widest text-blue-600">ISS Unit 25544</div>
            </LeafletTooltip>
          </Marker>
          <RecenterMap position={position} />
        </MapContainer>
      )}
    </div>
  );
};

export default ISSMap;
