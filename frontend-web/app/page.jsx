import Hero from "@/components/home/Hero";
import HowItWorks from "@/components/home/HowItWorks";
import AboutSection from "@/components/home/AboutSection";
import ServicesSection from "@/components/home/ServicesSection";
import NHSServices from "@/components/services/NHSServices";
import WeightLossCTA from "@/components/home/WeightLossCTA";
import MeetPharmacist from "@/components/home/MeetPharmacist";
import Testimonials from "@/components/home/Testimonials";
import CTASection from "@/components/home/CTASection";
import { API_URL } from '@/config';
import { fetchWithTimeout } from '@/lib/fetchWithTimeout';

const DEFAULT_METADATA = {
  title: "West Chemist | Local Pharmacy in Northampton (NN2 7HG)",
  description: "Your local Northampton pharmacy at 4 Kingsley Park Terrace, NN2 7HG. NHS Pharmacy First, blood pressure checks, travel clinic vaccinations, ear wax removal, and weight management consultations.",
  keywords: "pharmacy Northampton, NHS Pharmacy First Northampton, travel clinic Northampton, ear wax removal Northampton, weight loss clinic Northampton, private blood tests Northampton",
};

export async function generateMetadata() {
  try {
    const res = await fetchWithTimeout(`${API_URL}/api/homepage`, { next: { revalidate: 60 } }, 5000);
    const json = await res.json();
    if (json.success && json.data && json.data.seoSettings) {
      const seo = json.data.seoSettings;
      return {
        title: seo.metaTitle || DEFAULT_METADATA.title,
        description: seo.metaDescription || DEFAULT_METADATA.description,
        keywords: seo.metaKeywords || DEFAULT_METADATA.keywords,
        alternates: {
          canonical: seo.canonicalUrl || ''
        },
        openGraph: {
          title: seo.ogTitle || seo.metaTitle || DEFAULT_METADATA.title,
          description: seo.ogDescription || seo.metaDescription || DEFAULT_METADATA.description,
          images: seo.ogImage ? [{ url: seo.ogImage }] : []
        }
      };
    }
  } catch (err) {
    console.error("Failed to generate dynamic metadata:", err);
  }
  return DEFAULT_METADATA;
}

export default function Home() {
  return (
    <main>
      <Hero />
      <ServicesSection />
      <NHSServices />
      <WeightLossCTA />
      <AboutSection />
      <MeetPharmacist />
      <HowItWorks />
      <Testimonials />
      <CTASection />
    </main>
  );
}
