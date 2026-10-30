// src/components/SoMe/SoMe.jsx

import "./SoMe.css";

const links = [
  ["FACEBOOK", "facebook"],
  ["TWITTER", "x"],
  ["LINKEDIN", "linkedin"],
  ["INSTAGRAM", "instagram"],
  ["YOUTUBE", "youtube"],
];

export function SoMe() {
  return (
    <section className="elmt_SoMe_72095c2d">
      <div className="header">
        <div className="g_h title">
          HAR DU EN IDÉ I TANKERNE? <br />
          LAD OS STARTE DIT PROJEKT SAMMEN
        </div>
        <div className="details">
          Cinestar Studio <br />
          +123-456-789 <br />
          hello@awesomesite.com
        </div>
      </div>
      <div className="links">
        {links.map(([name, link]) => (
          <a key={link} className="g_h link" href={`https://www.${link}.com`}>
            {name}
          </a>
        ))}
      </div>
    </section>
  );
}
