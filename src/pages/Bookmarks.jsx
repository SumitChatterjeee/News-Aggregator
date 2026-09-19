import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import Navbar from "../components/Navbar";

export default function Bookmarks() {
  const [bookmarks, setBookmarks] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchBookmarks();
  }, []);

  const fetchBookmarks = async () => {
    try {
      const res = await api.get("/bookmarks");
      setBookmarks(res.data.bookmarks);
    } catch (err) {
      navigate("/login");
    }
  };

  const deleteBookmark = async (id) => {
    try {
      await api.delete(`/bookmarks/${id}`);
      setBookmarks(bookmarks.filter((bookmark) => bookmark._id !== id));
    } catch (err) {
      alert("Failed to delete bookmark");
    }
  };

  return (
    <div className="min-h-screen bg-[#fcfcfc] dark:bg-[#09090b] text-zinc-900 dark:text-zinc-100 transition-colors duration-300">
      <Navbar />
      <div className="w-full px-4 sm:px-8 lg:px-16 py-12">

        <div className="mb-10 border-b border-zinc-200 dark:border-zinc-800 pb-4">
          <h1 className="text-4xl font-serif font-bold text-zinc-900 dark:text-zinc-100">
            My Bookmarks
          </h1>
        </div>

        {bookmarks.length === 0 ? (
          <p className="text-zinc-500 font-serif">No bookmarks found.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-12">

            {bookmarks.map((article) => (
              <div
                key={article._id}
                className="group flex flex-col h-full bg-transparent border-b border-zinc-200 dark:border-zinc-800 pb-6 transition-all"
              >
                <a href={article.url} target="_blank" rel="noreferrer" className="block overflow-hidden relative mb-4 rounded-sm">
                  <img
                    src={article.image || "/default-news.png"}
                    alt={article.title}
                    className="w-full h-48 object-cover transform group-hover:scale-105 transition-transform duration-500 ease-in-out"
                  />
                  <div className="absolute top-2 left-2 bg-black/70 text-white text-[10px] font-bold uppercase tracking-wider px-2 py-1 backdrop-blur-sm">
                    {article.source || "News"}
                  </div>
                </a>

                <h2 className="text-xl font-serif font-bold text-zinc-900 dark:text-zinc-100 leading-snug mb-3">
                  <a href={article.url} target="_blank" rel="noreferrer" className="group-hover:underline decoration-zinc-900 dark:decoration-zinc-100 decoration-1 underline-offset-4">
                    {article.title}
                  </a>
                </h2>

                <div className="flex items-center justify-between mt-auto pt-4 border-t border-zinc-100 dark:border-zinc-800/50">
                  <a
                    href={article.url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs font-bold uppercase tracking-wider text-zinc-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition"
                  >
                    Read Story →
                  </a>

                  <button
                    onClick={() => deleteBookmark(article._id)}
                    className="text-zinc-400 hover:text-red-600 transition"
                    title="Remove Bookmark"
                  >
                    <span className="material-symbols-outlined text-[20px]">delete</span>
                  </button>
                </div>

              </div>
            ))}

          </div>
        )}

      </div>
    </div>
  );
}