"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";

const CONSENT_KEY = "wcc_cookie_consent_v1";

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(CONSENT_KEY);
      if (!saved) {
        setVisible(true);
      }
    } catch {
      setVisible(true);
    }

    const handleOpenPrefs = () => setVisible(true);
    window.addEventListener("wcc:openCookiePrefs", handleOpenPrefs);
    return () => window.removeEventListener("wcc:openCookiePrefs", handleOpenPrefs);
  }, []);

  const saveChoice = (analyticsAllowed) => {
    try {
      localStorage.setItem(
        CONSENT_KEY,
        JSON.stringify({
          essential: true,
          analytics: analyticsAllowed,
          decidedAt: new Date().toISOString(),
        })
      );
    } catch {}
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Cookie consent"
      style={{
        position: "fixed",
        bottom: "20px",
        left: "20px",
        right: "20px",
        maxWidth: "560px",
        margin: "0 auto",
        zIndex: 9998,
        background: "#ffffff",
        border: "1px solid #e2e8f0",
        borderRadius: "18px",
        padding: "20px 22px",
        boxShadow: "0 20px 45px rgba(15, 23, 42, 0.16)",
        display: "flex",
        flexDirection: "column",
        gap: "12px",
      }}
    >
      <div style={{ fontWeight: 800, fontSize: "1rem", color: "#2d1b69" }}>
        Cookie Preferences (UK GDPR &amp; PECR)
      </div>
      <p style={{ margin: 0, fontSize: "0.86rem", lineHeight: 1.55, color: "#475569" }}>
        We use strictly necessary browser storage and essential cookies so appointment requests and navigation work properly. We do not load optional analytics cookies unless you accept them. Read our{" "}
        <Link href="/cookie-policy" style={{ color: "#2d1b69", fontWeight: 700, textDecoration: "underline" }}>
          Cookie Policy
        </Link>{" "}
        and{" "}
        <Link href="/privacy" style={{ color: "#008473", fontWeight: 700, textDecoration: "underline" }}>
          Privacy Policy
        </Link>.
      </p>
      <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", justifyContent: "flex-end" }}>
        <button
          type="button"
          onClick={() => saveChoice(false)}
          style={{
            padding: "9px 16px",
            borderRadius: "10px",
            border: "1.5px solid #cbd5e1",
            background: "#ffffff",
            color: "#334155",
            fontWeight: 700,
            fontSize: "0.84rem",
            cursor: "pointer",
          }}
        >
          Essential Only
        </button>
        <button
          type="button"
          onClick={() => saveChoice(true)}
          style={{
            padding: "9px 18px",
            borderRadius: "10px",
            border: "none",
            background: "linear-gradient(135deg, #4b2d71, #008473)",
            color: "#ffffff",
            fontWeight: 700,
            fontSize: "0.84rem",
            cursor: "pointer",
          }}
        >
          Accept All
        </button>
      </div>
    </div>
  );
}

