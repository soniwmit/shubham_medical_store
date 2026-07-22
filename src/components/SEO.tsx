import { useEffect } from "react";
import { BUSINESS_INFO, FAQS_DATA } from "../data";

interface SEOProps {
  pageTitle: string;
  description?: string;
  tab: string;
}

export default function SEO({ pageTitle, description, tab }: SEOProps) {
  useEffect(() => {
    // 1. Set document title
    const fullTitle = `${pageTitle} | ${BUSINESS_INFO.name} - Belaganj, Bihar`;
    document.title = fullTitle;

    // 2. Manage meta tags helper
    const updateOrCreateMeta = (name: string, content: string, isProperty = false) => {
      const selector = isProperty ? `meta[property="${name}"]` : `meta[name="${name}"]`;
      let meta = document.querySelector(selector);
      if (!meta) {
        meta = document.createElement("meta");
        if (isProperty) {
          meta.setAttribute("property", name);
        } else {
          meta.setAttribute("name", name);
        }
        document.head.appendChild(meta);
      }
      meta.setAttribute("content", content);
    };

    const finalDesc = description || BUSINESS_INFO.tagline;
    const currentUrl = window.location.href;

    // Update standard Meta
    updateOrCreateMeta("description", finalDesc);
    updateOrCreateMeta("keywords", "Shubham Medical Store, Pharmacy in Belaganj, Medical Store Bela, Genuine Medicines Bihar, Chemist Shop Belaganj, Baby care Belaganj, Surgical items Bihar, Online medicine order Belaganj, Shop No 12 Belaganj");
    updateOrCreateMeta("author", BUSINESS_INFO.owner);
    updateOrCreateMeta("robots", "index, follow");

    // Open Graph
    updateOrCreateMeta("og:title", fullTitle, true);
    updateOrCreateMeta("og:description", finalDesc, true);
    updateOrCreateMeta("og:type", "website", true);
    updateOrCreateMeta("og:url", currentUrl, true);
    updateOrCreateMeta("og:image", "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&q=80", true);
    updateOrCreateMeta("og:site_name", BUSINESS_INFO.name, true);

    // Twitter
    updateOrCreateMeta("twitter:card", "summary_large_image");
    updateOrCreateMeta("twitter:title", fullTitle);
    updateOrCreateMeta("twitter:description", finalDesc);
    updateOrCreateMeta("twitter:image", "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&q=80");

    // Canonical link
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", currentUrl);

    // 3. Schema Markup injection
    const removeExistingSchema = () => {
      const existing = document.querySelectorAll('script[type="application/ld+json"][data-seo]');
      existing.forEach(el => el.remove());
    };

    removeExistingSchema();

    const schemas: object[] = [];

    // Local Pharmacy / Business Schema
    schemas.push({
      "@context": "https://schema.org",
      "@type": "Pharmacy",
      "name": BUSINESS_INFO.name,
      "image": [
        "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&q=80"
      ],
      "@id": `${window.location.origin}/#pharmacy`,
      "url": window.location.origin,
      "telephone": BUSINESS_INFO.phone,
      "priceRange": "$$",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Shop Number 12, Shubham House, Men Road, near Kali Mandir, Belaganj",
        "addressLocality": "Gaya",
        "addressRegion": "Bihar",
        "postalCode": "804403",
        "addressCountry": "IN"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 24.9754,
        "longitude": 84.9745
      },
      "openingHoursSpecification": {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday"
        ],
        "opens": "08:00",
        "closes": "22:00"
      },
      "sameAs": [
        "https://www.facebook.com",
        "https://www.instagram.com"
      ]
    });

    // ContactPoint Schema
    schemas.push({
      "@context": "https://schema.org",
      "@type": "ContactPage",
      "mainEntity": {
        "@type": "ContactPoint",
        "telephone": BUSINESS_INFO.phone,
        "contactType": "customer service",
        "areaServed": "IN",
        "availableLanguage": ["English", "Hindi"]
      }
    });

    // BreadcrumbList Schema
    schemas.push({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": window.location.origin
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": tab.charAt(0).toUpperCase() + tab.slice(1),
          "item": `${window.location.origin}/#${tab}`
        }
      ]
    });

    // FAQ Schema (Only on Home Page or when active)
    if (tab === "home") {
      schemas.push({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": FAQS_DATA.map(faq => ({
          "@type": "Question",
          "name": faq.question,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": faq.answer
          }
        }))
      });
    }

    // Inject Scripts
    schemas.forEach((schema, index) => {
      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.setAttribute("data-seo", `schema-${index}`);
      script.text = JSON.stringify(schema);
      document.head.appendChild(script);
    });

    return () => {
      removeExistingSchema();
    };
  }, [pageTitle, description, tab]);

  return null;
}
