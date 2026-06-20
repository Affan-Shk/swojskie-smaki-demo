import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://swojskiesmaki.pl"),
  title: "Swojskie Smaki — Polish Heritage, Refined | Wrocław",
  description:
    "Swojskie Smaki is a refined Polish dining room in Wrocław — heirloom recipes, considered sourcing, and an unhurried table at Inżynierska 17A.",
  keywords: [
    "fine dining Wrocław",
    "Polish restaurant Wrocław",
    "Swojskie Smaki",
    "tasting menu Wrocław",
    "upscale Polish cuisine",
  ],
  authors: [{ name: "Swojskie Smaki" }],
  openGraph: {
    title: "Swojskie Smaki — Polish Heritage, Refined",
    description:
      "A modern ode to the Polish family table. Inżynierska 17A, Wrocław.",
    url: "https://swojskiesmaki.pl",
    siteName: "Swojskie Smaki",
    locale: "pl_PL",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Swojskie Smaki — Wrocław",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Swojskie Smaki — Polish Heritage, Refined",
    description: "A modern ode to the Polish family table, in Wrocław.",
    images: ["/og-image.jpg"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pl">
      <body className="antialiased bg-ink text-paper">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Restaurant",
              name: "Swojskie Smaki",
              servesCuisine: "Polish",
              priceRange: "$$$",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Inżynierska 17A",
                postalCode: "53-224",
                addressLocality: "Wrocław",
                addressCountry: "PL",
              },
              telephone: "+48517017527",
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: "4.8",
                reviewCount: "321",
              },
              openingHours: "Mo-Su 12:00-22:00",
            }),
          }}
        />
        {children}
      </body>
    </html>
  );
}
