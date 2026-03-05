"use client";
import React from "react";

const Footer = () => {
  return (
    <footer style={{ borderTop: "1px solid rgba(255,255,255,0.06)", marginTop: "80px", padding: "40px 24px", background: "rgba(7,9,14,0.8)" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "24px" }}>
        
        {/* Logo left */}
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{ width: "28px", height: "28px", borderRadius: "7px", background: "linear-gradient(135deg, #7c5cfc, #f472b6)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "14px", fontWeight: "800", color: "white" }}>W</div>
          <span style={{ fontFamily: "var(--font-display, sans-serif)", fontWeight: "700", fontSize: "15px", color: "#eef0f8" }}>WorkManager</span>
        </div>

        {/* Copyright right */}
        <span style={{ color: "#3a4455", fontSize: "14px" }}>© 2026 Rahul Reddy Janekunte. All rights reserved.</span>

      </div>
    </footer>
  );
};

export default Footer;