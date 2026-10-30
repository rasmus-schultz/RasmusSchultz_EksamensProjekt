// src/components/ContactSection/ContactSection.jsx

import { useState } from "react";
import "./ContactSection.css";
import { apiPost } from "../../func/useApi";

export function ContactSection({ front = false }) {
  const [sent, setSent] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData.entries());

    apiPost("message", data)
      .then(() => {
        setSent(true);
      })
      .catch((error) => {
        console.error("Could not post message:", error);
      });
  }

  return (
    <section className={`elmt_ContactSection_b051bda4 ${front && "front"}`}>
      <div className="g_sectionHeading">
        <div className="preTitle">KONTAKT</div>

        <h2 className="g_h title">
          {front ? `BOOK EN SAMTALE MED OS` : `TØV IKKE MED AT TAGE KONTAKT`}
        </h2>
        <p className="desc">
          {front
            ? `Har du spørgsmål eller brug for mere information om vores tjenester og
          processer? Vores team står klar til at hjælpe dig. Kontakt os, og lad
          os tage en uforpligtende samtale om dine behov og idéer.`
            : `Har du spørgsmål eller ønsker du at vide mere om, hvordan vi kan hjælpe med dit næste projekt? Udfyld formularen, og vi kontakter dig hurtigst muligt. Vi ser frem til at samarbejde med dig!`}
        </p>
      </div>

      <div className="contactContainer">
        <ul className="details">
          <li className="phone">+45 12 34 56 78</li>
          <li className="address">Fotovej 66, 8456 Cineby</li>
          <li className="email"> cinestar@production.dk</li>
        </ul>

        {sent && <div className="sent">Din besked er sendt!</div>}
        <form className="g_form" onSubmit={handleSubmit}>
          <input required type="text" name="name" placeholder="Navn" />
          <input required type="email" name="email" placeholder="Email" />
          <input required type="text" name="subject" placeholder="Emne" />
          <textarea required rows={6} name="description" placeholder="Besked" />
          <button type="submit">Send besked</button>
        </form>
      </div>
    </section>
  );
}
