import { createContext, useContext, useState } from "react";

const ExpenseContext = createContext();

export const ExpenseProvider = ({ children }) => {
  const [expenseList, setExpenseList] = useState([]);
  
  const [expenseFormData, setExpenseFormData] = useState({
    description: "",
    amount: null,
    budget: ""
  });

  const [budgetFormData, setBudgetFormData] = useState({
    name: "",
    spending: null,
  });

  const addExpense = (newItem) => {
    setExpenseList((currentItems) => {
      return [...currentItems, newItem];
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
        setBudgetFormData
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
