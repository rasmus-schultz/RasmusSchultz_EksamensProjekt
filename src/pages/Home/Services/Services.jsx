// src/pages/Home/Services/Services.jsx

import "./Services.css";

const services = [
  [
    "FILM PRODUKTION",
    "Vi skaber professionelle filmproduktioner, der formidler dit budskab klart, engagerende og visuelt overbevisende.",
    "film",
  ],
  [
    "EN KREATIV RETNING",
    "Vi sikrer en kreativ retning, der løfter dit projekt fra almindeligt til uforglemmeligt.",
    "creative",
  ],
  [
    "TV PRODUKTION",
    "Vi leverer komplette løsninger inden for formatudvikling, optagelse og redigering.",
    "tv",
  ],
  [
    "MUSIK VIDEO",
    "Lad din musik træde frem i et visuelt univers, der forstærker din lyd og dit budskab.",
    "music",
  ],
];

export function Services() {
  return (
    <section className="elmt_Services_03363610 g_section">
      <div className="g_liquifer" />

      <div className="g_sectionHeading">
        <div className="g_highlight preTitle">SERVICE</div>
        <h2 className="g_h title">HVILKEN SERVICE TILBYDER VI ?</h2>
      </div>

      <div className="services">
        {services.map(([title, desc, icon]) => (
          <div key={title} className="service">
            <div
              className="icon"
              style={{ maskImage: `url("/src/assets/icons/${icon}.svg")` }}
            />
            <div className="text">
              <h3 className="g_h title">{title}</h3>
              <p className="desc">{desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
