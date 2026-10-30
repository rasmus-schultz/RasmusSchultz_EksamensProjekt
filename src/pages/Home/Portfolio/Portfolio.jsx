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
    console.log(currentImage);
  }

  return (
    <div className="elmt_Portfolio_cc85bea2 g_section">
      <div className="g_sectionHeading">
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

      <div className="indicators">
        {images.map((image, index) => (
          <div
            key={index}
            className={`ball ${index == currentImage && "active"}`}
          />
        ))}
      </div>

      <div className="text">
        <p>
          Her præsenterer vi et udvalg af de produktioner, vi er stolte af at
          have skabt. Hvert projekt fortæller sin unikke historie og illustrerer
          vores ambition om at levere høj kvalitet, originalitet og visuel
          gennemslagskraft. Gå på opdagelse, og lad dig inspirere af vores
          arbejde.
        </p>
        <p>
          Hvert projekt fortæller sin unikke historie og illustrerer vores
          ambition om at levere høj kvalitet, originalitet og visuel
          gennemslagskraft.
        </p>
        <p>Gå på opdagelse, og lad dig inspirere af vores arbejde.</p>
      </div>
    </div>
  );
}
