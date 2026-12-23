import { LogIn } from 'lucide-react';
import React, { useState } from 'react';
import './login.css';

function Login() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="login-container">
      <div className="login-card">

    <h1>
         <LogIn size={30}className="login-icon" />
        Login
    </h1>






        <form>
          <div className="input-group">
            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="input-group">
            <label>Password</label>
            <div className="password-box">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                required
              />

              <span onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? "Hide" : "Show"}
              </span>
            </div>
          </div>

          <div className="login-options">
          <label>
  <input type="checkbox" />
  Remember me
</label>
<a href="#">forgot password?</a>

          </div>

          <button type="submit" className="login-btn">
            Login
          </button>
          <p className="signup-text">
             Don't have an account? <a href="#">Sign Up</a>
</p>

          
        </form>

      </div>
      </div>
    
  );
}

export default Login;
