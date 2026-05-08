import { useNews } from "../../context/NewsContext";
import { FaSearch, FaSyncAlt } from "react-icons/fa";

const NewsFilters = () => {
  const { searchQuery, setSearchQuery, sortOption, setSortOption, sourceFilter, setSourceFilter, refreshNews, loading } = useNews();

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8 bg-[#f8f4ec] dark:bg-[#14213d] p-4 rounded-xl shadow-sm border border-[#d8cfc0] dark:border-slate-700 transition-colors duration-300">
      <div className="relative w-full sm:w-96">
        <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#6b7280] dark:text-slate-500" />
        <input
          type="text"
          placeholder="Search science news..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-2 bg-[#faf7f2] border border-[#d8cfc0] dark:bg-[#081028] dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-[#1f2937] dark:text-white placeholder-[#6b7280] dark:placeholder-slate-500 transition-colors"
        />
      </div>
      
      <div className="flex items-center gap-4 w-full sm:w-auto">
        {sourceFilter && (
          <button
            onClick={() => setSourceFilter("")}
            className="text-xs px-3 py-1.5 bg-[#f3ede2] text-[#1f2937] rounded-full hover:bg-[#e8dfd1] dark:bg-blue-900/30 dark:text-blue-400 dark:hover:bg-blue-900/50 transition-colors whitespace-nowrap font-semibold tracking-wide border border-[#d8cfc0] dark:border-blue-800"
          >
            Clear Filter: {sourceFilter}
          </button>
        )}
        <select
          value={sortOption}
          onChange={(e) => setSortOption(e.target.value)}
          className="w-full sm:w-auto px-4 py-2 bg-[#faf7f2] border border-[#d8cfc0] dark:bg-[#081028] dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-[#1f2937] dark:text-white cursor-pointer transition-colors"
        >
          <option value="date">Sort by Date</option>
          <option value="source">Sort by Source</option>
        </select>
        
        <button
          onClick={refreshNews}
          className="p-2 bg-[#f3ede2] text-[#1f2937] dark:bg-blue-900/40 dark:text-blue-400 rounded-lg hover:bg-[#e8dfd1] dark:hover:bg-blue-900/60 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 border border-[#d8cfc0] dark:border-blue-800"
          title="Refresh News"
        >
          <FaSyncAlt className={`${loading ? 'animate-spin' : ''}`} />
        </button>
      </div>
    </div>
  );
};

export default NewsFilters;
