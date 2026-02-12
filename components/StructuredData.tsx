export default function StructuredData() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Hospital",
    "name": "RSU Nirwana Banjarbaru",
    "alternateName": "Rumah Sakit Umum Nirwana",
    "url": "https://rsunirwana.id",
    "logo": "https://rsunirwana.id/images/logo.png",
    "image": "https://rsunirwana.id/images/og-image.jpg",
    "description": "Rumah Sakit Umum Nirwana Banjarbaru - Layanan kesehatan terpercaya dengan dokter spesialis dan fasilitas medis modern.",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Jl. Panglima Batur No.42, Loktabat Utara",
      "addressLocality": "Banjarbaru Utara",
      "addressRegion": "Kalimantan Selatan",
      "postalCode": "70711",
      "addressCountry": "ID"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "-3.4392469",
      "longitude": "114.8404913"
    },
    "telephone": "+62-511-674-9272",
    "email": "rsu.nirwana@gmail.com",
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday"
        ],
        "opens": "08:00",
        "closes": "20:00"
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": "Saturday",
        "opens": "08:00",
        "closes": "14:00"
      }
    ],
    "sameAs": [
      "https://facebook.com/rsunirwana",
      "https://instagram.com/nirwanabanjarbaru",
      "https://tiktok.com/@rsunirwana",
      "https://youtube.com/@rsunirwana"
    ],
    "priceRange": "$$",
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.9",
      "reviewCount": "500"
    },
    "medicalSpecialty": [
      "Cardiology",
      "Pediatrics",
      "Obstetrics",
      "Internal Medicine",
      "Surgery",
      "Radiology",
      "Emergency Medicine"
    ]
  };

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": "https://rsunirwana.id/#localbusiness",
    "name": "RSU Nirwana Banjarbaru",
    "telephone": "+62-511-674-9272",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Jl. Panglima Batur No.42",
      "addressLocality": "Banjarbaru",
      "addressRegion": "Kalimantan Selatan",
      "postalCode": "70711",
      "addressCountry": "ID"
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
    </>
  );
}