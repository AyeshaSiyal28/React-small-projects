import React, { useContext, useState } from "react";
import { ProjectContext } from "../context/ProjectContext.jsx";
import ProjectCard from "../components/ProjectCard.jsx";
import ProjectForm from "../components/ProjectForm.jsx";
import ToastRenderer from "../components/ToastRenderer.jsx";
import { ToastContext } from "../context/ToastContext.jsx";

export default function ProjectsPage() {
  const { projects, addProject, updateProject, deleteProject } = useContext(ProjectContext);
  const { show } = useContext(ToastContext);

  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const handleAdd = async (data) => {
    try {
      const p = await addProject(data);
      show("Project added", "success");
      setShowForm(false);
    } catch (err) {
      show("Failed to add", "error");
    }
  };

  const handleUpdate = async (data) => {
    try {
      await updateProject(editing.id, data);
      show("Project updated", "success");
      setEditing(null);
      setShowForm(false);
    } catch (err) {
      show("Update failed", "error");
    }
  };

  const startEdit = (p) => {
    setEditing(p);
    setShowForm(true);
  };

  return (
    <div className="container page">
      <h1>Projects</h1>
      <div style={{ marginBottom: 20 }}>
        <button onClick={() => { setEditing(null); setShowForm(true); }}>New Project</button>
      </div>

      {showForm && (
        <ProjectForm
          initial={editing || {}}
          onSubmit={editing ? handleUpdate : handleAdd}
          onCancel={() => { setShowForm(false); setEditing(null); }}
        />
      )}

      <div className="projects-grid">
        {projects.map(p => (
          <ProjectCard key={p.id} project={p} onEdit={startEdit} onDelete={async (id) => {
            await deleteProject(id);
            show("Project deleted", "info");
          }} />
        ))}
      </div>

      <ToastRenderer />
    </div>
  );
}
