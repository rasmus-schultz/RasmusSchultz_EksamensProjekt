// src/pages/Home/Portfolio/Portfolio.jsx

import { useState } from "react";
import "./Portfolio.css";

import schoolLife from "../../../assets/img/school_life.jpg";
import photoshoot from "../../../assets/img/photoshoot.jpg";
import daughterMom from "../../../assets/img/daughter_mom.jpg";

const images = [schoolLife, photoshoot, daughterMom];

export function Portfolio() {
  const [currentImage, setCurrentImage] = useState(0);

  function changeImage(direction) {
    setCurrentImage(
      (prev) => (prev + direction + images.length) % images.length,
    );
  }

  return (
    <div className="elmt_Portfolio_cc85bea2 g_section">
      <div className="g_sectionHeader">
        <div className="g_highlight preTitle">PORTFOLIO</div>
        <h2 className="g_h title">UDVALGTE PROJEKTER</h2>
      </div>

      <div
        className="carousel"
        style={{ backgroundImage: `url(${images[currentImage]})` }}
      >
        <button className="arrow left" onClick={() => changeImage(-1)} />
        <button className="arrow right" onClick={() => changeImage(1)} />
      </div>
    </div>
  );
}
