import { Search } from "lucide-react";
import { useState } from "react";

export default function Hero({ onSearch }) {
  const [keyword, setKeyword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (keyword.trim()) {
      onSearch(keyword);
    }
  };

  return (
    <section className="w-full px-4 sm:px-8 lg:px-16 pt-10 pb-8 border-b border-zinc-200 dark:border-zinc-800">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Date / Heading */}
        <div className="flex-1">
          <p className="text-xs font-bold uppercase tracking-widest text-zinc-500 mb-2">
            {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-zinc-900 dark:text-zinc-100 leading-tight">
            Today's Top Stories
          </h1>
          <p className="mt-3 text-sm md:text-base text-zinc-600 dark:text-zinc-400 font-sans max-w-xl">
            In-depth analysis, breaking news, and the latest updates curated just for you.
          </p>
        </div>

        {/* Search */}
        <div className="w-full md:w-auto">
          <form
            onSubmit={handleSubmit}
            className="flex items-center w-full md:w-80 border-b border-zinc-300 dark:border-zinc-700 py-2 focus-within:border-zinc-900 dark:focus-within:border-zinc-100 transition-colors"
          >
            <input
              type="text"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="Search articles..."
              className="flex-1 bg-transparent border-none focus:outline-none text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 font-sans text-sm"
            />
            <button
              type="submit"
              className="text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition"
            >
              <Search size={20} strokeWidth={1.5} />
            </button>
          </form>
        </div>

      </div>
    </section>
  );
}