import Modal from "react-modal";
import { Button } from "../atoms/Button";
import { useExpense } from "../context/ExpenseContext";

export const ViewExpenseModal = ({
  isOpen,
  onRequestClose,
  budgetName,
  loading,
  expenses,
  handleClose,
  className,
}) => {
  const { deleteExpense } = useExpense();

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onRequestClose}
      overlayClassName="fixed inset-0 bg-stone-300 bg-opacity-70 flex items-center justify-center z-50"
      className={`bg-white rounded-lg shadow-xl max-w-md w-full p-6 mx-2 focus:outline-none ${className}`}
    >
      <div className="flex flex-row justify-between items-center border-b border-gray-300 my-4">
        <h2 className="font-[poppins] text-2xl font-semibold text-center">
          Expenses - {budgetName}
        </h2>
        <Button
          text="X"
          onClick={handleClose}
          section="hover:bg-amber-700 font-semibold py-2 px-2 rounded-md transition-colors w-10"
        />
      </div>

      {loading && (
        <p className="text-center text-gray-700 mb-6">Loading expenses...</p>
      )}
      {!loading && expenses.length === 0 && (
        <p className="text-center text-gray-700 mb-6">No expenses</p>
      )}

      <div>
        <ul className="flex flex-col space-y-4 mb-6">
          {expenses.map((exp) => (
            <li
              key={exp.id}
              className="flex flex-row justify-between items-center"
            >
              <p className="max-w-1/2 truncate">{exp.description}</p>
              <div className="flex flex-row items-center gap-4">
                <p>${exp.amount}</p>
                <Button
                  text="X"
                  onClick={() => deleteExpense(exp.id)}
                  section="bg-amber-600 hover:bg-amber-700 text-white font-semibold py-2 px-4 rounded-md transition-colors w-10"
                />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Modal>
  );
};
