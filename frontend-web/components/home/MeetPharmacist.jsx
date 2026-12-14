"use client";

import React from "react";
import Link from "next/link";

export default function MeetPharmacist() {
  return (
    <section
      aria-label="Meet the Pharmacist and Repeat Prescriptions"
      style={{
        padding: "80px 5%",
        background: "linear-gradient(180deg, #f8fafc 0%, #ffffff 100%)",
      }}
    >
      <div
        style={{
          maxWidth: "1260px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "28px",
        }}
      >
        {/* Card 1: Meet the Superintendent Pharmacist */}
        <div
          style={{
            background: "#ffffff",
            borderRadius: "24px",
            padding: "36px",
            border: "1px solid #e2e8f0",
            boxShadow: "0 16px 40px rgba(45, 27, 105, 0.05)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: "20px",
          }}
        >
          <div>
            <span
              style={{
                display: "inline-block",
                fontSize: "0.75rem",
                fontWeight: 800,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "#008473",
                marginBottom: "10px",
              }}
            >
              Clinical Leadership • Northampton
            </span>
            <h2
              style={{
                fontSize: "clamp(1.6rem, 2.5vw, 2.1rem)",
                fontWeight: 900,
                color: "#2d1b69",
                margin: "0 0 12px 0",
                lineHeight: 1.2,
              }}
            >
              Meet Our Superintendent Pharmacist
            </h2>
            <p
              style={{
                fontSize: "1rem",
                lineHeight: 1.65,
                color: "#475569",
                margin: "0 0 16px 0",
              }}
            >
              Our Northampton pharmacy is led by Superintendent Pharmacist{" "}
              <strong>Viren Bhatia</strong> and operated by{" "}
              <strong>Kalki Health Ltd</strong>. Every consultation takes place
              confidentially in our private consultation room with a focus on
              patient safety and clear clinical guidance.
            </p>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "10px",
                fontSize: "0.85rem",
                fontWeight: 700,
                color: "#2d1b69",
              }}
            >
              <a
                href="https://www.pharmacyregulation.org/registers/pharmacy/registrationnumber/1035465"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  background: "#f1f5f9",
                  padding: "7px 14px",
                  borderRadius: "999px",
                  textDecoration: "none",
                  color: "#2d1b69",
                }}
              >
                GPhC Reg: 1035465 ↗
              </a>
              <span
                style={{
                  background: "#ecfdf5",
                  padding: "7px 14px",
                  borderRadius: "999px",
                  color: "#047857",
                }}
              >
                4 Kingsley Park Terrace, NN2 7HG
              </span>
            </div>
          </div>

          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
            <Link
              href="/about"
              style={{
                padding: "12px 22px",
                borderRadius: "12px",
                background: "#2d1b69",
                color: "#ffffff",
                fontWeight: 700,
                textDecoration: "none",
                fontSize: "0.9rem",
              }}
            >
              About Our Pharmacy
            </Link>
            <a
              href="tel:01604713297"
              style={{
                padding: "12px 22px",
                borderRadius: "12px",
                border: "1.5px solid #2d1b69",
                color: "#2d1b69",
                fontWeight: 700,
                textDecoration: "none",
                fontSize: "0.9rem",
              }}
            >
              Call (01604) 713297
            </a>
          </div>
        </div>

        {/* Card 2: NHS Repeat Prescriptions & EPS Nomination */}
        <div
          style={{
            background: "linear-gradient(135deg, #2d1b69 0%, #4b2d71 100%)",
            borderRadius: "24px",
            padding: "36px",
            color: "#ffffff",
            boxShadow: "0 20px 45px rgba(45, 27, 105, 0.16)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: "20px",
          }}
        >
          <div>
            <span
              style={{
                display: "inline-block",
                fontSize: "0.75rem",
                fontWeight: 800,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "#5eead4",
                marginBottom: "10px",
              }}
            >
              NHS Electronic Prescription Service (EPS)
            </span>
            <h2
              style={{
                fontSize: "clamp(1.6rem, 2.5vw, 2.1rem)",
                fontWeight: 900,
                color: "#ffffff",
                margin: "0 0 12px 0",
                lineHeight: 1.2,
              }}
            >
              NHS Repeat Prescriptions &amp; Nomination
            </h2>
            <p
              style={{
                fontSize: "1rem",
                lineHeight: 1.65,
                color: "rgba(255,255,255,0.88)",
                margin: "0 0 16px 0",
              }}
            >
              Nominate <strong>West Chemist (Northampton, NN2 7HG)</strong> as
              your regular NHS pharmacy via your GP surgery or the NHS App so
              your prescriptions come straight to us for prompt dispensing and
              pharmacist support.
            </p>
            <ul
              style={{
                margin: 0,
                paddingLeft: "18px",
                color: "rgba(255,255,255,0.92)",
                fontSize: "0.92rem",
                lineHeight: 1.75,
              }}
            >
              <li>Electronic NHS prescription receiving (EPS)</li>
              <li>Medication advice &amp; New Medicine Service support</li>
              <li>Convenient Northampton collection at Kingsley Park Terrace</li>
            </ul>
          </div>

          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
            <Link
              href="/book-appointment?service=Prescription%20Dispensing%20Service"
              style={{
                padding: "12px 22px",
                borderRadius: "12px",
                background: "#008473",
                color: "#ffffff",
                fontWeight: 700,
                textDecoration: "none",
                fontSize: "0.9rem",
              }}
            >
              Request Medication Review
            </Link>
            <Link
              href="/contact"
              style={{
                padding: "12px 22px",
                borderRadius: "12px",
                border: "1.5px solid rgba(255,255,255,0.45)",
                color: "#ffffff",
                fontWeight: 700,
                textDecoration: "none",
                fontSize: "0.9rem",
              }}
            >
              Contact Pharmacy Team
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

