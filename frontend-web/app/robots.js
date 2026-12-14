export default function robots() {
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://west-chemist-clinic-website.vercel.app").replace(/\/$/, "");
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}

