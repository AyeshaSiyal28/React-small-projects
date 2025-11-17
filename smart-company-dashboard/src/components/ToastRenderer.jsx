import React, { useContext } from "react";
import { ToastContext } from "../context/ToastContext.jsx";

export default function ToastRenderer() {
  const { toasts, remove } = useContext(ToastContext);
  return (
    <div className="toast-container">
      {toasts.map(t => (
        <div key={t.id} className={`toast ${t.type}`}>
          <div>{t.message}</div>
          <button onClick={() => remove(t.id)}>×</button>
        </div>
      ))}
    </div>
  );
}

