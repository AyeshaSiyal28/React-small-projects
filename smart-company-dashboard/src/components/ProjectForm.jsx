import React, { useState } from "react";

export default function ProjectForm({ initial = {}, onSubmit, onCancel }) {
  const [title, setTitle] = useState(initial.title || "");
  const [description, setDescription] = useState(initial.description || "");
  const [owner, setOwner] = useState(initial.owner || "");
  const [status, setStatus] = useState(initial.status || "active");

  const handle = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    onSubmit({ title, description, owner, status });
  };

  return (
    <form className="project-form" onSubmit={handle}>
      <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" />
      <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Description" />
      <input value={owner} onChange={(e) => setOwner(e.target.value)} placeholder="Owner" />
      <select value={status} onChange={(e) => setStatus(e.target.value)}>
        <option value="active">active</option>
        <option value="paused">paused</option>
        <option value="done">done</option>
      </select>
      <div className="form-actions">
        <button type="submit">Save</button>
        <button type="button" onClick={onCancel}>Cancel</button>
      </div>
    </form>
  );
}

