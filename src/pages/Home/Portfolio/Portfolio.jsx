// src/pages/Home/Portfolio/Portfolio.jsx

import { useState } from "react";
import "./Portfolio.css";

import schoolLife from "../../../assets/img/school_life.jpg";
import heart from "../../../assets/img/into_your_heart.jpg";
import daughterMom from "../../../assets/img/daughter_mom.jpg";

const images = [schoolLife, heart, daughterMom];

export function Portfolio() {
  const [currentImage, setCurrentImage] = useState(0);

  function changeImage(direction) {
    setCurrentImage(
      (prev) => (prev + direction + images.length) % images.length,
    );
  }

  return (
    <section className="elmt_Portfolio_cc85bea2 g_section">
      <div className="g_sectionHeading">
        <div className="g_highlight preTitle">PORTFOLIO</div>
        <h2 className="g_h title">UDVALGTE PROJEKTER</h2>
      </div>

      <div className="carousel">
        {images.map((image, index) => {
          const position =
            (index - currentImage + images.length) % images.length;

          return (
            <div
              key={index}
              className={`slide ${
                position === 0 ? "active" : position === 1 ? "next" : "previous"
              }`}
              style={{ backgroundImage: `url(${image})` }}
            >
              {position === 0 && (
                <>
                  <button
                    className="arrow left"
                    onClick={() => changeImage(-1)}
                  />
                  <button
                    className="arrow right"
                    onClick={() => changeImage(1)}
                  />
                </>
              )}
            </div>
          );
        })}
      </div>

      <div className="indicators">
        {images.map((image, index) => (
          <button
            key={index}
            className={`ball ${index === currentImage ? "active" : ""}`}
            onClick={() => setCurrentImage(index)}
          />
        ))}
      </div>

      <div className="text">
        <p>
          Her præsenterer vi et udvalg af de produktioner, vi er stolte af at
          have skabt.
        </p>
        <p>
          Hvert projekt fortæller sin unikke historie og illustrerer vores
          ambition om at levere høj kvalitet, originalitet og visuel
          gennemslagskraft.
        </p>
        <p>Gå på opdagelse, og lad dig inspirere af vores arbejde.</p>
      </div>
    </section>
  );
}
