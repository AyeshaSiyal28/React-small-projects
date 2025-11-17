import React, { useContext, useState } from "react";
import { ProjectContext } from "../context/ProjectContext.jsx";
import TaskItem from "../components/TaskItem.jsx";
import { ToastContext } from "../context/ToastContext.jsx";

export default function Dashboard() {
  const { tasks, addTask, deleteTask, toggleTask } = useContext(ProjectContext);
  const { show } = useContext(ToastContext);
  const [title, setTitle] = useState("");
  const [projectId, setProjectId] = useState("");

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!title) return;
    try {
      await addTask({ title, projectId: Number(projectId) || null, completed: false });
      setTitle("");
      show("Task added", "success");
    } catch {
      show("Add failed", "error");
    }
  };

  return (
    <div className="container page">
      <h1>Dashboard</h1>

      <section className="task-section">
        <form onSubmit={handleAdd} className="task-form">
          <input placeholder="Task title" value={title} onChange={(e) => setTitle(e.target.value)} />
          <input placeholder="Project ID (optional)" value={projectId} onChange={(e) => setProjectId(e.target.value)} />
          <button type="submit">Add Task</button>
        </form>

        <div className="tasks-list">
          {tasks.map(t => (
            <TaskItem key={t.id} task={t} onToggle={toggleTask} onDelete={deleteTask} />
          ))}
        </div>
      </section>
    </div>
  );
}

