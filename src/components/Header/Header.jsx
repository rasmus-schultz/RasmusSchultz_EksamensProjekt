// src/components/Header/Header.jsx

import "./Header.css";

const pathTranslations = [
  ["blog-archive", "BLOG ARKIV"],
  ["contact", "KONTAKT"],
];

export function Header() {
  const pathSegments = window.location.pathname.split("/").filter(Boolean);

  const translatedPath = pathSegments.map((segment) => {
    const translation = pathTranslations.find(([path]) => path === segment);
    return translation ? translation[1] : segment.toUpperCase();
  });

  const pathFirst = translatedPath[0] || null;
  const pathDisplay = translatedPath.slice(0, -1).join(" / ");
  const pathLast = translatedPath.at(-1) || null;

  return (
    <section
      className={`elmt_Header_a16b7f0b ${pathFirst ? "default" : "front"}`}
    >
      {pathFirst ? (
        <>
          <h1 className="g_h title">{pathFirst}</h1>

          <div className="path">
            Forside
            {pathDisplay && (
              <>
                {" / "}
                {pathDisplay}
              </>
            )}
            {pathLast && (
              <>
                {" / "}
                <span className="pathLast">{pathLast}</span>
              </>
            )}
          </div>
        </>
      ) : (
        <>
          <div className="img">
            <div className="preTitle">CINESTAR STUDIO</div>
            <h1 className="g_h title">
              FILM & TV <br /> <span className="g_highlight">PRODUKTION</span>
            </h1>
            <p className="desc">
              Vi skaber levende fortællinger, der fanger dit publikum. Fra idé
              til færdigt produkt leverer vi professionelle film- og
              tv-løsninger, der gør din historie uforglemmelig.
            </p>
          </div>
          <div className="awards">
            <img
              src="./src/assets/awards/award1.png"
              alt="2023 Sun Dance Film Festival award"
            />
            <img
              src="./src/assets/awards/award2.png"
              alt="2023 Los Angeles film award"
            />
            <img
              src="./src/assets/awards/award3.png"
              alt="2023 Sun Dance Film Festival award.. again"
            />
          </div>
        </>
      )}
    </section>
  );
}
