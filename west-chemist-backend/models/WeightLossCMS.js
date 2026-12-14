const mongoose = require('mongoose');

const comparisonRowSchema = new mongoose.Schema({
  parameter: { type: String, default: '' },
  col1: { type: String, default: '' },
  col2: { type: String, default: '' },
  badge1: { type: String, default: '' }, // e.g. 'accent', 'purple', ''
  badge2: { type: String, default: '' }
}, { _id: true });

const stepSchema = new mongoose.Schema({
  stepNumber: { type: String, default: '1' },
  title: { type: String, default: '' },
  desc: { type: String, default: '' }
}, { _id: true });

const faqItemSchema = new mongoose.Schema({
  question: { type: String, default: '' },
  answer: { type: String, default: '' }
}, { _id: true });

const weightLossCMSSchema = new mongoose.Schema({
  key: {
    type: String,
    required: true,
    unique: true,
    default: 'main'
  },
  hero: {
    tag: { type: String, default: 'Pharmacy Consultation Service' },
    title: { type: String, default: 'Pharmacist-Led' },
    highlight: { type: String, default: 'Weight Management Service' },
    desc: { type: String, default: 'Achieve safe, sustainable weight management through personalised in-person consultations at our Northampton pharmacy, including clinical BMI assessment, lifestyle guidance, and ongoing pharmacist monitoring.' },
    btn1Text: { type: String, default: 'Book Private Consultation' },
    btn1Url: { type: String, default: '/book-appointment?service=Weight%20Loss%20Management' },
    btn2Text: { type: String, default: 'What to Expect' },
    btn2Url: { type: String, default: '#comparison' }
  },
  treatmentsHeader: {
    subtitle: { type: String, default: 'Consultation Service' },
    title: { type: String, default: 'Our Weight Management Approach' },
    desc: { type: String, default: 'Every patient begins with a private face-to-face clinical assessment with our GPhC-registered pharmacist to discuss safe, evidence-based weight management options.' }
  },
  comparisonTable: {
    subtitle: { type: String, default: 'Service Overview' },
    title: { type: String, default: 'Consultation & Support Pathways' },
    desc: { type: String, default: 'Understand how our pharmacist-led weight management consultation and ongoing monitoring programme supports your health goals.' },
    col1Name: { type: String, default: 'Stage' },
    col2Name: { type: String, default: 'Initial Consultation' },
    col3Name: { type: String, default: 'Ongoing Support' },
    rows: [comparisonRowSchema]
  },
  howItWorks: {
    subtitle: { type: String, default: 'Your Journey' },
    title: { type: String, default: 'How Our Weight Loss Program Works' },
    desc: { type: String, default: 'A simple, secure, and pharmacist-led process to help you get started safely.' },
    steps: [stepSchema]
  },
  faqs: {
    subtitle: { type: String, default: 'Support' },
    title: { type: String, default: 'Frequently Asked Questions' },
    desc: { type: String, default: 'Find clear, direct answers about our private weight loss management services.' },
    items: [faqItemSchema]
  },
  cta: {
    eyebrow: { type: String, default: 'Start Today' },
    title: { type: String, default: 'Ready to Begin Your Weight Loss Journey?' },
    desc: { type: String, default: 'Take control of your health. Book an in-person PHARMACY assessment today with our professional team.' },
    btnText: { type: String, default: 'Book Your Consultation Now' },
    btnUrl: { type: String, default: '/book-appointment?service=Weight%20Loss%20Clinic' },
    note: { type: String, default: 'Subject to PHARMACY suitability assessment. Patients must be aged 18 or over.' }
  }
}, { timestamps: true });

module.exports = mongoose.model('WeightLossCMS', weightLossCMSSchema);
