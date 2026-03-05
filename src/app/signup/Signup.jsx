"use client";
import React, { useState } from "react";
import { toast } from "react-toastify";
import { signUp } from "@/services/userService";
import Link from "next/link";

const Signup = () => {
  const [data, setData] = useState({
    name: "", email: "", password: "", about: "",
    profileUrl: "https://www.ispneurosurgery.org/wp-content/uploads/2017/03/GenericProfilePhoto-Blue-Round.png",
  });
  const [loading, setLoading] = useState(false);

  const doSignUp = async (event) => {
    event.preventDefault();
    if (!data.name.trim()) { toast.warning("Username is required"); return; }
    setLoading(true);
    try {
      await signUp(data);
      toast.success("Account created! Please sign in.");
      setData({ name: "", email: "", password: "", about: "", profileUrl: data.profileUrl });
    } catch (error) {
      toast.error("Sign up failed: " + (error?.response?.data?.message || "Unknown error"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: "calc(100vh - 64px)", display: "flex", alignItems: "center", justifyContent: "center", padding: "40px 24px" }}>
      <div className="animate-fade-up" style={{ width: "100%", maxWidth: "480px" }}>

        <div style={{ textAlign: "center", marginBottom: "40px" }}>
          <div style={{ width: "52px", height: "52px", borderRadius: "14px", background: "linear-gradient(135deg, #7c5cfc, #f472b6)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "24px", fontWeight: "800", color: "white", margin: "0 auto 20px", fontFamily: "var(--font-display, sans-serif)" }}>W</div>
          <h1 style={{ fontFamily: "var(--font-display, sans-serif)", fontSize: "28px", fontWeight: "700", letterSpacing: "-0.03em", color: "#eef0f8", marginBottom: "8px" }}>Create your account</h1>
          <p style={{ color: "#5e6a80", fontSize: "15px" }}>Start managing your work today</p>
        </div>

        <div className="glass-card" style={{ padding: "32px" }}>
          <form onSubmit={doSignUp}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "20px" }}>
              <div>
                <label style={{ display: "block", fontSize: "13px", fontWeight: "600", color: "#8a9bb5", marginBottom: "8px", letterSpacing: "0.04em", textTransform: "uppercase" }}>Name</label>
                <input type="text" className="form-input" placeholder="John Doe"
                  value={data.name} onChange={(e) => setData({ ...data, name: e.target.value })} />
              </div>
              <div>
                <label style={{ display: "block", fontSize: "13px", fontWeight: "600", color: "#8a9bb5", marginBottom: "8px", letterSpacing: "0.04em", textTransform: "uppercase" }}>Email</label>
                <input type="email" className="form-input" placeholder="you@example.com"
                  value={data.email} onChange={(e) => setData({ ...data, email: e.target.value })} />
              </div>
            </div>
            <div style={{ marginBottom: "20px" }}>
              <label style={{ display: "block", fontSize: "13px", fontWeight: "600", color: "#8a9bb5", marginBottom: "8px", letterSpacing: "0.04em", textTransform: "uppercase" }}>Password</label>
              <input type="password" className="form-input" placeholder="••••••••"
                value={data.password} onChange={(e) => setData({ ...data, password: e.target.value })} />
            </div>
            <div style={{ marginBottom: "28px" }}>
              <label style={{ display: "block", fontSize: "13px", fontWeight: "600", color: "#8a9bb5", marginBottom: "8px", letterSpacing: "0.04em", textTransform: "uppercase" }}>
                About <span style={{ color: "#3a4455", fontWeight: "400", textTransform: "none", letterSpacing: 0 }}>(optional)</span>
              </label>
              <textarea className="form-input" rows={3} placeholder="Tell us a bit about yourself..."
                value={data.about} onChange={(e) => setData({ ...data, about: e.target.value })}
                style={{ resize: "none" }} />
            </div>
            <div style={{ display: "flex", gap: "10px" }}>
              <button type="submit" className="btn-accent" disabled={loading}
                style={{ flex: 1, padding: "13px", fontSize: "15px", opacity: loading ? 0.7 : 1 }}>
                {loading ? "Creating account..." : "Create account →"}
              </button>
              <button type="button" className="btn-ghost"
                onClick={() => setData({ name: "", email: "", password: "", about: "", profileUrl: data.profileUrl })}
                style={{ padding: "13px 20px" }}>Clear</button>
            </div>
          </form>
        </div>

        <p style={{ textAlign: "center", marginTop: "24px", color: "#5e6a80", fontSize: "14px" }}>
          Already have an account?{" "}
          <Link href="/login" style={{ color: "#a78bfa", fontWeight: "600", textDecoration: "none" }}>Sign in</Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;