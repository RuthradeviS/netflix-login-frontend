// frontend/src/components/LoginPage.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";
const API_URL = `${API_BASE_URL}/api/login`;

export default function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const validate = () => {
    if (!email || !password) {
      setError("Please enter both email and password.");
      return false;
    }
    const emailRegex = /\S+@\S+\.\S+/;
    if (!emailRegex.test(email)) {
      setError("Please enter a valid email.");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!validate()) return;

    try {
      setLoading(true);
      const response = await axios.post(API_URL, { email, password });
      if (response.data?.success) {
        navigate("/dashboard", { state: { user: response.data.user } });
      } else {
        setError(response.data?.message || "Invalid credentials");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page" style={{
      backgroundImage: "url('/login-bg.jpg')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      minHeight: "100vh"
    }}>
      <div className="overlay" />
      <div className="logo">NETFLIX</div>

      <div className="login-container">
        <h1>Sign In</h1>
        {error && <div className="error-box">{error}</div>}
        <form onSubmit={handleSubmit} className="login-form">
          <input type="email" placeholder="Email or phone number"
                 value={email} onChange={e => setEmail(e.target.value)} />
          <input type="password" placeholder="Password"
                 value={password} onChange={e => setPassword(e.target.value)} />
          <button type="submit" disabled={loading}>{loading ? "Signing in..." : "Sign In"}</button>

          <div className="options-row">
            <label className="remember"><input type="checkbox" /> Remember me</label>
            <span className="help">Need help?</span>
          </div>
        </form>

        <div className="signup-text">
          <span>New to Netflix?</span>
          <button type="button" className="signup-btn" onClick={() => alert("Demo")}>
            Sign up now
          </button>
        </div>

        <p className="small-text">This page is a demo clone for learning purposes only.</p>
      </div>
    </div>
  );
}
