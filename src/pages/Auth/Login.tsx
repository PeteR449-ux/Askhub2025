import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const auth = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const success = await auth.login(email, password);
    if (success) {
      navigate("/");
    } else {
      setErr("Invalid credentials");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-indigo-100">
      <div className="bg-white p-8 rounded-xl shadow-xl w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4 text-indigo-700">Login to AskHub</h2>
        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <input
            className="border rounded px-4 py-2"
            type="email"
            placeholder="Email address"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />
          <input
            className="border rounded px-4 py-2"
            type="password"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
          />
          {err && <div className="text-red-500 font-medium">{err}</div>}
          <button
            className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-semibold py-2 rounded shadow hover:scale-105 transition"
            type="submit"
          >
            Login
          </button>
        </form>
        <div className="text-center mt-4">
          <a href="/signup" className="text-indigo-500 hover:underline">
            New here? Sign up
          </a>
        </div>
      </div>
    </div>
  );
}