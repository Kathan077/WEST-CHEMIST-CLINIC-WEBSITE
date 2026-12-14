"use client";

import React, { useState, useEffect } from "react";
import { API_URL } from "@/config";
import "../../app/legal.css";

/**
 * Shared renderer for legal & regulatory pages (Terms, Privacy, Complaints,
 * Pharmacy Registration, Cookie Policy, Accessibility Statement).
 */
export default function LegalDocumentPage({
  contentKey,
  fallbackTitle,
  fallbackSections,
  fallbackUpdated = "14 December 2026",
  children,
}) {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch(`${API_URL}/api/contents/${contentKey}`)
      .then((res) => res.json())
      .then((resJson) => {
        if (resJson.success && resJson.data) {
          setData(resJson.data);
        }
      })
      .catch((err) => console.error(`Error fetching ${contentKey}:`, err));
  }, [contentKey]);

  const parseRawContent = (rawText) => {
    if (!rawText) return fallbackSections;
    const lines = rawText.split("\n");
    const sections = [];
    let currentSec = null;

    lines.forEach((line) => {
      const match = line.match(/^(\d+)\.\s+(.*)$/);
      if (match) {
        if (currentSec) sections.push(currentSec);
        currentSec = {
          num: match[1],
          title: match[2].trim(),
          content: "",
        };
      } else if (currentSec) {
        currentSec.content += (currentSec.content ? "\n" : "") + line;
      }
    });
    if (currentSec) sections.push(currentSec);

    return sections.length > 0 ? sections : fallbackSections;
  };

  const sectionsToRender = data?.content
    ? parseRawContent(data.content)
    : fallbackSections;

  const lastUpdated = data?.updatedAt
    ? new Date(data.updatedAt).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : fallbackUpdated;

  return (
    <div className="legal_simple_wrap">
      <article className="legal_simple_container">
        <header className="legal_simple_header">
          <h1 className="legal_simple_title">
            {data?.title || fallbackTitle}
          </h1>
          <div className="legal_simple_meta">
            <span>Last updated: {lastUpdated}</span>
            <span className="dot">•</span>
            <span className="highlight">West Chemist (Kalki Health Ltd)</span>
            <span className="dot">•</span>
            <span>GPhC Reg No: 1035465</span>
            <span className="dot">•</span>
            <span>Northampton, UK</span>
          </div>
        </header>

        <div className="legal_simple_body">
          {sectionsToRender.map((sec, idx) => (
            <section key={idx} className="legal_simple_section">
              <h2>
                {sec.num}. {sec.title}
              </h2>
              <p>{sec.content}</p>
            </section>
          ))}
        </div>

        {children}
      </article>
    </div>
  );
}

