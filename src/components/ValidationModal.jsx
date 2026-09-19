import { useState, useEffect } from "react";
import api from "../services/api";

export default function ValidationModal({ article, onClose }) {
  const [validation, setValidation] = useState(null);
  const [searchResults, setSearchResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const validateNews = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await api.post("/validate", {
        title: article.title,
        description: article.description,
        url: article.url,
      });
      setValidation(res.data.validation);
      setSearchResults(res.data.searchResults || []);
    } catch (err) {
      setError("Failed to validate news. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Auto-validate on mount
  useEffect(() => {
    validateNews();
  }, []);

  const getStatusIcon = (status) => {
    switch (status) {
      case "verified":
        return "verified";
      case "questionable":
        return "warning";
      case "false":
        return "gpp_bad";
      default:
        return "help";
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "verified":
        return "text-green-600 dark:text-green-400";
      case "questionable":
        return "text-amber-600 dark:text-amber-400";
      case "false":
        return "text-red-600 dark:text-red-400";
      default:
        return "text-zinc-500";
    }
  };

  const getStatusBg = (status) => {
    switch (status) {
      case "verified":
        return "bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800";
      case "questionable":
        return "bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-800";
      case "false":
        return "bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800";
      default:
        return "bg-zinc-50 dark:bg-zinc-800/20 border-zinc-200 dark:border-zinc-700";
    }
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case "verified":
        return "Verified";
      case "questionable":
        return "Questionable";
      case "false":
        return "Likely False";
      default:
        return "Unknown";
    }
  };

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
            <span className="material-symbols-outlined text-blue-600 dark:text-blue-400">
              fact_check
            </span>
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-white">
              News Validation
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
          <h3 className="text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-4 line-clamp-2">
            {article?.title}
          </h3>

          {/* Loading */}
          {loading && (
            <div className="flex items-center gap-3 text-zinc-500 dark:text-zinc-400 py-4">
              <div className="w-5 h-5 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
              <span className="text-sm">Validating news with AI & web search...</span>
            </div>
          )}

          {/* Error */}
          {error && (
            <div className="text-red-500 dark:text-red-400 text-sm py-2">
              {error}
              <button
                onClick={validateNews}
                className="ml-2 underline hover:no-underline"
              >
                Retry
              </button>
            </div>
          )}

          {/* Validation Result */}
          {validation && !loading && (
            <div className="space-y-4">
              {/* Status Badge */}
              <div className={`p-4 rounded-xl border ${getStatusBg(validation.status)}`}>
                <div className="flex items-center gap-3">
                  <span className={`material-symbols-outlined text-3xl ${getStatusColor(validation.status)}`}>
                    {getStatusIcon(validation.status)}
                  </span>
                  <div>
                    <div className={`text-lg font-bold ${getStatusColor(validation.status)}`}>
                      {getStatusLabel(validation.status)}
                    </div>
                    <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                      Confidence: {validation.confidence}%
                    </div>
                  </div>
                </div>
              </div>

              {/* Confidence Bar */}
              <div>
                <div className="flex justify-between text-xs text-zinc-500 mb-1">
                  <span>Confidence Score</span>
                  <span>{validation.confidence}%</span>
                </div>
                <div className="w-full h-2 bg-zinc-200 dark:bg-zinc-700 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-700 ${
                      validation.confidence >= 70
                        ? "bg-green-500"
                        : validation.confidence >= 40
                        ? "bg-amber-500"
                        : "bg-red-500"
                    }`}
                    style={{ width: `${validation.confidence}%` }}
                  />
                </div>
              </div>

              {/* Reasoning */}
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-2">
                  Reasoning
                </h4>
                <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                  {validation.reasoning}
                </p>
              </div>

              {/* Additional Message from external API */}
              {validation.message && (
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-2">
                    Analysis Details
                  </h4>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400 italic leading-relaxed">
                    {validation.message}
                  </p>
                  {validation.selected_analysis && (
                    <p className="text-xs text-zinc-400 dark:text-zinc-500 mt-1">
                      Selected analysis: {validation.selected_analysis}
                    </p>
                  )}
                </div>
              )}

              {/* Sources from search */}
              {searchResults.length > 0 && (
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-2">
                    Web Sources Found
                  </h4>
                  <div className="space-y-2">
                    {searchResults.map((result, idx) => (
                      <div
                        key={idx}
                        className="p-3 bg-zinc-50 dark:bg-zinc-800/30 rounded-lg border border-zinc-100 dark:border-zinc-700/50"
                      >
                        <p className="text-sm font-medium text-zinc-800 dark:text-zinc-200 line-clamp-2">
                          {result.title}
                        </p>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 line-clamp-2">
                          {result.snippet}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* No sources */}
              {searchResults.length === 0 && (
                <div className="p-3 bg-zinc-50 dark:bg-zinc-800/30 rounded-lg border border-zinc-100 dark:border-zinc-700/50">
                  <p className="text-sm text-zinc-500 dark:text-zinc-400 text-center">
                    No corroborating web sources found for this article.
                  </p>
                </div>
              )}
            </div>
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