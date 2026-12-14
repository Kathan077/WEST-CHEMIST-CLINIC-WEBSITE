"use client";

import React, { useEffect, useState, useRef } from 'react';
import Link from 'next/link';
import { API_URL, getImageUrl } from '@/config';
import './WeightLossCTA.css';

const DEFAULT_WL = {
    title: 'Personalised Weight Management',
    desc: 'Looking to achieve and maintain a healthier weight safely? West Chemist offers private, pharmacist-led consultations focused on your overall health, lifestyle, and clinical suitability. All treatment options are subject to clinical assessment, and booking a consultation does not guarantee medication will be prescribed.',
    image: '/images/e0dc23d6-3cb0-4a6a-9076-058313605f8d.png',
    ctaText: 'Book a Weight Management Consultation',
    ctaUrl: '/weight-loss',
    bullets: [
        'Comprehensive clinical assessment & medical history review',
        'In-person consultations in our Northampton pharmacy',
        'Individualised lifestyle, nutritional & ongoing monitoring support'
    ]
};

export default function WeightLossCTA() {
    const sectionRef = useRef(null);
    const [wlData, setWlData] = useState(DEFAULT_WL);

    // Initial scroll reveal observers
    useEffect(() => {
        const io = new IntersectionObserver(
            (entries) => entries.forEach((e) => {
                if (e.isIntersecting) {
                    e.target.classList.add('wl_visible');
                    io.unobserve(e.target);
                }
            }),
            { threshold: 0.15 }
        );

        const els = sectionRef.current?.querySelectorAll('.wl_reveal') ?? [];
        els.forEach((el) => io.observe(el));

        return () => io.disconnect();
    }, [wlData]);

    useEffect(() => {
        const loadCMS = async () => {
            try {
                const res = await fetch(`${API_URL}/api/homepage`, { cache: 'no-store' });
                const json = await res.json();
                if (json.success && json.data && json.data.appointmentCta) {
                    const sec = json.data.appointmentCta;
                    const cleanedDesc = (sec.desc || DEFAULT_WL.desc)
                        .replace(/PHARMACY team/gi, 'pharmacy team')
                        .replace(/online/gi, 'in-person');
                    const cleanedBullets = (sec.bullets && sec.bullets.length > 0)
                        ? sec.bullets.map(b => b.replace(/In-person or secure online consultations available/gi, 'In-person consultations available at our pharmacy').replace(/online/gi, 'in-person'))
                        : DEFAULT_WL.bullets;

                    const rawCtaText = (sec.ctaText || DEFAULT_WL.ctaText)
                        .replace(/Start Your Weight Loss Journey/gi, 'Book a Weight Management Consultation');
                    setWlData({
                        title: sec.title || DEFAULT_WL.title,
                        desc: cleanedDesc,
                        image: sec.image || DEFAULT_WL.image,
                        ctaText: rawCtaText,
                        ctaUrl: sec.ctaUrl || DEFAULT_WL.ctaUrl,
                        bullets: cleanedBullets
                    });
                }
            } catch (err) {
                console.error("Failed to load WeightLossCTA CMS details:", err);
            }
        };
        loadCMS();
    }, []);

    // 3D parallax for picture
    const handleMouseMove = (e) => {
        const card = e.currentTarget;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = ((y - centerY) / centerY) * 8; 
        const rotateY = ((x - centerX) / centerX) * -8;

        card.style.setProperty('--rx', `${rotateX}deg`);
        card.style.setProperty('--ry', `${rotateY}deg`);
    };

    const resetMove = (e) => {
        const card = e.currentTarget;
        card.style.setProperty('--rx', '0deg');
        card.style.setProperty('--ry', '0deg');
    };

    return (
        <section className="wl_section" ref={sectionRef}>
            <div className="wl_container">
                
                {/* ── Left Content Box ── */}
                <div className="wl_content">
                    <h2 className="wl_title wl_reveal" style={{ '--delay': '0ms' }}>
                        {wlData.title?.split('Toward Better Health')[0]}
                        {wlData.title?.includes('Toward Better Health') && (
                            <span className="wl_title_accent">Toward Better Health</span>
                        )}
                        {wlData.title?.split('Toward Better Health')[1]}
                    </h2>
                    
                    <div className="wl_actions wl_reveal" style={{ '--delay': '150ms' }}>
                        <Link href={wlData.ctaUrl || "/book-appointment"} className="wl_btn wl_btn_solid">
                            {wlData.ctaText}
                        </Link>
                    </div>

                    <p className="wl_desc wl_reveal" style={{ '--delay': '300ms' }}>
                        {wlData.desc}
                    </p>

                    {wlData.bullets && wlData.bullets.length > 0 && (
                        <ul className="wl_list wl_reveal" style={{ '--delay': '450ms' }}>
                            {wlData.bullets.map((b, idx) => (
                                <li key={idx}>{b}</li>
                            ))}
                        </ul>
                    )}
                </div>

                {/* ── Right Image Box ── */}
                <div 
                    className="wl_image_box wl_reveal" 
                    style={{ '--delay': '200ms' }}
                    onMouseMove={handleMouseMove}
                    onMouseLeave={resetMove}
                >
                    <div className="wl_image_inner">
                        <img 
                            src={getImageUrl(wlData.image) || null} 
                            alt="Weight Management Consultation" 
                            className="wl_img" 
                        />
                        
                        {/* ── Floating Badges ── */}
                        
                        {/* Floating Journey Badge */}
                        <Link href={wlData.ctaUrl || "/book-appointment"} className="wl_badge red_badge">
                            <span className="journey_badge_line1">Your Journey</span>
                            <span className="journey_badge_line2">Starts Here</span>
                        </Link>
                    </div>
                </div>

            </div>
        </section>
    );
}

