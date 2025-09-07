import { useState } from "react";
import { useExpense } from "../context/ExpenseContext";
import { Button } from "../atoms/Button";

export const BudgetForm = () => {
  const { budgetFormData, setBudgetFormData } = useExpense();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setBudgetFormData((prevData) => ({
      ...prevData,
      [name]: name === "spending" ? Number(value) : value,
    }));

    console.log("Budget form data:", budgetFormData);
  };

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      
    } catch {

    }
  }

  return (
    <div className="budget-form-container">
      <form onSubmit={handleSubmit} className="add-budget-form">
        <div>
          <label htmlFor="name">Description </label>
          <input
            id="name"
            type="text"
            name="name"
            value={budgetFormData.name}
            onChange={handleInputChange}
            placeholder="Add new budget..."
          />
        </div>

        <div>
          <label htmlFor="spending">Max Spending </label>
          <input
            type="number"
            name="spending"
            value={budgetFormData.spending}
            onChange={handleInputChange}
            placeholder="Max spending amount..."
          />
        </div>

        <Button type="submit" text="Add" />
      </form>
    </div>
  );
};
