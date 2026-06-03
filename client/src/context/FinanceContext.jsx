/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react"

const FinanceContext = createContext()

export const FinanceProvider = ({ children }) => {

  // Income
  const [income, setIncome] = useState(50000)

  // Budget
  const [budget, setBudget] = useState(40000)

  // Savings Goal
  const [savingsGoal, setSavingsGoal] = useState(20000)

  // Theme
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window === "undefined") return false
    const storedTheme = window.localStorage.getItem("finance-theme")
    if (storedTheme) return storedTheme === "dark"
    return false
  })

  // Notifications
  const [notifications, setNotifications] =
    useState(true)

  // AI Suggestions
  const [aiSuggestionsEnabled, setAiSuggestionsEnabled] =
    useState(true)

  // Currency
  const [currency, setCurrency] = useState("₹")

  // Expenses
  const [expenses, setExpenses] = useState([
    {
      title: "Food",
      amount: 2000,
      category: "Food",
    },

    {
      title: "Shopping",
      amount: 5000,
      category: "Shopping",
    },
  ])

  // Theme Effect
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark")
      window.localStorage.setItem("finance-theme", "dark")
    } else {
      document.documentElement.classList.remove("dark")
      window.localStorage.setItem("finance-theme", "light")
    }
  }, [darkMode])

  // Add Expense
  const addExpense = (title, amount, category) => {

    const newExpense = {
      title,
      amount: Number(amount),
      category,
    }

    setExpenses([...expenses, newExpense])
  }

  // Delete Expense
  const deleteExpense = (index) => {

    const updatedExpenses = expenses.filter(
      (_, i) => i !== index
    )

    setExpenses(updatedExpenses)
  }

  // Reset All Data
  const resetAllData = () => {

    setIncome(0)
    setBudget(0)
    setExpenses([])
    setSavingsGoal(0)

  }

  // Total Expenses
  const totalExpenses = expenses.reduce(
    (total, item) => total + item.amount,
    0
  )

  // Savings
  const savings = income - totalExpenses

  // Remaining Budget
  const remainingBudget = budget - totalExpenses

  // Goal Progress
  const goalProgress = savingsGoal > 0
    ? Math.min((savings / savingsGoal) * 100, 100)
    : 0

  return (

    <FinanceContext.Provider
      value={{

        income,
        setIncome,

        budget,
        setBudget,

        savingsGoal,
        setSavingsGoal,

        darkMode,
        setDarkMode,

        notifications,
        setNotifications,

        aiSuggestionsEnabled,
        setAiSuggestionsEnabled,

        currency,
        setCurrency,

        expenses,
        addExpense,
        deleteExpense,

        totalExpenses,
        savings,
        remainingBudget,

        goalProgress,

        resetAllData,

      }}
    >

      {children}

    </FinanceContext.Provider>

  )
}

export const useFinance = () => useContext(FinanceContext)