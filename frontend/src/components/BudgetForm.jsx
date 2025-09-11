// import { useState } from "react";
import { useExpense } from "../context/ExpenseContext";
import { Button } from "../atoms/Button";
import { useEffect } from "react";
import { useAuth } from "../context/AuthContext";

export const BudgetForm = () => {
  const {
    budgetFormData,
    setBudgetFormData,
    addBudget,
    backend_url,
    budgetList,
    clearBudgetForm,
  } = useExpense();

  const { token } = useAuth();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setBudgetFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    console.log("Submitting form data:", budgetFormData);

    const dataToSubmit = {
      ...budgetFormData,
      max_amount: Number(budgetFormData.max_amount),
    };

    if (!token) 
    console.log("Token:", token);
  
    try {
      const response = await fetch(`${backend_url}/budgets`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(dataToSubmit),
      });

      if (!response.ok) {
        throw new Error("Error adding budget");
      }

      const data = await response.json();
      addBudget(data);
      console.log("data added to db", data);
      clearBudgetForm();
    } catch (error) {
      console.error("Error adding budget", error);
    }
  };

  useEffect(() => {
    console.log("budget list:", budgetList);
  }, [budgetList]);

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
          <label htmlFor="max_amount">Max Spending </label>
          <input
            type="number"
            name="max_amount"
            value={budgetFormData.max_amount}
            onChange={handleInputChange}
            placeholder="Max spending amount..."
          />
        </div>

        <Button type="submit" text="Add" />
      </form>
    </div>
  );
};
