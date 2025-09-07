import { Button } from "../atoms/Button";
import { useState } from "react";
import { useExpense } from "../context/ExpenseContext";

export const ExpenseForm = () => {
  const [newItem, setNewItem] = useState("");
  const { addExpense, expenseFormData } = useExpense();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (newItem === "") return;
    addExpense(newItem);
    setNewItem("");
  };

  return (
    <div className="expense-form-container">
      <form onSubmit={handleSubmit} className="add-expense-form">
        <div>
          <label htmlFor="description">Description </label>
          <input
            id="description"
            type="text"
            name="description"
            value={expenseFormData.description}
            onChange={(event) => setNewItem(event.target.value)}
            placeholder="Add new expense..."
          />
        </div>

        <div>
          <label htmlFor="amount">Amount </label>
          <input
            type="number"
            name="amount"
            value={expenseFormData.amount}
            onChange={(event) => setNewItem(event.target.value)}
            placeholder="Add new expense..."
          />
        </div>

        <div>
          <label htmlFor="budget-select">Budget</label>
          <select
            name="budget"
            id="budget-select"
            onChange={null}
            value={expenseFormData.budget}
            // onFocus={() => setTaskFormSubmitted("")}
          >
            <option value="" disabled>
              Select a budget
            </option>
            <option value="test project">Test project</option>
            {/* {projectList.map((proj) => {
              return (
                <option key={proj._id} value={proj.name}>
                  {proj.name}
                </option>
              );
            })} */}
          </select>
        </div>

        <Button text="Add" />
      </form>
    </div>
  );
};
