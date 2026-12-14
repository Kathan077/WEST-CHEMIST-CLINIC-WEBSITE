export default function sitemap() {
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://west-chemist-clinic-website.vercel.app").replace(/\/$/, "");
  const routes = [
    "",
    "/about",
    "/services",
    "/vaccination",
    "/weight-loss",
    "/book-appointment",
    "/track-booking",
    "/blog",
    "/contact",
    "/privacy",
    "/terms-and-conditions",
    "/cookie-policy",
    "/complaints-procedure",
    "/pharmacy-registration",
    "/accessibility-statement",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" || route === "/services" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : route === "/book-appointment" || route === "/services" ? 0.9 : 0.7,
  }));
}

