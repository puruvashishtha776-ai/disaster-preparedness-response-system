import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  async function handleLogin(e) {
    e.preventDefault();

    if (!email || !password) {
      setMessage("Please enter email and password.");
      return;
    }

    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/login",
        {
          email: email,
          password: password,
        }
      );

      if (response.data.message === "Login Successful") {
        if (response.data.message === "Login Successful") {
  setMessage("Login Successful!");

  localStorage.setItem(
    "currentUser",
    JSON.stringify({
      name: response.data.name,
      email: response.data.email,
    })
  );

  setTimeout(() => {
    navigate("/dashboard");
  }, 500);
}
      } else {
        setMessage("Invalid email or password.");
      }
    } catch (error) {
      console.error(error);
      setMessage("Unable to connect to the server.");
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <p className="section-tag">WELCOME BACK</p>

        <h1>Login</h1>

        <p>
          Sign in to continue your disaster preparedness journey.
        </p>

        {message && (
          <div className="signup-message">
            {message}
          </div>
        )}

        <form onSubmit={handleLogin}>
          <label>Email</label>

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label>Password</label>

          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit">
            Login
          </button>
        </form>

        <p className="auth-footer">
          Don't have an account?{" "}
          <a href="/signup">Create an account</a>
        </p>
      </div>
    </div>
  );
}

export default Login;