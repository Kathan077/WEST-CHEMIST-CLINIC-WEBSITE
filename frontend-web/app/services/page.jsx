import React from 'react';
import ServicesContent from './ServicesContent';
import { API_URL } from '@/config';
import { fetchWithTimeout } from '@/lib/fetchWithTimeout';

export const metadata = {
    title: 'NHS Pharmacy First & Private Services Northampton - West Chemist',
    description: 'Explore NHS Pharmacy First, blood pressure checks, ear wax removal, private blood tests, and travel clinic services at West Chemist Northampton.',
    keywords: 'NHS Pharmacy First Northampton, ear wax removal Northampton, private blood tests Northampton, pharmacy Northampton',
};

export default async function ServicesPage() {
    let initialCMS = null;
    try {
        const res = await fetchWithTimeout(`${API_URL}/api/services-cms`, { cache: 'no-store' }, 5000);
        const json = await res.json();
        if (json.success && json.data) {
            initialCMS = json.data;
        }
    } catch (e) {
        // Fallbacks in child components handle gracefully
    }

    return <ServicesContent initialCMS={initialCMS} />;
}
