// src/pages/Backoffice/ModalDelete/ModalDelete.jsx

import { apiDelete } from "../../../func/useApi";

export function ModalDelete({
  reload,
  setModal,
  deleting,
  deletingName,
  setDeleting,
}) {
  async function handleDelete() {
    apiDelete(deleting)
      .then(() => {
        reload();
        setDeleting(null);
        setModal(null);
      })
      .catch((error) => {
        console.error("Could not delete item:", error);
      });
  }

  return (
    <div className="elmt_ModalDelete_588e238d g_centre g_form modal">
      <h1>Delete {deletingName}?</h1>
      <div className="buttons">
        <button className="del" onClick={handleDelete}>
          Delete
        </button>
        <button onClick={() => setModal(null)}>Cancel</button>
      </div>
    </div>
  );
}
