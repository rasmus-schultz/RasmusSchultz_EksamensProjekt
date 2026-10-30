// src/pages/Home/Blog/Blog.jsx

import { useEffect, useState } from "react";
import "./Blog.css";
import { apiGet } from "../../../func/useApi";

export function Blog() {
  const [latestBlog, setLatestBlog] = useState(null);
  const [date, setDate] = useState("");

  useEffect(() => {
    apiGet("blogs").then((data) => {
      if (data.length > 0) {
        const latest = data[data.length - 1];
        setDate(
          new Date(latest.created).toLocaleDateString("da-DK", {
            day: "numeric",
            month: "long",
            year: "numeric",
          }),
        );
        setLatestBlog(latest);
      }
    });
  }, []);

  return (
    <section className="elmt_Blog_36a0e675 g_section">
      <div className="g_sectionHeading">
        <div className="g_highlight preTitle">BLOG</div>
        <h2 className="g_h title">VORES SENESTE BLOG</h2>
        <p className="desc">
          Hold dig opdateret med de seneste nyheder, indblik og historier fra
          Cinestar. Vi deler inspiration, tips og bag kulisserne fra vores
          spændende projekter og produktioner.
        </p>
      </div>

      {latestBlog && (
        <div className="blogPost">
          <img src={latestBlog.image} alt={latestBlog.title} />
          <div className="text">
            <h3 className="g_highlight">{latestBlog.title}</h3>
            <p className="desc">{latestBlog.teaser}</p>
            <div className="date">Oprettet d. {date}</div>
          </div>
        </div>
      )}
    </section>
  );
}
