import { Button } from "../atoms/Button";
import { useState, useEffect } from "react";
import { useExpense } from "../context/ExpenseContext";
import { useAuth } from "../context/AuthContext";

export const ExpenseForm = () => {
  const {
    addExpense,
    expenseFormData,
    setExpenseFormData,
    budgetList,
    backend_url,
    clearExpenseForm,
  } = useExpense();

  const { token } = useAuth();
  const [formMessage, setFormMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    console.log("Submitting expense data:", expenseFormData);

    const dataToSubmit = {
      ...expenseFormData,
      amount: Number(expenseFormData.amount),
      budget_id: Number(expenseFormData.budget_id),
    };

    if (!token) console.log("Token:", token);

    try {
      const response = await fetch(`${backend_url}/expenses`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(dataToSubmit),
      });

      if (!response.ok) throw new Error("Error adding expense");

      const data = await response.json();
      addExpense(data);
      setFormMessage("Expense Added!")
      console.log("expense data added to db:", data);
      clearExpenseForm();
    } catch (error) {
      console.error("Error adding budget", error);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setExpenseFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setFormMessage("")

    console.log("expense data:", expenseFormData);
  };

  return (
    <div className="expense-form-container">
      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        <div>
          <label
            htmlFor="description"
            className="block mb-1 font-medium text-gray-700"
          >
            Description{" "}
          </label>
          <input
            id="description"
            type="text"
            name="description"
            value={expenseFormData.description}
            onChange={handleInputChange}
            required
            placeholder="Add new expense..."
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
          />
        </div>

        <div>
          <label
            htmlFor="amount"
            className="block mb-1 font-medium text-gray-700"
          >
            Amount{" "}
          </label>
          <input
            id="amount"
            type="number"
            name="amount"
            value={expenseFormData.amount}
            onChange={handleInputChange}
            placeholder="Add new expense..."
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
          />
        </div>

        <div>
          <label
            htmlFor="budget-select"
            className="block mb-1 font-medium text-gray-700"
          >
            Budget
          </label>
          <select
            name="budget_id"
            id="budget-select"
            onChange={handleInputChange}
            value={expenseFormData.budget_id}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
          >
            <option value="" disabled>
              Select a budget
            </option>
            {budgetList.map((budget) => {
              return (
                <option key={budget.id} value={budget.id}>
                  {budget.name}
                </option>
              );
            })}
          </select>
        </div>
        {formMessage && <p className="text-amber-700">{formMessage}</p>}

        <Button type="submit" text="Add" />
      </form>
    </div>
  );
};
