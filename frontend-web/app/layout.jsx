import "./globals.css";
import ClientLayoutWrapper from "@/components/layout/ClientLayoutWrapper";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://west-chemist-clinic-website.vercel.app";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: "West Chemist Northampton | Community Pharmacy & Healthcare Services",
  description: "GPhC-registered community pharmacy at 4 Kingsley Park Terrace, Northampton (NN2 7HG). NHS Pharmacy First, blood pressure checks, travel vaccinations, ear wax removal, and weight management consultations.",
};

const PHARMACY_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Pharmacy",
  name: "West Chemist",
  legalName: "Kalki Health Ltd",
  url: SITE_URL,
  telephone: "+441604713297",
  email: "kalkihealthltd@gmail.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "4 Kingsley Park Terrace",
    addressLocality: "Northampton",
    postalCode: "NN2 7HG",
    addressCountry: "GB",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:30",
      closes: "18:30",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "09:00",
      closes: "14:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Sunday",
      opens: "09:00",
      closes: "12:00",
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* Early DNS Prefetch & Preconnect for maximum loading speed */}
        <link rel="preconnect" href="https://west-chemist-clinic-website.onrender.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://west-chemist-clinic-website.onrender.com" />
        <link rel="preconnect" href="https://res.cloudinary.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://res.cloudinary.com" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(PHARMACY_JSON_LD) }}
        />
      </head>
      <body>
        <ClientLayoutWrapper>
          {children}
        </ClientLayoutWrapper>
      </body>
    </html>
  );
}
