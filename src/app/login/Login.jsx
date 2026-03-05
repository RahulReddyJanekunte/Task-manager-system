"use client";
import React, { useContext, useState } from "react";
import { toast } from "react-toastify";
import { login } from "@/services/userService";
import { useRouter } from "next/navigation";
import UserContext from "@/context/userContext";
import Link from "next/link";

const Login = () => {
  const router = useRouter();
  const context = useContext(UserContext);
  const [loginData, setLoginData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const loginFormSubmitted = async (event) => {
    event.preventDefault();
    if (!loginData.email.trim() || !loginData.password.trim()) {
      toast.info("Please fill in all fields");
      return;
    }
    setLoading(true);
    try {
      const result = await login(loginData);
      toast.success("Welcome back!");
      context.setUser(result.user);
      router.push("/profile/user");
    } catch (error) {
      toast.error(error?.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: "calc(100vh - 64px)", display: "flex", alignItems: "center", justifyContent: "center", padding: "40px 24px" }}>
      <div className="animate-fade-up" style={{ width: "100%", maxWidth: "440px" }}>

        <div style={{ textAlign: "center", marginBottom: "40px" }}>
          <div style={{ width: "52px", height: "52px", borderRadius: "14px", background: "linear-gradient(135deg, #7c5cfc, #f472b6)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "24px", fontWeight: "800", color: "white", margin: "0 auto 20px", fontFamily: "var(--font-display, sans-serif)" }}>W</div>
          <h1 style={{ fontFamily: "var(--font-display, sans-serif)", fontSize: "28px", fontWeight: "700", letterSpacing: "-0.03em", color: "#eef0f8", marginBottom: "8px" }}>Welcome back</h1>
          <p style={{ color: "#5e6a80", fontSize: "15px" }}>Sign in to your workspace</p>
        </div>

        <div className="glass-card" style={{ padding: "32px" }}>
          <form onSubmit={loginFormSubmitted}>
            <div style={{ marginBottom: "20px" }}>
              <label style={{ display: "block", fontSize: "13px", fontWeight: "600", color: "#8a9bb5", marginBottom: "8px", letterSpacing: "0.04em", textTransform: "uppercase" }}>Email</label>
              <input type="email" className="form-input" placeholder="you@example.com"
                value={loginData.email} onChange={(e) => setLoginData({ ...loginData, email: e.target.value })} />
            </div>
            <div style={{ marginBottom: "28px" }}>
              <label style={{ display: "block", fontSize: "13px", fontWeight: "600", color: "#8a9bb5", marginBottom: "8px", letterSpacing: "0.04em", textTransform: "uppercase" }}>Password</label>
              <input type="password" className="form-input" placeholder="••••••••"
                value={loginData.password} onChange={(e) => setLoginData({ ...loginData, password: e.target.value })} />
            </div>
            <button type="submit" className="btn-accent" disabled={loading}
              style={{ width: "100%", padding: "13px", fontSize: "15px", opacity: loading ? 0.7 : 1 }}>
              {loading ? "Signing in..." : "Sign in →"}
            </button>
          </form>
        </div>

        <p style={{ textAlign: "center", marginTop: "24px", color: "#5e6a80", fontSize: "14px" }}>
          Don't have an account?{" "}
          <Link href="/signup" style={{ color: "#a78bfa", fontWeight: "600", textDecoration: "none" }}>Sign up free</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;