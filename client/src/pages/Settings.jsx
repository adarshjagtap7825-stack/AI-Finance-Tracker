import { useFinance } from "../context/FinanceContext";
import Footer from "../components/Footer";

function Settings() {
  const {
    darkMode,
    setDarkMode,
    savingsGoal,
    setSavingsGoal,
    notifications,
    setNotifications,
    aiSuggestionsEnabled,
    setAiSuggestionsEnabled,
    currency,
    setCurrency,
  } = useFinance();

  return (
    <div className="space-y-8">

      <div className="mt-6">
        <h1 className="text-4xl font-bold text-slate-950">
          Settings
        </h1>

        <p className="text-slate-500 mt-2">
          Manage your preferences and application settings
        </p>
      </div>

      {/* Savings Goal */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
        <h2 className="text-2xl font-semibold mb-6 text-slate-950">
          Savings Goal
        </h2>

        <input
          type="number"
          value={savingsGoal}
          onChange={(e) =>
            setSavingsGoal(Number(e.target.value))
          }
          className="w-full bg-slate-100 border border-slate-200 rounded-2xl p-4 text-slate-950"
        />
      </div>

      {/* Currency Selector */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
        <h2 className="text-2xl font-semibold mb-6 text-slate-950">
          Currency
        </h2>

        <select
          value={currency}
          onChange={(e) => setCurrency(e.target.value)}
          className="w-full bg-slate-100 border border-slate-200 rounded-2xl p-4 text-slate-950"
        >
          <option value="₹">₹ Indian Rupee (INR)</option>
          <option value="$">$ US Dollar (USD)</option>
          <option value="€">€ Euro (EUR)</option>
          <option value="£">£ British Pound (GBP)</option>
        </select>
      </div>

      {/* Appearance */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
        <h2 className="text-2xl font-semibold mb-6 text-slate-950">
          Appearance
        </h2>

        <div className="flex items-center justify-between">

          <div>
            <p className="font-medium text-slate-950">
              Dark Mode
            </p>

            <p className="text-sm text-slate-500">
              Switch between light and dark theme
            </p>
          </div>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`w-16 h-8 rounded-full transition ${
              darkMode
                ? "bg-slate-900"
                : "bg-slate-300"
            }`}
          >
            <div
              className={`bg-white w-6 h-6 rounded-full mt-1 transition ${
                darkMode ? "ml-9" : "ml-1"
              }`}
            />
          </button>

        </div>
      </div>

      {/* Notifications */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
        <h2 className="text-2xl font-semibold mb-6 text-slate-950">
          Notifications
        </h2>

        <label className="flex items-center gap-3 text-slate-950">
          <input
            type="checkbox"
            checked={notifications}
            onChange={() =>
              setNotifications(!notifications)
            }
          />

          Enable Notifications
        </label>
      </div>

      {/* AI Insights */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
        <h2 className="text-2xl font-semibold mb-6 text-slate-950">
          AI Insights
        </h2>

        <label className="flex items-center gap-3 text-slate-950">
          <input
            type="checkbox"
            checked={aiSuggestionsEnabled}
            onChange={() =>
              setAiSuggestionsEnabled(
                !aiSuggestionsEnabled
              )
            }
          />

          Enable AI Suggestions
        </label>
      </div>

      <Footer />
    </div>
  );
}

export default Settings;