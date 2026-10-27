// src/pages/Backoffice/Backoffice.jsx

import { useEffect, useState } from "react";
import { ReturnArrow } from "../../components/ReturnArrow/ReturnArrow";
import "./Backoffice.css";
import { apiGet } from "../../func/useApi";

export function Backoffice() {
  const [deleting, setDeleting] = useState(null);
  const [deletingName, setDeletingName] = useState(null);
  const [modal, setModal] = useState(null);
  const [editing, setEditing] = useState(null);

  const [blogs, setBlogs] = useState([]);
  const [blogsLoading, setBlogsLoading] = useState(true);

  function loadContent() {
    apiGet("blogs", setBlogsLoading).then((data) => {
      setBlogs(data);
    });
  }
  useEffect(() => {
    loadContent();
  }, []);

  return (
    <div className="elmt_Backoffice_2d51320d">
      <ReturnArrow />

      <div className="box blogs">
        <h2>Blogs</h2>

        {blogsLoading ? (
          <div>Loading blogs...</div>
        ) : (
          blogs.map((blog) => (
            <div className="box list" key={blog._id}>
              <h3>{blog.title}</h3>
              <img src={blog.image} alt={blog.title} />
              <div className="btns">
                <button
                  onClick={() => {
                    setEditing(blog);
                    setModal("blog");
                  }}
                >
                  Edit
                </button>
                <button
                  onClick={() => {
                    setDeleting("blog/" + blog._id);
                    setDeletingName(blog.title);
                    setModal("delete");
                  }}
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
