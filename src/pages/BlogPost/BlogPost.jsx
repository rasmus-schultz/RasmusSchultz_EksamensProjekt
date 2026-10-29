// src/pages/BlogPost/BlogPost.jsx

import { Footer } from "../../components/Footer/Footer";
import { Header } from "../../components/Header/Header";
import { Navigation } from "../../components/Navigation/Navigation";
import "./BlogPost.css";
import { PostSection } from "./PostSection/PostSection";

export function BlogPost() {
  return (
    <div className="elmt_BlogPost_7b25f426">
      <Navigation />
      <Header />
      <PostSection />
      <Footer />
    </div>
  );
}
