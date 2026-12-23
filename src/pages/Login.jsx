
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";
import Brand from "../components/Brand";

export default function Login() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  function handleLogin(e) {
    e.preventDefault();
    navigate("/dashboard");
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <Brand />

        <h1>Welcome Back</h1>
        <p className="auth-subtitle">
          Log in to plan safer and smarter journeys.
        </p>

        <form onSubmit={handleLogin}>
          <div className="auth-input">
            <Mail size={20} />
            <input type="email" placeholder="Email address" required />
          </div>

          <div className="auth-input">
            <Lock size={20} />
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              required
            />

            <button type="button" onClick={() => setShowPassword(!showPassword)}>
              {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
            </button>
          </div>

          <div className="auth-options">
            <label>
              <input type="checkbox" />
              Remember me
            </label>

            <a href="#">Forgot password?</a>
          </div>

          <button className="auth-submit">Log In</button>
        </form>

        <div className="auth-divider">
          <span>or continue with</span>
        </div>

        <button className="google-button">
          <span className="google-logo">G</span>
          Google
        </button>

        <p className="auth-footer">
          Don't have an account?
          <Link to="/register"> Sign Up</Link>
        </p>
      </div>
    </div>
  );
}
