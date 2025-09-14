import { Button } from "../atoms/Button";
import { BudgetForm } from "./BudgetForm";
import Modal from "react-modal";

export const AddBudgetModal = ({
  isOpen,
  onRequestClose,
  className,
  onClick,
}) => {
  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onRequestClose}
      overlayClassName="fixed inset-0 bg-stone-300 bg-opacity-70 flex items-center justify-center z-50"
      className={`bg-white rounded-lg shadow-xl max-w-md w-full p-6 mx-2 focus:outline-none ${className}`}
    >
      <h2 className="font-[poppins] text-2xl font-semibold text-amber-600 mb-4 text-center">
        New Budget
      </h2>
      <BudgetForm />

      <div className="mt-6 flex justify-center">
        <Button text="Close" onClick={onClick} />
      </div>
    </Modal>
  );
};
