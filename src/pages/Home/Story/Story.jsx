// src/pages/Home/Story/Story.jsx

import "./Story.css";

export function Story() {
  return (
    <section className="elmt_Story_c50b9f8d g_section">
      <div className="g_sectionHeading">
        <div className="g_highlight preTitle">HISTORIEN</div>
        <h2 className="g_h title">HISTORIEN BAG CINESTAR</h2>
        <p className="desc">
          Cinestar blev grundlagt med en passion for at fortælle historier, der
          fanger og bevæger sit publikum. Virksomheden begyndte som en lille
          uafhængig film- og tv-produktionsenhed med et klart fokus på originalt
          og visuelt engagerende indhold.
        </p>
      </div>

      <div className="g_sectionHeading">
        <div className="g_highlight preTitle">DYAS KARDINAL</div>
        <h2 className="g_h title">CEO AF CINESTAR</h2>
        <img
          src="./src/assets/img/filming.jpg"
          alt="Person operating large camera."
        />
      </div>
    </section>
  );
}
