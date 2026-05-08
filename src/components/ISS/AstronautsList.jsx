import { useISS } from "../../context/ISSContext";
import { FaUserAstronaut } from "react-icons/fa";

const AstronautsList = () => {
  const { astronauts, loading, error } = useISS();

  // Astronaut list handles error internally by showing fallback data via the service
  // Loading state and empty states are handled below in the render logic.

  return (
    <div className="bg-[#f8f4ec] border border-[#d8cfc0] shadow-sm dark:bg-[#14213d] dark:border-slate-700 rounded-xl p-6 h-full flex flex-col transition-colors duration-300">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold flex items-center text-[#1f2937] dark:text-white uppercase tracking-wider text-xs opacity-70">
          <FaUserAstronaut className="mr-3 text-blue-500" />
          Crew in Space
        </h2>
        {!loading && astronauts && (
          <span className="bg-[#f3ede2] text-[#1f2937] dark:bg-blue-900/40 dark:text-blue-400 px-3 py-1 rounded-full text-sm font-bold border border-[#d8cfc0] dark:border-blue-800">
            {astronauts.length}
          </span>
        )}
      </div>

      <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
        {loading ? (
          <div className="space-y-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="animate-pulse flex items-center space-x-4">
                <div className="rounded-full bg-[#faf7f2] dark:bg-slate-700 h-10 w-10"></div>
                <div className="flex-1 space-y-2 py-1">
                  <div className="h-4 bg-[#faf7f2] dark:bg-slate-700 rounded w-3/4"></div>
                  <div className="h-3 bg-[#faf7f2] dark:bg-slate-700 rounded w-1/2"></div>
                </div>
              </div>
            ))}
          </div>
        ) : astronauts && astronauts.length > 0 ? (
          <ul className="space-y-4">
            {astronauts.map((astro, idx) => (
              <li key={idx} className="flex items-center p-3 rounded-lg bg-[#faf7f2] border border-[#d8cfc0] dark:bg-slate-800/50 dark:border-slate-700/50 hover:bg-[#f3ede2] dark:hover:bg-slate-700 transition-colors">
                <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400 flex items-center justify-center font-bold text-lg mr-4 border border-indigo-200 dark:border-indigo-800">
                  {astro.name.charAt(0)}
                </div>
                <div>
                  <p className="font-bold text-[#1f2937] dark:text-white">{astro.name}</p>
                  <p className="text-xs text-[#6b7280] dark:text-slate-400 font-medium tracking-wide">
                    {astro.craft || "ISS"}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-[#6b7280] dark:text-slate-500 text-sm">No astronauts currently on the ISS.</p>
        )}
      </div>
    </div>
  );
};

export default AstronautsList;
