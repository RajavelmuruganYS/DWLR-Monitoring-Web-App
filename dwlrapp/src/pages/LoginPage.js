import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../styles/LoginPage.css";

export default function LoginPage() {
  const [isSignup, setIsSignup] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [role, setRole] = useState("FIELD_ENGINEER");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    setTimeout(() => {
      if (isSignup) {
        alert(`Account created for ${name || "User"}!`);
        setIsSignup(false);
      } else {
        // Fake login credentials
        if (email === "test@dwlr.com" && password === "123456") {
          localStorage.setItem("token", "fake-jwt-token");
          localStorage.setItem("role", role);
          localStorage.setItem("userId", "1");
          navigate("/dashboard");
        } else {
          setError("Invalid email or password");
        }
      }
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="login-container">
      <header className="login-header">
        <Link to="/" className="login-logo">
          <span className="logo-icon">💧</span>
          DWLR Monitor
        </Link>
      </header>

      <div className="login-content">
        <div className="login-box">
          <div className="login-box-header">
            <h2>{isSignup ? "Create Your Account" : "Welcome Back"}</h2>
            <p>
              {isSignup
                ? "Start your journey with DWLR Monitor"
                : "Sign in to your account to continue monitoring groundwater levels"}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="login-form">
            {isSignup && (
              <>
                <div className="input-group">
                  <label>Full Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
                <div className="input-group">
                  <label>Role</label>
                  <select value={role} onChange={(e) => setRole(e.target.value)}>
                    <option value="FIELD_ENGINEER">Field Engineer</option>
                    <option value="ANALYST">Analyst</option>
                    <option value="ADMIN">Administrator</option>
                  </select>
                </div>
              </>
            )}

            <div className="input-group">
              <label>Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="input-group">
              <label>Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="login-btn" disabled={isLoading}>
              {isLoading
                ? isSignup
                  ? "Creating..."
                  : "Signing In..."
                : isSignup
                ? "Create Account"
                : "Sign In"}
            </button>
          </form>

          {error && <div className="error-msg">{error}</div>}

          <div className="login-divider">
            <span>or</span>
          </div>

          <div className="auth-switch">
            <p>
              {isSignup ? "Already have an account?" : "Don't have an account?"}{" "}
              <span onClick={() => setIsSignup(!isSignup)}>
                {isSignup ? "Sign In" : "Sign Up"}
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
