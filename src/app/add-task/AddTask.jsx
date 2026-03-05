"use client";
import React, { useContext, useState } from "react";
import { addTask } from "@/services/taskService";
import { toast } from "react-toastify";
import UserContext from "@/context/userContext";
import { useRouter } from "next/navigation";

const AddTask = () => {
  const context = useContext(UserContext);
  const user = context.user?.user;
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [task, setTask] = useState({ title: "", content: "", status: "pending" });

  const handleAddTask = async (event) => {
    event.preventDefault();
    if (!task.title.trim() || !task.content.trim()) {
      toast.warning("Title and content are required");
      return;
    }
    setLoading(true);
    try {
      await addTask({ ...task, userId: user._id });
      toast.success("Task added successfully!");
      setTask({ title: "", content: "", status: "pending" });
    } catch {
      toast.error("Failed to add task");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: "calc(100vh - 64px)", display: "flex", alignItems: "center", justifyContent: "center", padding: "40px 24px" }}>
      <div className="animate-fade-up" style={{ width: "100%", maxWidth: "560px" }}>

        <div style={{ marginBottom: "32px" }}>
          <button onClick={() => router.push("/show-tasks")} style={{ background: "transparent", border: "none", color: "#5e6a80", cursor: "pointer", fontSize: "13px", padding: 0, marginBottom: "12px" }}>
            ← Back to tasks
          </button>
          <h1 style={{ fontFamily: "var(--font-display, sans-serif)", fontSize: "32px", fontWeight: "700", letterSpacing: "-0.03em", color: "#eef0f8", marginBottom: "6px" }}>New task</h1>
          <p style={{ color: "#5e6a80", fontSize: "15px" }}>Add a new task to your workspace</p>
        </div>

        <div className="glass-card" style={{ padding: "36px" }}>
          <form onSubmit={handleAddTask}>
            <div style={{ marginBottom: "24px" }}>
              <label style={{ display: "block", fontSize: "13px", fontWeight: "600", color: "#8a9bb5", marginBottom: "10px", letterSpacing: "0.04em", textTransform: "uppercase" }}>Task Title</label>
              <input type="text" className="form-input" placeholder="e.g. Review pull requests"
                value={task.title} onChange={(e) => setTask({ ...task, title: e.target.value })} style={{ fontSize: "16px" }} />
            </div>
            <div style={{ marginBottom: "24px" }}>
              <label style={{ display: "block", fontSize: "13px", fontWeight: "600", color: "#8a9bb5", marginBottom: "10px", letterSpacing: "0.04em", textTransform: "uppercase" }}>Description</label>
              <textarea className="form-input" rows={5} placeholder="Describe what needs to be done..."
                value={task.content} onChange={(e) => setTask({ ...task, content: e.target.value })}
                style={{ resize: "none", fontSize: "15px" }} />
            </div>
            <div style={{ marginBottom: "32px" }}>
              <label style={{ display: "block", fontSize: "13px", fontWeight: "600", color: "#8a9bb5", marginBottom: "10px", letterSpacing: "0.04em", textTransform: "uppercase" }}>Status</label>
              <div style={{ display: "flex", gap: "10px" }}>
                {["pending", "completed"].map((s) => (
                  <button key={s} type="button" onClick={() => setTask({ ...task, status: s })} style={{
                    flex: 1, padding: "11px", borderRadius: "10px", cursor: "pointer",
                    fontSize: "14px", fontWeight: "600", textTransform: "capitalize", transition: "all 0.2s ease",
                    background: task.status === s ? (s === "pending" ? "rgba(251,191,36,0.12)" : "rgba(52,211,153,0.12)") : "var(--bg-elevated)",
                    border: task.status === s ? (s === "pending" ? "1px solid rgba(251,191,36,0.3)" : "1px solid rgba(52,211,153,0.3)") : "1px solid rgba(255,255,255,0.07)",
                    color: task.status === s ? (s === "pending" ? "#fbbf24" : "#34d399") : "#5e6a80",
                  }}>
                    {s === "pending" ? "⏳ Pending" : "✓ Completed"}
                  </button>
                ))}
              </div>
            </div>
            <div style={{ display: "flex", gap: "10px" }}>
              <button type="submit" className="btn-accent" disabled={loading}
                style={{ flex: 1, padding: "13px", fontSize: "15px", opacity: loading ? 0.7 : 1 }}>
                {loading ? "Adding task..." : "Add task →"}
              </button>
              <button type="button" className="btn-ghost"
                onClick={() => setTask({ title: "", content: "", status: "pending" })}
                style={{ padding: "13px 20px" }}>Clear</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddTask;