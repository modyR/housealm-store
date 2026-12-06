// Central SEO helpers: site URL + JSON-LD structured data (SEO / AEO / GEO)
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://houseofalmas.co").replace(/\/$/, "");
export const SITE_NAME = "House of Almas";

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/logo1.png`,
  description: "Fine jewelry brand focused on unique designs and high-quality materials.",
};

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: SITE_NAME,
  url: SITE_URL,
  publisher: { "@id": `${SITE_URL}/#organization` },
  inLanguage: "en",
};
