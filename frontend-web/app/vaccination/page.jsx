import React from 'react';
import VaccinationContent from './VaccinationContent';
import { API_URL } from '@/config';
import { fetchWithTimeout } from '@/lib/fetchWithTimeout';

export const metadata = {
    title: 'Travel Clinic & Vaccinations Northampton - West Chemist',
    description: 'Travel vaccinations, destination health advice, and routine immunisations at West Chemist Northampton (4 Kingsley Park Terrace, NN2 7HG).',
    keywords: 'travel clinic Northampton, travel vaccinations Northampton, vaccinations Northampton, West Chemist',
};

export default async function VaccinationPage() {
    let initialCMS = null;
    try {
        const res = await fetchWithTimeout(`${API_URL}/api/vaccination-cms?t=${Date.now()}`, {
            cache: 'no-store'
        }, 5000);
        if (res.ok) {
            const json = await res.json();
            if (json.success && json.data) {
                initialCMS = json.data;
            }
        }
    } catch (err) {
        console.error("Error prefetching Vaccination CMS:", err);
    }

    return <VaccinationContent initialCMS={initialCMS} />;
}
