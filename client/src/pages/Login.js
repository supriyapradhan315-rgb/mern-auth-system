import { useState } from "react";

import axios from "axios";

import { Link, useNavigate } from "react-router-dom";

function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        {
          email,
          password,
        }
      );

      localStorage.setItem(
        "token",
        res.data.token
      );

      alert("Login Successful");

      navigate("/dashboard");

    } catch (error) {

      alert(
        error.response?.data?.message
      );
    }
  };

  return (
    <div className="container">

      <form
        className="form-box"
        onSubmit={handleSubmit}
      >

        <h1>Login</h1>

        <p>
          Access your secure account
        </p>

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        <button type="submit">
          Login
        </button>

        <div className="link-text">
          Don't have an account?
          <Link to="/register">
            Register
          </Link>
        </div>

      </form>

    </div>
  );
}

export default Login;