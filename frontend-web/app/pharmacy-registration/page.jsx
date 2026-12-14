import React from "react";
import LegalDocumentPage from "@/components/legal/LegalDocumentPage";

export const metadata = {
  title: "Pharmacy Ownership & GPhC Registration - West Chemist Northampton",
  description:
    "Pharmacy ownership, Kalki Health Ltd legal details, GPhC registration number 1035465, Superintendent Pharmacist Viren Bhatia, and GPhC register verification.",
};

const FALLBACK_REGISTRATION_SECTIONS = [
  {
    num: "1",
    title: "Pharmacy Ownership & Legal Entity",
    content: `West Chemist is owned and operated by Kalki Health Ltd.
• Pharmacy trading name: West Chemist
• Registered pharmacy owner: Kalki Health Ltd
• Company registration number: [Company number — confirm with owner]
• Registered office: 4 Kingsley Park Terrace, Northampton, NN2 7HG`,
  },
  {
    num: "2",
    title: "Registered Pharmacy Premises (Northampton)",
    content: `• Registered pharmacy premises: 4 Kingsley Park Terrace, Northampton, NN2 7HG
• GPhC pharmacy registration number: 1035465
• Superintendent pharmacist: Viren Bhatia
• Superintendent GPhC registration number: [Superintendent GPhC number — confirm with owner]
• Telephone: (01604) 713297
• Email: kalkihealthltd@gmail.com`,
  },
  {
    num: "3",
    title: "Responsible Pharmacist Notice",
    content: `West Chemist operates from a single registered pharmacy premises in Northampton. Please contact the pharmacy on (01604) 713297 or visit in person for details of the current Responsible Pharmacist on duty.`,
  },
  {
    num: "4",
    title: "Verify Our Registration with the General Pharmaceutical Council (GPhC)",
    content: `Registered and regulated by the General Pharmaceutical Council. West Chemist is a registered pharmacy in Great Britain. You can verify our pharmacy and pharmacist registrations using the GPhC public register.`,
  },
];

export default function PharmacyRegistrationPage() {
  return (
    <LegalDocumentPage
      contentKey="pharmacy_registration"
      fallbackTitle="Pharmacy Ownership & GPhC Registration"
      fallbackSections={FALLBACK_REGISTRATION_SECTIONS}
    >
      <div
        style={{
          marginTop: "28px",
          padding: "22px 24px",
          borderRadius: "14px",
          background: "#f8fafc",
          border: "1.5px solid #cbd5e1",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "16px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#2d1b69" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            <polyline points="9 12 11 14 15 10" />
          </svg>
          <div>
            <div style={{ fontWeight: 800, color: "#1e293b", fontSize: "0.98rem" }}>
              General Pharmaceutical Council (GPhC) Public Register
            </div>
            <div style={{ fontSize: "0.85rem", color: "#64748b" }}>
              Pharmacy Registration: 1035465 • Northampton, NN2 7HG
            </div>
          </div>
        </div>
        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          <a
            href="https://www.pharmacyregulation.org/registers/pharmacy/registrationnumber/1035465"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              padding: "10px 18px",
              borderRadius: "10px",
              background: "#2d1b69",
              color: "#ffffff",
              fontWeight: 700,
              fontSize: "0.88rem",
              textDecoration: "none",
            }}
          >
            Verify Pharmacy Record ↗
          </a>
          <a
            href="https://www.pharmacyregulation.org/registers"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              padding: "10px 18px",
              borderRadius: "10px",
              border: "1.5px solid #2d1b69",
              color: "#2d1b69",
              fontWeight: 700,
              fontSize: "0.88rem",
              textDecoration: "none",
            }}
          >
            GPhC Registers ↗
          </a>
        </div>
      </div>
    </LegalDocumentPage>
  );
}

