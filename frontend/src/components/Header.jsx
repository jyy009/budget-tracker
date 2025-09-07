import { Title } from "../atoms/Title";
import { Button } from "../atoms/Button";
import Modal from "react-modal";
import { useState } from "react";
import { ExpenseForm } from "./ExpenseForm";
// import { useExpense } from "../context/ExpenseContext";

Modal.setAppElement("#root");

export const Header = () => {
  const [isExpenseModalOpen, setIsExpenseModalOpen] = useState(false);


  return (
    <>
      <header>
        <Title text="Budget Tracker" />
      </header>

      <Button text="Add Budget" />
      <Button text="Add Expense" onClick={() => setIsExpenseModalOpen(true)} />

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
    </>
  );
};
