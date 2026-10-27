// src/pages/Login/Login.jsx

import { useState } from "react";
import "./Login.css";
import { useNavigate } from "react-router-dom";
import { apiPost } from "../../func/useApi";
import { ReturnArrow } from "../../components/ReturnArrow/ReturnArrow";

export function Login() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function handleSubmit(event) {
    event.preventDefault();

    const formData = new FormData(event.target);
    const data = {
      email: formData.get("email"),
      password: formData.get("password"),
    };

    setError(null);

    try {
      const response = await apiPost("auth/signin", data, setLoading);
      const token = response.token;
      localStorage.setItem("token", token);
      navigate("/");
    } catch (error) {
      setError(error.message);
    }
  }

  return (
    <div className="elmt_Login_bdc46e94">
      <ReturnArrow />

      <form className="g_form" onSubmit={handleSubmit}>
        <label>
          Email
          <input type="email" name="email" required />
        </label>

        <label>
          Adgangskode
          <input type="password" name="password" required />
        </label>

        <button type="submit" disabled={loading}>
          {loading ? "Logging in..." : "Log ind"}
        </button>

        {error && <p className="error">{error}</p>}
      </form>
    </div>
  );
}
