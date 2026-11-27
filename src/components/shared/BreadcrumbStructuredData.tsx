import { COMPANY } from "@/data/company";

export default function BreadcrumbStructuredData({
  pageName,
  pagePath,
  description,
  breadcrumbs,
}: {
  pageName: string;
  pagePath: string;
  description: string;
  breadcrumbs: { name: string; path: string }[];
}) {
  const baseUrl = COMPANY.contact.domain;

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbs.map((crumb, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: crumb.name,
      item: `${baseUrl}${crumb.path}`,
    })),
  };

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: pageName,
    description,
    url: `${baseUrl}${pagePath}`,
    publisher: {
      "@type": "Organization",
      name: COMPANY.name,
      url: baseUrl,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />
    </>
  );
}
