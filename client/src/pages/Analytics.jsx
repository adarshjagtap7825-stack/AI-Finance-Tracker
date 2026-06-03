import { useFinance } from "../context/FinanceContext"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"

const monthNames = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
]

const monthlyData = [
  {
    month: "Jan",
    income: 50000,
    expense: 32000,
  },
  {
    month: "Feb",
    income: 52000,
    expense: 28000,
  },
  {
    month: "Mar",
    income: 48000,
    expense: 35000,
  },
  {
    month: "Apr",
    income: 60000,
    expense: 40000,
  },
  {
    month: "May",
    income: 65000,
    expense: 42000,
  },
]

const categoryData = [
  { name: "Food", value: 35 },
  { name: "Shopping", value: 25 },
  { name: "Bills", value: 20 },
  { name: "Travel", value: 20 },
]

const COLORS = [
  "#2563eb",
  "#22c55e",
  "#f59e0b",
  "#ef4444",
]

function Analytics() {
  const { income, totalExpenses, savings, expenses, currency } = useFinance()

  const currentMonthName = monthNames[new Date().getMonth()]

  const chartData = [
    ...monthlyData,
    {
      month: currentMonthName,
      income,
      expense: totalExpenses,
    },
  ]

  const previousMonth = chartData[chartData.length - 2] || chartData[chartData.length - 1]
  const previousSavings = previousMonth.income - previousMonth.expense
  const savingsGrowth = previousSavings > 0
    ? ((savings - previousSavings) / previousSavings) * 100
    : 0

  const categoryDataLive = Object.entries(
    expenses.reduce((acc, item) => {
      acc[item.category] = (acc[item.category] || 0) + item.amount
      return acc
    }, {})
  ).map(([name, value]) => ({ name, value }))

  const pieData = categoryDataLive.length ? categoryDataLive : categoryData

  return (
    <div className="text-slate-950 w-full">

      {/* Heading */}
      <div className="mt-6">

        <h1 className="text-3xl sm:text-4xl font-bold text-slate-950">
          Analytics
        </h1>

        <p className="text-slate-500 mt-2">
          Track your income, expenses and savings
        </p>

      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mt-8">

        {/* Total Savings */}
        <div className="bg-white min-h-45 p-6 rounded-3xl border border-slate-200 flex flex-col justify-between">

          <div>

            <h3 className="text-slate-500 text-lg">
              Total Savings
            </h3>

            <h1 className="text-3xl sm:text-4xl xl:text-5xl font-bold mt-4 text-green-400 wrap-break-word leading-tight">
              {currency}{savings.toLocaleString()}
            </h1>

          </div>

          <p className="text-sm text-gray-500 mt-4">
            Updated this month
          </p>

        </div>

        {/* Monthly Expenses */}
        <div className="bg-white min-h-45 p-6 rounded-3xl border border-slate-200 flex flex-col justify-between">

          <div>

            <h3 className="text-slate-500 text-lg">
              Monthly Expenses
            </h3>

            <h1 className="text-3xl sm:text-4xl xl:text-5xl font-bold mt-4 text-red-400 wrap-break-word leading-tight">
              {currency}{totalExpenses.toLocaleString()}
            </h1>

          </div>

          <p className="text-sm text-gray-500 mt-4">
            Compared to last month
          </p>

        </div>

        {/* Savings Growth */}
        <div className="bg-white min-h-45 p-6 rounded-3xl border border-slate-200 flex flex-col justify-between">

          <div>

            <h3 className="text-slate-500 text-lg">
              Savings Growth
            </h3>

            <h1 className="text-3xl sm:text-4xl xl:text-5xl font-bold mt-4 text-slate-950 wrap-break-word leading-tight">
              {savingsGrowth >= 0 ? "+" : ""}{Math.round(savingsGrowth)}%
            </h1>

          </div>

          <p className="text-sm text-gray-500 mt-4">
            Financial performance
          </p>

        </div>

      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mt-8">

        {/* Bar Chart */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200 w-full overflow-hidden">

          <h2 className="text-2xl font-bold mb-6 text-slate-950">
            Income vs Expenses
          </h2>

          <div className="w-full h-80">

            <ResponsiveContainer width="100%" height="100%">

              <BarChart data={chartData}>

                <XAxis
                  dataKey="month"
                  stroke="#9ca3af"
                />

                <YAxis stroke="#9ca3af" />

                <Tooltip />

                <Bar
                  dataKey="income"
                  fill="#2563eb"
                  radius={[10, 10, 0, 0]}
                />

                <Bar
                  dataKey="expense"
                  fill="#ef4444"
                  radius={[10, 10, 0, 0]}
                />

              </BarChart>

            </ResponsiveContainer>

          </div>

        </div>

        {/* Pie Chart */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200 w-full overflow-hidden">

          <h2 className="text-2xl font-bold mb-6 text-slate-950">
            Spending Categories
          </h2>

          <div className="w-full h-80">

            <ResponsiveContainer width="100%" height="100%">

              <PieChart>

                <Pie
                  data={pieData}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={100}
                  label
                >

                  {pieData.map((entry, index) => (
                    <Cell
                      key={index}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}

                </Pie>

                <Tooltip />

              </PieChart>

            </ResponsiveContainer>

          </div>

        </div>

      </div>

      {/* Monthly Report */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 mt-8 overflow-x-auto">

        <h2 className="text-2xl font-bold mb-6 text-slate-950">
          Monthly Financial Report
        </h2>

        <table className="w-full min-w-175">

          <thead>

            <tr className="text-left text-slate-500 border-b border-slate-200">

              <th className="pb-4">Month</th>
              <th className="pb-4">Income</th>
              <th className="pb-4">Expenses</th>
              <th className="pb-4">Savings</th>

            </tr>

          </thead>

          <tbody>

            {chartData.map((item, index) => (

              <tr
                key={index}
                className="border-b border-slate-200"
              >

                <td className="py-4">
                  {item.month}
                </td>

                <td className="py-4 text-green-400 font-semibold">
                  {currency}{item.income.toLocaleString()}
                </td>

                <td className="py-4 text-red-400 font-semibold">
                  {currency}{item.expense.toLocaleString()}
                </td>

                <td className="py-4 text-slate-900 font-semibold">
                  {currency}{(item.income - item.expense).toLocaleString()}
                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  )
}

export default Analytics