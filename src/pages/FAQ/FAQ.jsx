// src/pages/FAQ/FAQ.jsx

import { Footer } from "../../components/Footer/Footer";
import { Header } from "../../components/Header/Header";
import { Navigation } from "../../components/Navigation/Navigation";
import { SoMe } from "../../components/SoMe/SoMe";
import "./FAQ.css";
import { FAQSection } from "./FAQSection/FAQSection";

export function FAQ() {
  return (
    <div className="elmt_FAQ_76991966">
      <Navigation />
      <Header />
      <FAQSection />
      <SoMe />
      <Footer />
    </div>
  );
}
