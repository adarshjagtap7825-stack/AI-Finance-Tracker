import { useFinance } from "../context/FinanceContext";

function BudgetCard() {
  const {
    savings,
    savingsGoal,
    currency,
  } = useFinance();

  const progress =
    savingsGoal > 0
      ? Math.min(
          (savings / savingsGoal) * 100,
          100
        )
      : 0;

  return (
    <div className="rounded-3xl bg-white border border-slate-200 p-6 shadow-sm">

      <h2 className="text-xl font-semibold text-slate-950 mb-6">
        Savings Goal Progress
      </h2>

      <div className="space-y-3">

        <div className="flex justify-between">
          <span className="text-slate-500">
            Current Savings
          </span>

          <span className="font-semibold">
            {currency}
            {savings.toLocaleString()}
          </span>
        </div>

        <div className="flex justify-between">
          <span className="text-slate-500">
            Goal
          </span>

          <span className="font-semibold">
            {currency}
            {savingsGoal.toLocaleString()}
          </span>
        </div>

        <div className="w-full bg-slate-200 rounded-full h-4 overflow-hidden">
          <div
            className="h-full bg-blue-600 transition-all duration-700"
            style={{
              width: `${progress}%`,
            }}
          />
        </div>

        <p className="text-center text-blue-600 font-semibold">
          {progress.toFixed(0)}% Completed
        </p>

      </div>
    </div>
  );
}

export default BudgetCard;