"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { API_URL } from '../../config';
import './Navbar.css';

const VACCINE_SLUGS = [
    'vaccine-meningitis',
    'nhs-meningitis-b',
    'chickenpox-vaccine',
    'vaccine-chikungunya',
    'nhs-shingles',
    'hpv-vaccine',
    'vaccine-rabies',
    'vaccine-hepatitis-b',
    'vaccine-typhoid',
    'vaccine-japanese-encephalitis'
];

const DEFAULT_VACCINE_SERVICES = [
    { title: "Meningitis", slug: "vaccine-meningitis" },
    { title: "Meningitis B Vaccination", slug: "nhs-meningitis-b" },
    { title: "Chickenpox", slug: "chickenpox-vaccine" },
    { title: "Chikungunya Vaccine", slug: "vaccine-chikungunya" },
    { title: "Shingles", slug: "nhs-shingles" },
    { title: "HPV", slug: "hpv-vaccine" },
    { title: "Rabies", slug: "vaccine-rabies" },
    { title: "Hepatitis", slug: "vaccine-hepatitis-b" },
    { title: "Typhoid", slug: "vaccine-typhoid" },
    { title: "Japanese Encephalitis", slug: "vaccine-japanese-encephalitis" }
];

const isWeightLoss = (s) => {
    const slug = (s.slug || '').toLowerCase();
    return slug === 'wegovy' || slug === 'mounjaro' || slug === 'wegovy-pills';
};

const isVaccination = (s) => {
    if (isWeightLoss(s)) return false;
    
    const slug = (s.slug || '').toLowerCase();
    const cat = (s.cat || '').toLowerCase();
    const parentCat = (s.parentCategory || '').toLowerCase();
    const title = (s.title || '').toLowerCase();
    
    if (parentCat === 'travel clinic') return false;
    
    return (
        parentCat === 'vaccination services' ||
        VACCINE_SLUGS.includes(slug) ||
        parentCat.includes('vacc') ||
        cat.includes('vacc') ||
        cat.includes('immuniz') ||
        title.includes('vaccin') ||
        title.includes('immunis') ||
        title.includes('immuniz') ||
        title.includes('flu') ||
        title.includes('covid') ||
        title.includes('meningitis') ||
        title.includes('shingles') ||
        title.includes('chickenpox') ||
        title.includes('hpv') ||
        title.includes('rabies') ||
        title.includes('hepatitis') ||
        title.includes('typhoid') ||
        title.includes('yellow fever') ||
        title.includes('dengue') ||
        title.includes('chikungunya') ||
        title.includes('encephalitis') ||
        title.includes('dtp') ||
        title.includes('mmr') ||
        title.includes('cholera')
    );
};

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [dropdownForceClose, setDropdownForceClose] = useState(false);

    // Accordion toggles for mobile view
    const [mobileDropdowns, setMobileDropdowns] = useState({
        services: false,
        weightLoss: false,
        vaccination: false
    });

    const [categories, setCategories] = useState([]);
    const [services, setServices] = useState([]);
    const [weightLossServices, setWeightLossServices] = useState([]);
    const [vaccinationServices, setVaccinationServices] = useState([]);
    const [activeCategory, setActiveCategory] = useState(null);

    useEffect(() => {
        const fetchNavData = async () => {
            try {
                const [catRes, srvRes] = await Promise.all([
                    fetch(`${API_URL}/api/categories`),
                    fetch(`${API_URL}/api/services`)
                ]);
                const catJson = await catRes.json();
                const srvJson = await srvRes.json();

                if (catJson.success && catJson.data) {
                    const filteredCats = catJson.data.filter(c => {
                        const name = (c.name || '').toLowerCase();
                        return !name.includes('vacc') && !name.includes('weight');
                    });
                    if (!filteredCats.some(c => (c.name || '').toLowerCase() === 'travel clinic')) {
                        filteredCats.push({ _id: 'cat_travel_clinic', name: 'Travel Clinic', slug: 'travel-clinic' });
                    }
                    setCategories(filteredCats);
                }
                if (srvJson.success && srvJson.data) {
                    const allSrvs = srvJson.data;

                    // Filter weight loss services from database
                    const wlSrvs = allSrvs.filter(s => {
                        const slug = (s.slug || '').toLowerCase();
                        const cat = (s.cat || '').toLowerCase();
                        const parentCat = (s.parentCategory || '').toLowerCase();
                        const title = (s.title || '').toLowerCase();
                        return (
                            slug === 'wegovy' ||
                            slug === 'mounjaro' ||
                            cat.includes('weight') ||
                            parentCat.includes('weight') ||
                            title.includes('weight') ||
                            title.includes('wegovy') ||
                            title.includes('mounjaro') ||
                            title.includes('ozempic') ||
                            title.includes('saxenda') ||
                            title.includes('slimming') ||
                            slug.includes('weight') ||
                            slug.includes('wegovy') ||
                            slug.includes('mounjaro')
                        );
                    });
                    setWeightLossServices(wlSrvs);

                    // Filter vaccination services from database (matches /vaccination page data exactly)
                    const vSrvs = allSrvs.filter(s => 
                        (s.parentCategory || '').toLowerCase() === 'vaccination services' ||
                        VACCINE_SLUGS.includes(s.slug)
                    );
                    setVaccinationServices(vSrvs);

                    // General PHARMACY services for Services hover dropdown (non-weight-loss, includes Travel Clinic)
                    const filteredSrvs = allSrvs.filter(s => !isWeightLoss(s));
                    setServices(filteredSrvs);
                }
            } catch (err) {
                console.error("Error loading dynamic navbar items:", err);
            }
        };
        fetchNavData();
    }, []);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleLinkClick = () => {
        setIsOpen(false);
        setDropdownForceClose(true);
        // Reset mobile accordions when navigating
        setMobileDropdowns({
            services: false,
            weightLoss: false,
            vaccination: false
        });
        setActiveCategory(null);
        // Reset force close after a short delay so it can open again on next hover
        setTimeout(() => setDropdownForceClose(false), 500);
    };

    const toggleMobileDropdownDirect = (key) => {
        setMobileDropdowns(prev => ({
            ...prev,
            [key]: !prev[key]
        }));
    };

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };



    return (
        <>
            <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
                {/* Logo */}
                <div className="logo_container">
                    <Link href="/" onClick={handleLinkClick}>
                        <img
                            src="/images/ddfd45c4-3070-498a-9e4e-68f1fb48ad3e.png"
                            alt="West Chemist Logo"
                            className="logo_img"
                        />
                    </Link>
                </div>

                <div className={`nav_links ${isOpen ? 'active' : ''}`}>
                    {/* Mobile Drawer Header */}
                    <div className="drawer_header">
                        <img src="/images/ddfd45c4-3070-498a-9e4e-68f1fb48ad3e.png" alt="West Chemist" className="drawer_logo" />
                        <div className="close_drawer" onClick={() => setIsOpen(false)}>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <line x1="18" y1="6" x2="6" y2="18"></line>
                                <line x1="6" y1="6" x2="18" y2="18"></line>
                            </svg>
                        </div>
                    </div>

                    <Link href="/" className="nav_link" onClick={handleLinkClick}>Home</Link>
                    <Link href="/about" className="nav_link" onClick={handleLinkClick}>About Us</Link>
                    <Link href="/weight-loss" className="nav_link" onClick={handleLinkClick}>Weight Management</Link>

                    <div className={`nav_dropdown_container ${dropdownForceClose ? 'force_close' : ''} ${mobileDropdowns.services ? 'mobile_open' : ''}`}>
                        <Link href="/services" className="nav_link" onClick={handleLinkClick}>
                            Services
                            <span className="dropdown_icon_wrapper" onClick={(e) => {
                                if (window.innerWidth <= 1024) {
                                    e.preventDefault();
                                    e.stopPropagation();
                                    toggleMobileDropdownDirect('services');
                                }
                            }}>
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className={`dropdown_icon ${mobileDropdowns.services ? 'rotated' : ''}`}>
                                    <path d="m6 9 6 6 6-6" />
                                </svg>
                            </span>
                        </Link>
                        <div className="nav_dropdown">
                            <div className="dropdown_inner">
                                {categories.length > 0 && services.length > 0 ? (
                                    categories.map(cat => {
                                        const catServices = services.filter(s => {
                                            const parent = (s.parentCategory || '').toLowerCase();
                                            const cName = cat.name.toLowerCase();
                                            if (parent === 'vaccination services') return false;
                                            if (cName.includes('travel')) {
                                                return parent === 'travel clinic';
                                            }
                                            return parent === cName;
                                        });
                                        if (catServices.length === 0) return null;
                                        const isExpanded = activeCategory === cat.name;
                                        return (
                                            <div className={`dropdown_group ${isExpanded ? 'expanded' : ''}`} key={cat._id || cat.name}>
                                                <div
                                                    className="group_title_toggle"
                                                    onClick={(e) => {
                                                        e.preventDefault();
                                                        e.stopPropagation();
                                                        setActiveCategory(isExpanded ? null : cat.name);
                                                    }}
                                                >
                                                    <span className="group_title">{cat.name}</span>
                                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="category_chevron">
                                                        <path d="m6 9 6 6 6-6" />
                                                    </svg>
                                                </div>
                                                <div className="group_services_grid">
                                                    {catServices.map(s => (
                                                        <Link
                                                            key={s._id || s.slug}
                                                            href={`/services/${s.slug || s.title.toLowerCase().replace(/\s+/g, '-')}`}
                                                            className="dropdown_item"
                                                            onClick={handleLinkClick}
                                                        >
                                                            {s.title}
                                                        </Link>
                                                    ))}
                                                </div>
                                            </div>
                                        );
                                    })
                                ) : (
                                    <>
                                        <div className={`dropdown_group ${activeCategory === 'NHS Services (Pharmacy First)' ? 'expanded' : ''}`}>
                                            <div
                                                className="group_title_toggle"
                                                onClick={(e) => {
                                                    e.preventDefault();
                                                    e.stopPropagation();
                                                    setActiveCategory(activeCategory === 'NHS Services (Pharmacy First)' ? null : 'NHS Services (Pharmacy First)');
                                                }}
                                            >
                                                <span className="group_title">NHS Services (Pharmacy First)</span>
                                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="category_chevron">
                                                    <path d="m6 9 6 6 6-6" />
                                                </svg>
                                            </div>
                                            <div className="group_services_grid">
                                                <Link href="/services/otitis-media-service" className="dropdown_item" onClick={handleLinkClick}>Otitis Media (1–17)</Link>
                                                <Link href="/services/impetigo-service" className="dropdown_item" onClick={handleLinkClick}>Impetigo</Link>
                                                <Link href="/services/urinary-tract-infection-service" className="dropdown_item" onClick={handleLinkClick}>UTI Treatment</Link>
                                                <Link href="/services/infected-bites-service" className="dropdown_item" onClick={handleLinkClick}>Infected Bites</Link>
                                                <Link href="/services/shingles-service" className="dropdown_item" onClick={handleLinkClick}>Shingles</Link>
                                                <Link href="/services/sore-throat-service" className="dropdown_item" onClick={handleLinkClick}>Sore Throat</Link>
                                                <Link href="/services/sinusitis-service" className="dropdown_item" onClick={handleLinkClick}>Sinusitis</Link>
                                            </div>
                                        </div>
                                        <div className={`dropdown_group ${activeCategory === 'NHS Pharmacy Services' ? 'expanded' : ''}`}>
                                            <div
                                                className="group_title_toggle"
                                                onClick={(e) => {
                                                    e.preventDefault();
                                                    e.stopPropagation();
                                                    setActiveCategory(activeCategory === 'NHS Pharmacy Services' ? null : 'NHS Pharmacy Services');
                                                }}
                                            >
                                                <span className="group_title">Other NHS Pharmacy Services</span>
                                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="category_chevron">
                                                    <path d="m6 9 6 6 6-6" />
                                                </svg>
                                            </div>
                                            <div className="group_services_grid">
                                                <Link href="/services/blood-pressure" className="dropdown_item" onClick={handleLinkClick}>Blood Pressure Check</Link>
                                                <Link href="/services/nhs-contraception" className="dropdown_item" onClick={handleLinkClick}>Contraception Service</Link>
                                                <Link href="/services/new-medicine-service" className="dropdown_item" onClick={handleLinkClick}>New Medicine Service</Link>
                                                <Link href="/services/discharge-medicines-service" className="dropdown_item" onClick={handleLinkClick}>Discharge Medicines</Link>
                                            </div>
                                        </div>
                                        <div className={`dropdown_group ${activeCategory === 'Private Services' ? 'expanded' : ''}`}>
                                            <div
                                                className="group_title_toggle"
                                                onClick={(e) => {
                                                    e.preventDefault();
                                                    e.stopPropagation();
                                                    setActiveCategory(activeCategory === 'Private Services' ? null : 'Private Services');
                                                }}
                                            >
                                                <span className="group_title">Private Services</span>
                                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="category_chevron">
                                                    <path d="m6 9 6 6 6-6" />
                                                </svg>
                                            </div>
                                            <div className="group_services_grid">
                                                <Link href="/services/earwax-removal" className="dropdown_item" onClick={handleLinkClick}>Ear Wax Removal</Link>
                                                <Link href="/services/heart-check" className="dropdown_item" onClick={handleLinkClick}>Heart Check</Link>
                                                <Link href="/services/strep-a-test-&-treat" className="dropdown_item" onClick={handleLinkClick}>Strep A Consultation</Link>
                                                <Link href="/services/cryotherapy" className="dropdown_item" onClick={handleLinkClick}>Cryotherapy</Link>
                                                <Link href="/weight-loss" className="dropdown_item" onClick={handleLinkClick}>Weight Management</Link>
                                                <Link href="/services/blood-testing" className="dropdown_item" onClick={handleLinkClick}>Blood Testing</Link>
                                            </div>
                                        </div>
                                        <div className={`dropdown_group ${activeCategory === 'Travel Clinic' ? 'expanded' : ''}`}>
                                            <div
                                                className="group_title_toggle"
                                                onClick={(e) => {
                                                    e.preventDefault();
                                                    e.stopPropagation();
                                                    setActiveCategory(activeCategory === 'Travel Clinic' ? null : 'Travel Clinic');
                                                }}
                                            >
                                                <span className="group_title">Travel Clinic</span>
                                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="category_chevron">
                                                    <path d="m6 9 6 6 6-6" />
                                                </svg>
                                            </div>
                                            <div className="group_services_grid">
                                                <Link href="/services/travel-rabies" className="dropdown_item" onClick={handleLinkClick}>Rabies Vaccine</Link>
                                                <Link href="/services/travel-typhoid" className="dropdown_item" onClick={handleLinkClick}>Typhoid Vaccine</Link>
                                                <Link href="/services/travel-hepatitis-b" className="dropdown_item" onClick={handleLinkClick}>Hepatitis B</Link>
                                                <Link href="/services/travel-japanese-encephalitis" className="dropdown_item" onClick={handleLinkClick}>Japanese Encephalitis</Link>
                                                <Link href="/services/travel-chikungunya" className="dropdown_item" onClick={handleLinkClick}>Chikungunya</Link>
                                                <Link href="/services/travel-meningitis" className="dropdown_item" onClick={handleLinkClick}>Meningitis ACWY</Link>
                                            </div>
                                        </div>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>

                    
                    <div className={`nav_dropdown_container ${dropdownForceClose ? 'force_close' : ''} ${mobileDropdowns.vaccination ? 'mobile_open' : ''}`}>
                        <Link href="/vaccination" className="nav_link" onClick={handleLinkClick}>
                            Vaccination
                            <span className="dropdown_icon_wrapper" onClick={(e) => {
                                if (window.innerWidth <= 1024) {
                                    e.preventDefault();
                                    e.stopPropagation();
                                    toggleMobileDropdownDirect('vaccination');
                                }
                            }}>
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className={`dropdown_icon ${mobileDropdowns.vaccination ? 'rotated' : ''}`}>
                                    <path d="m6 9 6 6 6-6" />
                                </svg>
                            </span>
                        </Link>
                        <div className="nav_dropdown vacc_dropdown">
                            <div className="dropdown_inner">
                                <div className="dropdown_group">
                                    {(vaccinationServices.length > 0 ? vaccinationServices : DEFAULT_VACCINE_SERVICES).map((srv, idx) => (
                                        <Link 
                                            key={srv._id || srv.slug || idx} 
                                            href={`/services/${srv.slug}`} 
                                            className="dropdown_item" 
                                            onClick={handleLinkClick}
                                        >
                                            {srv.title}
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>



                    <Link href="/blog" className="nav_link" onClick={handleLinkClick}>Blog</Link>
                    <Link href="/contact" className="nav_link" onClick={handleLinkClick}>
                        Contact Us
                    </Link>

                    {/* Mobile CTAs inside menu */}
                    <div className="mobile_cta_container">
                        <a href="tel:01604713297" className="cta_button secondary mobile_cta" onClick={handleLinkClick}>
                            Call (01604) 713297
                        </a>
                        <Link href="/track-booking" className="cta_button secondary mobile_cta" onClick={handleLinkClick}>
                            Track Booking
                        </Link>
                        <Link href="/book-appointment" className="cta_button mobile_cta" onClick={handleLinkClick}>
                            Book Now
                        </Link>
                    </div>
                </div>

                <div className="nav_actions">

                    <Link href="/track-booking" className="cta_button secondary desktop_cta" onClick={handleLinkClick}>
                        Track Booking
                    </Link>
                    <Link href="/book-appointment" className="cta_button desktop_cta" onClick={handleLinkClick}>
                        Book Now
                    </Link>

                    <div className={`menu_toggle ${isOpen ? 'active' : ''}`} onClick={toggleMenu}>
                        <span></span>
                        <span></span>
                        <span></span>
                    </div>
                </div>
            </nav>
        </>
    );
};

export default Navbar;

