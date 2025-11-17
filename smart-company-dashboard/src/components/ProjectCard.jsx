import React from "react";

export default function ProjectCard({ project, onEdit, onDelete }) {
  return (
    <div className="project-card">
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      <div className="project-meta">
        <small>Owner: {project.owner}</small>
        <small>Status: {project.status}</small>
      </div>
      <div className="project-actions">
        <button onClick={() => onEdit(project)}>Edit</button>
        <button onClick={() => onDelete(project.id)}>Delete</button>
      </div>
    </div>
  );
};