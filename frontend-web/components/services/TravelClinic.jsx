"use client";
import React, { useState, useEffect, useRef } from 'react';
import { API_URL, getImageUrl } from '@/config';
import './TravelClinic.css';

const DEFAULT_TRAVEL_HEADER = {
    eyebrow: 'Health Abroad',
    title: 'Travel Clinic',
    desc: 'Destination-specific travel health advice and essential vaccinations for your safety abroad. Book a private consultation with our travel health experts.'
};

export default function TravelClinic({ initialHeader }) {
    const listRef = useRef(null);
    const [services, setServices] = useState([]);
    const [header, setHeader] = useState(() => ({ ...DEFAULT_TRAVEL_HEADER, ...(initialHeader || {}) }));

    useEffect(() => {
        if (initialHeader) {
            setHeader(prev => ({ ...prev, ...initialHeader }));
        }
    }, [initialHeader]);

    useEffect(() => {
        const fetchServices = async () => {
            try {
                const res = await fetch(`${API_URL}/api/services`);
                const json = await res.json();
                if (res.ok && json.success && Array.isArray(json.data)) {
                    // Filter for Travel Clinic category
                    const travelSrvs = json.data.filter(s => (s.parentCategory || '').toLowerCase() === 'travel clinic');
                    setServices(travelSrvs);
                }
            } catch (err) {
                console.error("Failed to fetch Travel Clinic services: ", err);
            }
        };
        fetchServices();
    }, []);

    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('tc_revealed');
                }
            });
        }, { threshold: 0.1 });

        const cards = listRef.current?.querySelectorAll('.tc_card');
        if (cards) {
            cards.forEach(card => observer.observe(card));
        }

        return () => observer.disconnect();
    }, [services]);

    if (services.length === 0) {
        return null;
    }

    return (
        <section className="tc_section">
            <div className="tc_container">
                <div className="tc_header">
                    {header.eyebrow && <span className="tc_eyebrow">{header.eyebrow}</span>}
                    <h2 className="tc_title">{header.title}</h2>
                    <p className="tc_desc">{header.desc}</p>
                </div>

                <div className="tc_grid" ref={listRef}>
                    {services.map((s, idx) => (
                        <div 
                            className="tc_card" 
                            key={s._id || idx} 
                            style={{ 
                                '--delay': `${idx * 0.05}s`,
                                '--bg': s.color || '#008473'
                            }}
                        >
                            <div className="tc_img_wrap">
                                <img 
                                    src={getImageUrl(s.img)} 
                                    alt={s.title} 
                                    className="tc_img" 
                                    onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1500835595300-478db374780d?w=600&q=80'; }}
                                />
                                <div className="tc_tag">{s.cat || 'Vaccination'}</div>
                            </div>

                            <div className="tc_info">
                                <h3 className="tc_card_title">{s.title}</h3>
                                {s.price && (
                                    <div style={{ fontSize: '0.88rem', fontWeight: 800, color: '#008473', marginBottom: '6px' }}>
                                        {s.price}{s.priceNote ? ` • ${s.priceNote}` : ''}
                                    </div>
                                )}
                                <p className="tc_card_desc">{s.desc}</p>

                                <div className="tc_actions">
                                    <button 
                                        className="tc_btn_view"
                                        onClick={() => window.location.href = `/services/${s.slug}`}
                                    >
                                        View Details
                                    </button>
                                    <button 
                                        className="tc_btn_book"
                                        onClick={() => window.location.href = `/book-appointment?service=${encodeURIComponent(s.title)}`}
                                    >
                                        Book Now
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
