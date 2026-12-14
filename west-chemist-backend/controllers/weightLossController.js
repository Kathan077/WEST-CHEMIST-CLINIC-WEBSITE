const WeightLossCMS = require('../models/WeightLossCMS');
const { detectPomComplianceIssues } = require('../utils/pomCompliance');

const COMPLIANCE_DISCLAIMER =
  'All treatment options are subject to clinical eligibility, suitability and professional assessment. Booking a consultation does not guarantee that medication will be prescribed or supplied.';

const DEFAULT_ROWS = [
  {
    parameter: "Clinical Assessment",
    col1: "Comprehensive clinical assessment (including BMI, blood pressure & health screening where appropriate)",
    col2: "Ongoing weight, BMI & safety monitoring reviews",
    badge1: "",
    badge2: ""
  },
  {
    parameter: "Medical History Review",
    col1: "Review of medical history, current medication & clinical eligibility",
    col2: "Regular suitability & progress checks at follow-up",
    badge1: "",
    badge2: ""
  },
  {
    parameter: "Individualised Advice",
    col1: "Individualised weight management, lifestyle, dietary & nutritional guidance",
    col2: "Sustainable habit & ongoing nutrition coaching",
    badge1: "accent",
    badge2: "purple"
  },
  {
    parameter: "Treatment Discussion",
    col1: "Discussion of clinically appropriate treatment options, where eligible",
    col2: "Ongoing pharmacist monitoring & safety support",
    badge1: "",
    badge2: ""
  }
];

const DEFAULT_STEPS = [
  {
    stepNumber: "1",
    title: "Request Consultation",
    desc: "Book a private in-person consultation slot at our Northampton pharmacy."
  },
  {
    stepNumber: "2",
    title: "Clinical Assessment",
    desc: "Comprehensive clinical assessment including medical history, current medication review, and BMI screening."
  },
  {
    stepNumber: "3",
    title: "Individualised Plan",
    desc: "Receive personalised lifestyle, nutritional guidance, and discussion of clinically appropriate options where eligible."
  },
  {
    stepNumber: "4",
    title: "Ongoing Monitoring",
    desc: "Regular progress reviews and safety support with our GPhC-registered pharmacist."
  }
];

const DEFAULT_FAQS = [
  {
    question: "What happens during a weight management consultation?",
    answer: "You will have a private, face-to-face consultation in our Northampton consultation room. Our GPhC-registered pharmacist will review your medical history and current medications, conduct clinical measurements where appropriate, and provide individualised weight management advice."
  },
  {
    question: "Does booking a consultation guarantee prescription medication?",
    answer: "No. All treatment options are subject to clinical eligibility, suitability and professional assessment. Booking a consultation does not guarantee that medication will be prescribed or supplied."
  },
  {
    question: "Who is eligible for clinical weight management support?",
    answer: "Eligibility depends on your individual health profile, clinical measurements, and medical history. Our pharmacist assesses suitability during your private consultation in line with UK clinical guidance."
  },
  {
    question: "Why don't you list specific weight loss medicines online?",
    answer: "In line with UK MHRA, ASA, and GPhC rules, we do not advertise prescription-only medicines to the public. Your pharmacist will discuss clinically appropriate options with you privately during your consultation if suitable."
  }
];

const DEFAULT_WL_HERO = {
  tag: 'Private Weight Management Clinic',
  title: 'Professional support for your',
  highlight: 'weight management journey',
  desc: 'Achieving sustainable weight management can be challenging, and safe, long-term progress requires proper medical oversight. At West Chemist, our weight management clinic offers private, pharmacist-led consultations focused on your overall health, lifestyle, and clinical suitability.',
  btn1Text: 'Book a Weight Management Consultation',
  btn1Url: '/book-appointment?service=Weight%20Management%20Consultation',
  btn2Text: 'What Your Consultation Includes',
  btn2Url: '#comparison'
};

const DEFAULT_WL_TREATMENTS_HEADER = {
  subtitle: 'Private Weight Management Clinic',
  title: 'What Your Consultation Includes',
  desc: 'Every patient begins with a private face-to-face consultation at our Northampton pharmacy, focused on clinical assessment, individualised lifestyle guidance, and safe ongoing monitoring.'
};

const DEFAULT_WL_TABLE = {
  subtitle: 'Consultation Overview',
  title: 'What Your Consultation Includes',
  desc: 'Understand how our pharmacist-led consultation covers clinical assessment, medical history review, nutritional guidance, and ongoing monitoring.',
  col1Name: 'Focus Area',
  col2Name: 'Initial Consultation',
  col3Name: 'Ongoing Support',
  rows: DEFAULT_ROWS
};

// @desc    Get Weight Loss CMS content
// @route   GET /api/weight-loss/cms
// @access  Public
const getWeightLossCMS = async (req, res) => {
  try {
    let cms = await WeightLossCMS.findOne({ key: 'main' });
    if (!cms) {
      cms = await WeightLossCMS.create({
        key: 'main',
        hero: DEFAULT_WL_HERO,
        treatmentsHeader: DEFAULT_WL_TREATMENTS_HEADER,
        comparisonTable: DEFAULT_WL_TABLE,
        howItWorks: {
          subtitle: 'Your Journey',
          title: 'How Our Weight Management Service Works',
          desc: 'A safe, structured, and pharmacist-led consultation process at our Northampton pharmacy.',
          steps: DEFAULT_STEPS
        },
        faqs: {
          subtitle: 'Support',
          title: 'Frequently Asked Questions',
          desc: 'Find clear, direct answers about our private weight management consultation service.',
          items: DEFAULT_FAQS
        },
        cta: {
          eyebrow: 'Important Information',
          title: 'Ready to Book a Weight Management Consultation?',
          desc: 'Book a private, in-person clinical assessment with our GPhC-registered pharmacist at our Northampton pharmacy.',
          btnText: 'Book a Weight Management Consultation',
          btnUrl: '/book-appointment?service=Weight%20Management%20Consultation',
          note: COMPLIANCE_DISCLAIMER
        }
      });
    } else {
      // Auto-migrate away from direct-to-public POM references or missing non-guarantee disclaimer
      const serialized = JSON.stringify(cms.toObject());
      if (/wegovy|mounjaro|semaglutide|tirzepatide|glp-1|ozempic|saxenda|20\.9%|PHARMACYly|Weight Loss Clinic/i.test(serialized)) {
        cms.hero = DEFAULT_WL_HERO;
        cms.treatmentsHeader = DEFAULT_WL_TREATMENTS_HEADER;
        cms.comparisonTable = DEFAULT_WL_TABLE;
        cms.howItWorks = {
          subtitle: 'Your Journey',
          title: 'How Our Weight Management Clinic Works',
          desc: 'A safe, structured, and pharmacist-led consultation process at our Northampton pharmacy.',
          steps: DEFAULT_STEPS
        };
        cms.faqs = {
          subtitle: 'Support',
          title: 'Frequently Asked Questions',
          desc: 'Find clear, direct answers about our private weight management consultation service.',
          items: DEFAULT_FAQS
        };
        cms.cta = {
          eyebrow: 'Important Information',
          title: 'Ready to Book a Weight Management Consultation?',
          desc: 'Book a private, in-person clinical assessment with our GPhC-registered pharmacist at our Northampton pharmacy.',
          btnText: 'Book a Weight Management Consultation',
          btnUrl: '/book-appointment?service=Weight%20Management%20Consultation',
          note: COMPLIANCE_DISCLAIMER
        };
        cms.markModified('hero');
        cms.markModified('treatmentsHeader');
        cms.markModified('comparisonTable');
        cms.markModified('howItWorks');
        cms.markModified('faqs');
        cms.markModified('cta');
        await cms.save();
      } else if (!cms.cta?.note || !cms.cta.note.includes('does not guarantee')) {
        cms.cta = {
          ...(cms.cta?.toObject?.() || cms.cta || {}),
          note: COMPLIANCE_DISCLAIMER
        };
        cms.markModified('cta');
        await cms.save();
      }
    }

    res.status(200).json({
      success: true,
      data: cms
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error retrieving weight loss content',
      error: error.message
    });
  }
};

// @desc    Update Weight Loss CMS content
// @route   PUT /api/weight-loss/cms
// @access  Private/Admin
const updateWeightLossCMS = async (req, res) => {
  try {
    let cms = await WeightLossCMS.findOne({ key: 'main' });
    if (!cms) {
      cms = new WeightLossCMS({ key: 'main' });
    }

    const {
      hero,
      treatmentsHeader,
      comparisonTable,
      howItWorks,
      faqs,
      cta
    } = req.body;

    const complianceFlags = detectPomComplianceIssues({
      hero,
      treatmentsHeader,
      comparisonTable,
      howItWorks,
      faqs,
      cta
    });
    if (complianceFlags.length > 0) {
      return res.status(400).json({
        success: false,
        message: `UK medicines advertising rules prohibit promoting prescription-only medicines on public pages (${complianceFlags.join(', ')}). Promote the weight management consultation instead.`
      });
    }

    if (hero) cms.hero = { ...cms.hero?.toObject?.() || cms.hero || {}, ...hero };
    if (treatmentsHeader) cms.treatmentsHeader = { ...cms.treatmentsHeader?.toObject?.() || cms.treatmentsHeader || {}, ...treatmentsHeader };
    if (comparisonTable) cms.comparisonTable = { ...cms.comparisonTable?.toObject?.() || cms.comparisonTable || {}, ...comparisonTable };
    if (howItWorks) cms.howItWorks = { ...cms.howItWorks?.toObject?.() || cms.howItWorks || {}, ...howItWorks };
    if (faqs) cms.faqs = { ...cms.faqs?.toObject?.() || cms.faqs || {}, ...faqs };
    if (cta) cms.cta = { ...cms.cta?.toObject?.() || cms.cta || {}, ...cta };

    cms.markModified('hero');
    cms.markModified('treatmentsHeader');
    cms.markModified('comparisonTable');
    cms.markModified('howItWorks');
    cms.markModified('faqs');
    cms.markModified('cta');

    await cms.save();

    res.status(200).json({
      success: true,
      message: 'Weight loss content updated successfully',
      data: cms
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error updating weight loss content',
      error: error.message
    });
  }
};

module.exports = {
  getWeightLossCMS,
  updateWeightLossCMS
};
