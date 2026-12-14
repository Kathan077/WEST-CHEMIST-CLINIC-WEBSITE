const AboutItem = require('../models/AboutItem');

// Helper to seed initial About page data if collection is empty
const seedAboutDataIfEmpty = async () => {
  try {
    const count = await AboutItem.countDocuments();
    if (count === 0) {
      const initialItems = [
        // Hero
        {
          type: 'hero',
          title: 'About West Chemist',
          content: 'Serving our Northampton community, West Chemist is dedicated to providing high-quality prescription medicines, travel health, and personalised patient care. Our team of experienced pharmacists and healthcare staff are here to support you and your family through all stages of life.'
        },
        // Stats
        {
          type: 'stat',
          title: 'GPhC 1035465',
          content: 'Registered Northampton Pharmacy'
        },
        {
          type: 'stat',
          title: 'Open 7 Days',
          content: 'Community & NHS Care'
        },

        // Cards (Mission, Vision, Values)
        {
          type: 'card',
          title: 'Mission',
          content: 'To deliver timely prescription dispensing, expert travel health, and accessible pharmacy services through a compassionate, patient-centered team dedicated to your family’s well-being.',
          icon: 'mission'
        },
        {
          type: 'card',
          title: 'Vision',
          content: 'To remain the most trusted community pharmacy partner across every stage of life, empowering patients with expert guidance, reliable care, and total peace of mind.',
          icon: 'vision'
        },
        {
          type: 'card',
          title: 'Our Values',
          content: 'At West Chemist, we are guided by compassion, PHARMACY integrity, and community trust. We know medication management can feel overwhelming, so we treat every patient with warmth, respect, and personalized care.',
          icon: 'values'
        }
      ];
      await AboutItem.insertMany(initialItems);
      console.log('Successfully seeded default about page items.');
    }

    // Seed FAQs if none exist
    const faqCount = await AboutItem.countDocuments({ type: 'faq' });
    if (faqCount === 0) {
      const defaultFaqs = [
        {
          type: 'faq',
          title: "How do I book an appointment online?",
          content: "You can easily book an appointment through our online patient portal by selecting your required pharmacy service and preferred time slot."
        },
        {
          type: 'faq',
          title: "Can I access my booking records digitally?",
          content: "Yes, all patients can securely access their appointment history, consultation notes, and booking details through our online patient portal."
        },
        {
          type: 'faq',
          title: "What pharmacy services do you offer?",
          content: "We offer NHS & private prescription dispensing, travel health consultations & vaccinations, weight management treatments, ear wax removal, and health checks."
        },
        {
          type: 'faq',
          title: "Are online consultations available?",
          content: "Yes, we offer secure online consultations for non-emergency health advice and follow-ups with our qualified pharmacists."
        },
        {
          type: 'faq',
          title: "How secure is my personal health data?",
          content: "Your privacy is our priority. We use industry-standard encryption and fully comply with GDPR regulations to ensure your data is safe."
        },
        {
          type: 'faq',
          title: "What if I need to reschedule or cancel my appointment?",
          content: "You can reschedule or cancel your appointment via the patient portal or by calling our pharmacy directly at least 24 hours in advance."
        }
      ];
      await AboutItem.insertMany(defaultFaqs);
      console.log('Successfully seeded default about FAQs.');
    }

    // Seed Branches if none exist
    const branchCount = await AboutItem.countDocuments({ type: 'branch' });
    if (branchCount === 0) {
      const defaultBranches = [
        {
          type: 'branch',
          title: 'Northampton Pharmacy',
          content: 'Our primary community pharmacy hub offering comprehensive prescription dispensing, travel vaccinations, and expert health advice.',
          icon: '📍',
          metadata: {
            address: '4 Kingsley Park Terrace, NN2 7HG',
            image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800',
            badge: 'Flagship Pharmacy',
            stat1_num: 'Mon-Fri',
            stat1_label: 'Pharmacy Hours',
            stat2_num: '',
            stat2_label: '',
            stat3_num: '100%',
            stat3_label: 'Pharmacy First',
            action_url: 'https://maps.google.com/?q=4+Kingsley+Park+Terrace,+Northampton+NN2+7HG,+United+Kingdom',
            action_text: 'View Pharmacy & Directions'
          }
        }
      ];
      await AboutItem.insertMany(defaultBranches);
      console.log('Successfully seeded default about branches.');
    }

    // Seed Branch Header if none exists
    const branchHeaderCount = await AboutItem.countDocuments({ type: 'branch_header' });
    if (branchHeaderCount === 0) {
      const defaultBranchHeader = {
        type: 'branch_header',
        title: 'Expert Pharmacy Care In Northampton.',
        content: 'Our community pharmacy in Northampton is fully equipped, delivering professional pharmaceutical services, prescriptions, and NHS Pharmacy First consultations dedicated to your health and privacy.',
        icon: 'Our Pharmacy Location',
        metadata: {
          eyebrow: 'Our Pharmacy Location'
        }
      };
      await AboutItem.create(defaultBranchHeader);
      console.log('Successfully seeded default about branch header.');
    }

    // Seed Impact if none exists
    const impactCount = await AboutItem.countDocuments({ type: 'impact' });
    if (impactCount === 0) {
      const defaultImpact = {
        type: 'impact',
        title: 'Our Pharmacy Commitment',
        content: 'At West Chemist in Northampton, we go beyond dispensing medicines to provide dedicated community healthcare.',
        icon: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&q=90',
        metadata: {
          stat1_num: '7',
          stat1_label: 'Days Open Every Week',
          stat1_suffix: '',
          stat2_num: '1035465',
          stat2_label: 'GPhC Registered Pharmacy',
          stat2_suffix: '',
          stat3_num: '7',
          stat3_label: 'NHS Pharmacy First Pathways',
          stat3_suffix: '',
          stat4_num: '1',
          stat4_label: 'Private Consultation Room',
          stat4_suffix: ''
        }
      };
      await AboutItem.create(defaultImpact);
      console.log('Successfully seeded default about impact section.');
    }

    // Seed Core Values if none exists
    const valuesCount = await AboutItem.countDocuments({ type: 'core_values' });
    if (valuesCount === 0) {
      const defaultValues = {
        type: 'core_values',
        title: 'Our Core Values',
        content: 'Our guiding principles that shape every patient consultation and service.',
        icon: 'heart',
        metadata: {
          val1_title: 'Patient First',
          val1_desc: 'Every decision is made with your health and wellbeing in mind.',
          val1_icon: 'heart',
          val2_title: 'Compassion',
          val2_desc: 'We treat every patient with kindness, respect, and understanding.',
          val2_icon: 'shield',
          val3_title: 'Pharmaceutical Excellence',
          val3_desc: 'Safe, evidence-based care delivered by qualified professionals.',
          val3_icon: 'star',
          val4_title: 'Trust & Integrity',
          val4_desc: 'Honest advice and ethical healthcare you can rely on.',
          val4_icon: 'check'
        }
      };
      await AboutItem.create(defaultValues);
      console.log('Successfully seeded default about core values.');
    }

    // Seed FAQ Header if none exists
    const faqHeaderCount = await AboutItem.countDocuments({ type: 'faq_header' });
    if (faqHeaderCount === 0) {
      const defaultFaqHeader = {
        type: 'faq_header',
        title: 'Frequently Asked Questions',
        content: "Find quick answers to the most common questions about our services, treatments, and patient care. We're here to make things simple and clear for you.",
        icon: 'FAQs',
        metadata: {
          badge: 'FAQs'
        }
      };
      await AboutItem.create(defaultFaqHeader);
      console.log('Successfully seeded default about FAQ header.');
    }
  } catch (error) {
    console.error('Error seeding initial about data:', error);
  }
};

// @desc    Get all about page items
// @route   GET /api/about
// @access  Public
const getAboutItems = async (req, res) => {
  try {
    // Seed default items only if database has no items yet
    await seedAboutDataIfEmpty();

    // Migration cleanups:
    // 1. Permanently remove any fictitious East London, London, or Virtual branches
    await AboutItem.deleteMany({
      type: 'branch',
      $or: [
        { title: /East London/i },
        { title: /Virtual/i },
        { 'metadata.address': /London/i }
      ]
    });

    // 2. Update branch header to remove "Multiple Locations"
    await AboutItem.updateMany(
      { type: 'branch_header' },
      {
        $set: {
          title: 'Expert Pharmacy Care In Northampton.',
          content: 'Our community pharmacy in Northampton is fully equipped, delivering professional pharmaceutical services, prescriptions, and NHS Pharmacy First consultations dedicated to your health and privacy.',
          icon: 'Our Pharmacy Location',
          'metadata.eyebrow': 'Our Pharmacy Location'
        }
      }
    );

    // 3. Remove consult rooms count stat from Northampton branch (only 1 consultation room, no count needed)
    await AboutItem.updateMany(
      { type: 'branch' },
      {
        $set: {
          'metadata.stat2_num': '',
          'metadata.stat2_label': ''
        }
      }
    );

    // 4. Remove unverified marketing stats (15,000+, 10,000+, 99%, 2000+) if still in DB
    await AboutItem.updateMany(
      { type: 'stat', title: '15,000+' },
      { $set: { title: 'GPhC 1035465', content: 'Registered Northampton Pharmacy' } }
    );
    await AboutItem.updateMany(
      { type: 'stat', title: '10,000+' },
      { $set: { title: 'Open 7 Days', content: 'Community & NHS Care' } }
    );
    await AboutItem.updateMany(
      { type: 'impact', 'metadata.stat4_num': '2000' },
      {
        $set: {
          title: 'Our Pharmacy Commitment',
          'metadata.stat1_num': '7',
          'metadata.stat1_label': 'Days Open Every Week',
          'metadata.stat1_suffix': '',
          'metadata.stat2_num': '1035465',
          'metadata.stat2_label': 'GPhC Registered Pharmacy',
          'metadata.stat2_suffix': '',
          'metadata.stat3_num': '7',
          'metadata.stat3_label': 'NHS Pharmacy First Pathways',
          'metadata.stat3_suffix': '',
          'metadata.stat4_num': '1',
          'metadata.stat4_label': 'Private Consultation Room',
          'metadata.stat4_suffix': ''
        }
      }
    );

    const items = await AboutItem.find();
    res.status(200).json({
      success: true,
      count: items.length,
      data: items
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error fetching about items',
      error: error.message
    });
  }
};

// @desc    Create a new about item
// @route   POST /api/about
// @access  Private/Admin
const createAboutItem = async (req, res) => {
  try {
    const { type, title, content, icon, metadata } = req.body;
    
    if (!type) {
      return res.status(400).json({
        success: false,
        message: 'Item type is required'
      });
    }

    const singletonTypes = ['hero', 'impact', 'branch_header', 'core_values', 'faq_header'];
    if (singletonTypes.includes(type)) {
      let existing = await AboutItem.findOne({ type });
      if (existing) {
        if (typeof title !== 'undefined') existing.title = title ? title.trim() : '';
        if (typeof content !== 'undefined') existing.content = content ? content.trim() : '';
        if (typeof icon !== 'undefined') existing.icon = icon || '';
        if (typeof metadata !== 'undefined') existing.metadata = metadata || {};
        await existing.save();
        return res.status(200).json({
          success: true,
          message: 'About item updated successfully',
          data: existing
        });
      }
    }

    const newItem = await AboutItem.create({
      type,
      title: title ? title.trim() : '',
      content: content ? content.trim() : '',
      icon: icon || '',
      metadata: metadata || {}
    });

    res.status(201).json({
      success: true,
      message: 'About item created successfully',
      data: newItem
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error creating about item',
      error: error.message
    });
  }
};

// @desc    Update about item by ID
// @route   PUT /api/about/:id
// @access  Private/Admin
const updateAboutItem = async (req, res) => {
  try {
    const { title, content, icon, metadata } = req.body;
    
    let item = await AboutItem.findById(req.params.id);
    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'About item not found'
      });
    }

    if (typeof title !== 'undefined') item.title = title.trim();
    if (typeof content !== 'undefined') item.content = content.trim();
    if (typeof icon !== 'undefined') item.icon = icon;
    if (typeof metadata !== 'undefined') item.metadata = metadata;

    await item.save();

    res.status(200).json({
      success: true,
      message: 'About item updated successfully',
      data: item
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error updating about item',
      error: error.message
    });
  }
};

// @desc    Delete about item by ID
// @route   DELETE /api/about/:id
// @access  Private/Admin
const deleteAboutItem = async (req, res) => {
  try {
    const item = await AboutItem.findById(req.params.id);
    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'About item not found'
      });
    }

    // Don't allow deleting the hero item easily (or keep at least one hero)
    if (item.type === 'hero') {
      const heroCount = await AboutItem.countDocuments({ type: 'hero' });
      if (heroCount <= 1) {
        return res.status(400).json({
          success: false,
          message: 'Cannot delete the only hero section'
        });
      }
    }

    await item.deleteOne();

    res.status(200).json({
      success: true,
      message: 'About item deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error deleting about item',
      error: error.message
    });
  }
};

module.exports = {
  getAboutItems,
  createAboutItem,
  updateAboutItem,
  deleteAboutItem
};

