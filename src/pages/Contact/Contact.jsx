// src/pages/Contact/Contact.jsx

import { ContactSection } from "../../components/ContactSection/ContactSection";
import { Footer } from "../../components/Footer/Footer";
import { Header } from "../../components/Header/Header";
import { Navigation } from "../../components/Navigation/Navigation";
import "./Contact.css";

export function Contact() {
  return (
    <div className="elmt_Contact_5732407e">
      <Navigation />
      <Header />
      <ContactSection />
      <Footer />
    </div>
  );
}
