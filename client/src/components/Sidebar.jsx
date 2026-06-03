import {
  LayoutDashboard,
  Wallet,
  BarChart3,
  PiggyBank,
  Brain,
  Settings,
} from "lucide-react"

import { NavLink } from "react-router-dom"
import { useFinance } from "../context/FinanceContext"

const navItems = [
  { to: "/", label: "Overview", icon: LayoutDashboard },
  { to: "/expenses", label: "Expenses", icon: Wallet },
  { to: "/analytics", label: "Analytics", icon: BarChart3 },
  { to: "/budget", label: "Budget", icon: PiggyBank },
  { to: "/ai-insights", label: "AI Insights", icon: Brain },
  { to: "/settings", label: "Settings", icon: Settings },
]

function Sidebar() {
  const { remainingBudget, savings, currency } = useFinance()

  return (
    <aside className="hidden md:flex md:w-72 lg:w-80 min-h-screen flex-col bg-white border-r border-slate-200 p-6 dark:bg-slate-950 dark:border-slate-700">
      <div className="mb-6">
        <p className="text-xs uppercase tracking-[0.28em] text-slate-500 mb-3">
          Fintech Workspace
        </p>
        <h1 className="text-3xl font-semibold text-slate-950">
          FinTrack
        </h1>
        <p className="mt-3 text-sm text-slate-500 max-w-[16rem]">
          Modern finance insights, budgets and expense tracking.
        </p>
      </div>

      <div className="mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-5 shadow-sm">
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold text-slate-950">Overview</p>
          <span className="text-xs uppercase tracking-[0.2em] text-slate-400">Now</span>
        </div>
        <div className="mt-5 space-y-4">
          <div className="rounded-3xl bg-white p-4 shadow-sm">
            <p className="text-xs text-slate-500">Remaining Budget</p>
            <p className="mt-2 text-lg font-semibold text-slate-950">{currency}{remainingBudget.toLocaleString()}</p>
          </div>
          <div className="rounded-3xl bg-white p-4 shadow-sm">
            <p className="text-xs text-slate-500">Estimated Savings</p>
            <p className="mt-2 text-lg font-semibold text-slate-950">{currency}{savings.toLocaleString()}</p>
          </div>
        </div>
      </div>

      <nav className="space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-3xl px-4 py-3 text-sm font-medium transition ${
                  isActive
                    ? "bg-slate-100 text-slate-950 shadow-sm"
                    : "text-slate-600 hover:bg-slate-50"
                }`
              }
            >
              <Icon size={20} />
              {item.label}
            </NavLink>
          )
        })}
      </nav>
    </aside>
  )
}

export default Sidebar