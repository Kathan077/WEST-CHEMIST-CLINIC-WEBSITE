import React from "react";
import LegalDocumentPage from "@/components/legal/LegalDocumentPage";

export const metadata = {
  title: "Terms and Conditions - West Chemist Northampton",
  description:
    "Website and service Terms and Conditions for West Chemist (Kalki Health Ltd), 4 Kingsley Park Terrace, Northampton, NN2 7HG.",
};

const FALLBACK_TERMS_SECTIONS = [
  {
    num: "1",
    title: "About us",
    content: `West Chemist is operated by Kalki Health Ltd (Company registration number: [Company number — confirm with owner]).
Registered pharmacy address: 4 Kingsley Park Terrace, Northampton, NN2 7HG.
GPhC pharmacy registration number: 1035465.
Superintendent pharmacist: Viren Bhatia.
Email: kalkihealthltd@gmail.com | Telephone: (01604) 713297.`,
  },
  {
    num: "2",
    title: "Our services",
    content: `West Chemist provides NHS pharmacy services and private healthcare services, subject to patient eligibility, clinical suitability and availability. All clinical services are provided by appropriately qualified healthcare professionals acting within their professional scope of practice.`,
  },
  {
    num: "3",
    title: "Appointment bookings",
    content: `Appointments can be requested through our online booking system. Where appointments require approval, your booking is not confirmed until you receive confirmation from West Chemist. Patients must provide accurate and up-to-date information when booking.`,
  },
  {
    num: "4",
    title: "Clinical assessment and prescribing",
    content: `Booking an appointment does not guarantee that a particular treatment or medicine will be prescribed or supplied. All treatment decisions are subject to an appropriate clinical assessment by a qualified healthcare professional. Where treatment is unsuitable, we may recommend alternative treatment or referral.`,
  },
  {
    num: "5",
    title: "Patient responsibilities",
    content: `Patients must provide accurate information regarding medical history, current medication, allergies and other relevant health conditions. Proof of identity may be required in person at the pharmacy where necessary for safe and lawful provision of a particular service.`,
  },
  {
    num: "6",
    title: "Fees and payments",
    content: `Eligible NHS services are provided in accordance with NHS arrangements. Statutory NHS prescription charges may apply unless the patient is exempt. Private service fees will be communicated before the patient commits to the service. Additional consultation, medication, laboratory or treatment costs will be explained before they are incurred.`,
  },
  {
    num: "7",
    title: "Cancellations and refunds",
    content: `Patients wishing to cancel or reschedule should contact the pharmacy as soon as possible on (01604) 713297. Our standard cancellation notice period is 24 hours. Applicable cancellation fees, deposits and refund conditions (if any) will be clearly communicated before booking. Nothing in these terms affects your statutory consumer rights.`,
  },
  {
    num: "8",
    title: "Prescription medicines",
    content: `Prescription-only medicines will only be supplied where a valid prescription has been issued and supply is considered clinically appropriate and lawful.`,
  },
  {
    num: "9",
    title: "Medical emergencies",
    content: `Our website and booking service are not intended for medical emergencies. For life-threatening emergencies, call 999. For urgent medical advice, contact NHS 111.`,
  },
  {
    num: "10",
    title: "Privacy and confidentiality",
    content: `Personal and medical information is handled in accordance with applicable data protection legislation, including UK GDPR and the Data Protection Act 2018. Refer to our Privacy Policy (/privacy) for details of how we collect, use, store and protect personal information.`,
  },
  {
    num: "11",
    title: "Complaints",
    content: `We are committed to safe, professional and high-quality healthcare. If dissatisfied with any aspect of our service, refer to our Complaints Procedure (/complaints-procedure) or contact the pharmacy directly.`,
  },
  {
    num: "12",
    title: "Liability",
    content: `Nothing in these terms excludes or restricts liability where unlawful, including liability for death or personal injury caused by negligence, fraud or breach of applicable statutory rights.`,
  },
  {
    num: "13",
    title: "Governing law",
    content: `These terms are governed by the laws of England and Wales, without affecting mandatory consumer protections or jurisdiction rights that apply to you.`,
  },
  {
    num: "14",
    title: "Contact us",
    content: `West Chemist, 4 Kingsley Park Terrace, Northampton, NN2 7HG | Telephone: (01604) 713297 | Email: kalkihealthltd@gmail.com.`,
  },
];

export default function TermsAndConditionsPage() {
  return (
    <LegalDocumentPage
      contentKey="terms_and_conditions"
      fallbackTitle="Website and Service Terms and Conditions"
      fallbackSections={FALLBACK_TERMS_SECTIONS}
    />
  );
}

