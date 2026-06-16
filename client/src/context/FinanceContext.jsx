import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

const FinanceContext = createContext();

const EXPENSE_API = "http://localhost:5000/api/expenses";
const FINANCE_API = "http://localhost:5000/api/finance";

export const FinanceProvider = ({ children }) => {
  const [income, setIncomeState] = useState(50000);
  const [budget, setBudgetState] = useState(40000);
  const [savingsGoal, setSavingsGoalState] = useState(20000);
  const [currency, setCurrencyState] = useState("₹");

  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [aiSuggestionsEnabled, setAiSuggestionsEnabled] =
    useState(true);

  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  // Get token from localStorage
  const getToken = () => {
    const userInfo = localStorage.getItem("userInfo");

    if (!userInfo) return null;

    const user = JSON.parse(userInfo);

    return user.token;
  };

  // Auth headers
  const getAuthHeaders = () => {
    const token = getToken();

    return {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    };
  };

  // Theme
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("finance-theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("finance-theme", "light");
    }
  }, [darkMode]);

  // Fetch expenses
  const fetchExpenses = async () => {
    try {
      const token = getToken();

      if (!token) return;

      setLoading(true);

      const response = await fetch(EXPENSE_API, {
        headers: getAuthHeaders(),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch expenses");
      }

      setExpenses(data);
    } catch (error) {
      console.error("Fetch expenses error:", error.message);
    } finally {
      setLoading(false);
    }
  };

  // Fetch finance settings
  const fetchFinanceSettings = async () => {
    try {
      const token = getToken();

      if (!token) return;

      const response = await fetch(FINANCE_API, {
        headers: getAuthHeaders(),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch finance settings");
      }

      setIncomeState(data.income ?? 50000);
      setBudgetState(data.budget ?? 40000);
      setSavingsGoalState(data.savingsGoal ?? 20000);
      setCurrencyState(data.currency ?? "₹");
    } catch (error) {
      console.error("Fetch finance settings error:", error.message);
    }
  };

  useEffect(() => {
    fetchExpenses();
    fetchFinanceSettings();
  }, []);

  // Update finance settings
  const updateFinanceSettings = async (updatedData) => {
    try {
      const token = getToken();

      if (!token) return;

      const response = await fetch(FINANCE_API, {
        method: "PUT",
        headers: getAuthHeaders(),
        body: JSON.stringify(updatedData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to update finance settings");
      }

      setIncomeState(data.income);
      setBudgetState(data.budget);
      setSavingsGoalState(data.savingsGoal);
      setCurrencyState(data.currency);

      return data;
    } catch (error) {
      console.error("Update finance settings error:", error.message);
    }
  };

  // Custom setters
  const setIncome = async (value) => {
    const newIncome = Number(value);

    setIncomeState(newIncome);

    await updateFinanceSettings({
      income: newIncome,
      budget,
      savingsGoal,
      currency,
    });
  };

  const setBudget = async (value) => {
    const newBudget = Number(value);

    setBudgetState(newBudget);

    await updateFinanceSettings({
      income,
      budget: newBudget,
      savingsGoal,
      currency,
    });
  };

  const setSavingsGoal = async (value) => {
    const newSavingsGoal = Number(value);

    setSavingsGoalState(newSavingsGoal);

    await updateFinanceSettings({
      income,
      budget,
      savingsGoal: newSavingsGoal,
      currency,
    });
  };

  const setCurrency = async (value) => {
    setCurrencyState(value);

    await updateFinanceSettings({
      income,
      budget,
      savingsGoal,
      currency: value,
    });
  };

  // Add expense
  const addExpense = async (title, amount, category) => {
    try {
      const token = getToken();

      if (!token) {
        alert("Please login first");
        return;
      }

      const response = await fetch(EXPENSE_API, {
        method: "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify({
          title,
          amount: Number(amount),
          category,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to add expense");
      }

      setExpenses((prevExpenses) => [
        data,
        ...prevExpenses,
      ]);

      return data;
    } catch (error) {
      console.error("Add expense error:", error.message);
      alert("Expense not added. Please login again.");
    }
  };

  // Delete expense
  const deleteExpense = async (id) => {
    try {
      const token = getToken();

      if (!token) {
        alert("Please login first");
        return;
      }

      const response = await fetch(`${EXPENSE_API}/${id}`, {
        method: "DELETE",
        headers: getAuthHeaders(),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to delete expense");
      }

      setExpenses((prevExpenses) =>
        prevExpenses.filter((expense) => expense._id !== id)
      );
    } catch (error) {
      console.error("Delete expense error:", error.message);
      alert("Expense not deleted. Please login again.");
    }
  };

  const resetAllData = () => {
    setIncomeState(0);
    setBudgetState(0);
    setSavingsGoalState(0);
    setExpenses([]);
  };

  const totalExpenses = expenses.reduce(
    (total, item) => total + Number(item.amount || 0),
    0
  );

  const savings = income - totalExpenses;

  const remainingBudget = budget - totalExpenses;

  const goalProgress =
    savingsGoal > 0
      ? Math.min((savings / savingsGoal) * 100, 100)
      : 0;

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
        setExpenses,
        loading,

        addExpense,
        deleteExpense,
        fetchExpenses,

        fetchFinanceSettings,
        updateFinanceSettings,

        searchTerm,
        setSearchTerm,

        totalExpenses,
        savings,
        remainingBudget,
        goalProgress,

        resetAllData,
      }}
    >
      {children}
    </FinanceContext.Provider>
  );
};

export const useFinance = () => useContext(FinanceContext);