/**
 * Official Legal & Regulatory Documents for West Chemist Pharmacy (Kalki Health Ltd)
 * Registered Pharmacy Premises: 4 Kingsley Park Terrace, Northampton, NN2 7HG
 * GPhC Registration Number: 1035465 | Superintendent Pharmacist: Viren Bhatia
 *
 * NOTE: Fields marked [Pending owner confirmation] should be confirmed/updated by the
 * pharmacy owner or Superintendent Pharmacist before public launch.
 */

const PHARMACY_META = {
  companyName: 'Kalki Health Ltd',
  tradingName: 'West Chemist',
  companyNumber: '[Company number — confirm with owner]',
  registeredOffice: '4 Kingsley Park Terrace, Northampton, NN2 7HG',
  pharmacyAddress: '4 Kingsley Park Terrace, Northampton, NN2 7HG',
  gphcNumber: '1035465',
  superintendentName: 'Viren Bhatia',
  superintendentGphc: '[Superintendent GPhC number — confirm with owner]',
  telephone: '(01604) 713297',
  email: 'kalkihealthltd@gmail.com',
  complaintsEmail: 'kalkihealthltd@gmail.com',
  cancellationNotice: '24 hours',
  termsVersion: 'v1.0-2026-12',
  effectiveDate: '2026-12-14'
};

const PRIVACY_POLICY = {
  key: 'privacy_policy',
  title: 'Privacy Policy & Data Protection Notice',
  section: 'legal',
  content: `WEST CHEMIST PHARMACY — PRIVACY POLICY
Effective Date: 1 January 2026 | Last Updated: 14 December 2026
Registered Pharmacy Premises: 4 Kingsley Park Terrace, Northampton, NN2 7HG
GPhC Registration Number: 1035465 | Superintendent Pharmacist: Viren Bhatia
Data Controller: Kalki Health Ltd (trading as West Chemist)

1. Who We Are & Data Controller
West Chemist (operated by Kalki Health Ltd) is a GPhC-registered community pharmacy at 4 Kingsley Park Terrace, Northampton, NN2 7HG (GPhC Reg No: 1035465). Superintendent Pharmacist: Viren Bhatia. Contact: kalkihealthltd@gmail.com | (01604) 713297.

2. Information We Collect & Lawful Bases
We process personal and health-related data strictly for scheduling and delivering safe pharmacy care:
• Contact & Booking Data (Name, UK phone number, requested service, preferred date and time, and Terms/Privacy acceptance timestamp & version): Processed under UK GDPR Article 6(1)(b) (steps prior to entering a healthcare service), Article 6(1)(e)/(c) (NHS statutory obligations), and Article 6(1)(f) (legitimate interests in managing appointments).
• Special Category Health Data (clinical consultation details & service needs): Processed under UK GDPR Article 9(2)(h) (provision of health care or treatment by a registered health professional subject to professional confidentiality).
• Identity Verification: We do not collect or store passport or driving licence uploads through this website. Where photo ID is required for a clinical service, verification takes place in person at the pharmacy counter.
• Technical & Cookie Data: Strictly necessary session storage/cookies used for booking navigation. Optional analytics or preference cookies are only set with your explicit consent.

3. How Your Appointment Request is Processed
• Provisional Request: Online submissions register a provisional appointment request.
• Pharmacy Team Review: Bookings are reviewed by our pharmacy team or Superintendent Pharmacist before confirmation.
• Confirmation & Tracking: Confirmation is sent only after approval, and you can check your live request status via Track Booking.

4. Third-Party Data Processors & Security
We use secure, reputable infrastructure providers to host our website, database, and appointment notifications (encrypted via HTTPS/TLS in transit and access-controlled at rest). We never sell your personal data or share it with third parties for marketing. Where clinically appropriate and with appropriate safeguards, relevant treatment information may be shared with your NHS GP or NHS bodies.

5. Data Retention
• Appointment booking logs are retained only for as long as necessary to administer your visit and meet regulatory audit requirements.
• Clinical and NHS pharmacy records are retained in accordance with the NHS Records Management Code of Practice (typically 8 years for adult records, or until age 25/26 for children).

6. Your UK GDPR Rights & Right to Complain to the ICO
Under UK GDPR, you have the right to request access to your personal data, rectification of inaccurate data, erasure (where applicable), restriction of processing, data portability, and to object to processing. To exercise your rights, contact kalkihealthltd@gmail.com or (01604) 713297.
If you are unhappy with how we handle your data, you have the right to complain to the UK Information Commissioner's Office (ICO): https://ico.org.uk/make-a-complaint/ | Telephone: 0303 123 1113.`,
  metadata: {
    gphc_reg: PHARMACY_META.gphcNumber,
    superintendent: PHARMACY_META.superintendentName,
    effective_date: PHARMACY_META.effectiveDate,
    company: PHARMACY_META.companyName,
    terms_version: PHARMACY_META.termsVersion
  }
};

const TERMS_OF_SERVICE = {
  key: 'terms_and_conditions',
  title: 'Website and Service Terms and Conditions',
  section: 'legal',
  content: `WEST CHEMIST — WEBSITE AND SERVICE TERMS AND CONDITIONS
Last updated: 14 December 2026 | Version: ${PHARMACY_META.termsVersion}

1. About us
West Chemist is operated by ${PHARMACY_META.companyName} (Company registration number: ${PHARMACY_META.companyNumber}).
Registered pharmacy address: ${PHARMACY_META.pharmacyAddress}.
GPhC pharmacy registration number: ${PHARMACY_META.gphcNumber}.
Superintendent pharmacist: ${PHARMACY_META.superintendentName} (GPhC pharmacist registration: ${PHARMACY_META.superintendentGphc}).
Email: ${PHARMACY_META.email} | Telephone: ${PHARMACY_META.telephone}.

2. Our services
West Chemist provides NHS pharmacy services and private healthcare services, subject to patient eligibility, clinical suitability and availability. All clinical services are provided by appropriately qualified healthcare professionals acting within their professional scope of practice.

3. Appointment bookings
Appointments can be requested through our online booking system. Where appointments require approval, your booking is not confirmed until you receive confirmation from West Chemist. Patients must provide accurate and up-to-date information when booking.

4. Clinical assessment and prescribing
Booking an appointment does not guarantee that a particular treatment or medicine will be prescribed or supplied. All treatment decisions are subject to an appropriate clinical assessment by a qualified healthcare professional. Where treatment is unsuitable, we may recommend alternative treatment or referral.

5. Patient responsibilities
Patients must provide accurate information regarding medical history, current medication, allergies and other relevant health conditions. Proof of identity may be required in person at the pharmacy where necessary for safe and lawful provision of a particular service.

6. Fees and payments
Eligible NHS services are provided in accordance with NHS arrangements. Statutory NHS prescription charges may apply unless the patient is exempt. Private service fees will be communicated before the patient commits to the service. Additional consultation, medication, laboratory or treatment costs will be explained before they are incurred.

7. Cancellations and refunds
Patients wishing to cancel or reschedule should contact the pharmacy as soon as possible on ${PHARMACY_META.telephone}. Our standard cancellation notice period is ${PHARMACY_META.cancellationNotice}. Applicable cancellation fees, deposits and refund conditions (if any) will be clearly communicated before booking. Nothing in these terms affects your statutory consumer rights.

8. Prescription medicines
Prescription-only medicines will only be supplied where a valid prescription has been issued and supply is considered clinically appropriate and lawful.

9. Medical emergencies
Our website and booking service are not intended for medical emergencies. For life-threatening emergencies, call 999. For urgent medical advice, contact NHS 111.

10. Privacy and confidentiality
Personal and medical information is handled in accordance with applicable data protection legislation, including UK GDPR and the Data Protection Act 2018. Refer to our Privacy Policy (/privacy) for details of how we collect, use, store and protect personal information.

11. Complaints
We are committed to safe, professional and high-quality healthcare. If dissatisfied with any aspect of our service, refer to our Complaints Procedure (/complaints-procedure) or contact the pharmacy directly.

12. Liability
Nothing in these terms excludes or restricts liability where unlawful, including liability for death or personal injury caused by negligence, fraud or breach of applicable statutory rights.

13. Governing law
These terms are governed by the laws of England and Wales, without affecting mandatory consumer protections or jurisdiction rights that apply to you.

14. Contact us
West Chemist, ${PHARMACY_META.pharmacyAddress} | Telephone: ${PHARMACY_META.telephone} | Email: ${PHARMACY_META.email}.`,
  metadata: {
    gphc_reg: PHARMACY_META.gphcNumber,
    superintendent: PHARMACY_META.superintendentName,
    effective_date: PHARMACY_META.effectiveDate,
    company: PHARMACY_META.companyName,
    terms_version: PHARMACY_META.termsVersion
  }
};

const COMPLAINTS_PROCEDURE = {
  key: 'complaints_procedure',
  title: 'Complaints, Comments and Feedback Procedure',
  section: 'legal',
  content: `WEST CHEMIST — COMPLAINTS, COMMENTS AND FEEDBACK
Last updated: 14 December 2026

1. Our commitment to you
At West Chemist, we are committed to safe, effective, professional and patient-centred healthcare. We welcome feedback, comments, suggestions and complaints to help improve our services. If you are unhappy with any aspect of your care or service, please let us know so we can investigate and address your concerns.

2. How to make a complaint
You can complain in person, by telephone, by email, in writing, or via our secure feedback form below.
Address your complaint to: Complaints Manager, West Chemist, ${PHARMACY_META.pharmacyAddress}.
Telephone: ${PHARMACY_META.telephone} | Email: ${PHARMACY_META.complaintsEmail}.
You may also ask to speak privately with the pharmacy manager or Responsible Pharmacist.

3. Information to provide
• Full name and contact details.
• Date of incident or appointment and service concerned.
• Description of the complaint and desired outcome.
• If complaining on behalf of another person, we may require consent or evidence of authority where appropriate.

4. How we handle complaints
• Treat complaints seriously, fairly and confidentially.
• Acknowledge within three working days.
• Offer to discuss investigation arrangements and expected response timescale.
• Carry out an appropriate investigation and communicate significant delays.
• Provide a written response explaining findings and appropriate actions.
• Use feedback to improve quality and safety.
• Making a complaint will not adversely affect access to our healthcare services.

5. Time limits for NHS complaints
NHS complaints should normally be made within 12 months of the incident or becoming aware of it. Exceptions may be considered where there is a reasonable explanation for delay and a fair investigation remains possible.

6. Complaints about NHS services
For NHS-funded pharmacy services, you may complain directly to West Chemist or to the relevant NHS Integrated Care Board (ICB), where it is the commissioner of the service. You should not submit the same complaint to both organisations simultaneously.
Find your local ICB through NHS England: https://www.england.nhs.uk/contact-us/about-nhs-services/contact-your-local-integrated-care-board-icb/

7. If you remain dissatisfied with an NHS complaint
After completing the local NHS complaints process, you may contact the Parliamentary and Health Service Ombudsman (PHSO):
Website: https://www.ombudsman.org.uk/ | Telephone: 0345 015 4033.

8. Complaints about private healthcare services
For private consultations, treatments or other privately funded services, contact our Complaints Manager first. If dissatisfied following the initial response, you may request further review by the pharmacy owner (${PHARMACY_META.companyName}) or superintendent pharmacist (${PHARMACY_META.superintendentName}). Where an independent complaints or dispute resolution scheme applies, we will provide details.

9. Raising concerns with the GPhC
For serious concerns about patient safety, professional conduct or fitness to practise of a pharmacist or pharmacy technician, contact the General Pharmaceutical Council (GPhC):
Website: https://www.pharmacyregulation.org/ | Telephone: 020 3713 8000.
Note: The GPhC regulates pharmacies and pharmacy professionals; it does not normally resolve routine customer service complaints or award refunds or compensation.

10. Data protection complaints
If your complaint concerns personal information, contact us using the details in our Privacy Policy (/privacy). You also have the right to raise concerns with the Information Commissioner's Office (ICO):
Website: https://ico.org.uk/ | Telephone: 0303 123 1113.

11. Confidentiality
Complaints will be handled confidentially and in accordance with applicable data protection legislation. We will only share information where necessary to investigate your complaint or where legally required. Thank you for helping us improve our services.`,
  metadata: {
    gphc_reg: PHARMACY_META.gphcNumber,
    superintendent: PHARMACY_META.superintendentName,
    effective_date: PHARMACY_META.effectiveDate,
    company: PHARMACY_META.companyName
  }
};

const PHARMACY_REGISTRATION = {
  key: 'pharmacy_registration',
  title: 'Pharmacy Ownership & GPhC Registration',
  section: 'legal',
  content: `WEST CHEMIST — PHARMACY OWNERSHIP AND REGISTRATION
Last updated: 14 December 2026

1. Pharmacy Ownership & Legal Entity
West Chemist is owned and operated by ${PHARMACY_META.companyName}.
• Pharmacy trading name: ${PHARMACY_META.tradingName}
• Registered pharmacy owner: ${PHARMACY_META.companyName}
• Company registration number: ${PHARMACY_META.companyNumber}
• Registered office: ${PHARMACY_META.registeredOffice}

2. Registered Pharmacy Premises (Northampton)
• Registered pharmacy premises: ${PHARMACY_META.pharmacyAddress}
• GPhC pharmacy registration number: ${PHARMACY_META.gphcNumber}
• Superintendent pharmacist: ${PHARMACY_META.superintendentName}
• Superintendent GPhC registration number: ${PHARMACY_META.superintendentGphc}
• Telephone: ${PHARMACY_META.telephone}
• Email: ${PHARMACY_META.email}

3. Responsible Pharmacist Notice
West Chemist is a single registered pharmacy premises in Northampton. Please contact the pharmacy on ${PHARMACY_META.telephone} or visit in person for details of the current Responsible Pharmacist on duty.

4. Verify Our Registration with the General Pharmaceutical Council (GPhC)
Registered and regulated by the General Pharmaceutical Council. West Chemist is a registered pharmacy in Great Britain.
You can verify our pharmacy and pharmacist registrations using the GPhC public register:
• Direct Pharmacy Record: https://www.pharmacyregulation.org/registers/pharmacy/registrationnumber/${PHARMACY_META.gphcNumber}
• GPhC Public Registers: https://www.pharmacyregulation.org/registers`,
  metadata: {
    gphc_reg: PHARMACY_META.gphcNumber,
    superintendent: PHARMACY_META.superintendentName,
    effective_date: PHARMACY_META.effectiveDate,
    company: PHARMACY_META.companyName
  }
};

const COOKIE_POLICY = {
  key: 'cookie_policy',
  title: 'Cookie Policy',
  section: 'legal',
  content: `WEST CHEMIST — COOKIE POLICY
Last updated: 14 December 2026

1. What Are Cookies & Browser Storage?
Cookies and browser storage (such as localStorage and sessionStorage) are small files placed on your device when you visit our website. Under the UK Privacy and Electronic Communications Regulations (PECR) and UK GDPR, we distinguish between strictly necessary storage and optional preferences.

2. Strictly Necessary Storage (Always Active)
We use strictly necessary browser storage so that:
• Your online appointment request progress is temporarily preserved while moving between steps (cleared automatically once submitted).
• Your cookie consent preference (wcc_cookie_consent_v1) is remembered so we do not repeatedly ask you on every page visit.
• Essential security and routing functions work reliably.

3. Optional Analytics & Marketing Cookies
We do not load optional analytics, advertising, or third-party tracking cookies unless you explicitly choose "Accept All" on our Cookie Consent banner.

4. Managing Your Preferences
You can review or change your cookie preferences at any time by clicking "Manage Cookie Preferences" on this page or clearing cookies in your browser settings. For privacy enquiries, see our Privacy Policy (/privacy) or contact ${PHARMACY_META.email}.`,
  metadata: {
    effective_date: PHARMACY_META.effectiveDate,
    company: PHARMACY_META.companyName
  }
};

const ACCESSIBILITY_STATEMENT = {
  key: 'accessibility_statement',
  title: 'Accessibility Statement',
  section: 'legal',
  content: `WEST CHEMIST — ACCESSIBILITY STATEMENT
Last updated: 14 December 2026

1. Our Commitment
West Chemist (${PHARMACY_META.companyName}) is committed to making our website accessible to everyone in our Northampton community, including people with visual, hearing, motor, or cognitive disabilities.

2. Accessibility Standards & Features
We aim to conform to the Web Content Accessibility Guidelines (WCAG) 2.1 Level AA. Our website supports:
• Responsive layouts for mobile phones, tablets, and desktop screens.
• Keyboard navigation across forms, buttons, menus, and legal pages.
• Clear heading hierarchy, readable font contrast, and descriptive labels for form fields.

3. Alternative Access & Assistance
If you experience any difficulty using our online appointment request form or reading any page on this website, our pharmacy team will gladly assist you over the telephone or in person:
• Telephone: ${PHARMACY_META.telephone}
• Email: ${PHARMACY_META.email}
• Visit in person: ${PHARMACY_META.pharmacyAddress}

4. Feedback
We welcome feedback to help improve website accessibility. Please report any issues to ${PHARMACY_META.email}.`,
  metadata: {
    effective_date: PHARMACY_META.effectiveDate,
    company: PHARMACY_META.companyName
  }
};

module.exports = {
  PHARMACY_META,
  PRIVACY_POLICY,
  TERMS_OF_SERVICE,
  COMPLAINTS_PROCEDURE,
  PHARMACY_REGISTRATION,
  COOKIE_POLICY,
  ACCESSIBILITY_STATEMENT
};
