import { useExpense } from "../context/ExpenseContext";
import { useEffect, useState } from "react";
import Modal from "react-modal";
import { ExpenseForm } from "./ExpenseForm";
import { Button } from "../atoms/Button";
import { useAuth } from "../context/AuthContext";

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
                <Modal
                  isOpen={openBudgetId === budget.id}
                  onRequestClose={closeAddExpenseModal}
                >
                  <h2>Add Expense</h2>

                  <ExpenseForm
                    budgetId={budget.id}
                    onRequestClose={closeAddExpenseModal}
                  />
                  <Button text="Close" onClick={closeAddExpenseModal} />
                </Modal>

                {/* Modal for viewing expenses */}
                <Modal
                  isOpen={openViewExpenseModalId}
                  onRequestClose={closeViewExpensesModal}
                >
                  <h2>Expenses- {budget.name}</h2>
                  {loadingExpenses && <p>Loading expenses...</p>}
                  {!loadingExpenses && viewExpenseList.length === 0 && (
                    <p>No expenses</p>
                  )}
                  <ul>
                    {viewExpenseList.map((exp) => (
                      <li key={exp.id}>
                        {exp.description} - {exp.amount}
                      </li>
                    ))}
                  </ul>

                  <Button text="Close" onClick={closeViewExpensesModal} />
                </Modal>
              </li>
            );
          })}
        </ul>
      </section>
    </>
  );
};
