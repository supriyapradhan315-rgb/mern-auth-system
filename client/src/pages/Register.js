import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function Register() {

  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();

    try {

      await axios.post(
        "http://localhost:5000/api/auth/register",
        {
          name,
          email,
          password,
        }
      );

      alert("Register Successful");

      navigate("/");

    } catch (err) {

      alert("Register Failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900 to-pink-500">

      <form
        onSubmit={handleRegister}
        className="w-[400px] bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl shadow-2xl p-8"
      >

        <div className="text-center mb-8">

          <h1 className="text-5xl font-bold text-white mb-2">
            Create Account
          </h1>

          <p className="text-gray-200">
            Start your amazing journey
          </p>

        </div>

        <div className="space-y-5">

          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-white/20 border border-white/30 text-white placeholder-gray-300 outline-none focus:ring-2 focus:ring-pink-300"
          />

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-white/20 border border-white/30 text-white placeholder-gray-300 outline-none focus:ring-2 focus:ring-pink-300"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-white/20 border border-white/30 text-white placeholder-gray-300 outline-none focus:ring-2 focus:ring-pink-300"
          />

          <button
            type="submit"
            className="w-full bg-white text-slate-900 py-3 rounded-xl font-bold hover:scale-[1.02] transition-all duration-300"
          >
            Register
          </button>

          <p className="text-center text-gray-200">

            Already have an account?{" "}

            <Link
              to="/"
              className="text-white font-bold hover:underline"
            >
              Login
            </Link>

          </p>

        </div>
      </form>
    </div>
  );
}

export default Register;