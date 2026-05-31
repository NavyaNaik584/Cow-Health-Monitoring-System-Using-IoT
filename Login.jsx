import { useState } from "react";
import { useUser } from "../context/UserContext";

export default function Login() {
  const { setUser } = useUser();
  const [form, setForm] = useState({ name: "", email: "" });

  const handleLogin = () => {
    if (!form.name || !form.email) {
      alert("⚠ Please enter both name and email.");
      return;
    }
    setUser(form); // save user in context
  };

  return (
    <div className="flex items-center justify-center h-screen bg-green-50">
      <div className="p-6 bg-white rounded shadow-md w-96">
        <h1 className="text-2xl font-bold mb-4 text-green-700">🐄 Cow Health Login</h1>
        <input
          type="text"
          placeholder="Enter your name"
          className="border p-2 rounded w-full mb-3"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          type="email"
          placeholder="Enter your email"
          className="border p-2 rounded w-full mb-3"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <button
          onClick={handleLogin}
          className="w-full bg-green-600 text-white py-2 rounded"
        >
          Login
        </button>
      </div>
    </div>
  );
}