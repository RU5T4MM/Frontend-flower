import React, { useState } from "react";
import "../Components/CSS/Register.css";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        `${API_URL}/api/create-admin`,
        { name, email, password }
      );

      console.log(res.data);

      if (res.data.success) {
        alert("Registered Successfully ✅");
        navigate("/login");
      } else {
        alert(res.data.message || "Registration Failed ❌");
      }

    } catch (error) {
      console.log(error);
      alert("Server Error ❌");
    }
  };

  return (
    <div className="register">
      <div className="register-box">
        <h2>Create Account</h2>
        <p>Register to get started</p>

        {/* 🔥 FIX HERE */}
        <form onSubmit={handleSubmit}>

          <input
            type="text"
            placeholder="Enter Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <input
            type="email"
            placeholder="Enter Your Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {/* 🔥 remove onClick */}
          <button type="submit">Register</button>

          <p className="login-text">
            Already have an account? <Link to="/login">Login</Link>
          </p>

        </form>
      </div>
    </div>
  );
};

export default Register;