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
      <section className="flex flex-col font-[urbanist] px-6 max-w-sm mx-auto mt-8 gap-6">
        <Title text="Budget Tracker" className="my-8 flex mx-auto" />
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <h2 className="font-[poppins] text-2xl font-medium text-amber-600 text-center tracking-tight leading-snug ">
            Login
          </h2>

          <div>
            <label
              htmlFor="username"
              className="block mb-1 font-medium text-gray-700"
            >
              Username{" "}
            </label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Username"
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block mb-1 font-medium text-gray-700"
            >
              Password{" "}
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
            />
          </div>
          <button
            type="submit"
            className="w-full py-3 bg-amber-600 text-white font-semibold rounded-md shadow-md hover:bg-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-opacity-50 cursor-pointer transition-colors"
          >
            Login
          </button>
          <div className="text-center text-red-600">{message}</div>
          <div className="text-center text-sm">
            No account?{" "}
            <Link to="/signup" className="text-amber-600 hover:underline">
              Sign up
            </Link>
          </div>
        </form>
      </section>
    </>
  );
}
