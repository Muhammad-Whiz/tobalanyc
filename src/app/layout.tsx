import type { Metadata } from "next";
import { Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.jordanaschoolhouse.com"),
  title: {
    default: "Morah Jordana's Schoolhouse | Jewish Group Family Daycare in Riverdale, Bronx",
    template: "%s | Morah Jordana's Schoolhouse",
  },
  description:
    "An inclusive Jewish group family daycare nurturing children from three months through five years. Warm, home-like environment rooted in Jewish values in Riverdale, Bronx, NYC.",
  keywords: [
    "Jewish daycare Riverdale",
    "family daycare Bronx",
    "preschool Riverdale",
    "infant daycare Bronx",
    "toddler daycare Riverdale",
    "Jewish preschool NYC",
    "Morah Jordana",
    "Schoolhouse",
    "inclusive daycare",
    "Riverdale Bronx daycare",
  ],
  authors: [{ name: "Morah Jordana's Schoolhouse" }],
  icons: {
    icon: "/images/schoolhouse/logo.png",
  },
  openGraph: {
    title: "Morah Jordana's Schoolhouse | Jewish Group Family Daycare",
    description:
      "An inclusive Jewish group family daycare nurturing children from three months through five years in Riverdale, Bronx.",
    url: "https://www.jordanaschoolhouse.com",
    siteName: "Morah Jordana's Schoolhouse",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/images/schoolhouse/hero-bg.jpg",
        width: 1344,
        height: 768,
        alt: "Morah Jordana's Schoolhouse - Where little people grow into big possibilities",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Morah Jordana's Schoolhouse | Jewish Group Family Daycare",
    description:
      "An inclusive Jewish group family daycare nurturing children from three months through five years in Riverdale, Bronx.",
    images: ["/images/schoolhouse/hero-bg.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ChildCare",
              name: "Morah Jordana's Schoolhouse",
              description:
                "An inclusive Jewish group family daycare nurturing children from three months through five years.",
              address: {
                "@type": "PostalAddress",
                streetAddress: "3801 Hudson Manor Terrace",
                addressLocality: "Bronx",
                addressRegion: "NY",
                postalCode: "10463",
                addressCountry: "US",
              },
              telephone: "+1-917-436-2244",
              url: "https://www.jordanaschoolhouse.com",
              ageRange: "3 months - 5 years",
              openingHours: "Mo-Fr 08:00-17:00",
              priceRange: "$$",
              image:
                "https://www.jordanaschoolhouse.com/images/schoolhouse/hero-bg.jpg",
              sameAs: [],
              areaServed: {
                "@type": "Place",
                name: "Riverdale, Bronx, New York City",
              },
            }),
          }}
        />
      </head>
      <body
        className={`${inter.variable} ${cormorant.variable} antialiased bg-cream text-charcoal font-sans`}
      >
        {children}
        <Toaster position="bottom-center" />
      </body>
    </html>
  );
}
