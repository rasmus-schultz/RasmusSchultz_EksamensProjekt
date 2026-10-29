// src/pages/BlogArchive/BlogArchive.jsx

import { Footer } from "../../components/Footer/Footer";
import { Header } from "../../components/Header/Header";
import { Navigation } from "../../components/Navigation/Navigation";
import { SoMe } from "../../components/SoMe/SoMe";
import "./BlogArchive.css";
import { BlogSection } from "./BlogSection/BlogSection";
import { Subscribe } from "./Subscribe/Subscribe";

export function BlogArchive() {
  return (
    <div className="elmt_BlogArchive_9b1a2fa0">
      <Navigation />
      <Header />
      <BlogSection />
      <Subscribe />
      <SoMe />
      <Footer />
    </div>
  );
}
