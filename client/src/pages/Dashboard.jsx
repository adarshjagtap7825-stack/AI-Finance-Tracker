import { useFinance } from "../context/FinanceContext";
import StatCard from "../components/StatCard";
import BudgetCard from "../components/BudgetCard";
import RecentTransactions from "../components/RecentTransactions";

export default function Dashboard() {
  const {
    income,
    setIncome,
    budget,
    setBudget,
    totalExpenses,
    savings,
    remainingBudget,
    currency,
  } = useFinance();

  return (
    <div className="min-h-screen bg-slate-100 text-slate-950">
      <div className="space-y-6">
        <section className="rounded-4xl bg-white border border-slate-200 p-6 shadow-sm">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-3">
              <p className="text-sm uppercase tracking-[0.28em] text-slate-500">
                Dashboard
              </p>
              <h1 className="text-4xl font-semibold text-slate-950">
                FinTrack Overview
              </h1>
              <p className="max-w-2xl text-slate-600">
                Keep your money organized with smart budgeting, expenses, and savings insights.
              </p>
            </div>
            <div className="inline-flex items-center gap-3 rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3">
              <span className="text-sm text-slate-500">Current Status</span>
              <span className="rounded-2xl bg-blue-100 px-3 py-1 text-sm font-medium text-blue-700">
                Light Mode
              </span>
            </div>
          </div>
        </section>

        <div className="grid gap-6 xl:grid-cols-[1.3fr_0.9fr]">
          <div className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-3xl bg-white border border-slate-200 p-6 shadow-sm">
                <h2 className="text-lg font-semibold text-slate-950 mb-4">Monthly Income</h2>
                <input
                  type="number"
                  value={income}
                  onChange={(e) => setIncome(Number(e.target.value))}
                  placeholder="Enter monthly income"
                  className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-4 text-slate-950 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-200"
                />
              </div>
              <div className="rounded-3xl bg-white border border-slate-200 p-6 shadow-sm">
                <h2 className="text-lg font-semibold text-slate-950 mb-4">Monthly Budget</h2>
                <input
                  type="number"
                  value={budget}
                  onChange={(e) => setBudget(Number(e.target.value))}
                  placeholder="Enter monthly budget"
                  className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-4 text-slate-950 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-200"
                />
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {[{
                title: "Total Income",
                value: income,
                subtitle: "Current monthly income",
              },{
                title: "Total Expenses",
                value: totalExpenses,
                subtitle: "Total spending this month",
              },{
                title: "Total Savings",
                value: savings,
                subtitle: "Income minus expenses",
              },{
                title: "Remaining Budget",
                value: remainingBudget,
                subtitle: "Budget left to spend",
              }].map((card) => (
                <StatCard
                  key={card.title}
                  title={card.title}
                  value={card.value}
                  subtitle={card.subtitle}
                  currency={currency}
                />
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <BudgetCard />
            <RecentTransactions />
          </div>
        </div>
      </div>
    </div>
  );
}

