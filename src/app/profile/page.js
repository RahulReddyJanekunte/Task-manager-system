export const metadata = {
  title: "WorkManager — Stay on top of your work",
};

export default function Home() {
  return (
    <div className="dot-grid" style={{ minHeight: "calc(100vh - 64px)", display: "flex", alignItems: "center", justifyContent: "center", padding: "80px 24px" }}>
      <div style={{ textAlign: "center", maxWidth: "720px" }} className="animate-fade-up">

        <div style={{
          display: "inline-flex", alignItems: "center", gap: "8px",
          background: "rgba(124,92,252,0.1)", border: "1px solid rgba(124,92,252,0.2)",
          borderRadius: "100px", padding: "6px 16px", marginBottom: "32px",
          fontSize: "13px", color: "#a78bfa", fontWeight: "500",
        }}>
          <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#7c5cfc", display: "inline-block" }}></span>
          Your personal work command center
        </div>

        <h1 style={{
          fontFamily: "var(--font-display, sans-serif)",
          fontSize: "clamp(48px, 8vw, 80px)",
          fontWeight: "800",
          lineHeight: "1.05",
          letterSpacing: "-0.04em",
          marginBottom: "24px",
        }}>
          <span className="gradient-text">Manage your work,</span>
          <br />
          <span style={{ color: "#5b6cb0" }}>beautifully.</span>
        </h1>

        <p style={{ fontSize: "18px", color: "#5e6a80", lineHeight: "1.7", marginBottom: "40px", maxWidth: "480px", margin: "0 auto 40px" }}>
          Track tasks, stay organized, and get things done. A clean, fast workspace built for focused people.
        </p>

        <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
          <a href="/signup" className="btn-accent" style={{ fontSize: "15px", padding: "13px 32px", textDecoration: "none" }}>
            Start for free →
          </a>
          <a href="/login" className="btn-ghost" style={{ fontSize: "15px", padding: "13px 32px", textDecoration: "none" }}>
            Sign in
          </a>
        </div>

        <div style={{ display: "flex", justifyContent: "center", gap: "16px", marginTop: "64px", flexWrap: "wrap" }}>
          {["✓ Task tracking", "✓ Status management", "✓ Secure & private", "✓ Fast & simple"].map((f) => (
            <span key={f} style={{ fontSize: "13px", color: "#3a4455", fontWeight: "500" }}>{f}</span>
          ))}
        </div>

      </div>
    </div>
  );
}