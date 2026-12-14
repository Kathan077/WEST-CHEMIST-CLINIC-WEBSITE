import React from "react";
import LegalDocumentPage from "@/components/legal/LegalDocumentPage";

export const metadata = {
  title: "Privacy Policy - West Chemist Northampton",
  description:
    "UK GDPR Privacy Policy and Data Protection Notice for West Chemist (Kalki Health Ltd), Northampton.",
};

const FALLBACK_PRIVACY_SECTIONS = [
  {
    num: "1",
    title: "Who We Are & Data Controller",
    content: `West Chemist (operated by Kalki Health Ltd) is a GPhC-registered community pharmacy at 4 Kingsley Park Terrace, Northampton, NN2 7HG (GPhC Reg No: 1035465). Superintendent Pharmacist: Viren Bhatia. Contact: kalkihealthltd@gmail.com | (01604) 713297.`,
  },
  {
    num: "2",
    title: "Information We Collect & Lawful Bases",
    content: `We process personal and health-related data strictly for scheduling and delivering safe pharmacy care:
• Contact & Booking Data (Name, UK phone number, requested service, preferred date and time, and Terms/Privacy acceptance timestamp & version): Processed under UK GDPR Article 6(1)(b) (steps prior to entering a healthcare service), Article 6(1)(e)/(c) (NHS statutory obligations), and Article 6(1)(f) (legitimate interests in managing appointments).
• Special Category Health Data (clinical consultation details & service needs): Processed under UK GDPR Article 9(2)(h) (provision of health care or treatment by a registered health professional subject to professional confidentiality).
• Identity Verification: We do not collect or store passport or driving licence uploads through this website. Where photo ID is required for a clinical service, verification takes place in person at the pharmacy counter.
• Technical & Cookie Data: Strictly necessary session storage/cookies used for booking navigation. Optional analytics or preference cookies are only set with your explicit consent.`,
  },
  {
    num: "3",
    title: "How Your Appointment Request is Processed",
    content: `• Provisional Request: Online submissions register a provisional appointment request.
• Pharmacy Team Review: Bookings are reviewed by our pharmacy team or Superintendent Pharmacist before confirmation.
• Confirmation & Tracking: Confirmation is sent only after approval, and you can check your live request status via Track Booking.`,
  },
  {
    num: "4",
    title: "Third-Party Data Processors & Security",
    content: `We use secure, reputable infrastructure providers to host our website, database, and appointment notifications (encrypted via HTTPS/TLS in transit and access-controlled at rest). We never sell your personal data or share it with third parties for marketing. Where clinically appropriate and with appropriate safeguards, relevant treatment information may be shared with your NHS GP or NHS bodies.`,
  },
  {
    num: "5",
    title: "Data Retention",
    content: `• Appointment booking logs are retained only for as long as necessary to administer your visit and meet regulatory audit requirements.
• Clinical and NHS pharmacy records are retained in accordance with the NHS Records Management Code of Practice (typically 8 years for adult records, or until age 25/26 for children).`,
  },
  {
    num: "6",
    title: "Your UK GDPR Rights & Right to Complain to the ICO",
    content: `Under UK GDPR, you have the right to request access to your personal data, rectification of inaccurate data, erasure (where applicable), restriction of processing, data portability, and to object to processing. To exercise your rights, contact kalkihealthltd@gmail.com or (01604) 713297.
If you are unhappy with how we handle your data, you have the right to complain to the UK Information Commissioner's Office (ICO): https://ico.org.uk/make-a-complaint/ | Telephone: 0303 123 1113.`,
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalDocumentPage
      contentKey="privacy_policy"
      fallbackTitle="Privacy Policy & Data Protection Notice"
      fallbackSections={FALLBACK_PRIVACY_SECTIONS}
    />
  );
}
