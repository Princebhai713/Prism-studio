export const siteConfig = {
  name: "Prism Web Studio",
  legalName: "Prism Web Studio",
  url: "https://prismwebstudio.in",
  canonicalHost: "prismwebstudio.in",
  tagline: "Custom Next.js, SaaS & AI Automation Agency",
  founder: {
    name: "Prince Yadav",
    jobTitle: "Founder & Lead Systems Architect",
    url: "https://prismwebstudio.in/about",
  },
  emails: {
    business: "business@prismwebstudio.in",
    privacy: "privacy@prismwebstudio.in",
    noreply: "noreply@prismwebstudio.in",
  },
  phone: {
    display: "+91 86018 25502",
    e164: "+918601825502",
    whatsappDigits: "918601825502",
  },
  hq: {
    streetAddress: "Civil Lines, Golghar",
    addressLocality: "Gorakhpur",
    addressRegion: "Uttar Pradesh",
    postalCode: "273001",
    addressCountry: "IN",
    formatted: "Civil Lines, Golghar, Gorakhpur, UP 273001, India",
    short: "Gorakhpur, India",
    latitude: "26.7606",
    longitude: "83.3732",
  },
  serviceAreas: [
    "India",
    "United Arab Emirates",
    "United States",
    "United Kingdom",
    "Gorakhpur",
    "Uttar Pradesh",
  ],
  social: {
    twitter: "https://twitter.com/prismwebstudio",
    twitterHandle: "@prismwebstudio",
    linkedin: "https://www.linkedin.com/company/prismwebstudio",
  },
  payments: {
    india: "Razorpay, PhonePe & UPI",
    global: "Stripe, Wise & International Wire",
  },
  googleVerification: "_rJd6IEVb97Qtr4J2oD69u_9ZbKSTd1D5T6YuzXSw2c",
} as const;

export type SiteConfig = typeof siteConfig;

export function whatsappUrl(message: string): string {
  return `https://wa.me/${siteConfig.phone.whatsappDigits}?text=${encodeURIComponent(message)}`;
}
