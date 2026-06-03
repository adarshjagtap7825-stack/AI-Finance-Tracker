import { useFinance } from "../context/FinanceContext"

function Budget() {

  const budgetData = [
    {
      category: "Food",
      budget: 10000,
      spent: 8000,
      color: "bg-slate-500",
    },

    {
      category: "Shopping",
      budget: 7000,
      spent: 6500,
      color: "bg-red-500",
    },

    {
      category: "Travel",
      budget: 12000,
      spent: 3000,
      color: "bg-green-500",
    },

    {
      category: "Bills",
      budget: 8000,
      spent: 5500,
      color: "bg-yellow-500",
    },
  ]

  const {
    budget,
    totalExpenses,
    remainingBudget,
    savingsGoal,
    setSavingsGoal,
    goalProgress,
    currency,
    savings,
  } = useFinance()

  return (
    <div className="text-slate-950 w-full">

      {/* Heading */}
      <div className="mt-6">

        <h1 className="text-3xl sm:text-4xl font-bold text-slate-950">
          Budget Planner
        </h1>

        <p className="text-gray-400 mt-2">
          Plan your monthly budget and track your savings
        </p>

      </div>

      {/* Budget Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mt-8">

        {/* Monthly Budget */}
        <div className="bg-white min-h-45 p-6 rounded-3xl border border-slate-200 flex flex-col justify-between">

          <div>

            <h3 className="text-slate-500 text-lg">
              Monthly Budget
            </h3>

            <h1 className="text-3xl sm:text-4xl font-bold mt-4 text-slate-900">
              {currency}{budget.toLocaleString()}
            </h1>

          </div>

          <p className="text-sm text-gray-500">
            Budget target for this month
          </p>

        </div>

        {/* Total Spent */}
        <div className="bg-white min-h-45 p-6 rounded-3xl border border-slate-200 flex flex-col justify-between">

          <div>

            <h3 className="text-slate-500 text-lg">
              Total Spent
            </h3>

            <h1 className="text-3xl sm:text-4xl font-bold mt-4 text-red-400">
              {currency}{totalExpenses.toLocaleString()}
            </h1>

          </div>

          <p className="text-sm text-gray-500">
            Expenses used this month
          </p>

        </div>

        {/* Remaining Budget */}
        <div className="bg-white min-h-45 p-6 rounded-3xl border border-slate-200 flex flex-col justify-between">

          <div>

            <h3 className="text-slate-500 text-lg">
              Remaining Budget
            </h3>

            <h1 className="text-3xl sm:text-4xl font-bold mt-4 text-green-400">
              {currency}{remainingBudget.toLocaleString()}
            </h1>

          </div>

          <p className="text-sm text-gray-500">
            Remaining available balance
          </p>

        </div>

        {/* Purchase Goal */}
        <div className="bg-white min-h-45 p-6 rounded-3xl border border-slate-200 flex flex-col justify-between">

          <div>

            <h3 className="text-slate-500 text-lg">
              Purchase Goal
            </h3>

            <h1 className="text-3xl sm:text-4xl font-bold mt-4 text-yellow-400">
              {currency}{savingsGoal.toLocaleString()}
            </h1>

          </div>

          <p className="text-sm text-gray-500">
            Annual savings target
          </p>

        </div>

      </div>

      {/* Progress Bars */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 mt-8">

        <h2 className="text-2xl font-bold mb-6 text-slate-950">
          Category Budget Usage
        </h2>

        <div className="space-y-6">

          {budgetData.map((item, index) => {

            const percentage = (item.spent / item.budget) * 100

            return (

              <div key={index}>

                <div className="flex justify-between mb-2">

                  <h3 className="font-semibold">
                    {item.category}
                  </h3>

                  <span className="text-gray-400">
                    ₹{item.spent} / ₹{item.budget}
                  </span>

                </div>

<div className="w-full bg-slate-200 rounded-full h-4 overflow-hidden">

                  <div
                    className={`${item.color} h-4 rounded-full`}
                    style={{ width: `${percentage}%` }}
                  ></div>

                </div>

                <div className="text-right text-sm text-gray-400 mt-1">

                  {Math.round(percentage)}% Used

                </div>

              </div>

            )
          })}

        </div>

      </div>

      {/* Spending Alerts */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 mt-8">

        <h2 className="text-2xl font-bold mb-6 text-slate-950">
          Smart Spending Alerts
        </h2>

        <div className="space-y-4">

          <div className="bg-red-500/10 border border-red-500/20 p-4 rounded-2xl">

            <p className="text-red-400">
              ⚠ Shopping budget crossed 90%
            </p>

          </div>

          <div className="bg-yellow-500/10 border border-yellow-500/20 p-4 rounded-2xl">

            <p className="text-yellow-400">
              ⚠ Food expenses increased compared to last month
            </p>

          </div>

          <div className="bg-green-500/10 border border-green-500/20 p-4 rounded-2xl">

            <p className="text-green-400">
              ✅ Bills are under control this month
            </p>

          </div>

        </div>

      </div>

      {/* Savings Goal */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 mt-8">

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-slate-950">
              Purchase Goal Progress
            </h2>
            <p className="text-sm text-slate-500 mt-2">
              Track how close you are to your next saving goal.
            </p>
          </div>
          <div className="w-full max-w-xs">
            <label className="text-sm text-slate-500">Set purchase goal</label>
            <input
              type="number"
              value={savingsGoal}
              onChange={(e) => setSavingsGoal(Number(e.target.value))}
              className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-950 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-200"
            />
          </div>
        </div>

        <div className="flex justify-between mb-2">
          <span className="text-gray-400">{currency}{savings.toLocaleString()} saved</span>
          <span className="font-semibold">{Math.round(goalProgress)}% complete</span>
        </div>

        <div className="w-full bg-slate-200 rounded-full h-5 overflow-hidden">
          <div
            className="bg-slate-700 h-5 rounded-full"
            style={{ width: `${Math.min(goalProgress, 100)}%` }}
          ></div>
        </div>

        <p className="text-sm text-slate-500 mt-3">
          Goal: {currency}{savingsGoal.toLocaleString()}
        </p>
      </div>

      {/* Budget Table */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 mt-8 overflow-x-auto">

        <h2 className="text-2xl font-bold mb-6 text-slate-950">
          Monthly Budget Report
        </h2>

        <table className="w-full min-w-175">

          <thead>

            <tr className="text-left text-slate-500 border-b border-slate-200 ">

              <th className="pb-4">Category</th>
              <th className="pb-4">Budget</th>
              <th className="pb-4">Spent</th>
              <th className="pb-4">Remaining</th>

            </tr>

          </thead>

          <tbody>

            {budgetData.map((item, index) => (

              <tr
                key={index}
                className="border-b border-slate-200 "
              >

                <td className="py-4">
                  {item.category}
                </td>

                <td className="py-4 text-slate-900">
                  ₹{item.budget}
                </td>

                <td className="py-4 text-red-400">
                  ₹{item.spent}
                </td>

                <td className="py-4 text-green-400">
                  ₹{item.budget - item.spent}
                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

      {/* AI Suggestions */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 mt-8 mb-10">

        <h2 className="text-2xl font-bold mb-6 text-slate-950">
          AI Budget Suggestions
        </h2>

        <div className="space-y-4">

          <div className="bg-slate-100 p-4 rounded-2xl">

            <p className="text-slate-700">
              💡 Reduce entertainment spending by 15% to improve monthly savings.
            </p>

          </div>

          <div className="bg-slate-100 p-4 rounded-2xl">

            <p className="text-slate-700">
              💡 You can save an extra ₹5,000 monthly by optimizing shopping expenses.
            </p>

          </div>

          <div className="bg-slate-100 p-4 rounded-2xl">

            <p className="text-slate-700">
              💡 Travel spending is well balanced this month.
            </p>

          </div>

        </div>

      </div>

    </div>
  )
}

export default Budget