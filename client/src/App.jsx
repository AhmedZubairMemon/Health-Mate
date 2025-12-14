import { useEffect, useState } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import SignIn from "./pages/SignIn";
import CreateAccount from "./pages/CreateAccount";
import Dashboard from "./pages/Dashboard";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  const navigate = useNavigate()
  const rawUser = localStorage.getItem("user");
  let initialUser = null;
  try {
    if (rawUser && rawUser !== "undefined") initialUser = JSON.parse(rawUser);
  } catch {
    initialUser = null;
  }

  const [user, setUser] = useState(initialUser);
  const [token, setToken] = useState(localStorage.getItem("token") || null);
  
   useEffect(() => {
    if (user) navigate("/");
  }, [user]);

  // Login success handler
  const handleLoginSuccess = (token, userData) => {
    setToken(token);
    setUser(userData);
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(userData));
  };

  return (
    <>
    <Routes>
      <Route
        path="/"
        element={<Dashboard user={user} setUser={setUser} token={token} setToken={setToken} />}
      />
      <Route
        path="/signin"
        element={<SignIn onLoginSuccess={handleLoginSuccess} />}
      />
      <Route
        path="/create"
        element={<CreateAccount onLoginSuccess={handleLoginSuccess} />}
      />

    </Routes>
    <ToastContainer
  position="top-right"
  autoClose={3000} // 3 seconds
  hideProgressBar={false}
  newestOnTop={false}
  closeOnClick
  rtl={false}
  pauseOnFocusLoss
  draggable
  pauseOnHover
/>
        </>
    
  );
}

export default App;