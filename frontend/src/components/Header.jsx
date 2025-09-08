import { Title } from "../atoms/Title";
import { Button } from "../atoms/Button";
import Modal from "react-modal";
import { useState } from "react";
import { ExpenseForm } from "./ExpenseForm";
// import { useExpense } from "../context/ExpenseContext";
import { BudgetForm } from "./BudgetForm";

Modal.setAppElement("#root");

export const Header = () => {
  const [isExpenseModalOpen, setIsExpenseModalOpen] = useState(false);
  const [isBudgetModalOpen, setIsBudgetModalOpen] = useState(false);

  const openExpenseModal = () => {
    setIsExpenseModalOpen(true);
    setIsBudgetModalOpen(false); 
  };

  const openBudgetModal = () => {
    setIsBudgetModalOpen(true);
    setIsExpenseModalOpen(false); 
  };

  // const closeExpenseModal = () => setIsExpenseModalOpen(false);
  // const closeBudgetModal = () => setIsBudgetModalOpen(false);

  return (
    <>
      <header>
        <Title text="Budget Tracker" />
      </header>

      <Button text="Add Budget" onClick={openBudgetModal} />
      <Button text="Add Expense" onClick={openExpenseModal} />

      {/* Modal for Expenses */}
      <Modal
        isOpen={isExpenseModalOpen}
        onRequestClose={() => setIsExpenseModalOpen(false)}
        // contentLabel="Add New Expense"
        className="expense-modal-content"
        overlayClassName="expense-modal-overlay"
      >
        <h2>New Expense</h2>
        <ExpenseForm onRequestClose={() => setIsExpenseModalOpen(false)} />

        <Button text="Close" onClick={() => setIsExpenseModalOpen(false)} />
      </Modal>

      {/* Modal for Budgets */}
      <Modal
        isOpen={isBudgetModalOpen}
        onRequestClose={() => setIsBudgetModalOpen(false)}
        // contentLabel="Add New Expense"
        className="budget-modal-content"
        overlayClassName="budget-modal-overlay"
      >
        <h2>New Budget</h2>
        <BudgetForm onRequestClose={() => setIsBudgetModalOpen(false)} />

        <Button text="Close" onClick={() => setIsBudgetModalOpen(false)} />
      </Modal>
    </>
  );
};
