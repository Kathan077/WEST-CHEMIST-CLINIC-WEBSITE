"use client";

import React, { useState } from "react";
import Link from "next/link";
import { API_URL } from "@/config";

const BRANCH_OPTIONS = [
  "West Chemist — Northampton Pharmacy (4 Kingsley Park Terrace, NN2 7HG)"
];

export default function ComplaintsForm() {
  const [form, setForm] = useState({
    fullName: "",
    contactEmail: "",
    telephone: "",
    branch: BRANCH_OPTIONS[0],
    feedbackType: "complaint",
    service: "NHS",
    incidentDate: "",
    details: "",
    desiredOutcome: "",
    privacyAcknowledged: false,
  });

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [submittedRef, setSubmittedRef] = useState("");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    if (!form.fullName.trim() || !form.details.trim()) {
      setErrorMsg("Please enter your full name and details of your feedback or complaint.");
      return;
    }

    if (!form.privacyAcknowledged) {
      setErrorMsg("Please tick the Privacy Policy acknowledgement before submitting.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch(`${API_URL}/api/complaints`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const json = await res.json();
      if (res.ok && json.success && json.data?.referenceNumber) {
        setSubmittedRef(json.data.referenceNumber);
      } else {
        setErrorMsg(json.message || "Unable to submit feedback. Please call (01604) 713297.");
      }
    } catch {
      setErrorMsg("Network error submitting feedback. Please telephone (01604) 713297 or email kalkihealthltd@gmail.com.");
    } finally {
      setSubmitting(false);
    }
  };

  const inputStyle = {
    width: "100%",
    padding: "11px 14px",
    borderRadius: "10px",
    border: "1.5px solid #cbd5e1",
    fontSize: "0.94rem",
    background: "#ffffff",
    color: "#0f172a",
    boxSizing: "border-box",
  };

  const labelStyle = {
    display: "block",
    fontWeight: 700,
    fontSize: "0.86rem",
    color: "#1e293b",
    marginBottom: "6px",
  };

  if (submittedRef) {
    return (
      <div
        style={{
          marginTop: "36px",
          padding: "28px",
          borderRadius: "14px",
          background: "#f0fdfa",
          border: "1.5px solid #5eead4",
        }}
      >
        <h3 style={{ margin: "0 0 10px 0", color: "#0f766e", fontSize: "1.25rem", fontWeight: 800 }}>
          Feedback Received Confidentially
        </h3>
        <p style={{ margin: "0 0 12px 0", color: "#134e4a", lineHeight: 1.6 }}>
          Thank you for getting in touch. Your submission has been securely logged for review by our pharmacy team.
        </p>
        <div
          style={{
            display: "inline-block",
            padding: "10px 16px",
            borderRadius: "10px",
            background: "#ffffff",
            border: "1px solid #99f6e4",
            fontWeight: 800,
            color: "#115e59",
            marginBottom: "12px",
          }}
        >
          Reference Number: {submittedRef}
        </div>
        <p style={{ margin: 0, fontSize: "0.86rem", color: "#475569" }}>
          Please quote this reference number if you contact us on (01604) 713297. Complaints are acknowledged within 3 working days.
        </p>
      </div>
    );
  }

  return (
    <section
      aria-label="Confidential Feedback and Complaints Form"
      style={{
        marginTop: "40px",
        paddingTop: "32px",
        borderTop: "2px solid #e2e8f0",
      }}
    >
      <h2 style={{ fontSize: "1.45rem", fontWeight: 800, color: "#113c34", margin: "0 0 8px 0" }}>
        Submit Confidential Feedback or a Complaint
      </h2>
      <p
        style={{
          margin: "0 0 22px 0",
          padding: "12px 16px",
          borderRadius: "10px",
          background: "#fef3c7",
          border: "1px solid #fde68a",
          color: "#78350f",
          fontSize: "0.88rem",
          fontWeight: 600,
        }}
      >
        Complaints will be handled confidentially. This form is not intended for medical emergencies — in an emergency call 999 or NHS 111.
      </p>

      {errorMsg && (
        <div
          role="alert"
          style={{
            marginBottom: "18px",
            padding: "12px 16px",
            borderRadius: "10px",
            background: "#fef2f2",
            border: "1px solid #fecaca",
            color: "#991b1b",
            fontSize: "0.9rem",
            fontWeight: 700,
          }}
        >
          {errorMsg}
        </div>
      )}

      <form onSubmit={handleSubmit} style={{ display: "grid", gap: "18px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "16px" }}>
          <div>
            <label htmlFor="cmp_fullName" style={labelStyle}>
              Full Name <span style={{ color: "#dc2626" }}>*</span>
            </label>
            <input
              id="cmp_fullName"
              name="fullName"
              type="text"
              required
              value={form.fullName}
              onChange={handleChange}
              placeholder="Your full name"
              style={inputStyle}
            />
          </div>

          <div>
            <label htmlFor="cmp_contactEmail" style={labelStyle}>
              Email or Preferred Contact Method
            </label>
            <input
              id="cmp_contactEmail"
              name="contactEmail"
              type="text"
              value={form.contactEmail}
              onChange={handleChange}
              placeholder="e.g. name@example.co.uk"
              style={inputStyle}
            />
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "16px" }}>
          <div>
            <label htmlFor="cmp_telephone" style={labelStyle}>
              Telephone
            </label>
            <input
              id="cmp_telephone"
              name="telephone"
              type="tel"
              value={form.telephone}
              onChange={handleChange}
              placeholder="e.g. 07123 456789"
              style={inputStyle}
            />
          </div>

          <div>
            <label htmlFor="cmp_branch" style={labelStyle}>
              Pharmacy Branch
            </label>
            <select
              id="cmp_branch"
              name="branch"
              value={form.branch}
              onChange={handleChange}
              style={inputStyle}
            >
              {BRANCH_OPTIONS.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "16px" }}>
          <div>
            <label htmlFor="cmp_feedbackType" style={labelStyle}>
              Feedback Type
            </label>
            <select
              id="cmp_feedbackType"
              name="feedbackType"
              value={form.feedbackType}
              onChange={handleChange}
              style={inputStyle}
            >
              <option value="complaint">Complaint</option>
              <option value="general_feedback">General Feedback</option>
              <option value="compliment">Compliment</option>
            </select>
          </div>

          <div>
            <label htmlFor="cmp_service" style={labelStyle}>
              Service Concerned
            </label>
            <select
              id="cmp_service"
              name="service"
              value={form.service}
              onChange={handleChange}
              style={inputStyle}
            >
              <option value="NHS">NHS Service</option>
              <option value="private_clinic">Private Clinic</option>
              <option value="prescription">Prescription Service</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div>
            <label htmlFor="cmp_incidentDate" style={labelStyle}>
              Date of Incident / Appointment
            </label>
            <input
              id="cmp_incidentDate"
              name="incidentDate"
              type="date"
              value={form.incidentDate}
              onChange={handleChange}
              style={inputStyle}
            />
          </div>
        </div>

        <div>
          <label htmlFor="cmp_details" style={labelStyle}>
            Details <span style={{ color: "#dc2626" }}>*</span>
          </label>
          <textarea
            id="cmp_details"
            name="details"
            required
            rows={4}
            value={form.details}
            onChange={handleChange}
            placeholder="Please describe what happened or the feedback you would like to share..."
            style={{ ...inputStyle, resize: "vertical" }}
          />
        </div>

        <div>
          <label htmlFor="cmp_desiredOutcome" style={labelStyle}>
            Desired Outcome (optional)
          </label>
          <textarea
            id="cmp_desiredOutcome"
            name="desiredOutcome"
            rows={2}
            value={form.desiredOutcome}
            onChange={handleChange}
            placeholder="How would you like us to resolve or respond to your feedback?"
            style={{ ...inputStyle, resize: "vertical" }}
          />
        </div>

        <label
          style={{
            display: "flex",
            alignItems: "flex-start",
            gap: "10px",
            padding: "12px 14px",
            borderRadius: "10px",
            background: "#f8fafc",
            border: "1px solid #cbd5e1",
            cursor: "pointer",
            fontSize: "0.86rem",
            lineHeight: 1.5,
            color: "#334155",
          }}
        >
          <input
            type="checkbox"
            name="privacyAcknowledged"
            checked={form.privacyAcknowledged}
            onChange={handleChange}
            style={{ marginTop: "3px", width: "17px", height: "17px", accentColor: "#206b5e", cursor: "pointer", flexShrink: 0 }}
          />
          <span>
            I acknowledge that my details will be processed confidentially in accordance with the{" "}
            <Link href="/privacy" target="_blank" rel="noopener noreferrer" style={{ color: "#206b5e", fontWeight: 700, textDecoration: "underline" }}>
              Privacy Policy
            </Link>{" "}
            to investigate and respond to my feedback.
          </span>
        </label>

        <div>
          <button
            type="submit"
            disabled={submitting}
            style={{
              padding: "13px 28px",
              borderRadius: "12px",
              border: "none",
              background: "linear-gradient(135deg, #2d1b69, #008473)",
              color: "#ffffff",
              fontWeight: 700,
              fontSize: "0.95rem",
              cursor: submitting ? "wait" : "pointer",
              opacity: submitting ? 0.7 : 1,
            }}
          >
            {submitting ? "Submitting securely..." : "Submit feedback"}
          </button>
        </div>
      </form>
    </section>
  );
}

