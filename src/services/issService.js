// VERIFIED WORKING PRODUCTION-SAFE ENDPOINT
const WHERETHEISS_URL = "https://api.wheretheiss.at/v1/satellites/25544";
const OPENNOTIFY_ASTROS_URL = "http://api.open-notify.org/astros.json"; // Astronauts fallback (HTTP)

const FALLBACK_ASTRONAUTS = [
  { name: "Oleg Kononenko", craft: "ISS" },
  { name: "Nikolai Chub", craft: "ISS" },
  { name: "Tracy Caldwell Dyson", craft: "ISS" },
  { name: "Matthew Dominick", craft: "ISS" },
  { name: "Michael Barratt", craft: "ISS" },
  { name: "Jeanette Epps", craft: "ISS" },
  { name: "Alexander Grebenkin", craft: "ISS" },
  { name: "Butch Wilmore", craft: "ISS" },
  { name: "Sunita Williams", craft: "ISS" }
];

export const fetchISSLiveData = async () => {
  try {
    // Using native fetch with cache: 'no-store' to ensure fresh data and bypass some caching issues
    // Adding timestamp as a query param to bypass some aggressive proxy caches
    const url = `${WHERETHEISS_URL}?t=${Date.now()}`;
    
    const response = await fetch(url, {
      method: 'GET',
      mode: 'cors',
      cache: 'no-store',
      headers: {
        'Accept': 'application/json'
      }
    });

    if (!response.ok) {
      throw new Error(`API responded with status: ${response.status}`);
    }

    const data = await response.json();
    
    // DEBUG LOG AS REQUESTED
    console.log("ISS API Response (Fetch):", data);
    
    return {
      lat: parseFloat(data.latitude),
      lon: parseFloat(data.longitude),
      velocity: parseFloat(data.velocity),
      timestamp: data.timestamp,
      success: true
    };
  } catch (error) {
    console.error("ISS API Fetch Failure:", error.message);
    throw new Error("Telemetry sync failed. The satellite tracking station is currently unreachable.");
  }
};

export const fetchAstronauts = async () => {
  try {
    // OpenNotify is often blocked by CORS or HTTPS, so we wrap it in a try/catch with fallback
    const response = await fetch(OPENNOTIFY_ASTROS_URL, { 
      method: 'GET',
      mode: 'cors' 
    });
    
    if (response.ok) {
      const data = await response.json();
      if (data && data.people) {
        return {
          crew: data.people.filter(p => p.craft === "ISS"),
          count: data.number,
          source: "live"
        };
      }
    }
    throw new Error("Live crew data unavailable");
  } catch (error) {
    console.warn("Using fallback astronaut data.");
    return {
      crew: FALLBACK_ASTRONAUTS,
      count: FALLBACK_ASTRONAUTS.length,
      source: "fallback"
    };
  }
};
