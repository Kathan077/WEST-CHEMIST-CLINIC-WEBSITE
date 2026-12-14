const PageContent = require('../models/PageContent');
const {
  PRIVACY_POLICY,
  TERMS_OF_SERVICE,
  COMPLAINTS_PROCEDURE,
  PHARMACY_REGISTRATION,
  COOKIE_POLICY,
  ACCESSIBILITY_STATEMENT
} = require('../config/legalContents');

// @desc    Get all page contents
// @route   GET /api/contents
// @access  Public
const getAllContents = async (req, res) => {
  try {
    const contents = await PageContent.find();
    res.status(200).json({
      success: true,
      count: contents.length,
      data: contents
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error fetching page contents',
      error: error.message
    });
  }
};

// @desc    Get page content by key
// @route   GET /api/contents/:key
// @access  Public
const getContentByKey = async (req, res) => {
  try {
    const key = req.params.key.toLowerCase().trim();
    const alternativeKey = key.replace(/_/g, '-');
    const underscoreKey = key.replace(/-/g, '_');

    const isPrivacy = ['privacy', 'privacy_policy', 'privacy-policy'].includes(key) || ['privacy', 'privacy_policy', 'privacy-policy'].includes(alternativeKey);
    const isTerms = ['terms', 'terms_and_conditions', 'terms-and-conditions', 'terms-conditions', 'terms_conditions'].includes(key) || ['terms', 'terms_and_conditions', 'terms-and-conditions', 'terms-conditions', 'terms_conditions'].includes(alternativeKey);
    const isComplaints = ['complaints', 'complaints_procedure', 'complaints-procedure'].includes(key) || ['complaints', 'complaints_procedure', 'complaints-procedure'].includes(alternativeKey);
    const isRegistration = ['pharmacy_registration', 'pharmacy-registration', 'registration'].includes(key) || ['pharmacy_registration', 'pharmacy-registration'].includes(alternativeKey);
    const isCookie = ['cookie_policy', 'cookie-policy', 'cookies'].includes(key) || ['cookie_policy', 'cookie-policy'].includes(alternativeKey);
    const isAccessibility = ['accessibility_statement', 'accessibility-statement', 'accessibility'].includes(key) || ['accessibility_statement', 'accessibility-statement'].includes(alternativeKey);

    const searchKeys = [key, alternativeKey, underscoreKey];
    if (isPrivacy) searchKeys.push('privacy_policy', 'privacy-policy', 'privacy');
    if (isTerms) searchKeys.push('terms_and_conditions', 'terms-and-conditions', 'terms-conditions', 'terms');
    if (isComplaints) searchKeys.push('complaints_procedure', 'complaints-procedure', 'complaints');
    if (isRegistration) searchKeys.push('pharmacy_registration', 'pharmacy-registration');
    if (isCookie) searchKeys.push('cookie_policy', 'cookie-policy');
    if (isAccessibility) searchKeys.push('accessibility_statement', 'accessibility-statement');

    let content = await PageContent.findOne({
      key: { $in: searchKeys }
    });

    if (content && content.content) {
      if (isPrivacy && (content.content.includes('East London') || !content.content.includes('ico.org.uk'))) {
        content.content = PRIVACY_POLICY.content;
        content.title = PRIVACY_POLICY.title;
        content.metadata = PRIVACY_POLICY.metadata;
        await content.save();
      } else if (isTerms && (content.content.includes('East London') || !content.content.includes('13. Governing law'))) {
        content.content = TERMS_OF_SERVICE.content;
        content.title = TERMS_OF_SERVICE.title;
        content.metadata = TERMS_OF_SERVICE.metadata;
        await content.save();
      } else if (isComplaints && !content.content.includes('Integrated Care Board')) {
        content.content = COMPLAINTS_PROCEDURE.content;
        content.title = COMPLAINTS_PROCEDURE.title;
        content.metadata = COMPLAINTS_PROCEDURE.metadata;
        await content.save();
      }
    }

    if (!content) {
      if (isPrivacy) {
        content = await PageContent.create({
          key: 'privacy_policy',
          title: PRIVACY_POLICY.title,
          content: PRIVACY_POLICY.content,
          section: PRIVACY_POLICY.section,
          metadata: PRIVACY_POLICY.metadata
        });
      } else if (isTerms) {
        content = await PageContent.create({
          key: 'terms_and_conditions',
          title: TERMS_OF_SERVICE.title,
          content: TERMS_OF_SERVICE.content,
          section: TERMS_OF_SERVICE.section,
          metadata: TERMS_OF_SERVICE.metadata
        });
      } else if (isComplaints) {
        content = await PageContent.create({
          key: 'complaints_procedure',
          title: COMPLAINTS_PROCEDURE.title,
          content: COMPLAINTS_PROCEDURE.content,
          section: COMPLAINTS_PROCEDURE.section,
          metadata: COMPLAINTS_PROCEDURE.metadata
        });
      } else if (isRegistration) {
        content = await PageContent.create({
          key: 'pharmacy_registration',
          title: PHARMACY_REGISTRATION.title,
          content: PHARMACY_REGISTRATION.content,
          section: PHARMACY_REGISTRATION.section,
          metadata: PHARMACY_REGISTRATION.metadata
        });
      } else if (isCookie) {
        content = await PageContent.create({
          key: 'cookie_policy',
          title: COOKIE_POLICY.title,
          content: COOKIE_POLICY.content,
          section: COOKIE_POLICY.section,
          metadata: COOKIE_POLICY.metadata
        });
      } else if (isAccessibility) {
        content = await PageContent.create({
          key: 'accessibility_statement',
          title: ACCESSIBILITY_STATEMENT.title,
          content: ACCESSIBILITY_STATEMENT.content,
          section: ACCESSIBILITY_STATEMENT.section,
          metadata: ACCESSIBILITY_STATEMENT.metadata
        });
      } else if (key === 'clinic-hours' || alternativeKey === 'clinic-hours') {
        content = await PageContent.create({
          key: 'clinic-hours',
          title: 'West Chemist Opening Hours',
          content: 'Monday - Friday: 8.30am-6.30pm, Saturday: 9am - 2.00pm, Sunday: 9am-12pm',
          section: 'general',
          metadata: {
            mon_fri: '8.30am-6.30pm',
            sat: '9am - 2.00pm',
            sun: '9am-12pm'
          }
        });
      } else if (key === 'clinic-holidays') {
        content = await PageContent.create({
          key: 'clinic-holidays',
          title: 'Clinic Blocked Holidays',
          content: '',
          section: 'settings',
          metadata: {}
        });
      } else if (key === 'clinic-schedule') {
        content = await PageContent.create({
          key: 'clinic-schedule',
          title: 'Clinic Time Slots Schedule',
          content: JSON.stringify({
            defaultSlots: [
              "09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM",
              "11:00 AM", "11:30 AM", "01:00 PM", "01:30 PM",
              "02:00 PM", "02:30 PM", "03:00 PM", "04:00 PM",
              "04:30 PM", "05:00 PM", "05:30 PM", "06:00 PM"
            ],
            customDates: {}
          }),
          section: 'settings',
          metadata: {}
        });
      } else if (key === 'health-tools-header') {
        content = await PageContent.create({
          key: 'health-tools-header',
          title: 'Interactive Health Tools',
          content: 'Free tools to help you monitor and understand your wellbeing.',
          section: 'general',
          metadata: {}
        });
      } else if (key === 'health-tools-list') {
        content = await PageContent.create({
          key: 'health-tools-list',
          title: 'Interactive Health Tools List',
          content: JSON.stringify([
            { title: "BMI Calculator", icon: "calculator", desc: "Check your Body Mass Index in seconds." },
            { title: "Diabetes Risk", icon: "droplet", desc: "Take a simple test to assess your risk factor." },
            { title: "Heart Age", icon: "heart", desc: "Evaluate your cardiovascular health profile." },
            { title: "Symptom Checker", icon: "search", desc: "Get instant guidance on common symptoms." }
          ]),
          section: 'general',
          metadata: {}
        });
      } else if (key === 'social-feed-header') {
        content = await PageContent.create({
          key: 'social-feed-header',
          title: 'Health Tips on Social',
          content: 'Follow us @westchemistclinic for daily medical insights.',
          section: 'general',
          metadata: {
            instagram_url: 'https://instagram.com/westchemistclinic'
          }
        });
      } else {
        return res.status(404).json({
          success: false,
          message: `Content with key '${req.params.key}' not found`
        });
      }
    }
    res.status(200).json({
      success: true,
      data: content
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error fetching content details',
      error: error.message
    });
  }
};

// @desc    Update or create page content by key
// @route   PUT /api/contents/:key
// @access  Private/Admin
const updateContentByKey = async (req, res) => {
  try {
    const { key } = req.params;
    const alternativeKey = key.toLowerCase().trim().replace(/_/g, '-');
    const { title, content, section, metadata } = req.body;

    let pageContent = await PageContent.findOne({
      $or: [
        { key: key.toLowerCase().trim() },
        { key: alternativeKey }
      ]
    });
    
    if (pageContent) {
      // Update existing content
      if (typeof title !== 'undefined') pageContent.title = title.trim();
      if (typeof content !== 'undefined') pageContent.content = content.trim();
      if (typeof section !== 'undefined') pageContent.section = section.trim();
      if (typeof metadata !== 'undefined') pageContent.metadata = metadata;
      
      await pageContent.save();
    } else {
      // Create new content block
      pageContent = await PageContent.create({
        key: key.toLowerCase().trim(),
        title: title ? title.trim() : '',
        content: content ? content.trim() : '',
        section: section ? section.trim() : 'general',
        metadata: metadata || {}
      });
    }

    res.status(200).json({
      success: true,
      message: 'Page content successfully saved',
      data: pageContent
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error saving page content',
      error: error.message
    });
  }
};

module.exports = {
  getAllContents,
  getContentByKey,
  updateContentByKey
};
