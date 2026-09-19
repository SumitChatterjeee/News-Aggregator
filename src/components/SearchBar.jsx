import { useState } from "react";
import { Search } from "lucide-react"; // import the icon

export default function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    onSearch(query.trim());
  };

  return (
    <form
      onSubmit={handleSearch}
      className="w-full px-4 sm:px-6 lg:px-0 mt-6"
    >
      <div className="max-w-2xl mx-auto flex items-center gap-2">
        
        {/* Input with icon */}
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-text" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search news..."
            className="
              w-full
              pl-10 pr-4 py-3
              rounded-full
              bg-card
              text-text
              border border-accent
              outline-none
              focus:border-accent
              transition
              text-sm sm:text-base
            "
          />
        </div>

        {/* Button */}
        <button
          type="submit"
          className="
            px-6 py-3
            bg-blue-600
            text-white
            rounded-full
            font-medium
            hover:bg-blue-700
            hover:text-white
            transition
            text-sm sm:text-base
          "
        >
          Search
        </button>

      </div>
    </form>
  );
}