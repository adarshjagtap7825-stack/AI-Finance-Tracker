import { useState } from "react"

function ExpenseForm() {
  const [expense, setExpense] = useState({
    title: "",
    amount: "",
    category: "",
    date: "",
    note: "",
  })

  const handleChange = (e) => {
    setExpense({
      ...expense,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log(expense)
    alert("Expense Added Successfully")
    setExpense({
      title: "",
      amount: "",
      category: "",
      date: "",
      note: "",
    })
  }

  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
      <h1 className="text-2xl font-semibold text-slate-950 mb-6">Add Expense</h1>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <input
          type="text"
          name="title"
          placeholder="Expense Title"
          value={expense.title}
          onChange={handleChange}
          className="bg-slate-50 text-slate-950 p-4 rounded-3xl outline-none border border-slate-200 focus:ring-2 focus:ring-blue-200"
          required
        />

        <input
          type="number"
          name="amount"
          placeholder="Amount"
          value={expense.amount}
          onChange={handleChange}
          className="bg-slate-50 text-slate-950 p-4 rounded-3xl outline-none border border-slate-200 focus:ring-2 focus:ring-blue-200"
          required
        />

        <select
          name="category"
          value={expense.category}
          onChange={handleChange}
          className="bg-slate-50 text-slate-950 p-4 rounded-3xl outline-none border border-slate-200 focus:ring-2 focus:ring-blue-200"
          required
        >
          <option value="">Select Category</option>
          <option value="Food">Food</option>
          <option value="Shopping">Shopping</option>
          <option value="Travel">Travel</option>
          <option value="Medical">Medical</option>
          <option value="Bills">Bills</option>
          <option value="Entertainment">Entertainment</option>
        </select>

        <input
          type="date"
          name="date"
          value={expense.date}
          onChange={handleChange}
          className="bg-slate-50 text-slate-950 p-4 rounded-3xl outline-none border border-slate-200 focus:ring-2 focus:ring-blue-200"
          required
        />

        <textarea
          name="note"
          placeholder="Write Note..."
          value={expense.note}
          onChange={handleChange}
          className="bg-slate-50 text-slate-950 p-4 rounded-3xl outline-none border border-slate-200 focus:ring-2 focus:ring-blue-200 lg:col-span-2"
          rows="4"
        />

        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 transition p-4 rounded-3xl text-white font-semibold lg:col-span-2"
        >
          Add Expense
        </button>
      </form>
    </div>
  )
}

export default ExpenseForm
