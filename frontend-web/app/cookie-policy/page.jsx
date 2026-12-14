"use client";

import React from "react";
import LegalDocumentPage from "@/components/legal/LegalDocumentPage";

const FALLBACK_COOKIE_SECTIONS = [
  {
    num: "1",
    title: "What Are Cookies & Browser Storage?",
    content: `Cookies and browser storage (such as localStorage and sessionStorage) are small files placed on your device when you visit our website. Under the UK Privacy and Electronic Communications Regulations (PECR) and UK GDPR, we distinguish between strictly necessary storage and optional preferences.`,
  },
  {
    num: "2",
    title: "Strictly Necessary Storage (Always Active)",
    content: `We use strictly necessary browser storage so that:
• Your online appointment request progress is temporarily preserved while moving between steps (cleared automatically once submitted).
• Your cookie consent preference (wcc_cookie_consent_v1) is remembered so we do not repeatedly ask you on every page visit.
• Essential security and routing functions work reliably.`,
  },
  {
    num: "3",
    title: "Optional Analytics & Marketing Cookies",
    content: `We do not load optional analytics, advertising, or third-party tracking cookies unless you explicitly choose "Accept All" on our Cookie Consent banner.`,
  },
  {
    num: "4",
    title: "Managing Your Preferences",
    content: `You can review or change your cookie preferences at any time using the button below or by clearing cookies in your browser settings. For privacy enquiries, see our Privacy Policy (/privacy) or contact kalkihealthltd@gmail.com.`,
  },
];

export default function CookiePolicyPage() {
  return (
    <LegalDocumentPage
      contentKey="cookie_policy"
      fallbackTitle="Cookie Policy"
      fallbackSections={FALLBACK_COOKIE_SECTIONS}
    >
      <div style={{ marginTop: "24px" }}>
        <button
          type="button"
          onClick={() => window.dispatchEvent(new Event("wcc:openCookiePrefs"))}
          style={{
            padding: "11px 22px",
            borderRadius: "10px",
            border: "none",
            background: "#2d1b69",
            color: "#ffffff",
            fontWeight: 700,
            fontSize: "0.9rem",
            cursor: "pointer",
          }}
        >
          Manage Cookie Preferences
        </button>
      </div>
    </LegalDocumentPage>
  );
}

