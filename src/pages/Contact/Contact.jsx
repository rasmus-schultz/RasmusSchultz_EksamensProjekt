// src/pages/Contact/Contact.jsx

import { Footer } from "../../components/Footer/Footer";
import { Header } from "../../components/Header/Header";
import { Navigation } from "../../components/Navigation/Navigation";
import "./Contact.css";
import { ContactSection } from "./ContactSection/ContactSection";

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
