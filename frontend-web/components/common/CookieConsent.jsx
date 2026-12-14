"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import "./CookieConsent.css";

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
      className="wcc_cookie_banner"
    >
      <div className="wcc_cookie_text">
        <div className="wcc_cookie_title">
          Cookie Preferences (UK GDPR &amp; PECR)
        </div>
        <p className="wcc_cookie_desc">
          We use strictly necessary browser storage and essential cookies so appointment requests and navigation work properly. We do not load optional analytics cookies unless you accept them. Read our{" "}
          <Link href="/cookie-policy" className="wcc_cookie_link_primary">
            Cookie Policy
          </Link>{" "}
          and{" "}
          <Link href="/privacy" className="wcc_cookie_link_secondary">
            Privacy Policy
          </Link>.
        </p>
      </div>
      <div className="wcc_cookie_actions">
        <button
          type="button"
          onClick={() => saveChoice(false)}
          className="wcc_cookie_btn_essential"
        >
          Essential Only
        </button>
        <button
          type="button"
          onClick={() => saveChoice(true)}
          className="wcc_cookie_btn_accept"
        >
          Accept All
        </button>
      </div>
    </div>
  );
}

