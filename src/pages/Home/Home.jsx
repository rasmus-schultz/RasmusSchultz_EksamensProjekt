// src/pages/Home/Home.jsx

import { ContactSection } from "../../components/ContactSection/ContactSection";
import { Footer } from "../../components/Footer/Footer";
import { Header } from "../../components/Header/Header";
import { Navigation } from "../../components/Navigation/Navigation";
import { SoMe } from "../../components/SoMe/SoMe";
import { Blog } from "./Blog/Blog";
import "./Home.css";
import { InfoSection } from "./InfoSection/InfoSection";
import { Portfolio } from "./Portfolio/Portfolio";
import { Services } from "./Services/Services";
import { Story } from "./Story/Story";
import { Testimonial } from "./Testimonial/Testimonial";

export function Home() {
  return (
    <div className="elmt_Home_40629e95">
      <Navigation />
      <Header />
      <InfoSection />
      <Portfolio />
      <Services />
      <Story />
      <Testimonial />
      <ContactSection front={true} />
      <Blog />
      <SoMe />
      <Footer />
    </div>
  );
}
