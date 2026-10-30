import { useState } from "react";
import "./InfoSection.css";

export function InfoSection() {
  const [showVideo, setShowVideo] = useState(false);
  const videoId = "dQw4w9WgXcQ";

  return (
    <section className="elmt_InfoSection_d713a87a g_section">
      <div className="g_sectionHeading">
        <div className="g_highlight preTitle">CINESTAR STUDIO</div>
        <h2 className="g_h title">HAR DU EN IDÉ TIL DIT NÆSTE PROJEKT ?</h2>
        <p className="desc">
          Lad os omsætte dine visioner til levende billeder, der fænger dit
          publikum. Hos os får du en professionel, kreativ proces fra
          idéudvikling til færdig produktion.
        </p>
      </div>

      <div className="video">
        {showVideo ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&mute=0`}
            title="Cinestar Studio video"
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button className="videoThumbnail" onClick={() => setShowVideo(true)}>
            <div className="playBtn" />
          </button>
        )}
      </div>

      <h3 className="g_h">
        TØV IKKE MED AT VÆLGE CINESTAR TIL DIT NÆSTE FILM-PROJEKT
      </h3>

      <p className="vidDesc">
        Hos Cinestar kombinerer vi vores passion for historiefortælling med et
        skarpt øje for detaljen. Med moderne udstyr og et erfarent team sikrer
        vi, at din produktion løfter sig fra skitse til strålende slutresultat –
        hver gang.
      </p>

      <div className="statisticContainer">
        <div className="statistic">
          <div className="number">250+</div>
          <div>FILM PRODUKTION</div>
        </div>

        <div className="statistic">
          <div className="number">78+</div>
          <div>MUSIK VIDEO</div>
        </div>
      </div>
    </section>
  );
}
