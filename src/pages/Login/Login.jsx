// src/pages/Login/Login.jsx

import { useState } from "react";
import "./Login.css";
import { useNavigate } from "react-router-dom";
import { apiPost } from "../../func/useApi";
import { ReturnArrow } from "../../components/ReturnArrow/ReturnArrow";
import { Navigation } from "../../components/Navigation/Navigation";
import { Header } from "../../components/Header/Header";
import { Footer } from "../../components/Footer/Footer";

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
      setError("Incorrect Information");
    }
  }

  return (
    <div className="elmt_Login_bdc46e94">
      <Navigation />
      <Header />

      <section className="loginSection">
        <div className="g_highlight preTitle">LOGIN</div>
        <h2 className="g_h title">BACKOFFICE</h2>
        <form className="g_form" onSubmit={handleSubmit}>
          <input type="email" name="email" required placeholder="Email" />

          <input
            type="password"
            name="password"
            required
            placeholder="Password"
          />

          <button type="submit" disabled={loading}>
            {loading ? "Logging in..." : "Log ind"}
          </button>
        </form>
        {error && <p className="error">{error}</p>}
      </section>

      <Footer />
    </div>
  );
}
