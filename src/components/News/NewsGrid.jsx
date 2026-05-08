import { useNews } from "../../context/NewsContext";
import { FaExternalLinkAlt, FaSyncAlt } from "react-icons/fa";

const NewsGrid = () => {
  const { news, loading, error, refreshNews } = useNews();

  if (error) {
    return (
      <div className="w-full py-12 flex flex-col items-center justify-center text-red-600 bg-red-50 dark:bg-red-900/20 rounded-xl border border-red-100 dark:border-red-900/30">
        <p className="mb-4 font-semibold">{error}</p>
        <button
          onClick={refreshNews}
          className="flex items-center px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition shadow-lg shadow-red-500/20"
        >
          <FaSyncAlt className="mr-2" /> Retry Connection
        </button>
      </div>
    );
  }

  if (loading && news.length === 0) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="animate-pulse bg-[#f3ede2] dark:bg-slate-700 h-80 rounded-2xl border border-[#d8cfc0] dark:border-slate-700"></div>
        ))}
      </div>
    );
  }

  if (news.length === 0) {
    return (
      <div className="w-full py-12 text-center text-[#6b7280] dark:text-slate-500 bg-[#f8f4ec] dark:bg-[#14213d] rounded-2xl border border-[#d8cfc0] dark:border-slate-700">
        <p className="font-medium">No news articles found in this sector.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
      {news.map((article, idx) => (
        <a 
          key={idx}
          href={article.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex flex-col h-full bg-[#f8f4ec] border border-[#d8cfc0] shadow-sm dark:bg-[#14213d] dark:border-slate-700 rounded-2xl overflow-hidden hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
        >
          <div className="h-48 overflow-hidden bg-[#faf7f2] dark:bg-[#081028] relative flex-shrink-0">
            {article.urlToImage ? (
              <img 
                src={article.urlToImage} 
                alt={article.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                onError={(e) => { e.target.style.display = 'none'; }}
              />
            ) : (
              <div className="flex items-center justify-center w-full h-full text-[#6b7280] opacity-50 uppercase text-[10px] font-bold tracking-widest">
                Telemetry Preview Unavailable
              </div>
            )}
            <div className="absolute top-3 left-3 bg-blue-600/90 text-white text-[10px] uppercase font-bold tracking-wider px-2 py-1 rounded-full backdrop-blur-md shadow-sm">
              {article.source?.name || 'Sector Unknown'}
            </div>
          </div>
          
          <div className="p-6 flex-1 flex flex-col">
            <h3 className="font-bold text-lg leading-tight mb-2 line-clamp-2 text-[#1f2937] dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
              {article.title}
            </h3>
            
            <p className="text-xs text-[#6b7280] dark:text-slate-400 mb-3 font-medium uppercase tracking-wide opacity-80">
              {new Date(article.publishedAt).toLocaleDateString(undefined, {
                year: 'numeric', month: 'short', day: 'numeric'
              })} &bull; {article.author || "Mission Correspondent"}
            </p>
            
            <p className="text-sm text-[#6b7280] dark:text-slate-400 mb-6 line-clamp-3 leading-relaxed">
              {article.description || "Detailed briefing data for this event is currently restricted or unavailable."}
            </p>
            
            <div className="mt-auto pt-4 border-t border-[#d8cfc0] dark:border-slate-700/50 flex items-center justify-between text-sm font-bold text-blue-600 dark:text-blue-400 group-hover:text-blue-700 dark:group-hover:text-blue-300 transition-colors">
              <span>Read Full Report</span>
              <FaExternalLinkAlt className="text-xs transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </div>
          </div>
        </a>
      ))}
    </div>
  );
};

export default NewsGrid;
