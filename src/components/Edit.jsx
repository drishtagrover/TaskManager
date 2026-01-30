import React from "react";
import "./Edit.css";

function Edit({ value, onChange, onSave, onCancel }) {

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave();
  };

  return (
    <div className="modal-overlay">
      <form className="modal" onSubmit={handleSubmit}>
        <h2>Edit Task</h2>

        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          autoFocus
        />

        <div className="modal-buttons">
          <button type="submit">Save</button>
          <button type="button" onClick={onCancel}>Cancel</button>
        </div>
      </form>
    </div>
  );
}

export default Edit;
