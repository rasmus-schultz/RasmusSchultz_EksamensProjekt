// src/pages/Home/Home.jsx

import { ContactSection } from "../../components/ContactSection/ContactSection";
import { Footer } from "../../components/Footer/Footer";
import { Header } from "../../components/Header/Header";
import { Navigation } from "../../components/Navigation/Navigation";
import { SoMe } from "../../components/SoMe/SoMe";
import "./Home.css";

export function Home() {
  return (
    <div className="elmt_Home_40629e95">
      <Navigation />
      <Header />
      <SoMe />
      <ContactSection front={true} />
      <Footer />
    </div>
  );
}
