import { useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";
import SummaryModal from "./SummaryModal";
import ValidationModal from "./ValidationModal";

export default function NewsCard({ article }) {
  const navigate = useNavigate();
  const [showSummary, setShowSummary] = useState(false);
  const [showValidation, setShowValidation] = useState(false);

  const handleBookmark = async (e) => {
    e.preventDefault();
    try {
      await api.post("/bookmarks", {
        title: article.title,
        description: article.description,
        url: article.url,
        image: article.urlToImage,
        source: article.source?.name,
        publishedAt: article.publishedAt,
      });

      alert("Bookmark saved successfully!");
    } catch (err) {
      if (err.response?.status === 401) {
        console.log("Please login to save bookmarks.");
        navigate("/login");
      } else {
        alert("Already exist or Failed to save bookmark. ");
      }
    }
  };

  const handleSummary = (e) => {
    e.preventDefault();
    setShowSummary(true);
  }

  const handleValidate = (e) => {
    e.preventDefault();
    setShowValidation(true);
  }

  return (
    <div className="group flex flex-col h-full bg-transparent border-b border-zinc-200 dark:border-zinc-800 pb-6 transition-all">
      {/* Image */}
      <a href={article?.url} target="_blank" rel="noreferrer" className="block overflow-hidden relative mb-4 rounded-sm">
        <img
          src={article?.urlToImage || "/default-news.png"}
          alt="news"
          className="w-full h-56 object-cover transform group-hover:scale-105 transition-transform duration-500 ease-in-out"
        />
        <div className="absolute top-2 left-2 bg-black/70 text-white text-[10px] font-bold uppercase tracking-wider px-2 py-1 backdrop-blur-sm">
          {article?.source?.name || "News"}
        </div>
      </a>

      {/* Content */}
      <div className="flex flex-col flex-1">
        
        {/* Meta / Date */}
        <div className="text-[11px] text-zinc-500 uppercase tracking-widest font-semibold mb-2">
          {article?.publishedAt ? new Date(article.publishedAt).toLocaleDateString() : "Recent"}
        </div>

        {/* Title */}
        <h2 className="text-xl font-serif font-bold text-zinc-900 dark:text-zinc-100 leading-snug mb-3">
          <a href={article?.url} target="_blank" rel="noreferrer" className="group-hover:underline decoration-zinc-900 dark:decoration-zinc-100 decoration-1 underline-offset-4">
            {article?.title}
          </a>
        </h2>

        {/* Description */}
        <p className="text-sm text-zinc-600 dark:text-zinc-400 font-sans leading-relaxed mb-4 flex-1 line-clamp-3">
          {article?.description || "Read more about this developing story."}
        </p>

        {/* Actions */}
        <div className="flex items-center gap-3 mt-auto pt-4 border-t border-zinc-100 dark:border-zinc-800/50">
          <a
            href={article?.url}
            target="_blank"
            rel="noreferrer"
            className="text-xs font-bold uppercase tracking-wider text-zinc-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition"
          >
            Read Story →
          </a>

          <div className="flex-1"></div>

          <button
            onClick={handleBookmark}
            className="text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition"
            title="Save Bookmark"
          >
            <span className="material-symbols-outlined text-[20px]">
              bookmark_add
            </span>
          </button>

          <button
            onClick={handleValidate}
            className="text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400 transition"
            title="Validate News"
          >
            <span className="material-symbols-outlined text-[20px]">
              fact_check
            </span>
          </button>

          <button
            onClick={handleSummary}
            className="text-zinc-400 hover:text-purple-600 dark:hover:text-purple-400 transition"
            title="AI Summary"
          >
            <span className="material-symbols-outlined text-[20px]">
              auto_awesome
            </span>
          </button>
        </div>
      </div>

      {showSummary && (
        <SummaryModal
          article={article}
          onClose={() => setShowSummary(false)}
        />
      )}

      {showValidation && (
        <ValidationModal
          article={article}
          onClose={() => setShowValidation(false)}
        />
      )}
    </div>
  );
}
