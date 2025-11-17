import React from "react";

export default function TaskItem({ task, onToggle, onDelete }) {
  return (
    <div className={`task-item ${task.completed ? "completed" : ""}`}>
      <div>{task.title}</div>
      <div className="task-actions">
        <button onClick={() => onToggle(task.id)}>{task.completed ? "Undo" : "Done"}</button>
        <button onClick={() => onDelete(task.id)}>Delete</button>
      </div>
    </div>
  );
}
