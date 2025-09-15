import { createContext, useContext, useState, useCallback, useEffect } from "react";
import { useAuth } from "./AuthContext";

const ExpenseContext = createContext();

export const ExpenseProvider = ({ children }) => {
  const [expenseList, setExpenseList] = useState([]);
  const [viewExpenseList, setViewExpenseList] = useState([]);

  const [budgetList, setBudgetList] = useState([]);
  const [loading, setLoading] = useState(true);
  const { token } = useAuth();

  const backend_url =
    import.meta.env.VITE_BACKEND_URL || "http://localhost:8080";

  const [expenseFormData, setExpenseFormData] = useState({
    description: "",
    amount: "",
    budget_id: "",
  });

  const addExpense = (newItem) => {
    setExpenseList((currentItems) => {
      return [...currentItems, newItem];
    });
  };

  const clearExpenseForm = () => {
    setExpenseFormData({
      description: "",
      amount: "",
      budget_id: "",
    });
  };

  const fetchExpenses = useCallback(async () => {
    try {
      const response = await fetch(`${backend_url}/expenses`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error("Failed to fetch expenses");
      }

      const data = await response.json();
      setExpenseList(data.expenses);
    } catch (error) {
      console.error("Error fetching expenses:", error);
    }
  }, [token,backend_url]);

  const deleteExpense = async (expenseId) => {
    try {
      const response = await fetch(`${backend_url}/expenses/${expenseId}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) throw new Error("Error deleting expense");

      setExpenseList((prev) => prev.filter((exp) => exp.id !== expenseId));
      setViewExpenseList((prev) => prev.filter((exp) => exp.id !== expenseId));
    } catch (error) {
      console.error("Error deleting expense", error);
    } finally {
      console.log("current expense list:", expenseList);
    }
  };

   useEffect(() => {
     console.log("current full expense list", expenseList);
   }, [expenseList]);

  const [budgetFormData, setBudgetFormData] = useState({
    name: "",
    max_amount: "",
  });

  const addBudget = (newItem) => {
    setBudgetList((prev) => {
      return [...prev, newItem];
    });
  };

  const deleteBudget = async (budgetId) => {
    try {
      const response = await fetch(`${backend_url}/budgets/${budgetId}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) throw new Error("Error deleting expense");

      setBudgetList((prev) => prev.filter((budget) => budget.id !== budgetId));

    } catch (error) {
      console.error("Error deleting expense", error);
    } finally {
      console.log("current budget list:", budgetList);
    }
  };

  const clearBudgetForm = () => {
    setBudgetFormData({
      name: "",
      max_amount: "",
    });
  };

  const fetchBudgets = useCallback(async () => {
    try {
      const response = await fetch(`${backend_url}/budgets`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error("Failed to fetch budgets");
      }

      const data = await response.json();
      setBudgetList(data.budgets);
    } catch (error) {
      console.error("Error fetching budgets:", error);
    } finally {
      setLoading(false);
    }
  }, [token, backend_url]);

  return (
    <ExpenseContext.Provider
      value={{
        addExpense,
        expenseList,
        expenseFormData,
        setExpenseFormData,
        budgetFormData,
        setBudgetFormData,
        backend_url,
        addBudget,
        budgetList,
        clearBudgetForm,
        fetchBudgets,
        loading,
        clearExpenseForm,
        deleteExpense,
        viewExpenseList,
        setViewExpenseList,
        deleteBudget,
        fetchExpenses
      }}
    >
      {children}
    </ExpenseContext.Provider>
  );
};

export const useExpense = () => {
  const context = useContext(ExpenseContext);
  if (!context) {
    throw new Error("useExpense must be used within a ExpenseProvider");
  }
  return context;
};
