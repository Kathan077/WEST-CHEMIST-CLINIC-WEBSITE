"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { API_URL, getImageUrl } from '@/config';
import './WeightLoss.css';

const COMPLIANCE_DISCLAIMER =
    'All treatment options are subject to clinical eligibility, suitability and professional assessment. Booking a consultation does not guarantee that medication will be prescribed or supplied.';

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

export default function WeightLossContent({ initialCMS }) {
    const [faqActive, setFaqActive] = useState({});
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);

    const buildInitialCMS = (data) => ({
        hero: {
            tag: data?.hero?.tag ?? 'Private Weight Management Clinic',
            title: data?.hero?.title ?? 'Professional support for your',
            highlight: data?.hero?.highlight ?? 'weight management journey',
            desc: data?.hero?.desc ?? 'Achieving sustainable weight management can be challenging, and safe, long-term progress requires proper medical oversight. At West Chemist, our weight management clinic offers private, pharmacist-led consultations focused on your overall health, lifestyle, and clinical suitability.',
            btn1Text: data?.hero?.btn1Text ?? 'Book a Weight Management Consultation',
            btn1Url: data?.hero?.btn1Url ?? '/book-appointment?service=Weight%20Management%20Consultation',
            btn2Text: data?.hero?.btn2Text ?? 'What Your Consultation Includes',
            btn2Url: data?.hero?.btn2Url ?? '#comparison'
        },
        treatmentsHeader: {
            subtitle: data?.treatmentsHeader?.subtitle ?? 'Private Weight Management Clinic',
            title: data?.treatmentsHeader?.title ?? 'What Your Consultation Includes',
            desc: data?.treatmentsHeader?.desc ?? 'Every patient begins with a private face-to-face consultation at our Northampton pharmacy, focused on clinical assessment, individualised lifestyle guidance, and safe ongoing monitoring.'
        },
        comparisonTable: {
            subtitle: data?.comparisonTable?.subtitle ?? 'Consultation Overview',
            title: data?.comparisonTable?.title ?? 'What Your Consultation Includes',
            desc: data?.comparisonTable?.desc ?? 'Understand how our pharmacist-led consultation covers clinical assessment, medical history review, nutritional guidance, and ongoing monitoring.',
            col1Name: data?.comparisonTable?.col1Name ?? 'Focus Area',
            col2Name: data?.comparisonTable?.col2Name ?? 'Initial Consultation',
            col3Name: data?.comparisonTable?.col3Name ?? 'Ongoing Support',
            rows: Array.isArray(data?.comparisonTable?.rows) && data.comparisonTable.rows.length > 0
                ? data.comparisonTable.rows
                : DEFAULT_ROWS
        },
        howItWorks: {
            subtitle: data?.howItWorks?.subtitle ?? 'Your Journey',
            title: data?.howItWorks?.title ?? 'How Our Weight Management Clinic Works',
            desc: data?.howItWorks?.desc ?? 'A safe, structured, and pharmacist-led consultation process at our Northampton pharmacy.',
            steps: Array.isArray(data?.howItWorks?.steps) && data.howItWorks.steps.length > 0
                ? data.howItWorks.steps
                : DEFAULT_STEPS
        },
        faqs: {
            subtitle: data?.faqs?.subtitle ?? 'Support',
            title: data?.faqs?.title ?? 'Frequently Asked Questions',
            desc: data?.faqs?.desc ?? 'Find clear, direct answers about our private weight management consultation service.',
            items: Array.isArray(data?.faqs?.items) && data.faqs.items.length > 0
                ? data.faqs.items
                : DEFAULT_FAQS
        },
        cta: {
            eyebrow: data?.cta?.eyebrow ?? 'Important Information',
            title: data?.cta?.title ?? 'Ready to Book a Weight Management Consultation?',
            desc: data?.cta?.desc ?? 'Book a private, in-person clinical assessment with our GPhC-registered pharmacist at our Northampton pharmacy.',
            btnText: data?.cta?.btnText ?? 'Book a Weight Management Consultation',
            btnUrl: data?.cta?.btnUrl ?? '/book-appointment?service=Weight%20Management%20Consultation',
            note: data?.cta?.note ?? COMPLIANCE_DISCLAIMER
        }
    });

    const [cms, setCms] = useState(() => buildInitialCMS(initialCMS));

    const toggleFaq = (index) => {
        setFaqActive(prev => ({
            ...prev,
            [index]: !prev[index]
        }));
    };

    useEffect(() => {
        // Fetch CMS Data
        const fetchCMS = async () => {
            try {
                const res = await fetch(`${API_URL}/api/weight-loss/cms?t=${Date.now()}`, { cache: 'no-store' });
                const json = await res.json();
                if (res.ok && json.success && json.data) {
                    setCms(prev => ({
                        ...prev,
                        hero: { ...prev.hero, ...(json.data.hero || {}) },
                        treatmentsHeader: { ...prev.treatmentsHeader, ...(json.data.treatmentsHeader || {}) },
                        comparisonTable: {
                            ...prev.comparisonTable,
                            ...(json.data.comparisonTable || {}),
                            rows: Array.isArray(json.data.comparisonTable?.rows) && json.data.comparisonTable.rows.length > 0
                                ? json.data.comparisonTable.rows
                                : prev.comparisonTable.rows
                        },
                        howItWorks: {
                            ...prev.howItWorks,
                            ...(json.data.howItWorks || {}),
                            steps: Array.isArray(json.data.howItWorks?.steps) && json.data.howItWorks.steps.length > 0
                                ? json.data.howItWorks.steps
                                : prev.howItWorks.steps
                        },
                        faqs: {
                            ...prev.faqs,
                            ...(json.data.faqs || {}),
                            items: Array.isArray(json.data.faqs?.items) && json.data.faqs.items.length > 0
                                ? json.data.faqs.items
                                : prev.faqs.items
                        },
                        cta: { ...prev.cta, ...(json.data.cta || {}) }
                    }));
                }
            } catch (err) {
                console.error("Error loading dynamic CMS in WeightLossContent:", err);
            }
        };

        // Fetch Services Data — exclude named Prescription-Only Medicine product listings from public promotional cards
        const fetchServices = async () => {
            try {
                const res = await fetch(`${API_URL}/api/services`);
                const json = await res.json();
                if (res.ok && json.success && Array.isArray(json.data)) {
                    const wlSrvs = json.data.filter(s => {
                        const slug = (s.slug || '').toLowerCase();
                        const cat = (s.cat || '').toLowerCase();
                        const parentCat = (s.parentCategory || '').toLowerCase();
                        const title = (s.title || '').toLowerCase();
                        const isNamedPOM = (
                            slug === 'wegovy' ||
                            slug === 'mounjaro' ||
                            slug === 'wegovy-pills' ||
                            title.includes('wegovy') ||
                            title.includes('mounjaro') ||
                            title.includes('ozempic') ||
                            title.includes('saxenda')
                        );
                        if (isNamedPOM) return false;
                        return (
                            cat.includes('weight') ||
                            parentCat.includes('weight') ||
                            title.includes('weight') ||
                            slug.includes('weight')
                        );
                    });

                    if (wlSrvs.length > 0) {
                        setServices(wlSrvs);
                    } else {
                        setServices([
                            {
                                _id: 'wl-consult-default',
                                slug: 'weight-loss-management',
                                cat: 'Weight Management Consultation',
                                title: 'Private Weight Management Consultation',
                                desc: 'A confidential face-to-face clinical assessment with our Northampton pharmacist covering BMI checks, health screening, lifestyle coaching, and tailored clinical options.',
                                img: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=600&q=80',
                                features: [
                                    'Private consultation room in Northampton',
                                    'Clinical BMI & medical history review',
                                    'Personalised nutrition & lifestyle support',
                                    'Ongoing pharmacist monitoring & follow-up'
                                ]
                            }
                        ]);
                    }
                }
            } catch (err) {
                console.error("Error loading dynamic services in WeightLossContent:", err);
            } finally {
                setLoading(false);
            }
        };

        fetchCMS();
        fetchServices();
    }, []);

    const displayServices = services;

    return (
        <div className="wl_page_wrapper">
            {/* ── HERO BANNER ── */}
            <section className="wl_hero_banner">
                <div className="wl_hero_container">
                    <div className="wl_hero_info">
                        {cms.hero.tag && <span className="wl_hero_tag">{cms.hero.tag}</span>}
                        <h1 className="wl_hero_title">
                            {cms.hero.title} {cms.hero.highlight && <span>{cms.hero.highlight}</span>}
                        </h1>
                        <p className="wl_hero_description">
                            {cms.hero.desc}
                        </p>
                        <div className="wl_hero_buttons">
                            <Link href={cms.hero.btn1Url || "/book-appointment?service=Weight%20Management%20Consultation"} className="wl_btn_primary">
                                {cms.hero.btn1Text || 'Book a Weight Management Consultation'}
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <line x1="5" y1="12" x2="19" y2="12"></line>
                                    <polyline points="12 5 19 12 12 19"></polyline>
                                </svg>
                            </Link>
                            {cms.hero.btn2Text && (
                                <a href={cms.hero.btn2Url || "#comparison"} className="wl_btn_secondary">
                                    {cms.hero.btn2Text}
                                </a>
                            )}
                        </div>
                        <div style={{
                            marginTop: '20px',
                            padding: '12px 16px',
                            background: 'rgba(255, 255, 255, 0.12)',
                            borderLeft: '3px solid #67E8D8',
                            borderRadius: '8px',
                            fontSize: '0.88rem',
                            lineHeight: 1.5,
                            color: '#F8FAFC',
                            maxWidth: '640px'
                        }}>
                            <strong>Important Information:</strong> {COMPLIANCE_DISCLAIMER}
                        </div>
                    </div>
                </div>
            </section>

            {/* ── TREATMENTS SECTION ── */}
            <section className="wl_treatments_section">
                <div className="wl_section_container">
                    <div className="wl_section_header">
                        {cms.treatmentsHeader.subtitle && <span className="wl_section_subtitle">{cms.treatmentsHeader.subtitle}</span>}
                        <h2 className="wl_section_title">{cms.treatmentsHeader.title}</h2>
                        <p className="wl_section_desc">
                            {cms.treatmentsHeader.desc}
                        </p>
                    </div>

                    <div className="wl_treatment_grid">
                        {displayServices.map(s => (
                            <div className="wl_treatment_card" key={s._id}>
                                <div className="wl_card_image_wrapper">
                                    <img
                                        src={getImageUrl(s.img)}
                                        alt={s.title}
                                        className="wl_card_image"
                                        onError={(e) => {
                                            e.target.src = "https://images.unsplash.com/photo-1584308919139-332c34f370d5?w=600&q=80";
                                        }}
                                    />
                                    <span className="wl_card_cat">{s.cat || 'Weight Loss'}</span>
                                </div>
                                <div className="wl_card_content">
                                    <h3 className="wl_card_title">{s.title}</h3>
                                    <p className="wl_card_desc">{s.desc}</p>
                                    {Array.isArray(s.features) && s.features.length > 0 && (
                                        <ul className="wl_card_features">
                                            {s.features.map((feat, idx) => (
                                                <li key={idx}>
                                                    <span className="wl_feature_icon">✓</span> {feat}
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                    <div className="wl_card_actions">
                                        <Link href={`/services/${s.slug || s.title.toLowerCase().replace(/\s+/g, '-')}`} className="wl_card_btn_view">Learn More</Link>
                                        <Link href={`/book-appointment?service=${encodeURIComponent(s.title)}`} className="wl_card_btn_book">Book Now</Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── COMPARISON TABLE ── */}
            <section id="comparison" className="wl_comparison_section">
                <div className="wl_section_container">
                    <div className="wl_section_header">
                        {cms.comparisonTable.subtitle && <span className="wl_section_subtitle">{cms.comparisonTable.subtitle}</span>}
                        <h2 className="wl_section_title">{cms.comparisonTable.title}</h2>
                        <p className="wl_section_desc">
                            {cms.comparisonTable.desc}
                        </p>
                    </div>

                    <div className="wl_table_responsive">
                        <table className="wl_comparison_table">
                            <thead>
                                <tr>
                                    <th>{cms.comparisonTable.col1Name || 'Stage'}</th>
                                    <th>{cms.comparisonTable.col2Name || 'Initial Consultation'}</th>
                                    <th>{cms.comparisonTable.col3Name || 'Ongoing Support'}</th>
                                </tr>
                            </thead>
                            <tbody>
                                {(cms.comparisonTable.rows || []).map((row, idx) => (
                                    <tr key={row._id || idx}>
                                        <td className="wl_table_param">{row.parameter}</td>
                                        <td>
                                            {row.badge1 ? (
                                                <span className={`wl_badge_pill ${row.badge1}`}>{row.col1}</span>
                                            ) : (
                                                row.col1
                                            )}
                                        </td>
                                        <td>
                                            {row.badge2 ? (
                                                <span className={`wl_badge_pill ${row.badge2}`}>{row.col2}</span>
                                            ) : (
                                                row.col2
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            {/* ── HOW IT WORKS ── */}
            <section className="wl_how_it_works_section">
                <div className="wl_section_container">
                    <div className="wl_section_header">
                        {cms.howItWorks.subtitle && <span className="wl_section_subtitle">{cms.howItWorks.subtitle}</span>}
                        <h2 className="wl_section_title">{cms.howItWorks.title}</h2>
                        <p className="wl_section_desc">
                            {cms.howItWorks.desc}
                        </p>
                    </div>

                    <div className="wl_timeline_grid">
                        {(cms.howItWorks.steps || []).map((step, idx) => (
                            <div className="wl_timeline_step" key={step._id || idx}>
                                <div className="wl_step_num">{step.stepNumber || idx + 1}</div>
                                <h3 className="wl_step_title">{step.title}</h3>
                                <p className="wl_step_desc">{step.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── FAQ SECTION ── */}
            <section className="wl_faq_section">
                <div className="wl_section_container">
                    <div className="wl_section_header">
                        {cms.faqs.subtitle && <span className="wl_section_subtitle">{cms.faqs.subtitle}</span>}
                        <h2 className="wl_section_title">{cms.faqs.title}</h2>
                        <p className="wl_section_desc">
                            {cms.faqs.desc}
                        </p>
                    </div>

                    <div className="wl_faq_list">
                        {(cms.faqs.items || []).map((item, idx) => (
                            <div className={`wl_faq_item ${faqActive[idx] ? 'active' : ''}`} key={item._id || idx}>
                                <button className="wl_faq_question" onClick={() => toggleFaq(idx)}>
                                    <span>{item.question}</span>
                                    <svg
                                        width="16"
                                        height="16"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="3"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        className="wl_faq_arrow"
                                    >
                                        <path d="m6 9 6 6 6-6" />
                                    </svg>
                                </button>
                                <div className="wl_faq_answer">
                                    <div className="wl_faq_answer_inner">
                                        <p>{item.answer}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── CTA BANNER ── */}
            <section className="wl_cta_section">
                <div className="wl_cta_container">
                    {cms.cta.eyebrow && <span className="wl_cta_eyebrow">{cms.cta.eyebrow}</span>}
                    <h2 className="wl_cta_title">{cms.cta.title}</h2>
                    <p className="wl_cta_desc">
                        {cms.cta.desc}
                    </p>
                    <Link href={cms.cta.btnUrl || "/book-appointment?service=Weight%20Management%20Consultation"} className="wl_cta_btn">
                        {cms.cta.btnText || 'Book a Weight Management Consultation'}
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="5" y1="12" x2="19" y2="12"></line>
                            <polyline points="12 5 19 12 12 19"></polyline>
                        </svg>
                    </Link>
                    <p className="wl_cta_note">
                        {cms.cta.note && cms.cta.note.includes('does not guarantee')
                            ? cms.cta.note
                            : COMPLIANCE_DISCLAIMER}
                    </p>
                </div>
            </section>
        </div>
    );
}
