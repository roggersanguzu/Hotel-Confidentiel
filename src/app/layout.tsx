import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import "./auth-extras.css";
import "./concierge-enhancements.css";
import "./dashboard-themes.css";
import "./interaction-motion.css";
import "./interaction-cursors.css";
import "./creative-motion-50.css";
import { I18nProvider } from "@/components/I18nProvider";
import { AppThemeControl } from "@/components/AppThemeControl";
import { BackNavigationEnhancer } from "@/components/BackNavigationEnhancer";
import { ScrollExperience } from "@/components/ScrollExperience";

const display = Cormorant_Garamond({ variable: "--font-display", subsets: ["latin"], weight: ["400", "500", "600", "700"], style: ["normal", "italic"] });
const body = Manrope({ variable: "--font-body", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://hotelleconfidentiel.com"),
  title: { default: "Hotel Le' Confidentiel | Luxury Hotel in Arua, Uganda", template: "%s | Hotel Le' Confidentiel" },
  description: "Discover elegant accommodation, dining, wellness, conferences and celebrations at Hotel Le' Confidentiel on Pakwach Road in Arua.",
  applicationName: "Hotel Le' Confidentiel",
  keywords: ["Hotel Le' Confidentiel", "hotel in Arua", "luxury hotel Uganda", "Arua accommodation", "Arua conferences", "Arua weddings"],
  authors: [{ name: "Hotel Le' Confidentiel" }],
  creator: "Hotel Le' Confidentiel",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website", locale: "en_UG", url: "/", siteName: "Hotel Le' Confidentiel",
    title: "Hotel Le' Confidentiel | Luxury Hotel in Arua, Uganda",
    description: "Elegant rooms, dining, wellness and memorable events on Pakwach Road in Arua.",
    images: [{ url: "/images/experiences/pool.jpg", width: 1800, height: 1200, alt: "Hotel Le' Confidentiel pool terrace in Arua" }],
  },
  twitter: { card: "summary_large_image", title: "Hotel Le' Confidentiel", description: "A refined hospitality experience in Arua, Uganda.", images: ["/images/experiences/pool.jpg"] },
  icons: { icon: "/icon.svg" },
  category: "travel",
};
export const viewport: Viewport = { themeColor: [{ media: "(prefers-color-scheme: light)", color: "#f3f0e9" }, { media: "(prefers-color-scheme: dark)", color: "#061d18" }], colorScheme: "light dark" };

const hotelStructuredData = {
  "@context": "https://schema.org", "@type": "Hotel", name: "Hotel Le' Confidentiel",
  url: "https://hotelleconfidentiel.com", logo: "https://hotelleconfidentiel.com/images/brand/logo.png",
  image: "https://hotelleconfidentiel.com/images/experiences/pool.jpg",
  description: "A luxury hotel offering accommodation, dining, wellness, conferences and celebrations in Arua, Uganda.",
  telephone: ["+256708808182", "+256761688181"], email: "reservations@hotelleconfidentiel.com",
  address: { "@type": "PostalAddress", streetAddress: "Pakwach Road, Eruba", addressLocality: "Arua", addressCountry: "UG" },
  amenityFeature: [
    { "@type": "LocationFeatureSpecification", name: "Restaurant", value: true },
    { "@type": "LocationFeatureSpecification", name: "Swimming pool", value: true },
    { "@type": "LocationFeatureSpecification", name: "Health club", value: true },
    { "@type": "LocationFeatureSpecification", name: "Conference facilities", value: true },
    { "@type": "LocationFeatureSpecification", name: "Wi-Fi", value: true },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={`${display.variable} ${body.variable}`} suppressHydrationWarning><body><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(hotelStructuredData) }} /><I18nProvider><AppThemeControl /><BackNavigationEnhancer /><ScrollExperience />{children}</I18nProvider></body></html>;
}
