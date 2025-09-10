import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useExpense } from "../context/ExpenseContext";

export const SignUp = () => {
  const [username, setUsername] = useState("");
  const [pw_hash, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const { backend_url } = useExpense();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch(`${backend_url}/users/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, pw_hash }),
    });
    const data = await res.json();
    setMessage(data.message || data.error);
    if (res.ok) navigate("/login");
  };


  return (
  
    <form onSubmit={handleSubmit}>

      <h2>Sign Up</h2>

      <label htmlFor="username">Username </label>
      <input
        id="username"
        type="text"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        placeholder="Username"
        required
      />

      <label htmlFor="pwd">Password </label>
      <input
        id="pwd"
        type="password"
        value={pw_hash}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Password"
        required
      />
      <button type="submit">Register</button>
      <div>{message}</div>
      <div>
        Already have an account? <Link to="/login">Login</Link>
      </div>
    </form>
  );
};
