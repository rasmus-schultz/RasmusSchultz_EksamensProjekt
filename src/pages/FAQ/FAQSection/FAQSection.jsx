// src/pages/FAQ/FAQSection/FAQSection.jsx

import { useEffect, useState } from "react";
import { apiGet } from "../../../func/useApi";
import "./FAQSection.css";

export function FAQSection() {
  const [faqs, setFaqs] = useState([]);

  useEffect(() => {
    apiGet("faqs").then((data) => {
      setFaqs(data);
    });
  }, []);

  return (
    <section className="elmt_FAQSection_49cae1e4">
      <div className="intro">
        <div className="preTitle g_highlight">OFTE STILLEDE SPØRGSMÅL</div>
        <h2 className="g_h title">DE MEST ALMINDELIGE SPØRGSMÅL, VI FÅR</h2>
        <p className="desc">
          Her finder du svar på de spørgsmål, vi oftest bliver stillet om vores
          processer, tjenester og produktioner. Har du brug for yderligere
          information? Tøv ikke med at kontakte os!
        </p>
      </div>

      <div className="faqs">
        {faqs.map((faq) => (
          <div key={faq._id} className="accordion">
            <button
              className="question"
              onClick={(event) => {
                event.currentTarget.parentElement.classList.toggle("open");
              }}
            >
              {faq.question}
            </button>
            <p className="answer">{faq.answer}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
