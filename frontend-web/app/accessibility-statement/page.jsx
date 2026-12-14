import React from "react";
import LegalDocumentPage from "@/components/legal/LegalDocumentPage";

export const metadata = {
  title: "Accessibility Statement - West Chemist Northampton",
  description:
    "Accessibility commitment and support contacts for West Chemist Northampton (4 Kingsley Park Terrace, NN2 7HG).",
};

const FALLBACK_ACCESSIBILITY_SECTIONS = [
  {
    num: "1",
    title: "Our Commitment",
    content: `West Chemist (Kalki Health Ltd) is committed to making our website accessible to everyone in our Northampton community, including people with visual, hearing, motor, or cognitive disabilities.`,
  },
  {
    num: "2",
    title: "Accessibility Standards & Features",
    content: `We aim to conform to the Web Content Accessibility Guidelines (WCAG) 2.1 Level AA. Our website supports:
• Responsive layouts for mobile phones, tablets, and desktop screens.
• Keyboard navigation across forms, buttons, menus, and legal pages.
• Clear heading hierarchy, readable font contrast, and descriptive labels for form fields.`,
  },
  {
    num: "3",
    title: "Alternative Access & Assistance",
    content: `If you experience any difficulty using our online appointment request form or reading any page on this website, our pharmacy team will gladly assist you over the telephone or in person:
• Telephone: (01604) 713297
• Email: kalkihealthltd@gmail.com
• Visit in person: 4 Kingsley Park Terrace, Northampton, NN2 7HG`,
  },
  {
    num: "4",
    title: "Feedback",
    content: `We welcome feedback to help improve website accessibility. Please report any issues to kalkihealthltd@gmail.com.`,
  },
];

export default function AccessibilityStatementPage() {
  return (
    <LegalDocumentPage
      contentKey="accessibility_statement"
      fallbackTitle="Accessibility Statement"
      fallbackSections={FALLBACK_ACCESSIBILITY_SECTIONS}
    />
  );
}

