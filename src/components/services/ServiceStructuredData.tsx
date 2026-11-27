import { COMPANY } from "@/data/company";
import type { ServiceDetail } from "@/data/services";

export default function ServiceStructuredData({
  service,
  breadcrumbs,
}: {
  service?: ServiceDetail;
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

  if (service) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "Service",
      name: service.title,
      description: service.seoDescription,
      serviceType: service.title,
      provider: {
        "@type": "Organization",
        name: COMPANY.name,
        url: baseUrl,
      },
      areaServed: {
        "@type": "Place",
        name: "Varanasi, Uttar Pradesh, India",
      },
      url: `${baseUrl}/services/${service.slug}`,
    });

    if (service.faqs.length > 0) {
      schemas.push({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: service.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      });
    }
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
