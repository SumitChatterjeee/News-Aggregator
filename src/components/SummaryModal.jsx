import { useState, useEffect } from "react";
import api from "../services/api";

export default function SummaryModal({ article, onClose }) {
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const generateSummary = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await api.post("/summarize", {
        title: article.title,
        description: article.description,
        url: article.url,
      });
      setSummary(res.data.summary);
    } catch (err) {
      setError("Failed to generate summary. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Auto-generate on mount
  useEffect(() => {
    generateSummary();
  }, []);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="bg-white dark:bg-zinc-900 rounded-2xl shadow-2xl max-w-lg w-full max-h-[80vh] overflow-y-auto border border-zinc-200 dark:border-zinc-700"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-zinc-200 dark:border-zinc-700">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-purple-600 dark:text-purple-400">
              auto_awesome
            </span>
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-white">
              AI Summary
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {/* Content */}
        <div className="p-5">
          {/* Article Title */}
          <h3 className="text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-3 line-clamp-2">
            {article?.title}
          </h3>

          {/* Summary */}
          {loading && (
            <div className="flex items-center gap-3 text-zinc-500 dark:text-zinc-400 py-4">
              <div className="w-5 h-5 border-2 border-purple-500 border-t-transparent rounded-full animate-spin" />
              <span className="text-sm">Generating summary...</span>
            </div>
          )}

          {error && (
            <div className="text-red-500 dark:text-red-400 text-sm py-2">
              {error}
              <button
                onClick={generateSummary}
                className="ml-2 underline hover:no-underline"
              >
                Retry
              </button>
            </div>
          )}

          {summary && !loading && (
            <p className="text-zinc-700 dark:text-zinc-300 text-sm leading-relaxed">
              {summary}
            </p>
          )}
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-3 p-4 border-t border-zinc-200 dark:border-zinc-700">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm rounded-lg text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}