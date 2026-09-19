import { useEffect, useState, useCallback } from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import NewsGrid from "../components/NewsGrid";
import Pagination from "../components/Pagination";
import NewsService from "../services/NewsService";

export default function Home() {
  const [page, setPage] = useState(1);
  const [news, setNews] = useState([]);
  const [category, setCategory] = useState("Sports");
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [error, setError] = useState("");

  const loadNews = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const articles = await NewsService(category, page, searchQuery);

      if (Array.isArray(articles)) {
        setNews(articles);
      } else {
        setNews([]);
        setError("No news found.");
      }
    } catch (err) {
      console.error(err);
      setError("Failed to fetch news.");
      setNews([]);
    } finally {
      setLoading(false);
    }
  }, [category, page, searchQuery]);

  useEffect(() => {
    loadNews();
  }, [loadNews]);

  useEffect(() => {
    const timer = setInterval(loadNews, 300000);
    return () => clearInterval(timer);
  }, [loadNews]);

  useEffect(() => {
    setPage(1);
    setSearchQuery(""); // Reset search when category changes
  }, [category]);

  const handleCategorySelect = (selectedCategory) => {
    setCategory(selectedCategory);
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
    setPage(1); // Reset page on new search
  };

  return (
    <div className="min-h-screen bg-[#fcfcfc] dark:bg-[#09090b] text-zinc-900 dark:text-zinc-100 transition-colors duration-300">
      <Navbar onSelectCategory={handleCategorySelect} />

      <Hero onSearch={handleSearch} />

      <main className="w-full px-4 sm:px-8 lg:px-16 py-12">
        {loading ? (
          <div className="text-center text-blue-500 font-serif">Loading latest stories...</div>
        ) : error ? (
          <div className="text-center text-red-500 font-serif">{error}</div>
        ) : news.length > 0 ? (
          <NewsGrid news={news} />
        ) : (
          <div className="text-center text-zinc-500 font-serif">
            No news available.
          </div>
        )}
      </main>

      <Pagination page={page} setPage={setPage} />
    </div>
  );
}