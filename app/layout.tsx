import type { Metadata } from "next";
import "./globals.css";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import ChatWidget from "@/components/ui/ChatWidget";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import { SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Cleaning Services Perth | ShineX Property Services",
    template: "%s | ShineX Property Services",
  },
  description:
    "Professional cleaning services in Perth, WA. ShineX cleans homes, offices, restaurants and more. We don’t just clean, we make it shine.",
  applicationName: "ShineX Property Services",
  icons: {
    icon: "/images/logo.jpg",
    shortcut: "/images/logo.jpg",
    apple: "/images/logo.jpg",
  },
  openGraph: {
    title: "Cleaning Services Perth | ShineX Property Services",
    description:
      "Professional cleaning services for homes and businesses across Perth, Western Australia.",
    images: [
      {
        url: "/images/hero-placeholder.webp",
        alt: "ShineX cleaning professional at work in Perth",
      },
    ],
    siteName: "ShineX Property Services",
    locale: "en_AU",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    images: [
      {
        url: "/images/hero-placeholder.webp",
        alt: "ShineX cleaning professional at work in Perth",
      },
    ],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
          {/* <WhatsAppButton /> */}
        <ChatWidget />
      </body>
    </html>
  );
}