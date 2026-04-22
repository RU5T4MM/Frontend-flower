 
import React, { useState } from "react";
import "../Components/CSS/Login.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from 'react-toastify';
import { NavLink ,Link} from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const res = await axios.post(
        `${API_URL}/api/login`,
        form
      );

      if (res.data.success) {
        localStorage.setItem("token", res.data.token)
navigate('/products')   // या '/dashboard'
        toast.success("Login Successful ✅");

        setTimeout(() => {
          navigate("/dashboard");
        }, 1000);

      } else {
        toast.error(res.data.message || "Invalid Email or Password ❌");
      }

    } catch (error) {
      toast.error("Server Error ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <ToastContainer />

      <form className="login-box" onSubmit={handleSubmit}>
        <h2>Admin Login</h2>

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          className="Login-input"
          value={form.email}
          onChange={handleChange}
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Enter Password"
          className="Login-input"
          value={form.password}
          onChange={handleChange}
          required
        />

        <button className="Login-btn" disabled={loading}>
          {loading ? "Loading..." : "Login"}
        </button>
        <p>Dont Have An Account ?</p> <Link to='/Register'>Register</Link>
      </form>
    </div>
  );
};

export default Login;