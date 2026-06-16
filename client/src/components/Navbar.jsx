import { useState } from "react";
import {
  Search,
  Bell,
  User,
  Sun,
  Moon,
  Settings,
  Info,
  LogOut,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useFinance } from "../context/FinanceContext";

function Navbar() {
  const navigate = useNavigate();

  const { darkMode, setDarkMode } = useFinance();

  const [search, setSearch] = useState("");
  const [showProfile, setShowProfile] = useState(false);

  const userInfo = JSON.parse(
    localStorage.getItem("userInfo")
  );

  const userName = userInfo?.name || "User";

  const pages = [
    {
      name: "Dashboard",
      path: "/",
    },
    {
      name: "Expenses",
      path: "/expenses",
    },
    {
      name: "Analytics",
      path: "/analytics",
    },
    {
      name: "Budget",
      path: "/budget",
    },
    {
      name: "AI Insights",
      path: "/ai-insights",
    },
    {
      name: "Settings",
      path: "/settings",
    },
    {
      name: "Profile",
      path: "/profile",
    },
    {
      name: "About Project",
      path: "/about-project",
    },
  ];

  const filteredPages =
    search.trim().length > 0
      ? pages.filter((page) =>
          page.name
            .toLowerCase()
            .includes(search.toLowerCase())
        )
      : [];

  const handleLogout = () => {
    localStorage.removeItem("userInfo");
    window.location.href = "/login";
  };

  return (
    <div className="relative flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between bg-white border border-slate-200 rounded-3xl p-4 shadow-sm">

      {/* Search Bar */}
      <div className="relative w-full lg:max-w-xl">

        <div className="flex items-center gap-3 bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3">

          <Search
            size={20}
            className="text-slate-400"
          />

          <input
            type="text"
            placeholder="Search pages..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-transparent outline-none text-slate-950 placeholder:text-slate-400"
          />

        </div>

        {/* Search Results */}
        {filteredPages.length > 0 && (
          <div className="absolute z-50 mt-2 w-full bg-white border border-slate-200 rounded-2xl shadow-xl overflow-hidden">

            {filteredPages.map((page) => (
              <button
                key={page.name}
                onClick={() => {
                  navigate(page.path);
                  setSearch("");
                }}
                className="w-full text-left px-4 py-3 text-slate-800 hover:bg-slate-100 transition"
              >
                {page.name}
              </button>
            ))}

          </div>
        )}

      </div>

      {/* Right Side */}
      <div className="flex items-center gap-3">

        {/* Notifications */}
        <button
          type="button"
          className="relative grid place-items-center rounded-2xl bg-slate-50 border border-slate-200 p-3 text-slate-600 hover:bg-slate-100 transition"
        >
          <Bell size={20} />

          <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-red-500 text-white text-xs flex items-center justify-center">
            3
          </span>
        </button>

        {/* Theme Toggle */}
        <button
          type="button"
          onClick={() => setDarkMode(!darkMode)}
          title={darkMode ? "Switch to light mode" : "Switch to dark mode"}
          className="grid place-items-center rounded-2xl bg-slate-50 border border-slate-200 p-3 text-slate-600 hover:bg-slate-100 transition"
        >
          {darkMode ? (
            <Sun size={20} />
          ) : (
            <Moon size={20} />
          )}
        </button>

        {/* Profile Dropdown */}
        <div className="relative">

          <button
            type="button"
            onClick={() => setShowProfile(!showProfile)}
            className="flex items-center gap-2 rounded-2xl bg-blue-600 hover:bg-blue-700 transition px-4 py-3 text-white"
          >
            <User size={18} />

            <span className="hidden sm:block">
              {userName}
            </span>
          </button>

          {showProfile && (
            <div className="absolute right-0 mt-3 w-64 bg-white border border-slate-200 rounded-2xl shadow-xl overflow-hidden z-50">

              {/* User Info */}
              <div className="px-4 py-4 border-b border-slate-200">

                <p className="font-bold text-slate-900">
                  {userName}
                </p>

                <p className="text-sm text-slate-500 truncate">
                  {userInfo?.email || "FinTrack AI User"}
                </p>

              </div>

              {/* My Profile */}
              <button
                type="button"
                onClick={() => {
                  navigate("/profile");
                  setShowProfile(false);
                }}
                className="w-full flex items-center gap-3 px-4 py-3 text-slate-800 hover:bg-slate-100 transition"
              >
                <User size={16} />
                My Profile
              </button>

              {/* Settings */}
              <button
                type="button"
                onClick={() => {
                  navigate("/settings");
                  setShowProfile(false);
                }}
                className="w-full flex items-center gap-3 px-4 py-3 text-slate-800 hover:bg-slate-100 transition"
              >
                <Settings size={16} />
                Settings
              </button>

              {/* About Project */}
              <button
                type="button"
                onClick={() => {
                  navigate("/about-project");
                  setShowProfile(false);
                }}
                className="w-full flex items-center gap-3 px-4 py-3 text-slate-800 hover:bg-slate-100 transition"
              >
                <Info size={16} />
                About Project
              </button>

              <div className="border-t border-slate-200" />

              {/* Logout */}
              <button
                type="button"
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 transition"
              >
                <LogOut size={16} />
                Logout
              </button>

            </div>
          )}

        </div>

      </div>

    </div>
  );
}

export default Navbar;