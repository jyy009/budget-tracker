import { useExpense } from "../context/ExpenseContext";
import { useEffect, useState } from "react";
import Modal from "react-modal";
import { ExpenseForm } from "./ExpenseForm";
import { Button } from "../atoms/Button";

export const BudgetList = () => {
  const { budgetList, fetchBudgets, loading } = useExpense();
  const [openBudgetId, setOpenBudgetId] = useState(null);


  useEffect(() => {
    fetchBudgets();
  }, [fetchBudgets]);

  return (
    <>
      {loading && <p>loading...</p>}

      <section>
        {budgetList.length === 0 && !loading && <p>You have no budgets!</p>}

        <ul>
          {budgetList.map((budget) => {
            return (
              <li key={budget.id}>
                <p>{budget.name}</p>
                <p>{budget.max_amount}</p>
              </li>
              
            );
          })}
        </ul>
      </section>
    </>
  );
};
