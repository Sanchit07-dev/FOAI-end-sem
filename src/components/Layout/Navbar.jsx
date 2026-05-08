import { FaSatellite, FaSun, FaMoon } from "react-icons/fa";
import { useTheme } from "../../context/ThemeContext";

const Navbar = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <nav className="bg-[#f8f4ec] border-b border-[#d8cfc0] dark:bg-[#081028] dark:border-slate-800 sticky top-0 z-50 transition-colors duration-300 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-600 text-white rounded-lg shadow-lg shadow-blue-500/30">
              <FaSatellite className="text-xl" />
            </div>
            <span className="font-black text-xl tracking-tight text-[#1f2937] dark:text-white">
              ISS <span className="text-blue-600 dark:text-blue-500">Dashboard</span>
            </span>
          </div>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full bg-[#f3ede2] text-[#1f2937] hover:bg-[#e8dfd1] dark:bg-slate-800 dark:text-yellow-400 dark:hover:bg-slate-700 transition-colors border border-[#d8cfc0] dark:border-slate-700"
            title="Toggle Theme"
          >
            {theme === "dark" ? <FaSun /> : <FaMoon />}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
