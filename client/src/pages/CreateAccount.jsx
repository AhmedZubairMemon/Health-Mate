import React, { useState } from "react";
import axios from "axios";
import "./createAccount.css";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const CreateAccount = ({ toggleForm, goHome, onLoginSuccess }) => { // onLoginSuccess prop add karo
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const navigate = useNavigate()
  const handleSignup = async () => {
    if (!fullName || !email || !password || !confirmPassword) {
      return toast.error("All fields are required");
    }

    const [firstName, ...lastNameArr] = fullName.trim().split(" ");
    const lastName = lastNameArr.join(" ") || "N/A";

    try {
      const res = await axios.post("http://localhost:8000/api/auth/signup", {
        firstName,
        lastName,
        userName: email.split("@")[0],
        email,
        password,
        cPassword: confirmPassword,
      });

      if (res.data.status) {
        toast.success(res.data.message);

        // ✅ Direct login: pass token and user data to parent
        if (onLoginSuccess) {
          onLoginSuccess(res.data.token, res.data.data);
          navigate("/")
        }
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Error occurred");
    }
  };

  return (
    <div className="auth-form">
      <div className="logo" onClick={() => navigate("/")} style={{ cursor: "pointer", marginBottom: "20px" }}>
        <h1>🩺 HealthMate</h1>
        <p>Sehat ka Smart Dost</p>
      </div>
      <h2>Create Account</h2>
      <input type="text" placeholder="Full Name" value={fullName} onChange={e => setFullName(e.target.value)} />
      <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
      <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />
      <input type="password" placeholder="Confirm Password" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} />
      <button onClick={handleSignup}>Create Account</button>
      <p className="toggle-form">
        Already have an account? <span onClick={() => navigate("/signin")}>Sign In</span>
      </p>
    </div>
  );
};

export default CreateAccount;