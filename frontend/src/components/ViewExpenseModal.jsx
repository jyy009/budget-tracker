import Modal from "react-modal";
import { Button } from "../atoms/Button";
import { useExpense } from "../context/ExpenseContext";
import { useAuth } from "../context/AuthContext";

export const ViewExpenseModal = ({
  isOpen,
  onRequestClose,
  budgetName,
  loading,
  expenses,
  handleClose,
}) => {
  const { deleteExpense } = useExpense();

  // const { token } = useAuth();

  // const deleteExpense = async (expenseId) => {
  //   try {
  //     const response = await fetch(`${backend_url}/expenses/${expenseId}`, {
  //       method: "DELETE",
  //       headers: {
  //         "Content-Type": "application/json",
  //         Authorization: `Bearer ${token}`,
  //       },
  //     });

  //     if (!response.ok) throw new Error("Failed to delete expense");

  //     setExpenseList((prev) => {
  //       prev.filter((exp) => exp.id === expenseId);
  //     });
  //   } catch (error) {
  //     console.error("Error deleting expense", error);
  //   }
  // };

  return (
    <Modal isOpen={isOpen} onRequestClose={onRequestClose}>
      <h2>Expenses - {budgetName}</h2>

      {loading && <p>Loading expenses...</p>}
      {!loading && expenses.length === 0 && <p>No expenses</p>}

      <ul>
        {expenses.map((exp) => (
          <li key={exp.id}>
            {exp.description} - {exp.amount}
            <Button text="X" onClick={() => deleteExpense(exp.id)} />
          </li>
        ))}
      </ul>

      <Button text="Close" onClick={handleClose} />
    </Modal>
  );
};
