import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./LoginPage.css"; // Custom CSS for background + mirror effect

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      console.log("Login response:", data);

      if (!res.ok) throw new Error(data.message || "Login failed");

      // Save user info in localStorage
      localStorage.setItem("user", JSON.stringify(data.user));

      // Redirect based on role
      if (data.user.role === "admin") {
        navigate("/dashboard/admin");
      } else if (data.user.role === "caterer") {
        navigate("/dashboard/caterer");
      } else {
        navigate("/dashboard/student");
      }
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen login-bg text-white">
      <div className="login-card w-full max-w-md p-10 rounded-3xl shadow-2xl backdrop-blur-md">
        <h2 className="text-4xl font-bold mb-6 text-center">Login</h2>
        {error && <p className="bg-red-500/70 p-2 rounded mb-4">{error}</p>}
        <form onSubmit={handleLogin} className="space-y-5">
          <input
            type="email"
            placeholder="Email"
            className="input-mirror"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            className="input-mirror"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button
            type="submit"
            className="w-full bg-green-600 hover:bg-green-700 py-3 rounded-xl font-semibold transition-all duration-300 shadow-lg hover:shadow-green-500/60"
          >
            Login
          </button>
        </form>
        <p className="mt-6 text-center">
          Don&apos;t have an account?{" "}
          <Link to="/signup" className="text-yellow-400 hover:underline">
            Signup
          </Link>
        </p>
      </div>
    </div>
  );
}
