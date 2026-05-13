import { motion } from "framer-motion";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function LoginPage() {
  const navigate = useNavigate();
  const { login, signup } = useAuth();

  const [isSignup, setIsSignup] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isSignup) {
      signup(username, password);
      navigate("/");
    } else {
      const success = login(username, password);
      if (success) {
        navigate("/");
      } else {
        alert("Invalid credentials");
      }
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-4">
      <motion.form
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white/10 backdrop-blur-xl p-8 rounded-3xl w-full max-w-md border border-white/20"
        onSubmit={handleSubmit}
      >
        <h1 className="text-3xl font-bold text-white mb-6 text-center">
          {isSignup ? "Create Account" : "Welcome Back"}
        </h1>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full mb-4 p-3 rounded-xl bg-black/40 text-white outline-none"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full mb-4 p-3 rounded-xl bg-black/40 text-white outline-none"
        />

        <button className="w-full bg-purple-500 hover:bg-purple-600 transition p-3 rounded-xl text-white font-semibold">
          {isSignup ? "Sign Up" : "Login"}
        </button>
        <p
          className="text-center text-gray-300 mt-4 cursor-pointer"
          onClick={() => setIsSignup(!isSignup)}
        >
          {isSignup
            ? "Already have an account? Login"
            : "No account? Sign up"}
        </p>
      </motion.form>
    </div>
  );
}