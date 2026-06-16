import { useState } from "react";
import { useFinance } from "../context/FinanceContext";

function Expense() {
  const {
    expenses,
    addExpense,
    deleteExpense,
    totalExpenses,
    remainingBudget,
    currency,
    loading,
  } = useFinance();

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [searchTerm, setSearchTerm] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim() || !amount) {
      alert("Please enter expense title and amount");
      return;
    }

    await addExpense(title, amount, category);

    setTitle("");
    setAmount("");
    setCategory("Food");
  };

  const filteredExpenses = expenses.filter((expense) => {
    const expenseTitle = expense.title || "";
    const expenseCategory = expense.category || "";

    return (
      expenseTitle
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      expenseCategory
        .toLowerCase()
        .includes(searchTerm.toLowerCase())
    );
  });

  return (
    <div className="space-y-8">

      {/* Header */}
      <section className="rounded-3xl bg-white border border-slate-200 p-6 shadow-sm">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-slate-500">
              Expenses
            </p>

            <h1 className="mt-1 text-3xl sm:text-4xl font-semibold text-slate-950">
              Expense Management
            </h1>

            <p className="mt-3 max-w-2xl text-slate-600">
              Add, review and manage your daily expenses.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">

            <div className="rounded-3xl bg-slate-50 p-5">
              <p className="text-sm text-slate-500">
                Total Spending
              </p>

              <p className="mt-3 text-2xl font-semibold text-slate-950">
                {currency}
                {totalExpenses.toLocaleString("en-IN")}
              </p>
            </div>

            <div className="rounded-3xl bg-slate-50 p-5">
              <p className="text-sm text-slate-500">
                Remaining Budget
              </p>

              <p className="mt-3 text-2xl font-semibold text-slate-950">
                {currency}
                {remainingBudget.toLocaleString("en-IN")}
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* Main Content */}
      <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">

        {/* Add Expense */}
        <section className="rounded-3xl bg-white border border-slate-200 p-6 shadow-sm">

          <div className="mb-6">
            <h2 className="text-2xl font-semibold text-slate-950">
              Add New Expense
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Enter expense details below. This data will be saved in MongoDB.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="grid gap-4 md:grid-cols-2"
          >

            <input
              type="text"
              placeholder="Expense title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 text-slate-950 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-200"
            />

            <input
              type="number"
              placeholder="Amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 text-slate-950 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-200"
            />

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 text-slate-950 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-200"
            >
              <option>Food</option>
              <option>Shopping</option>
              <option>Travel</option>
              <option>Bills</option>
              <option>Medical</option>
              <option>Entertainment</option>
            </select>

            <button
              type="submit"
              className="rounded-2xl bg-blue-600 px-6 py-4 text-white font-semibold hover:bg-blue-700 transition"
            >
              Add Expense
            </button>

          </form>

        </section>

        {/* Transactions */}
        <section className="rounded-3xl bg-white border border-slate-200 p-6 shadow-sm overflow-x-auto">

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between mb-6">

            <div>
              <h2 className="text-2xl font-semibold text-slate-950">
                Expense Transactions
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Search and manage transactions from MongoDB.
              </p>
            </div>

            <span className="rounded-full bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700">
              {filteredExpenses.length} transactions
            </span>

          </div>

          {/* Search Bar */}
          <input
            type="text"
            placeholder="Search transactions..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full mb-6 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 text-slate-950 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-200"
          />

          {loading ? (
            <div className="py-10 text-center text-slate-500">
              Loading expenses...
            </div>
          ) : (
            <table className="w-full min-w-[162.5px] text-left">

              <thead>
                <tr className="border-b border-slate-200 text-slate-500">
                  <th className="pb-4">Title</th>
                  <th className="pb-4">Category</th>
                  <th className="pb-4">Amount</th>
                  <th className="pb-4">Action</th>
                </tr>
              </thead>

              <tbody>

                {filteredExpenses.length > 0 ? (
                  filteredExpenses.map((expense, index) => (
                    <tr
                      key={expense._id || index}
                      className="border-b border-slate-200 hover:bg-slate-50 transition"
                    >
                      <td className="py-4 text-slate-950">
                        {expense.title}
                      </td>

                      <td className="py-4 text-slate-500">
                        {expense.category}
                      </td>

                      <td className="py-4 font-semibold text-slate-900">
                        {currency}
                        {Number(expense.amount).toLocaleString("en-IN")}
                      </td>

                      <td className="py-4">
                        <button
                          onClick={() => deleteExpense(expense._id)}
                          className="rounded-xl bg-red-100 px-4 py-2 text-red-600 hover:bg-red-200 transition"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="4"
                      className="py-10 text-center text-slate-500"
                    >
                      No expenses found. Add your first expense.
                    </td>
                  </tr>
                )}

              </tbody>

            </table>
          )}

        </section>

      </div>

    </div>
  );
}

export default Expense;