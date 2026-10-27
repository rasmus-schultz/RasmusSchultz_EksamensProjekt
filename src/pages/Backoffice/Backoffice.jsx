// src/pages/Backoffice/Backoffice.jsx

import { useEffect, useState } from "react";
import { ReturnArrow } from "../../components/ReturnArrow/ReturnArrow";
import "./Backoffice.css";
import { apiGet } from "../../func/useApi";
import { ModalDelete } from "./ModalDelete/ModalDelete";
import { ModalBlog } from "./ModalBlog/ModalBlog";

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

      {modal == "delete" && (
        <ModalDelete
          key={deleting}
          reload={loadContent}
          setModal={setModal}
          deleting={deleting}
          deletingName={deletingName}
          setDeleting={setDeleting}
        />
      )}
      {modal == "blog" && (
        <ModalBlog
          key={editing ? editing._id : "new"}
          reload={loadContent}
          setModal={setModal}
          editing={editing}
          setEditing={setEditing}
        />
      )}

      <div className="box blogs">
        <h2>Blogs</h2>
        <button
          onClick={() => {
            setEditing(null);
            setModal("blog");
          }}
        >
          Add blog
        </button>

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
