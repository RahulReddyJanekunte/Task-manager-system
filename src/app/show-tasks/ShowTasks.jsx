"use client";
import React, { useContext, useEffect, useState } from "react";
import UserContext from "@/context/userContext";
import { getTasksOfUser } from "@/services/userService";
import Task from "./Task";
import { toast } from "react-toastify";
import { deleteTask } from "@/services/taskService";
import { useRouter } from "next/navigation";

const ShowTasks = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const context = useContext(UserContext);
  const router = useRouter();

  useEffect(() => {
    if (context.user) {
      getTasksOfUser(context.user?.user._id)
        .then((data) => { setTasks([...data].reverse()); setLoading(false); })
        .catch(() => setLoading(false));
    }
  }, [context.user]);

  async function deleteTaskInParent(taskId) {
    try {
      await deleteTask(taskId);
      setTasks((prev) => prev.filter((t) => t._id !== taskId));
      toast.success("Task deleted");
    } catch {
      toast.error("Failed to delete task");
    }
  }

  const counts = {
    all: tasks.length,
    pending: tasks.filter(t => t.status === "pending").length,
    completed: tasks.filter(t => t.status === "completed").length,
  };
  const filtered = filter === "all" ? tasks : tasks.filter(t => t.status === filter);

  return (
    <div style={{ maxWidth: "720px", margin: "0 auto", padding: "48px 24px" }}>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "36px", flexWrap: "wrap", gap: "16px" }}>
        <div>
          <h1 style={{ fontFamily: "var(--font-display, sans-serif)", fontSize: "32px", fontWeight: "700", letterSpacing: "-0.03em", color: "#eef0f8", marginBottom: "6px" }}>My Tasks</h1>
          <p style={{ color: "#5e6a80", fontSize: "15px" }}>{tasks.length} task{tasks.length !== 1 ? "s" : ""} total</p>
        </div>
        <button onClick={() => router.push("/add-task")} className="btn-accent" style={{ padding: "10px 20px", fontSize: "14px" }}>+ New task</button>
      </div>

      <div style={{ display: "flex", gap: "6px", marginBottom: "24px", background: "var(--bg-card)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: "12px", padding: "6px" }}>
        {["all", "pending", "completed"].map((f) => (
          <button key={f} onClick={() => setFilter(f)} style={{
            flex: 1, padding: "8px 12px", borderRadius: "8px", border: "none", cursor: "pointer",
            fontSize: "13px", fontWeight: "600", textTransform: "capitalize", transition: "all 0.15s ease",
            background: filter === f ? "#7c5cfc" : "transparent",
            color: filter === f ? "white" : "#5e6a80",
          }}>
            {f} <span style={{ opacity: 0.7, fontSize: "12px" }}>({counts[f]})</span>
          </button>
        ))}
      </div>

      {loading ? (
        <div style={{ textAlign: "center", padding: "80px 0", color: "#5e6a80" }}>
          <div style={{ fontSize: "32px", marginBottom: "12px" }}>⏳</div>
          Loading your tasks...
        </div>
      ) : filtered.length === 0 ? (
        <div className="glass-card" style={{ textAlign: "center", padding: "64px 24px" }}>
          <div style={{ fontSize: "48px", marginBottom: "16px" }}>📋</div>
          <p style={{ color: "#eef0f8", fontWeight: "600", marginBottom: "8px", fontSize: "17px" }}>No tasks here</p>
          <p style={{ color: "#5e6a80", fontSize: "14px", marginBottom: "24px" }}>
            {filter === "all" ? "You haven't added any tasks yet." : `No ${filter} tasks found.`}
          </p>
          {filter === "all" && (
            <button onClick={() => router.push("/add-task")} className="btn-accent" style={{ fontSize: "14px" }}>Add your first task →</button>
          )}
        </div>
      ) : (
        filtered.map((task) => <Task key={task._id} task={task} deleteTaskInParent={deleteTaskInParent} />)
      )}
    </div>
  );
};

export default ShowTasks;