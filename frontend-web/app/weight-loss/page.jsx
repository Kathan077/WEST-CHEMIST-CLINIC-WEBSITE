import React from 'react';
import WeightLossContent from './WeightLossContent';

import { API_URL } from '@/config';
import { fetchWithTimeout } from '@/lib/fetchWithTimeout';

export const metadata = {
    title: 'Private Weight Management Clinic Northampton | Consultation - West Chemist',
    description: 'Pharmacist-led private weight management clinic in Northampton. Comprehensive clinical assessment, medical history review, personalised guidance, and ongoing monitoring.',
    keywords: 'private weight management clinic northampton, weight management consultation northampton, pharmacist weight management, west chemist northampton',
};

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function WeightLossPage() {
    let initialCMS = null;
    try {
        const res = await fetchWithTimeout(`${API_URL}/api/weight-loss/cms?t=${Date.now()}`, { cache: 'no-store' }, 5000);
        const json = await res.json();
        if (json.success && json.data) {
            initialCMS = json.data;
        }
    } catch (e) {
        // Fallback handled in WeightLossContent
    }

    return (
        <div className="min-h-screen">
            <WeightLossContent initialCMS={initialCMS} />
        </div>
    );
}

