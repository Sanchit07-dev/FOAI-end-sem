import { createContext, useContext, useState, useEffect, useCallback, useRef } from "react";
import { fetchISSLiveData, fetchAstronauts } from "../services/issService";
import toast from "react-hot-toast";

const ISSContext = createContext();

export const ISSProvider = ({ children }) => {
  const [position, setPosition] = useState(null);
  const [history, setHistory] = useState([]);
  const [speed, setSpeed] = useState(0);
  const [speedHistory, setSpeedHistory] = useState([]);
  const [astronauts, setAstronauts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [totalTracked, setTotalTracked] = useState(0);

  const fetchIntervalRef = useRef(null);
  const isFetchingRef = useRef(false);
  const hasInitializedRef = useRef(false);

  const fetchISSData = useCallback(async (isInitialOrManual = false) => {
    // Prevent overlapping requests which cause 429 Rate Limit errors
    if (isFetchingRef.current) return;
    
    try {
      isFetchingRef.current = true;
      console.log(`[ISS Context] Fetching telemetry... (Manual: ${isInitialOrManual})`);
      
      const data = await fetchISSLiveData();
      
      if (!data) throw new Error("No telemetry data received.");

      const newPos = {
        lat: data.lat,
        lon: data.lon,
        timestamp: data.timestamp || Math.floor(Date.now() / 1000),
      };

      setPosition(newPos);
      setSpeed(data.velocity || 0);
      setTotalTracked(prev => prev + 1);
      
      const timeStr = new Date(newPos.timestamp * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      setSpeedHistory((prev) => {
        const updated = [...prev, { time: timeStr, speed: data.velocity || 0 }];
        return updated.slice(-20);
      });

      setHistory((prev) => {
        const updated = [...prev, newPos];
        return updated.slice(-100);
      });

      setError(null);
    } catch (err) {
      console.warn("[ISS Context] Fetch failed:", err.message);
      // Only show error UI if we have no existing position
      if (!position || isInitialOrManual) {
        setError(err.message);
      }
    } finally {
      isFetchingRef.current = false;
      if (isInitialOrManual) setLoading(false);
    }
  }, [position]);

  const fetchInitialData = useCallback(async () => {
    // Strict Mode guard to prevent double-initialization in dev
    if (hasInitializedRef.current) return;
    hasInitializedRef.current = true;

    setLoading(true);
    await Promise.all([
      fetchISSData(true),
      fetchAstronauts().then(data => setAstronauts(data.crew))
    ]);
    setLoading(false);
  }, [fetchISSData]);

  const refreshISS = async () => {
    if (isFetchingRef.current) {
      toast.error("Telemetry link is busy. Stand by.");
      return;
    }
    toast.loading("Re-establishing link...", { id: "iss-sync" });
    await fetchISSData(true);
    if (!error) {
      toast.success("Link established!", { id: "iss-sync" });
    } else {
      toast.error("Failed to re-acquire signal.", { id: "iss-sync" });
    }
  };

  useEffect(() => {
    fetchInitialData();

    // INCREASED TO 30 SECONDS to avoid 429 rate limits in dev/multiple tabs
    fetchIntervalRef.current = setInterval(() => {
      fetchISSData(false);
    }, 30000);

    return () => {
      if (fetchIntervalRef.current) clearInterval(fetchIntervalRef.current);
    };
  }, [fetchInitialData, fetchISSData]);

  return (
    <ISSContext.Provider
      value={{
        position,
        history,
        speed,
        speedHistory,
        astronauts,
        loading,
        error,
        totalTracked,
        refreshISS,
      }}
    >
      {children}
    </ISSContext.Provider>
  );
};

export const useISS = () => useContext(ISSContext);
