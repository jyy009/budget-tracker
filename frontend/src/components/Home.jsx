import { Button } from "../atoms/Button";
import Modal from "react-modal";
import { useState } from "react";
import { ExpenseForm } from "./ExpenseForm";
import { AddExpenseModal } from "./AddExpenseModal";
import { BudgetForm } from "./BudgetForm";
import { Navbar } from "./Navbar";
import { BudgetList } from "./BudgetList";
import { AddBudgetModal } from "./AddBudgetModal";
Modal.setAppElement("#root");

export const Home = () => {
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

  return (
    <>
      <Navbar />

      <Button text="Add Budget" onClick={openBudgetModal} />
      <Button text="Add Expense" onClick={openExpenseModal} />

      {/* Modal for adding Expenses */}
      <AddExpenseModal
        isOpen={isExpenseModalOpen}
        onRequestClose={() => setIsExpenseModalOpen(false)}
        className="expenseModalContent"
        onClick={() => setIsExpenseModalOpen(false)}
      />

      {/* Modal for adding Budgets */}

      <AddBudgetModal
        isOpen={isBudgetModalOpen}
        onRequestClose={() => setIsBudgetModalOpen(false)}
        className={"budgetModalContent"}
        onClick={() => setIsBudgetModalOpen(false)}
      />

      <BudgetList />
    </>
  );
};
