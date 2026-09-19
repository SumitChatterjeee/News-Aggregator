import { useState, useEffect } from "react";
import {
  Sun,
  Moon,
  Menu,
  X,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";

export default function Navbar({ onSelectCategory }) {
  const [isDark, setIsDark] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [user, setUser] = useState(null);

  const navigate = useNavigate();

  const categories = [
    "Technology",
    "Business",
    "Sports",
    "Health",
    "Science",
  ];

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {
      document.documentElement.classList.add("dark");
      setIsDark(true);
    }

    api
      .get("/me")
      .then((res) => setUser(res.data.user))
      .catch(() => setUser(null));
  }, []);

  const toggleTheme = () => {
    const newTheme = !isDark;

    if (newTheme) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }

    setIsDark(newTheme);
  };

  const handleCategoryClick = (category) => {
    onSelectCategory(category);
    setMobileMenuOpen(false);
  };

  const handleBookmarks = async () => {
    try {
      await api.get("/me");
      navigate("/bookmarks");
    } catch {
      navigate("/login");
    }
  };

  const handleLogout = async () => {
    try {
      await api.get("/logout");
      setUser(null);
      navigate("/");
    } catch {
      alert("Logout Failed");
    }
  };

  return (
    <header className="bg-[#fcfcfc] dark:bg-[#09090b] border-b border-zinc-200 dark:border-zinc-800 sticky top-0 z-50 transition-colors duration-300">
      <div className="w-full px-4 sm:px-8 lg:px-16 mx-auto">
        
        {/* Top Header Section */}
        <div className="h-20 flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800">
          
          {/* Mobile Menu Toggle (Left) */}
          <div className="md:hidden flex-1">
            <button
              className="text-zinc-700 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white transition"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Logo (Center on Mobile, Left on Desktop) */}
          <div className="flex-1 md:flex-none text-center md:text-left">
            <Link
              to="/"
              className="text-3xl font-serif font-bold text-zinc-900 dark:text-white tracking-tight hover:opacity-80 transition"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              The Daily News
            </Link>
          </div>

          {/* Utilities (Right) */}
          <div className="flex-1 flex justify-end items-center gap-4">
            
            <button
              onClick={handleBookmarks}
              className="hidden md:flex items-center gap-1 text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition"
            >
              Bookmarks <span className="material-symbols-outlined text-[18px]">collections_bookmark</span>
            </button>

            {user ? (
              <button
                onClick={handleLogout}
                className="hidden md:block text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-red-600 dark:hover:text-red-400 transition"
              >
                Logout
              </button>
            ) : (
              <Link
                to="/login"
                className="hidden md:block text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition"
              >
                Login
              </Link>
            )}

            <button
              onClick={toggleTheme}
              className="p-2 rounded-full text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition"
            >
              {isDark ? <Moon size={18} /> : <Sun size={18} />}
            </button>
          </div>

        </div>

        {/* Desktop Secondary Navigation (Categories) */}
        <div className="hidden md:flex items-center justify-center space-x-8 py-3">
          <Link
            to="/"
            className="text-xs uppercase tracking-wider font-semibold text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white transition"
          >
            Home
          </Link>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategoryClick(cat)}
              className="text-xs uppercase tracking-wider font-semibold text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white transition"
            >
              {cat}
            </button>
          ))}
          <button
            onClick={() => handleCategoryClick("trending")}
            className="text-xs uppercase tracking-wider font-semibold text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 transition"
          >
            Trending
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-4">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-2 py-1 text-lg font-serif text-zinc-800 dark:text-zinc-200"
            >
              Home
            </Link>
            <hr className="border-zinc-200 dark:border-zinc-800" />
            
            <div className="space-y-2">
              <span className="block px-2 text-xs uppercase tracking-widest text-zinc-400 font-semibold">Sections</span>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => handleCategoryClick(cat)}
                  className="block w-full text-left px-2 py-1 text-lg font-serif text-zinc-800 dark:text-zinc-200"
                >
                  {cat}
                </button>
              ))}
              <button
                onClick={() => handleCategoryClick("trending")}
                className="block w-full text-left px-2 py-1 text-lg font-serif text-red-600 dark:text-red-400"
              >
                Trending
              </button>
            </div>
            
            <hr className="border-zinc-200 dark:border-zinc-800" />
            
            <button
              onClick={() => {
                handleBookmarks();
                setMobileMenuOpen(false);
              }}
              className="block w-full text-left px-2 py-1 text-lg font-serif text-zinc-800 dark:text-zinc-200 flex items-center justify-between"
            >
              Bookmarks <span className="material-symbols-outlined text-[20px]">collections_bookmark</span>
            </button>
            
            {user ? (
              <button
                onClick={() => {
                  handleLogout();
                  setMobileMenuOpen(false);
                }}
                className="block w-full text-left px-2 py-1 text-lg font-serif text-zinc-800 dark:text-zinc-200"
              >
                Logout
              </button>
            ) : (
              <Link
                to="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="block w-full text-left px-2 py-1 text-lg font-serif text-zinc-800 dark:text-zinc-200"
              >
                Login
              </Link>
            )}

          </div>
        )}

      </div>
    </header>
  );
}