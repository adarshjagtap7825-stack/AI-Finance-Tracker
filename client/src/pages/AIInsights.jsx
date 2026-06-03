import { useFinance } from "../context/FinanceContext";

export default function AIInsights() {
  const {
    income,
    budget,
    totalExpenses,
    savings,
    currency,
    expenses,
  } = useFinance();

  const savingsRate =
    income > 0
      ? ((savings / income) * 100).toFixed(1)
      : 0;

  const budgetStatus = budget - totalExpenses;

  const categoryTotals = {};

  expenses.forEach((expense) => {
    categoryTotals[expense.category] =
      (categoryTotals[expense.category] || 0) +
      expense.amount;
  });

  const highestCategory =
    Object.keys(categoryTotals).length > 0
      ? Object.keys(categoryTotals).reduce((a, b) =>
          categoryTotals[a] > categoryTotals[b]
            ? a
            : b
        )
      : "No Expenses";

  let healthScore = 50;

  if (income > 0) {
    healthScore = Math.min(
      100,
      Math.max(
        0,
        Math.round((savings / income) * 100)
      )
    );
  }

  let healthText = "Needs Improvement";

  if (healthScore >= 90) {
    healthText = "Excellent";
  } else if (healthScore >= 70) {
    healthText = "Good";
  } else if (healthScore >= 50) {
    healthText = "Average";
  }

  const sixMonthProjection = savings * 6;
  const oneYearProjection = savings * 12;

  return (
    <div className="min-h-screen bg-slate-100 p-6">

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-slate-900">
          AI Financial Assistant
        </h1>

        <p className="text-slate-600 mt-2">
          Smart insights based on your financial activity.
        </p>
      </div>

      {/* Top Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">

        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6">
          <p className="text-slate-500">
            Financial Health
          </p>

          <h2 className="text-4xl font-bold text-green-600 mt-3">
            {healthScore}/100
          </h2>

          <p className="text-slate-600 mt-2">
            {healthText}
          </p>
        </div>

        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6">
          <p className="text-slate-500">
            Savings Rate
          </p>

          <h2 className="text-4xl font-bold text-blue-600 mt-3">
            {savingsRate}%
          </h2>

          <p className="text-slate-600 mt-2">
            Monthly savings efficiency
          </p>
        </div>

        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6">
          <p className="text-slate-500">
            Top Category
          </p>

          <h2 className="text-3xl font-bold text-red-600 mt-3">
            {highestCategory}
          </h2>

          <p className="text-slate-600 mt-2">
            Highest spending area
          </p>
        </div>

        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6">
          <p className="text-slate-500">
            Budget Status
          </p>

          <h2
            className={`text-3xl font-bold mt-3 ${
              budgetStatus >= 0
                ? "text-green-600"
                : "text-red-600"
            }`}
          >
            {currency}
            {Math.abs(
              budgetStatus
            ).toLocaleString()}
          </h2>

          <p className="text-slate-600 mt-2">
            {budgetStatus >= 0
              ? "Under Budget"
              : "Over Budget"}
          </p>
        </div>

      </div>

      {/* AI Recommendation */}
      <div className="bg-linear-to-r from-blue-950 via-slate-900 to-slate-800 rounded-3xl p-8 text-white shadow-xl mb-6">

        <h2 className="text-3xl font-bold mb-4">
          AI Recommendation
        </h2>

        {savingsRate >= 30 ? (
          <p className="text-lg text-slate-200">
            Excellent financial discipline.
            You're saving {savingsRate}% of
            your income. Continue this trend
            to achieve long-term financial
            goals faster.
          </p>
        ) : (
          <p className="text-lg text-slate-200">
            Your savings rate is lower than
            recommended. Consider reducing
            discretionary spending and
            increasing monthly savings.
          </p>
        )}
      </div>

      {/* Spending Analysis */}
      <div className="bg-linear-to-r from-purple-950 via-slate-900 to-slate-800 rounded-3xl p-8 text-white shadow-xl mb-6">

        <h2 className="text-3xl font-bold mb-4">
          Spending Analysis
        </h2>

        <p className="text-lg text-slate-200">
          Your highest spending category is{" "}
          <span className="font-bold text-white">
            {highestCategory}
          </span>
          . Reducing expenses in this area by
          even 10% could significantly boost
          your monthly savings.
        </p>
      </div>

      {/* Future Projection */}
      <div className="bg-slate-900 rounded-3xl border border-slate-700 p-8 text-white shadow-xl">

        <h2 className="text-3xl font-bold mb-6">
          Future Savings Projection
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6">

            <p className="text-slate-300">
              6 Month Projection
            </p>

            <h3 className="text-4xl font-bold text-blue-400 mt-3">
              {currency}
              {sixMonthProjection.toLocaleString()}
            </h3>

          </div>

          <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6">

            <p className="text-slate-300">
              12 Month Projection
            </p>

            <h3 className="text-4xl font-bold text-green-400 mt-3">
              {currency}
              {oneYearProjection.toLocaleString()}
            </h3>

          </div>

        </div>
      </div>

    </div>
  );
}