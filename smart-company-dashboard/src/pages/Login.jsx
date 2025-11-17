import React, { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext.jsx";
import { ToastContext } from "../context/ToastContext.jsx";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const { login } = useContext(AuthContext);
  const { show } = useContext(ToastContext);
  const navigate = useNavigate();

  const [username, setUsername] = useState("ayesha");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const res = await login(username, password);
    setLoading(false);
    if (res.ok) {
      show("Login successful", "success");
      navigate("/dashboard");
    } else {
      show(res.message || "Login failed", "error");
    }
  };

  return (
    <div className="container auth-page">
      <form className="auth-form" onSubmit={submit}>
        <h2>Login</h2>
        <input value={username} onChange={(e) => setUsername(e.target.value)} placeholder="username" />
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="password" />
        <button type="submit" disabled={loading}>{loading ? "Logging..." : "Login"}</button>
      </form>
    </div>
  );
}
