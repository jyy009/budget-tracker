import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useExpense } from "../context/ExpenseContext";
import { Title } from "../atoms/Title";

export function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();
  const { login } = useAuth();
  const { backend_url } = useExpense();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch(`${backend_url}/users/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });

    const data = await res.json();
    console.log("Token from server:", data.token); // Verify token exists here

    if (res.ok && data.token) {
      login(data.token);
      navigate("/home");
    } else {
      setMessage(data.error || "Login failed.");
    }
  };

  return (
    <>
      <Title text="Budget Tracker" />

      <form onSubmit={handleSubmit}>
        <h2>Login</h2>

        <label htmlFor="username">Username </label>
        <input
          id="username"
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Username"
          required
        />

        <label htmlFor="password">Password </label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          required
        />
        <button type="submit">Login</button>
        <div>{message}</div>
        <div>
          No account? <Link to="/signup">Sign up</Link>
        </div>
      </form>
    </>
  );
}
