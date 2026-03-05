"use client";
import React, { useContext, useEffect, useState } from "react";
import UserContext from "@/context/userContext";
import { getTasksOfUser } from "@/services/userService";
import { useRouter } from "next/navigation";

const UserProfile = () => {
  const context = useContext(UserContext);
  const user = context.user?.user;
  const router = useRouter();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      getTasksOfUser(user._id)
        .then((data) => { setTasks(data); setLoading(false); })
        .catch(() => setLoading(false));
    }
  }, [user]);

  if (!user) return (
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "60vh", color: "#5e6a80" }}>
      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: "32px", marginBottom: "12px" }}>⏳</div>
        Loading your profile...
      </div>
    </div>
  );

  const completed = tasks.filter(t => t.status === "completed").length;
  const pending = tasks.filter(t => t.status === "pending").length;
  const completionRate = tasks.length ? Math.round((completed / tasks.length) * 100) : 0;

  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "48px 24px" }}>

      {/* Profile Hero */}
      <div className="glass-card animate-fade-up" style={{ padding: "36px 40px", marginBottom: "24px", background: "linear-gradient(135deg, rgba(124,92,252,0.08), rgba(244,114,182,0.05))", borderColor: "rgba(124,92,252,0.2)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "24px", flexWrap: "wrap" }}>
          <div style={{ position: "relative" }}>
            <img src={user.profileUrl} alt={user.name} style={{ width: "80px", height: "80px", borderRadius: "50%", objectFit: "cover", border: "3px solid rgba(124,92,252,0.5)" }} />
            <div style={{ position: "absolute", bottom: "2px", right: "2px", width: "14px", height: "14px", borderRadius: "50%", background: "#34d399", border: "2px solid var(--bg-card)" }} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "4px", flexWrap: "wrap" }}>
              <h1 style={{ fontFamily: "var(--font-display, sans-serif)", fontSize: "26px", fontWeight: "700", color: "#eef0f8", letterSpacing: "-0.02em" }}>{user.name}</h1>
              <span style={{ background: "rgba(124,92,252,0.15)", color: "#a78bfa", border: "1px solid rgba(124,92,252,0.25)", borderRadius: "6px", padding: "2px 10px", fontSize: "12px", fontWeight: "600", textTransform: "capitalize" }}>{user.role || "user"}</span>
            </div>
            <p style={{ color: "#5e6a80", fontSize: "14px", marginBottom: "6px" }}>{user.email}</p>
            <p style={{ color: "#8a9bb5", fontSize: "14px", lineHeight: "1.6" }}>{user.about || "No bio added yet."}</p>
          </div>
          <div style={{ display: "flex", gap: "10px" }}>
            <button onClick={() => router.push("/add-task")} className="btn-accent" style={{ fontSize: "13px", padding: "9px 18px" }}>+ New task</button>
            <button onClick={() => router.push("/show-tasks")} className="btn-ghost" style={{ fontSize: "13px", padding: "9px 18px" }}>View all</button>
          </div>
        </div> 
      </div>

      {/* Stats */}
      <div className="animate-fade-up-delay-1" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px", marginBottom: "24px" }}>
        {[
          { label: "Total Tasks", value: tasks.length, color: "#a78bfa", bg: "rgba(124,92,252,0.08)", border: "rgba(124,92,252,0.15)" },
          { label: "Completed", value: completed, color: "#34d399", bg: "rgba(52,211,153,0.08)", border: "rgba(52,211,153,0.15)" },
          { label: "Pending", value: pending, color: "#fbbf24", bg: "rgba(251,191,36,0.08)", border: "rgba(251,191,36,0.15)" },
          { label: "Done rate", value: `${completionRate}%`, color: "#f472b6", bg: "rgba(244,114,182,0.08)", border: "rgba(244,114,182,0.15)" },
        ].map(({ label, value, color, bg, border }) => (
          <div key={label} className="glass-card" style={{ padding: "20px 24px", background: bg, borderColor: border, textAlign: "center" }}>
            <p style={{ fontSize: "28px", fontWeight: "700", color, fontFamily: "var(--font-display, sans-serif)", lineHeight: 1 }}>{value}</p>
            <p style={{ color: "#5e6a80", fontSize: "12px", marginTop: "6px", fontWeight: "500", textTransform: "uppercase", letterSpacing: "0.05em" }}>{label}</p>
          </div>
        ))}
      </div>

      {/* Recent tasks */}
      <div className="glass-card animate-fade-up-delay-2" style={{ padding: "28px 32px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
          <h2 style={{ fontFamily: "var(--font-display, sans-serif)", fontSize: "18px", fontWeight: "700", color: "#eef0f8" }}>Recent Tasks</h2>
          <button onClick={() => router.push("/show-tasks")} style={{ background: "transparent", border: "none", color: "#a78bfa", fontSize: "13px", fontWeight: "600", cursor: "pointer" }}>View all →</button>
        </div>

        {loading ? (
          <p style={{ color: "#5e6a80", textAlign: "center", padding: "32px 0" }}>Loading tasks...</p>
        ) : tasks.length === 0 ? (
          <div style={{ textAlign: "center", padding: "40px 0" }}>
            <p style={{ color: "#5e6a80", marginBottom: "16px" }}>No tasks yet. Start by adding one!</p>
            <button onClick={() => router.push("/add-task")} className="btn-accent" style={{ fontSize: "13px" }}>Add first task →</button>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {tasks.slice(0, 5).map((task) => (
              <div key={task._id} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 16px", borderRadius: "10px", background: "var(--bg-elevated)", border: "1px solid rgba(255,255,255,0.05)", gap: "12px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "12px", flex: 1, minWidth: 0 }}>
                  <div style={{ width: "8px", height: "8px", borderRadius: "50%", flexShrink: 0, background: task.status === "completed" ? "#34d399" : "#fbbf24" }} />
                  <span style={{ fontSize: "14px", fontWeight: "500", color: "#eef0f8", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", textDecoration: task.status === "completed" ? "line-through" : "none", opacity: task.status === "completed" ? 0.6 : 1 }}>{task.title}</span>
                </div>
                <span className={task.status === "completed" ? "badge-completed" : "badge-pending"}>{task.status}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default UserProfile;