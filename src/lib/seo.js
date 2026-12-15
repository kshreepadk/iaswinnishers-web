// Central SEO helpers so every page gets consistent titles, canonicals,
// Open Graph and Twitter tags. Import buildMetadata() in each page.

export const SITE_URL = "https://iaswinnishers.com";
export const SITE_NAME = "IAS Winnishers";

export const OG_IMAGE = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: "IAS Winnishers: One-on-one UPSC and KPSC coaching in Bengaluru",
};

export function buildMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
  type = "website",
  keywords,
  extraOpenGraph = {},
}) {
  const fullTitle = absoluteTitle ? title : `${title} | ${SITE_NAME}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: { canonical: path },
    openGraph: {
      type,
      locale: "en_IN",
      url: path,
      siteName: SITE_NAME,
      title: fullTitle,
      description,
      images: [OG_IMAGE],
      ...extraOpenGraph,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [OG_IMAGE.url],
    },
  };
}

export function breadcrumbJsonLd(items) {
  // items: [{ name, path }], Home is added automatically.
  const all = [{ name: "Home", path: "/" }, ...items];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${SITE_URL}${it.path}`,
    })),
  };
}
