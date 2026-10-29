// src/pages/BlogArchive/BlogSection/BlogSection.jsx

import { useEffect, useState } from "react";
import "./BlogSection.css";
import { apiGet } from "../../../func/useApi";
import { useNavigate } from "react-router-dom";

export function BlogSection() {
  const [blogs, setBlogs] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    apiGet("blogs").then((data) => {
      setBlogs(data);
    });
  }, []);

  return (
    <section className="elmt_BlogSection_40c3e5d9">
      {blogs.map((blog) => (
        <div className="blogPost" key={blog._id}>
          <img src={blog.image} alt={blog.title} />
          <p>
            <span className="g_highlight">{blog.title}</span> <br /> <br />{" "}
            {blog.teaser}
          </p>
          <button onClick={() => navigate(`/blog-archive/blog?id=${blog._id}`)}>
            LÆS MERE
          </button>
        </div>
      ))}
    </section>
  );
}
