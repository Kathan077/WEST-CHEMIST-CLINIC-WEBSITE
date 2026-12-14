const HomepageCMS = require('../models/HomepageCMS');

// Default seeded data template
const DEFAULT_HOMEPAGE_CONTENT = {
  key: 'main',
  heroSlides: [
    {
      badge: 'Your Local Northampton Pharmacy',
      badgeIcon: 'stethoscope',
      words1: ['Expert', 'Healthcare.'],
      words2: ['Closer', 'To Home.'],
      desc: 'NHS pharmacy services, private health clinics, travel vaccinations, and personalised weight management in Northampton. GPhC Registered (1035465).',
      cta: 'Book an Appointment',
      ctaUrl: '/book-appointment',
      secondaryCta: 'Explore Services',
      secondaryCtaUrl: '/services',
      image: '/images/0a198cad-eabf-40b6-81dc-45dbd61ed432.png',
      fallback: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1400&q=90',
      overlay: ['rgba(15,4,40,0.70)', 'rgba(15,4,40,0.20)']
    },
    {
      badge: 'Travel Vaccinations',
      badgeIcon: 'globe',
      words1: ['Worry-Free', 'Travel'],
      words2: ['Starts', 'Here.'],
      desc: 'Walk in for travel vaccination advice and protect yourself before your next trip.',
      cta: 'Explore Vaccines',
      ctaUrl: '/services',
      secondaryCta: 'Our Services',
      secondaryCtaUrl: '/services',
      image: '/images/8df30593-83e5-4551-ab3b-4b82c1684d55.png',
      fallback: 'https://images.unsplash.com/photo-1631815587646-b85a1bb027e1?w=1400&q=90',
      overlay: ['rgba(4,25,20,0.70)', 'rgba(4,25,20,0.20)']
    },
    {
      badge: 'Weight Loss Programs',
      badgeIcon: 'flame',
      words1: ['Transform', 'Your'],
      words2: ['Life', 'Today.'],
      desc: 'Personalised medically-guided weight loss programs designed to give you lasting results.',
      cta: 'Get Started',
      ctaUrl: '/services',
      secondaryCta: 'Our Services',
      secondaryCtaUrl: '/services',
      image: '/images/e0dc23d6-3cb0-4a6a-9076-058313605f8d.png',
      fallback: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=1400&q=90',
      overlay: ['rgba(4,12,40,0.70)', 'rgba(4,12,40,0.20)']
    }
  ],
  heroStats: [
    { number: '1035465', label: 'GPhC Registered' },
    { number: 'NN2 7HG', label: 'Northampton Pharmacy' }
  ],
  aboutSection: {
    title: 'Empowering Your Wellness Journey',
    subtitle: 'YOUR TRUSTED COMMUNITY PHARMACY',
    desc: 'Our team of experienced pharmacists and professional pharmacy staff in Northampton are here to support you and your family through all stages of life.',
    image: '/images/about-pharmacist.jpg',
    features: [
      { icon: 'award', title: '20+ Years Experience', desc: 'Over two decades of trusted healthcare experience in Northampton.' },
      { icon: 'users', title: 'Dedicated Pharmacy Team', desc: 'Qualified pharmacists and healthcare staff committed to your family’s well-being.' },
      { icon: 'check-square', title: 'Timely Prescriptions', desc: 'Fast, reliable prescription dispensing and professional pharmacy services.' }
    ],
    ctaText: 'Learn More About Us',
    ctaUrl: '/about',
    secondaryCtaText: 'Contact Us',
    secondaryCtaUrl: '/contact'
  },
  servicesSection: {
    title: 'Pharmacy Services We Offer',
    subtitle: 'WEST CHEMIST PHARMACY HUB',
    desc: 'Access a wide range of NHS and private services designed to keep you and your family healthy. Book in advance or walk in today.'
  },
  howItWorks: {
    title: 'Your Health Journey Made Simple',
    subtitle: 'HOW WE SERVE YOU',
    desc: 'From booking request to your consultation in three straightforward steps.',
    steps: [
      { stepNumber: '01', title: 'Choose Your Service', desc: 'Select from our NHS and private pharmacy services in Northampton.', icon: 'search' },
      { stepNumber: '02', title: 'Request an Appointment', desc: 'Pick your preferred date and time slot. Any required ID checks take place in person at the pharmacy.', icon: 'cal' },
      { stepNumber: '03', title: 'Confirmation & Visit', desc: 'Once our pharmacy team reviews and confirms your slot, visit us at 4 Kingsley Park Terrace.', icon: 'home' }
    ]
  },
  testimonials: {
    title: 'Trusted by our Community',
    subtitle: 'PATIENT FEEDBACK',
    desc: 'Read verified patient feedback from people who use our Northampton community pharmacy.',
    reviews: [
      { name: 'Jennifer', role: 'Verified Patient • 3 reviews', text: 'Been with West\'s for many years, they helped make caring for my grandparents easier and now I\'m house bound they help me too. The delivery staff are excellent, genuinely decent human beings, compassionate and friendly, all too rare these days.', rating: 5, service: 'Delivery Service' },
      { name: 'Charlotte Pattison', role: 'Verified Patient • 1 review', text: 'I\'ve been using West Chemist for atleast 8-10 years, and they are probably the best chemist I\'ve ever been to. The care they provide is unmatched, nothing is ever too much trouble. Genuinely great service.', rating: 5, service: 'General Pharmacy' },
      { name: 'Rushmi Sethi', role: 'Local Guide • 78 reviews', text: 'Excellent customer service and spacious. Clean and tidy Chemist that offered an efficient prescription collection service. Highly recommend.', rating: 5, service: 'Travel & Prescriptions' }
    ]
  },
  appointmentCta: {
    title: 'Personalised Weight Management',
    subtitle: 'TRANSFORM YOUR HEALTH',
    desc: 'Looking to achieve and maintain a healthier weight? West Chemist offers personalised weight management support tailored to your needs and goals. Our pharmacy team provides professional guidance, treatment information, and ongoing support to help you make informed decisions throughout your journey.',
    image: '/images/e0dc23d6-3cb0-4a6a-9076-058313605f8d.png',
    ctaText: 'Start Your Weight Loss Journey',
    ctaUrl: '/weight-loss',
    bullets: [
      'Personalized expert support',
      'In-person consultations available at our pharmacy',
      'Flexible appointment options, including evening slots'
    ]
  },
  footerCta: {
    title: 'Ready to take the next step?',
    ctaText: 'Book Now',
    ctaUrl: '/book-appointment'
  },
  seoSettings: {
    metaTitle: 'West Chemist — Expert Pharmaceutical & Health Services',
    metaDescription: 'West Chemist offers expert pharmaceutical care, travel vaccinations, weight loss programs, and health advice.',
    metaKeywords: 'pharmacy, travel health, vaccinations, Northampton, weight loss, health check',
    canonicalUrl: process.env.FRONTEND_URL || 'https://west-chemist-clinic-website.vercel.app/',
    logoUrl: '/images/ddfd45c4-3070-498a-9e4e-68f1fb48ad3e.png',
    ogTitle: 'West Chemist — Expert Pharmaceutical & Health Services',
    ogDescription: 'West Chemist offers expert pharmaceutical care, travel vaccinations, weight loss programs, and health advice.',
    ogImage: '/images/0a198cad-eabf-40b6-81dc-45dbd61ed432.png'
  }
};

// @desc    Get homepage configuration (Public)
// @route   GET /api/homepage
// @access  Public
const getHomepageContent = async (req, res) => {
  try {
    let cms = await HomepageCMS.findOne({ key: 'main' });
    if (!cms) {
      cms = await HomepageCMS.create(DEFAULT_HOMEPAGE_CONTENT);
      console.log('🌱 Homepage CMS content successfully auto-seeded!');
    } else {
      let updated = false;
      if (cms.aboutSection && cms.aboutSection.desc && (cms.aboutSection.desc.includes('East London') || cms.aboutSection.desc.startsWith('xperienced'))) {
        cms.aboutSection.desc = 'Our team of experienced pharmacists and professional pharmacy staff in Northampton are here to support you and your family through all stages of life.';
        if (Array.isArray(cms.aboutSection.features)) {
          cms.aboutSection.features = cms.aboutSection.features.map(f => ({
            ...f,
            desc: (f.desc || '').replace(/across Northampton & East London/g, 'in Northampton').replace(/across Northampton and East London/g, 'in Northampton')
          }));
        }
        cms.markModified('aboutSection');
        updated = true;
      }
      if (cms.seoSettings?.metaTitle?.includes('West Chemist Clinic')) {
        cms.seoSettings.metaTitle = cms.seoSettings.metaTitle.replace(/West Chemist Clinic/g, 'West Chemist');
        cms.seoSettings.metaDescription = cms.seoSettings.metaDescription.replace(/West Chemist Clinic/g, 'West Chemist').replace(/specialist health advice/g, 'expert health advice');
        cms.seoSettings.ogTitle = cms.seoSettings.ogTitle.replace(/West Chemist Clinic/g, 'West Chemist');
        cms.seoSettings.ogDescription = cms.seoSettings.ogDescription.replace(/West Chemist Clinic/g, 'West Chemist').replace(/specialist health advice/g, 'expert health advice');
        updated = true;
      }
      // Clean unverified heroStats (2K+, 98%) if stored in DB
      if (Array.isArray(cms.heroStats) && cms.heroStats.some(s => /2K\+|98%/i.test(s.number || ''))) {
        cms.heroStats = DEFAULT_HOMEPAGE_CONTENT.heroStats;
        cms.markModified('heroStats');
        updated = true;
      }
      // Clean outdated ID-upload / instant-confirmation wording in howItWorks
      if (cms.howItWorks && Array.isArray(cms.howItWorks.steps) && cms.howItWorks.steps.some(s => /passport|driving licence|instantly secure/i.test(s.desc || ''))) {
        cms.howItWorks = DEFAULT_HOMEPAGE_CONTENT.howItWorks;
        cms.markModified('howItWorks');
        updated = true;
      }
      // Clean unverified "thousands of patients" claim in testimonials
      if (cms.testimonials && cms.testimonials.desc && /thousands of patients/i.test(cms.testimonials.desc)) {
        cms.testimonials.desc = DEFAULT_HOMEPAGE_CONTENT.testimonials.desc;
        cms.markModified('testimonials');
        updated = true;
      }
      // Update legacy generic slide 1 to local Northampton pharmacy messaging
      if (Array.isArray(cms.heroSlides) && cms.heroSlides.length > 0 && cms.heroSlides[0].badge === 'Expert Healthcare') {
        cms.heroSlides[0] = DEFAULT_HOMEPAGE_CONTENT.heroSlides[0];
        cms.markModified('heroSlides');
        updated = true;
      }
      if (updated) {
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
      message: 'Server error fetching homepage contents',
      error: error.message
    });
  }
};

// @desc    Update homepage configuration (Admin/Private)
// @route   PUT /api/homepage
// @access  Private/Admin
const updateHomepageContent = async (req, res) => {
  try {
    let content = await HomepageCMS.findOne({ key: 'main' });
    
    if (!content) {
      content = new HomepageCMS({ key: 'main' });
    }
    
    // Assign fields
    if (req.body.heroSlides) content.heroSlides = req.body.heroSlides;
    if (req.body.heroStats) content.heroStats = req.body.heroStats;
    if (req.body.aboutSection) content.aboutSection = req.body.aboutSection;
    if (req.body.servicesSection) content.servicesSection = req.body.servicesSection;
    if (req.body.howItWorks) content.howItWorks = req.body.howItWorks;
    if (req.body.testimonials) content.testimonials = req.body.testimonials;
    if (req.body.appointmentCta) content.appointmentCta = req.body.appointmentCta;
    if (req.body.footerCta) content.footerCta = req.body.footerCta;
    if (req.body.seoSettings) content.seoSettings = req.body.seoSettings;
    
    await content.save();
    
    res.status(200).json({
      success: true,
      message: 'Homepage CMS content successfully updated and published!',
      data: content
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error updating homepage contents',
      error: error.message
    });
  }
};

// @desc    Re-seed homepage configuration (Admin/Private)
// @route   POST /api/homepage/seed
// @access  Private/Admin
const seedHomepageContent = async (req, res) => {
  try {
    const { section } = req.query;

    if (section) {
      let content = await HomepageCMS.findOne({ key: 'main' });
      if (!content) {
        content = await HomepageCMS.create(DEFAULT_HOMEPAGE_CONTENT);
      }

      switch (section) {
        case 'hero':
          content.heroSlides = DEFAULT_HOMEPAGE_CONTENT.heroSlides;
          content.heroStats = DEFAULT_HOMEPAGE_CONTENT.heroStats;
          break;
        case 'about':
          content.aboutSection = DEFAULT_HOMEPAGE_CONTENT.aboutSection;
          break;
        case 'services':
          content.servicesSection = DEFAULT_HOMEPAGE_CONTENT.servicesSection;
          break;
        case 'how':
          content.howItWorks = DEFAULT_HOMEPAGE_CONTENT.howItWorks;
          break;
        case 'testimonials':
          content.testimonials = DEFAULT_HOMEPAGE_CONTENT.testimonials;
          break;
        case 'weightLossCta':
          content.appointmentCta = DEFAULT_HOMEPAGE_CONTENT.appointmentCta;
          break;
        case 'seo':
          content.seoSettings = DEFAULT_HOMEPAGE_CONTENT.seoSettings;
          break;
        default:
          return res.status(400).json({
            success: false,
            message: `Invalid section '${section}' specified for reset`
          });
      }

      await content.save();
      return res.status(200).json({
        success: true,
        message: `Homepage CMS section "${section}" reset successfully!`,
        data: content
      });
    }

    await HomepageCMS.deleteOne({ key: 'main' });
    const content = await HomepageCMS.create(DEFAULT_HOMEPAGE_CONTENT);
    
    res.status(200).json({
      success: true,
      message: 'Homepage CMS configurations re-seeded successfully!',
      data: content
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error re-seeding homepage contents',
      error: error.message
    });
  }
};

module.exports = {
  getHomepageContent,
  updateHomepageContent,
  seedHomepageContent
};
