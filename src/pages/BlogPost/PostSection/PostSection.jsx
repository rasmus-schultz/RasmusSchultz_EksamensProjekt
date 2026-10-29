// src/pages/BlogPost/PostSection/PostSection.jsx

import { useNavigate, useSearchParams } from "react-router-dom";
import "./PostSection.css";
import { useEffect, useState } from "react";
import { apiGet } from "../../../func/useApi";

export function PostSection() {
  const [searchParams] = useSearchParams();
  const id = searchParams.get("id");
  const navigate = useNavigate();

  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [date, setDate] = useState("");
  const [text, setText] = useState("");

  useEffect(() => {
    if (!id) {
      navigate(`/blog-archive`);
      return;
    }
    setLoading(true);
    setError("");

    apiGet(`blog/${id}`)
      .then((data) => {
        setBlog(data);
        setDate(
          new Date(data.created).toLocaleDateString("da-DK", {
            day: "numeric",
            month: "long",
            year: "numeric",
          }),
        );
        setText(data.teaser + data.description);
      })
      .catch((error) => {
        setError(error.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return <p>Loading blog...</p>;
  }
  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div className="elmt_PostSection_341da1e3">
      <img src={blog.image} alt={blog.title} />
      <div className="text">
        <h2 className="g_highlight">{blog.title}</h2>
        <div className="date">Oprettet d. {date}</div>

        <div className="sentences">
          {text.split(/(?<=\.)\s+/).map((sentence, index) => (
            <p key={index}>{sentence}</p>
          ))}
        </div>
      </div>
    </div>
  );
}
