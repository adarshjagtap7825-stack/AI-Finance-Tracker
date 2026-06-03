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
import { useFinance } from "../context/FinanceContext";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const { darkMode, setDarkMode } = useFinance();

  const [showProfile, setShowProfile] = useState(false);

  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-4 shadow-sm flex items-center justify-between gap-4">

      {/* Search */}
      <div className="flex-1">
        <div className="flex items-center gap-3 bg-slate-100 border border-slate-200 rounded-2xl px-4 py-3">

          <Search size={20} className="text-slate-400" />

          <input
            type="text"
            placeholder="Search pages..."
            className="w-full bg-transparent outline-none text-slate-900 placeholder:text-slate-400"
          />

        </div>
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-3">

        {/* Notifications */}
        <button className="relative bg-slate-100 border border-slate-200 p-3 rounded-2xl hover:bg-slate-200 transition">

          <Bell
            size={20}
            className="text-slate-700"
          />

          <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full text-white text-xs flex items-center justify-center">
            3
          </span>

        </button>

        {/* Theme Toggle */}
        <button
          onClick={() =>
            setDarkMode(!darkMode)
          }
          className="bg-slate-100 border border-slate-200 p-3 rounded-2xl hover:bg-slate-200 transition"
        >
          {darkMode ? (
            <Sun
              size={20}
              className="text-slate-700"
            />
          ) : (
            <Moon
              size={20}
              className="text-slate-700"
            />
          )}
        </button>

        {/* Profile */}
        <div className="relative">

          <button
            onClick={() =>
              setShowProfile(!showProfile)
            }
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-3 rounded-2xl transition"
          >
            <User size={18} />

            <span>Adarsh</span>
          </button>

          {showProfile && (
            <div className="absolute right-0 mt-3 w-60 bg-white border border-slate-200 rounded-2xl shadow-xl overflow-hidden z-50">

              {/* Header */}
              <div className="p-4 border-b border-slate-200">
                <h3 className="font-bold text-slate-900">
                  Adarsh
                </h3>

                <p className="text-sm text-slate-500">
                  FinTrack AI User
                </p>
              </div>

              {/* Menu */}
              <button
  onClick={() => {
    navigate("/profile");
    setShowProfile(false);
  }}
  className="w-full flex items-center gap-3 px-4 py-3 text-slate-800 hover:bg-slate-100 transition"
>
  <User size={16} />

  My Profile
</button>

              <button
                onClick={() =>
                  navigate("/settings")
                }
                className="w-full flex items-center gap-3 px-4 py-3 text-slate-800 hover:bg-slate-100 transition"
              >

                <Settings size={16} />

                Settings

              </button>

              <button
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

              <button className="w-full flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 transition">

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