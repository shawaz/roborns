import type { Metadata } from "next";
import { Fraunces, Nunito } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { LEGAL_CIN, LEGAL_NAME, SITE_URL } from "@/lib/company";

const display = Fraunces({
  subsets: ["latin"],
  display: "swap",
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display",
});

const body = Nunito({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "600", "700", "800"],
  variable: "--font-body",
});

/**
 * LAUNCH SWITCH — site-wide noindex while the founder reviews a preview.
 * Flip both of these before a public launch:
 * 1. metadata.robots below, to index: true and follow: true
 * 2. app/robots.ts, to allow "/" and publish the sitemap again
 * app/deck/page.tsx also sets noindex. Leave that one on: the deck stays unpublished.
 */
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Roborns — a coastal concept",
    template: "%s",
  },
  description:
    "Roborns is an early-stage concept for a coastal AI data centre. Nothing is built yet.",
  robots: {
    index: false,
    follow: false,
  },
  openGraph: {
    siteName: "Roborns",
    type: "website",
  },
  twitter: {
    card: "summary",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Roborns",
              legalName: LEGAL_NAME,
              url: SITE_URL,
              email: "hello@roborns.com",
              taxID: LEGAL_CIN,
              address: {
                "@type": "PostalAddress",
                streetAddress: "No 23, Tasleem Manzil, Kasaba Bengre",
                addressLocality: "Mangalore",
                addressRegion: "Karnataka",
                postalCode: "575001",
                addressCountry: "IN",
              },
              description: "Early-stage concept for a coastal AI data centre. Nothing is built yet.",
            }),
          }}
        />
        <a className="skip" href="#content">Skip to content</a>
        <Navbar />
        <main id="content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
