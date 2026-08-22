import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { siteConfig } from "@/content/site";

const serifFont = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif-custom",
  display: "swap",
});

const sansFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans-custom",
  display: "swap",
});

const getMetadataBase = (): URL => {
  try {
    return new URL(siteConfig.domain);
  } catch {
    return new URL("https://horizondigital.hq");
  }
};

export const metadata: Metadata = {
  metadataBase: getMetadataBase(),
  title: {
    default: `${siteConfig.companyName} | Creative Digital Agency & Strategy`,
    template: `%s | ${siteConfig.companyName}`,
  },
  description: siteConfig.description,
  keywords: [
    "Digital Marketing Agency",
    "Advertising Agency",
    "Creative Digital Agency",
    "Branding Strategy",
    "Social Media Marketing",
    "Content Creation",
    "Web Development",
    "Horizon Digital",
  ],
  authors: [{ name: "Horizon Digital" }],
  creator: "Horizon Digital",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.domain,
    title: `${siteConfig.companyName} | Creative Digital Agency & Strategy`,
    description: siteConfig.description,
    siteName: siteConfig.companyName,
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.companyName} | Creative Digital Agency`,
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${serifFont.variable} ${sansFont.variable}`}>
      <body className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#121312] bg-editorial-dots antialiased selection:bg-[#0E3B2E] selection:text-[#FAF8F5]">
        <Header />
        <main id="main-content" className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
