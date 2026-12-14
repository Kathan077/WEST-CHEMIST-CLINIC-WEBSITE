import React from "react";
import LegalDocumentPage from "@/components/legal/LegalDocumentPage";
import ComplaintsForm from "@/components/complaints/ComplaintsForm";

export const metadata = {
  title: "Complaints Procedure - West Chemist Northampton",
  description:
    "How to raise a complaint, comment, or feedback with West Chemist Northampton, including NHS ICB, PHSO, GPhC, and ICO escalation routes.",
};

const FALLBACK_COMPLAINTS_SECTIONS = [
  {
    num: "1",
    title: "Our commitment to you",
    content: `At West Chemist, we are committed to safe, effective, professional and patient-centred healthcare. We welcome feedback, comments, suggestions and complaints to help improve our services. If you are unhappy with any aspect of your care or service, please let us know so we can investigate and address your concerns.`,
  },
  {
    num: "2",
    title: "How to make a complaint",
    content: `You can complain in person, by telephone, by email, in writing, or via our secure feedback form below.
Address your complaint to: Complaints Manager, West Chemist, 4 Kingsley Park Terrace, Northampton, NN2 7HG.
Telephone: (01604) 713297 | Email: kalkihealthltd@gmail.com.
You may also ask to speak privately with the pharmacy manager or Responsible Pharmacist.`,
  },
  {
    num: "3",
    title: "Information to provide",
    content: `• Full name and contact details.
• Date of incident or appointment and service concerned.
• Description of the complaint and desired outcome.
• If complaining on behalf of another person, we may require consent or evidence of authority where appropriate.`,
  },
  {
    num: "4",
    title: "How we handle complaints",
    content: `• Treat complaints seriously, fairly and confidentially.
• Acknowledge within three working days.
• Offer to discuss investigation arrangements and expected response timescale.
• Carry out an appropriate investigation and communicate significant delays.
• Provide a written response explaining findings and appropriate actions.
• Use feedback to improve quality and safety.
• Making a complaint will not adversely affect access to our healthcare services.`,
  },
  {
    num: "5",
    title: "Time limits for NHS complaints",
    content: `NHS complaints should normally be made within 12 months of the incident or becoming aware of it. Exceptions may be considered where there is a reasonable explanation for delay and a fair investigation remains possible.`,
  },
  {
    num: "6",
    title: "Complaints about NHS services",
    content: `For NHS-funded pharmacy services, you may complain directly to West Chemist or to the relevant NHS Integrated Care Board (ICB), where it is the commissioner of the service. You should not submit the same complaint to both organisations simultaneously.
Find your local ICB through NHS England: https://www.england.nhs.uk/contact-us/about-nhs-services/contact-your-local-integrated-care-board-icb/`,
  },
  {
    num: "7",
    title: "If you remain dissatisfied with an NHS complaint",
    content: `After completing the local NHS complaints process, you may contact the Parliamentary and Health Service Ombudsman (PHSO):
Website: https://www.ombudsman.org.uk/ | Telephone: 0345 015 4033.`,
  },
  {
    num: "8",
    title: "Complaints about private healthcare services",
    content: `For private consultations, treatments or other privately funded services, contact our Complaints Manager first. If dissatisfied following the initial response, you may request further review by the pharmacy owner (Kalki Health Ltd) or superintendent pharmacist (Viren Bhatia). Where an independent complaints or dispute resolution scheme applies, we will provide details.`,
  },
  {
    num: "9",
    title: "Raising concerns with the GPhC",
    content: `For serious concerns about patient safety, professional conduct or fitness to practise of a pharmacist or pharmacy technician, contact the General Pharmaceutical Council (GPhC):
Website: https://www.pharmacyregulation.org/ | Telephone: 020 3713 8000.
Note: The GPhC regulates pharmacies and pharmacy professionals; it does not normally resolve routine customer service complaints or award refunds or compensation.`,
  },
  {
    num: "10",
    title: "Data protection complaints",
    content: `If your complaint concerns personal information, contact us using the details in our Privacy Policy (/privacy). You also have the right to raise concerns with the Information Commissioner's Office (ICO):
Website: https://ico.org.uk/ | Telephone: 0303 123 1113.`,
  },
  {
    num: "11",
    title: "Confidentiality",
    content: `Complaints will be handled confidentially and in accordance with applicable data protection legislation. We will only share information where necessary to investigate your complaint or where legally required. Thank you for helping us improve our services.`,
  },
];

export default function ComplaintsProcedurePage() {
  return (
    <LegalDocumentPage
      contentKey="complaints_procedure"
      fallbackTitle="Complaints, Comments and Feedback Procedure"
      fallbackSections={FALLBACK_COMPLAINTS_SECTIONS}
    >
      <div
        style={{
          marginTop: "24px",
          padding: "16px 20px",
          borderRadius: "12px",
          background: "#f8fafc",
          border: "1px solid #e2e8f0",
          display: "flex",
          flexWrap: "wrap",
          gap: "12px",
          alignItems: "center",
        }}
      >
        <strong style={{ color: "#113c34", fontSize: "0.9rem" }}>Official Escalation Links:</strong>
        <a
          href="https://www.england.nhs.uk/contact-us/about-nhs-services/contact-your-local-integrated-care-board-icb/"
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: "#008473", fontWeight: 700, fontSize: "0.86rem" }}
        >
          Find Local NHS ICB ↗
        </a>
        <a
          href="https://www.ombudsman.org.uk/"
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: "#008473", fontWeight: 700, fontSize: "0.86rem" }}
        >
          NHS Ombudsman (PHSO) ↗
        </a>
        <a
          href="https://www.pharmacyregulation.org/"
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: "#008473", fontWeight: 700, fontSize: "0.86rem" }}
        >
          GPhC ↗
        </a>
        <a
          href="https://ico.org.uk/"
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: "#008473", fontWeight: 700, fontSize: "0.86rem" }}
        >
          ICO ↗
        </a>
      </div>

      <ComplaintsForm />
    </LegalDocumentPage>
  );
}

