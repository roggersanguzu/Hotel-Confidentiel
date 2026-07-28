import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import "./auth-extras.css";
import "./concierge-enhancements.css";
import "./dashboard-themes.css";
import "./interaction-motion.css";
import { I18nProvider } from "@/components/I18nProvider";
import { AppThemeControl } from "@/components/AppThemeControl";
import { BackNavigationEnhancer } from "@/components/BackNavigationEnhancer";

const display = Cormorant_Garamond({ variable: "--font-display", subsets: ["latin"], weight: ["400", "500", "600", "700"], style: ["normal", "italic"] });
const body = Manrope({ variable: "--font-body", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Hotel Le' Confidentiel | Luxury Hotel in Arua, Uganda",
  description: "Discover elegant accommodation, dining, wellness, conferences and celebrations at Hotel Le' Confidentiel on Pakwach Road in Arua.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={`${display.variable} ${body.variable}`} suppressHydrationWarning><body><I18nProvider><AppThemeControl /><BackNavigationEnhancer />{children}</I18nProvider></body></html>;
}
