import Modal from "react-modal";
import { ExpenseForm } from "./ExpenseForm";
import { Button } from "../atoms/Button";

export const AddExpenseModal = ({
  isOpen,
  onRequestClose,
  budgetId,
  className,
  onClick,
}) => {
  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onRequestClose}
      className={className}
    >
      <h2>Add Expense</h2>
      <ExpenseForm budgetId={budgetId} />
      <Button text="Close" onClick={onClick} />
    </Modal>
  );
};
