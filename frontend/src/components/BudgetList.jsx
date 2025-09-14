import { useExpense } from "../context/ExpenseContext";
import { useEffect, useState } from "react";
import Modal from "react-modal";
import { ExpenseForm } from "./ExpenseForm";
import { Button } from "../atoms/Button";
import { useAuth } from "../context/AuthContext";
import { AddExpenseModal } from "./AddExpenseModal";
import { ViewExpenseModal } from "./ViewExpenseModal";
import { FaTrash } from "react-icons/fa";
import { Progress } from "flowbite-react";

export const BudgetList = () => {
  const {
    budgetList,
    fetchBudgets,
    loading,
    backend_url,
    viewExpenseList,
    setViewExpenseList,
    deleteBudget,
    expenseList,
    fetchExpenses,
  } = useExpense();
  const { token } = useAuth();
  const [openBudgetId, setOpenBudgetId] = useState(null);
  const [openViewExpenseModalId, setOpenViewExpenseModalId] = useState(null);
  const [loadingExpenses, setLoadingExpenses] = useState(false);

  useEffect(() => {
    fetchBudgets();
    fetchExpenses();
    console.log("viewExpenseList", viewExpenseList);
  }, [fetchBudgets, viewExpenseList, fetchExpenses]);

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
      {loading && <p className="text-center text-gray-700">loading...</p>}

      <section className="max-w-sm mx-auto mt-8 font-[urbanist] space-y-6">
        {budgetList.length === 0 && !loading && (
          <p className="text-center text-gray-700">You have no budgets!</p>
        )}

        <ul className="space-y-4">
          {budgetList.map((budget) => {
            const totalExpensesForBudget = expenseList
              .filter((expense) => expense.budget_id === budget.id)
              .reduce((acc, exp) => acc + exp.amount, 0);
            const progressPercent = Math.min(
              100,
              (totalExpensesForBudget / budget.max_amount) * 100
            );

            return (
              <li
                key={budget.id}
                className="bg-stone-100 rounded-lg shadow-md p-4 flex flex-col gap-3"
              >
                <div className="flex flex-row justify-between">
                  <div className="flex items-center gap-3 min-w-0">
                    <p className="max-w-[150px] truncate text-2xl font-semibold text-gray-900 ">
                      {budget.name}
                    </p>
                    <button
                      onClick={() => deleteBudget(budget.id)}
                      className="text-red-600 hover:text-red-800 flex-shrink-0 transition-colors"
                      aria-label={`Delete budget ${budget.name}`}
                    >
                      <FaTrash size={24} />
                    </button>
                  </div>
                  <p className="text-2xl text-gray-600">{budget.max_amount}</p>
                </div>
                {console.log(
                  "progressPercent for budget",
                  budget.id,
                  progressPercent
                )}
                {/* <Progress
                  progress={50}
                  size="lg" // Makes the bar a bit smaller in height
                  color="amber" // Amber fill color
                  className="mt-2" // Margin top for spacing
                  textLabelPosition="inside" // Position the label outside the bar for clarity
                /> */}
                <div className="w-full bg-gray-200 rounded-full h-4 mt-2">
                  <div
                    className="bg-amber-600 h-4 rounded-full transition-all duration-300"
                    style={{ width: `${progressPercent}%` }}
                  ></div>
                </div>
                <div className="flex flex-col items-end gap-3">
                  <Button
                    onClick={() => openViewExpenseModal(budget.id)}
                    text="View expense"
                    section="bg-amber-600 hover:bg-amber-700 text-white font-semibold py-2 px-4 rounded-md transition-colors w-36"
                  />
                  <Button
                    onClick={() => openAddExpenseModal(budget.id)}
                    text="Add expense"
                    section="bg-amber-600 hover:bg-amber-700 text-white font-semibold py-2 px-4 rounded-md transition-colors w-36"
                  />
                </div>
              </li>
            );
          })}
        </ul>

        {/* Modal for adding expenses */}
        <AddExpenseModal
          isOpen={openBudgetId !== null}
          onRequestClose={closeAddExpenseModal}
          budgetId={openBudgetId}
          onClick={closeAddExpenseModal}
        />

        <ViewExpenseModal
          isOpen={openViewExpenseModalId}
          onRequestClose={closeViewExpensesModal}
          budgetName={
            budgetList.find((b) => b.id === openViewExpenseModalId)?.name
          }
          loading={loadingExpenses}
          expenses={viewExpenseList}
          handleClose={closeViewExpensesModal}
        />
      </section>
    </>
  );
};
