import { COMPANY } from "@/data/company";

export default function ProductStructuredData({
  pageName,
  pagePath,
  description,
  productName,
  productCategory,
  breadcrumbs,
}: {
  pageName: string;
  pagePath: string;
  description: string;
  productName?: string;
  productCategory?: string;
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

  const schemas: object[] = [breadcrumbSchema];

  if (productName) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: productName,
      applicationCategory: productCategory || "BusinessApplication",
      description,
      url: `${baseUrl}${pagePath}`,
      creator: {
        "@type": "Organization",
        name: COMPANY.name,
        url: baseUrl,
      },
    });
  } else {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: pageName,
      description,
      url: `${baseUrl}${pagePath}`,
      publisher: {
        "@type": "Organization",
        name: COMPANY.name,
        url: baseUrl,
      },
    });
  }

  return (
    <>
      {schemas.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </>
  );
}
