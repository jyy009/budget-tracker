import { createContext, useContext, useState } from "react";

const ExpenseContext = createContext();

export const ExpenseProvider = ({ children }) => {
  const [expenseList, setExpenseList] = useState([]);
  const [budgetList, setBudgetList] = useState([]);

  const backend_url =
    import.meta.env.VITE_BACKEND_URL || "http://localhost:8080";

  const [expenseFormData, setExpenseFormData] = useState({
    description: "",
    amount: null,
    budget: "",
  });

  const addExpense = (newItem) => {
    setExpenseList((currentItems) => {
      return [...currentItems, newItem];
    });
  };

  const [budgetFormData, setBudgetFormData] = useState({
    name: "",
    max_amount: "",
  });

  const addBudget = (newItem) => {
    setBudgetList((prev) => {
      return [...prev, newItem];
    });
  };

  const clearBudgetForm = () => {
    setBudgetFormData({
      name: "",
      max_amount: "",
    });
  };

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
