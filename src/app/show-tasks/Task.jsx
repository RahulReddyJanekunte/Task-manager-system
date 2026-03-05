"use client";
import UserContext from "@/context/userContext";
import React, { useContext, useState } from "react";

const Task = ({ task, deleteTaskInParent }) => {
  const { user } = useContext(UserContext);
  const [deleting, setDeleting] = useState(false);
  const isCompleted = task.status === "completed";
  const date = new Date(task.addedDate).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

  const handleDelete = async () => {
    setDeleting(true);
    await deleteTaskInParent(task._id);
    setDeleting(false);
  };

  return (
    <div className="glass-card animate-fade-in" style={{
      padding: "22px 24px", marginBottom: "12px",
      borderLeft: `3px solid ${isCompleted ? "#34d399" : "#fbbf24"}`,
      transition: "all 0.2s ease",
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "16px" }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "8px" }}>
            <h3 style={{
              fontSize: "16px", fontWeight: "600", color: "#eef0f8",
              textDecoration: isCompleted ? "line-through" : "none",
              opacity: isCompleted ? 0.6 : 1,
              overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
            }}>{task.title}</h3>
            <span className={isCompleted ? "badge-completed" : "badge-pending"}>{task.status}</span>
          </div>
          <p style={{ fontSize: "14px", color: "#5e6a80", lineHeight: "1.6", marginBottom: "12px" }}>{task.content}</p>
          <div style={{ display: "flex", gap: "16px" }}>
            <span style={{ fontSize: "12px", color: "#3a4455" }}>📅 {date}</span>
            {user?.user && <span style={{ fontSize: "12px", color: "#3a4455" }}>👤 {user.user.name}</span>}
          </div>
        </div>
        <button onClick={handleDelete} disabled={deleting} style={{
          width: "32px", height: "32px", borderRadius: "8px", flexShrink: 0,
          background: "rgba(248,113,113,0.1)", border: "1px solid rgba(248,113,113,0.2)",
          color: "#f87171", cursor: "pointer", fontSize: "14px",
          display: "flex", alignItems: "center", justifyContent: "center",
          transition: "all 0.2s ease", opacity: deleting ? 0.5 : 1,
        }}>
          {deleting ? "…" : "✕"}
        </button>
      </div>
    </div>
  );
};

export default Task;