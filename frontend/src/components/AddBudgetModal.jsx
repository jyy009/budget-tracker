import { Button } from "../atoms/Button";
import { BudgetForm } from "./BudgetForm";
import Modal from "react-modal";

export const AddBudgetModal = ({
  isOpen,
  onRequestClose,
  className,
  // onClick,
}) => {
  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onRequestClose}
      className={className}
    >
      <h2>New Budget</h2>
      <BudgetForm />

      <Button text="Close" onClick={onRequestClose} />
    </Modal>
  );
};
