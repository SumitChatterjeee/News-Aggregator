import { useEffect, useState } from "react";
import { Newspaper, Flame } from "lucide-react";

const categories = [
  "General",
  "Technology",
  "Sports",
  "Business",
  "Health",
  "Science",
];

export default function CategoryBar({ onSelectCategory }) {
  const [active, setActive] = useState("General");

  useEffect(() => {
    const saved = localStorage.getItem("preferredCategory");
    if (saved) {
      setActive(saved);
      onSelectCategory(saved);
    } else {
      onSelectCategory("General");
    }
  }, []);

  const handleClick = (category) => {
    setActive(category);
    localStorage.setItem("preferredCategory", category);
    onSelectCategory(category);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 mt-8">

      <div className="flex flex-col lg:flex-row items-center justify-between gap-6">

        {/* Left Side */}
        <div className="flex flex-wrap gap-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => handleClick(category)}
              className={`px-5 py-2 rounded-full font-medium transition-all duration-300
                ${
                  active === category
                    ? "bg-blue-600 text-white shadow-lg"
                    : "bg-gray-100 text-black hover:bg-blue-50 hover:text-blue-600"
                }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-6 rounded-2xl bg-blue-50 px-6 py-4 border border-blue-100">

          <div className="flex items-center gap-2">
            <Newspaper className="text-blue-600" size={20} />
            <div>
              <p className="text-xs text-gray-500">Articles</p>
              <p className="font-bold text-black text-lg">500+</p>
            </div>
          </div>

          <div className="w-px h-10 bg-gray-300"></div>

          <div className="flex items-center gap-2">
            <Flame className="text-red-500" size={20} />
            <div>
              <p className="text-xs text-gray-500">Trending</p>
              <p className="font-bold text-red-400 text-lg">Live</p>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}