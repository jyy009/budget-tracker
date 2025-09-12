import { useExpense } from "../context/ExpenseContext";
import { useEffect, useState } from "react";
import Modal from "react-modal";
import { ExpenseForm } from "./ExpenseForm";
import { Button } from "../atoms/Button";
import { useAuth } from "../context/AuthContext";
import { AddExpenseModal } from "./AddExpenseModal";
import { ViewExpenseModal } from "./ViewExpenseModal";

export const BudgetList = () => {
  const { budgetList, fetchBudgets, loading, backend_url } = useExpense();
  const { token } = useAuth();
  const [openBudgetId, setOpenBudgetId] = useState(null);
  const [openViewExpenseModalId, setOpenViewExpenseModalId] = useState(null);
  const [viewExpenseList, setViewExpenseList] = useState([]);
  const [loadingExpenses, setLoadingExpenses] = useState(false);

  useEffect(() => {
    fetchBudgets();
  }, [fetchBudgets]);

  const openAddExpenseModal = (budgetId) => setOpenBudgetId(budgetId);
  const closeAddExpenseModal = () => setOpenBudgetId(null);

  const openViewExpenseModal = async (budgetId) => {
    setLoadingExpenses(true);
    setOpenViewExpenseModalId(budgetId);

    try {
      const response = await fetch(`${backend_url}/expenses/${budgetId}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error("Error fetching expenses");
      }

      const data = await response.json();
      setViewExpenseList(data);
      console.log("expense by budget:", data);
    } catch (error) {
      console.error("Error adding budget", error);
    } finally {
      setLoadingExpenses(false);
    }
  };

  const closeViewExpensesModal = () => {
    setOpenViewExpenseModalId(null);
    setViewExpenseList([]);
  };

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
                <Button
                  onClick={() => openViewExpenseModal(budget.id)}
                  text="View expense"
                />
                <Button
                  onClick={() => openAddExpenseModal(budget.id)}
                  text="Add expense"
                />

                {/* Modal for adding expenses */}
                <AddExpenseModal
                  isOpen={openBudgetId === budget.id}
                  onRequestClose={closeAddExpenseModal}
                  budgetId={budget.id}
                  onClick={closeAddExpenseModal}
                />

                {/* Modal for viewing expenses */}
                <ViewExpenseModal isOpen={openViewExpenseModalId} onRequestClose={closeViewExpensesModal}
                budgetName={budget.name}
                loading={loadingExpenses}
                expenses={viewExpenseList}
                onClick={closeViewExpensesModal}
                />
              
              </li>
            );
          })}
        </ul>
      </section>
    </>
  );
};
