// src/pages/BlogArchive/Subscribe/Subscribe.jsx

import { useState } from "react";
import { apiPost } from "../../../func/useApi";
import "./Subscribe.css";

export function Subscribe() {
  const [success, setSuccess] = useState(false);

  function handleSubscribe(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    const data = {
      email: formData.get("email"),
    };
    apiPost("subscription", data)
      .then(() => {
        setSuccess(true);
      })
      .catch((error) => {
        console.error("Could not create subscription:", error);
      });
  }

  return (
    <div className="elmt_Subscribe_f4ab5a87">
      <div className="backImg" />
      <p>
        <span className="g_highlight g_h">
          EN BLOG, DER KAN INSPIRERE OG HJÆLPE DIG
          <br /> <br />
        </span>
        Få de nyeste opdateringer, tips og indsigter direkte i din indbakke.
        Vores blog deler viden, inspiration og historier, der kan hjælpe dig med
        at tage dine projekter til det næste niveau.
      </p>

      <form onSubmit={handleSubscribe}>
        <input
          className="email"
          type="email"
          name="email"
          required
          placeholder="Email"
        />
        <button className="sendBtn" type="submit">
          TILDMELD NU
        </button>
      </form>
      {success && <div className="confirmation">Du er tilmeldt!</div>}
    </div>
  );
}
