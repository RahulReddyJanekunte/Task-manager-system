"use client";
import UserContext from "@/context/userContext";
import { logout } from "@/services/userService";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import React, { useContext, useState, useEffect } from "react";
import { toast } from "react-toastify";

const CustomNavbar = () => {
  const router = useRouter();
  const pathname = usePathname();
  const context = useContext(UserContext);
  const user = context.user?.user;
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  async function doLogout() {
    try {
      await logout();
      context.setUser(undefined);
      router.push("/login");
    } catch {
      toast.error("Logout failed");
    }
  }

  return (
    <nav style={{
      background: scrolled ? "rgba(7,9,14,0.92)" : "rgba(7,9,14,0.6)",
      borderBottom: "1px solid rgba(255,255,255,0.06)",
      backdropFilter: "blur(20px)",
      WebkitBackdropFilter: "blur(20px)",
      position: "sticky", top: 0, zIndex: 50,
      transition: "background 0.3s ease",
    }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px", height: "64px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>

        <Link href="/" style={{ display: "flex", alignItems: "center", gap: "10px", textDecoration: "none" }}>
          <div style={{
            width: "32px", height: "32px", borderRadius: "8px",
            background: "linear-gradient(135deg, #7c5cfc, #f472b6)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: "16px", fontWeight: "800", color: "white",
            fontFamily: "var(--font-display, sans-serif)",
          }}>W</div>
          <span style={{ fontFamily: "var(--font-display, sans-serif)", fontWeight: "700", fontSize: "17px", color: "#eef0f8", letterSpacing: "-0.02em" }}>
            WorkManager
          </span>
        </Link>

        {user && (
          <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
            {[
              { href: "/profile/user", label: "Dashboard" },
              { href: "/add-task", label: "Add Task" },
              { href: "/show-tasks", label: "My Tasks" },
            ].map(({ href, label }) => (
              <Link key={href} href={href} style={{
                padding: "6px 14px", borderRadius: "8px", fontSize: "14px", fontWeight: "500",
                color: pathname === href ? "#eef0f8" : "#5e6a80",
                background: pathname === href ? "rgba(124,92,252,0.12)" : "transparent",
                textDecoration: "none", transition: "all 0.15s ease",
                border: pathname === href ? "1px solid rgba(124,92,252,0.2)" : "1px solid transparent",
              }}>{label}</Link>
            ))}
          </div>
        )}

        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          {user ? (
            <>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <img src={user.profileUrl} alt={user.name}
                  style={{ width: "32px", height: "32px", borderRadius: "50%", objectFit: "cover", border: "2px solid rgba(124,92,252,0.4)" }} />
                <span style={{ fontSize: "14px", fontWeight: "500", color: "#eef0f8" }}>{user.name}</span>
              </div>
              <button onClick={doLogout} className="btn-ghost" style={{ padding: "6px 16px", fontSize: "13px" }}>Logout</button>
            </>
          ) : (
            <>
              <Link href="/login" className="nav-link" style={{ padding: "6px 14px" }}>Sign in</Link>
              <Link href="/signup" className="btn-accent" style={{ padding: "7px 18px", fontSize: "13px", textDecoration: "none" }}>Get started</Link>
            </>
          )}
        </div>

      </div>
    </nav>
  );
};

export default CustomNavbar;