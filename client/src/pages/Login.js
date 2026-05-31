import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {

    e.preventDefault();

    try {

      await axios.post(
        "http://localhost:5000/api/auth/login",
        {
          email,
          password,
        }
      );

      navigate("/home");

    } catch (err) {

      alert("Login Failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-blue-900 to-cyan-500 overflow-hidden">

      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-cyan-400/20 blur-[120px] rounded-full"></div>

      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-blue-500/20 blur-[120px] rounded-full"></div>

      <form
        onSubmit={handleLogin}
        className="relative z-10 w-[420px] bg-white/10 backdrop-blur-2xl border border-white/20 rounded-[35px] shadow-2xl p-10"
      >

        <div className="text-center mb-10">

          <h1 className="text-5xl font-black text-white mb-3">
            Secure Access
          </h1>

          <p className="text-slate-200 text-lg">
            Login to access your dashboard and manage your account
          </p>

        </div>

        <div className="space-y-6">

          <div>

            <label className="block text-white mb-2 font-semibold">
              Email Address
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-5 py-4 rounded-2xl bg-white/20 border border-white/30 text-white placeholder-slate-300 outline-none focus:ring-2 focus:ring-cyan-300"
            />

          </div>

          <div>

            <label className="block text-white mb-2 font-semibold">
              Password
            </label>

            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-5 py-4 rounded-2xl bg-white/20 border border-white/30 text-white placeholder-slate-300 outline-none focus:ring-2 focus:ring-cyan-300"
            />

          </div>

          <div className="flex justify-between items-center text-sm text-white">

            <label className="flex items-center gap-2">
              <input type="checkbox" />
              Remember me
            </label>

            <button
              type="button"
              className="hover:text-cyan-300"
            >
              Forgot Password?
            </button>

          </div>

          <button
            type="submit"
            className="w-full bg-white text-slate-900 py-4 rounded-2xl font-black text-lg hover:scale-[1.02] transition-all duration-300 shadow-2xl"
          >
            Login
          </button>

          <p className="text-center text-slate-200 pt-3">

            Don’t have an account?{" "}

            <Link
              to="/register"
              className="text-white font-bold hover:underline"
            >
              Register
            </Link>

          </p>

        </div>
      </form>
    </div>
  );
}

export default Login;