import { useState } from "react";

import axios from "axios";

import { Link } from "react-router-dom";

function Register() {

  const [name, setName] = useState("");

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const res = await axios.post(
        "http://localhost:5000/api/auth/register",
        {
          name,
          email,
          password,
        }
      );

      alert(res.data.message);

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

        <h1>Register</h1>

        <p>
          Create a secure account
        </p>

        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
        />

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
          Register
        </button>

        <div className="link-text">
          Already have an account?
          <Link to="/">
            Login
          </Link>
        </div>

      </form>

    </div>
  );
}

export default Register;