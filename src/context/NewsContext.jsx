import { createContext, useContext, useState, useEffect, useCallback } from "react";
import { getNews } from "../services/api";
import { useLocalStorage } from "../hooks/useLocalStorage";
import toast from "react-hot-toast";

const NewsContext = createContext();

export const NewsProvider = ({ children }) => {
  const [cachedNews, setCachedNews] = useLocalStorage("news-cache", { data: [], timestamp: null });
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOption, setSortOption] = useState("date"); // date, source
  const [sourceFilter, setSourceFilter] = useState("");

  const fetchNewsData = useCallback(async (force = false) => {
    try {
      setLoading(true);
      const now = new Date().getTime();
      
      // Check cache valid for 15 minutes
      if (!force && cachedNews.timestamp && (now - cachedNews.timestamp < 15 * 60 * 1000) && cachedNews.data.length > 0) {
        setNews(cachedNews.data);
        setLoading(false);
        return;
      }

      const articles = await getNews();
      // Filter out removed articles
      const validArticles = articles.filter(a => a.title && a.title !== "[Removed]");
      
      setNews(validArticles);
      setCachedNews({ data: validArticles, timestamp: now });
      setError(null);
    } catch (err) {
      setError("Failed to fetch news. Please try again later.");
      console.error(err);
      if (cachedNews.data.length > 0) {
        setNews(cachedNews.data);
      }
    } finally {
      setLoading(false);
    }
  }, [cachedNews, setCachedNews]);

  useEffect(() => {
    fetchNewsData();
  }, [fetchNewsData]);

  const refreshNews = async () => {
    await fetchNewsData(true);
    toast.success("News refreshed!");
  };

  const getFilteredNews = () => {
    let filtered = [...news];
    
    if (sourceFilter) {
      filtered = filtered.filter(article => article.source?.name === sourceFilter);
    }
    
    if (searchQuery) {
      filtered = filtered.filter(article => 
        article.title?.toLowerCase().includes(searchQuery.toLowerCase()) || 
        article.description?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (sortOption === "date") {
      filtered.sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt));
    } else if (sortOption === "source") {
      filtered.sort((a, b) => (a.source?.name || "").localeCompare(b.source?.name || ""));
    }

    return filtered;
  };

  const getSourceStats = () => {
    const counts = {};
    news.forEach(article => {
      const name = article.source?.name || "Unknown";
      counts[name] = (counts[name] || 0) + 1;
    });
    return Object.entries(counts)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 6);
  };

  const filteredNews = getFilteredNews();

  return (
    <NewsContext.Provider
      value={{
        news: filteredNews,
        rawNews: news,
        totalTracked: news.length,
        filteredTracked: filteredNews.length,
        getSourceStats,
        loading,
        error,
        searchQuery,
        setSearchQuery,
        sortOption,
        setSortOption,
        sourceFilter,
        setSourceFilter,
        refreshNews
      }}
    >
      {children}
    </NewsContext.Provider>
  );
};

export const useNews = () => useContext(NewsContext);
