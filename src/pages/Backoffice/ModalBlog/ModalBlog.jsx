// src/pages/Backoffice/ModalBlog/ModalBlog.jsx

import { apiPost, apiPut } from "../../../func/useApi";

export function ModalBlog({ reload, setModal, editing, setEditing }) {
  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.target);

    if (editing) {
      formData.append("id", editing._id);
      apiPut("blog", formData)
        .then(() => {
          reload();
          setEditing(null);
          setModal(null);
        })
        .catch((error) => {
          console.error("Could not update blog:", error);
        });
    } else {
      apiPost("blog", formData)
        .then(() => {
          reload();
          setEditing(null);
          setModal(null);
        })
        .catch((error) => {
          console.error("Could not create blog:", error);
        });
    }
  }

  return (
    <div className="elmt_ModalBlog_278e971c">
      <form className="g_centre g_form modal" onSubmit={handleSubmit}>
        <label>
          Title
          <input
            type="text"
            name="title"
            required
            defaultValue={editing && editing.title}
          />
        </label>
        <label>
          Image
          <input type="file" name="file" required={!editing} />
        </label>
        <label>
          Teaser
          <textarea
            name="teaser"
            required
            rows={5}
            defaultValue={editing?.teaser}
          />
        </label>
        <label>
          Description
          <textarea
            name="description"
            required
            rows={5}
            defaultValue={editing?.description}
          />
        </label>

        <div className="btnContainer">
          <button type="submit">Save</button>
          <button
            onClick={() => {
              setEditing(null);
              setModal(null);
            }}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
