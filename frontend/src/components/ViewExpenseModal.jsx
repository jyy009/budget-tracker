import Modal from "react-modal";
import { Button } from "../atoms/Button";



export const ViewExpenseModal = ({ isOpen, onRequestClose, budgetName, loading, expenses }) => {
  return (
    <Modal isOpen={isOpen} onRequestClose={onRequestClose}>
      <h2>Expenses - {budgetName}</h2>

      {loading && <p>Loading expenses...</p>}
      {!loading && expenses.length === 0 && <p>No expenses</p>}

      <ul>
        {expenses.map((exp) => (
          <li key={exp.id}>
            {exp.description} - {exp.amount}
          </li>
        ))}
      </ul>

      <Button text="Close" onClick={onRequestClose} />
    </Modal>
  );
};
