import type { Metadata } from "next";

export const BASE_URL = "https://newarkfoodfactory.com";
export const SITE_NAME = "Newark Food Factory";

/** 1200x630 share image from public/og, shown when a page is linked on social media. */
export function shareImage(name: string, alt: string) {
  return { url: `/og/${name}.jpg`, width: 1200, height: 630, alt };
}

export function createMetadata({
  title,
  description,
  path,
  keywords,
  image = "home",
}: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  /** File name in public/og, without the extension. */
  image?: string;
}): Metadata {
  const url = `${BASE_URL}${path}`;
  const images = [shareImage(image, `${title} | ${SITE_NAME}`)];
  return {
    title,
    description,
    keywords,
    alternates: { canonical: `${BASE_URL}${path}` },
    openGraph: {
      title: `${title} | ${SITE_NAME}`,
      description,
      url,
      siteName: SITE_NAME,
      locale: "en_US",
      type: "website",
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${SITE_NAME}`,
      description,
      images,
    },
  };
}

// JSON.stringify leaves "<" alone, so a "</script>" inside any value would end
// the tag early. Escape it before handing the string to dangerouslySetInnerHTML.
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function breadcrumbJsonLd(
  items: { name: string; path: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
      ...items.map((item, i) => ({
        "@type": "ListItem",
        position: i + 2,
        name: item.name,
        item: `${BASE_URL}${item.path}`,
      })),
    ],
  };
}
