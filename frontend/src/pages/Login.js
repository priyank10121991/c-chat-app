
import React, { useState } from "react";
import axios from "axios";
import { API_URL } from "../config";
import { Link, useHistory } from "react-router-dom";

const Login = () => {
  const history = useHistory();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e, demo) => {
    if (e) e.preventDefault();
    setError("");

    try {
      setLoading(true);

      const response = await axios.post(
        `${API_URL}/api/users/login`,
        {
          email: demo ? demo.email : email,
          password: demo ? "Demo@123" : password
        }
      );

      localStorage.setItem("token", response.data.token);

      localStorage.setItem(
        "user",
        JSON.stringify(response.data.user)
      );

      history.push("/chat");

    } catch (err) {
  console.log("Login Error:", err);
  console.log("Server Response:", err.response?.data);

  setError(
    err.response?.data?.message || "Login failed"
  );
} finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">

        <div className="auth-logo">C</div>

        <h1>Welcome Back</h1>
        <p>Login to continue to C Chat.</p>

        <form onSubmit={(e) => handleLogin(e)}>

          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {error && <div className="error">{error}</div>}

          <button type="submit" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>

        </form>

        <div className="demo-panel">
          <h3>Try a demo account</h3>
          <p>Choose one account here and the other in a separate browser or private window.</p>
          {[
            { name: "Demo User 1", email: "demo1@chitchat.com" },
            { name: "Demo User 2", email: "demo2@chitchat.com" }
          ].map((demo) => (
            <div className="demo-account" key={demo.email}>
              <div><strong>{demo.name}</strong><small>{demo.email}</small><small>Password: Demo@123</small></div>
              <button type="button" disabled={loading} onClick={() => handleLogin(null, demo)}>Login</button>
            </div>
          ))}
        </div>
        <div className="auth-footer">
          Don't have an account?
          <Link to="/signup"> Create Account</Link>
        </div>

      </div>
    </div>
  );
};

export default Login;
