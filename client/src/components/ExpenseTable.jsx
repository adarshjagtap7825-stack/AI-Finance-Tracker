function ExpenseTable() {

  const expenses = [
    {
      title: "Groceries",
      category: "Food",
      amount: "₹2,500",
      date: "28 May 2026",
      status: "Completed",
    },

    {
      title: "Netflix",
      category: "Entertainment",
      amount: "₹799",
      date: "27 May 2026",
      status: "Completed",
    },

    {
      title: "Electric Bill",
      category: "Bills",
      amount: "₹1,850",
      date: "26 May 2026",
      status: "Pending",
    },

    {
      title: "Medical Store",
      category: "Medical",
      amount: "₹950",
      date: "25 May 2026",
      status: "Completed",
    },
  ]

  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-6 mt-6 overflow-x-auto shadow-sm">

      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between mb-6">

        <div>
          <h1 className="text-2xl font-semibold text-slate-950 text-slate-950">
            Expense History
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Your latest expense entries.
          </p>
        </div>

        <button className="inline-flex items-center justify-center rounded-3xl bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700">
          View All
        </button>

      </div>

      <table className="w-full">

        <thead>

          <tr className="border-b border-slate-200  text-slate-500 text-left">

            <th className="p-4">Title</th>
            <th className="p-4">Category</th>
            <th className="p-4">Amount</th>
            <th className="p-4">Date</th>
            <th className="p-4">Status</th>

          </tr>

        </thead>

        <tbody>

          {expenses.map((expense, index) => (

            <tr
              key={index}
              className="border-b border-slate-200  hover:bg-slate-50 transition"
            >

              <td className="p-4 text-slate-950 text-slate-950">
                {expense.title}
              </td>

              <td className="p-4 text-slate-500">
                {expense.category}
              </td>

              <td className="p-4 text-slate-900 font-semibold">
                {expense.amount}
              </td>

              <td className="p-4 text-slate-500">
                {expense.date}
              </td>

              <td className="p-4">
                <span className="inline-flex rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700">
                  {expense.status}
                </span>
              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  )
}

export default ExpenseTable