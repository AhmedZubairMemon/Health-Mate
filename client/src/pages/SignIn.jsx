import React, { useState } from "react";
import axios from "axios";
import "./sign.css";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const SignIn = ({ toggleForm, goHome, onLoginSuccess }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate()
  const handleLogin = async () => {
    if (!email || !password) {
      return toast.error("All fields are required");
    }

    try {
      const res = await axios.post(
        "http://localhost:8000/api/auth/login",
        { email, password },
        { withCredentials: true }
      );

      console.log("Login Response Frontend:", res.data);

      const userData = res.data.data;
    const token = res.data.token;
console.log(userData);
console.log(token);


      if (res.data.status) {
        toast.success(res.data.message);
        onLoginSuccess(token, userData);
        navigate("/")
       

        // Call App.jsx function to set user and token

        // Clear fields
        setEmail("");
        setPassword("");
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Error occurred");
    }
  };

  return (
    <div className="auth-form">
      <div
        className="logo"
        onClick={() => navigate("/")}
        style={{ cursor: "pointer", marginBottom: "20px" }}
      >
        <h1>🩺 HealthMate</h1>
        <p>Sehat ka Smart Dost</p>
      </div>
      <h2>Sign In</h2>
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={e => setEmail(e.target.value)}
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={e => setPassword(e.target.value)}
      />
      <button type="button" onClick={handleLogin}>Sign In</button>
      <p className="toggle-form">
        Don't have an account? <span onClick={() => navigate("/create")}>Create Account</span>
      </p>
    </div>
  );
};

export default SignIn;
