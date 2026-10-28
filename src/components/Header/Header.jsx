// src/components/Header/Header.jsx

import "./Header.css";

const pathTranslations = [
  ["blog-archive", "BLOG ARKIV"],
  ["blog", "BLOG"],
  ["faq", "FAQ"],
  ["contact", "KONTAKT"],
  ["login", "LOGIN"],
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
    <div className={`elmt_Header_a16b7f0b ${pathFirst ? "default" : "front"}`}>
      {pathFirst && (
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
      )}
    </div>
  );
}
