
import { useExpense } from "../context/ExpenseContext";
import { Button } from "../atoms/Button";
import { useEffect, useState } from "react";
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
  const [formMessage, setFormMessage] = useState("")

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setBudgetFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));

    setFormMessage("")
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
      setFormMessage("Budget added!")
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
      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        <div>
          <label htmlFor="name">Description </label>
          <input
            id="name"
            type="text"
            name="name"
            value={budgetFormData.name}
            onChange={handleInputChange}
            required
            placeholder="Add new budget..."
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
          />
        </div>

        <div>
          <label
            htmlFor="max_amount"
            className="block mb-1 font-medium text-gray-700"
          >
            Max Spending{" "}
          </label>
          <input
            type="number"
            name="max_amount"
            value={budgetFormData.max_amount}
            onChange={handleInputChange}
            required
            placeholder="Max spending amount..."
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
          />
        </div>
        {formMessage && <p className="text-amber-700">{formMessage}</p>}

        <Button type="submit" text="Add" />
      </form>
    </div>
  );
};
