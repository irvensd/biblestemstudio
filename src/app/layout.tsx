import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { SiteFooter } from "@/components/site-footer";
import { NavBar } from "@/components/navbar";
import { AnnouncementBar } from "@/components/announcement-bar";
import { Analytics } from "@vercel/analytics/react";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://biblestemstudios.com"),
  title: {
    default: "BibleStem Studios — Scripture-rooted storytelling and design",
    template: "%s | BibleStem Studios",
  },
  description:
    "BibleStem Studios crafts cinematic, scripture-rooted storytelling and design for ministries, filmmakers, and faith-driven creatives. Phase one UE5 film experiences are coming soon.",
  keywords: [
    "BibleStem Studios",
    "Unreal Engine 5",
    "Christian filmmaking",
    "Scripture storytelling",
    "Faith-based design",
    "Cinematic ministry",
  ],
  openGraph: {
    title: "BibleStem Studios — UE5 Scripture Films Coming Soon",
    description:
      "BibleStem Studios is developing cinematic, scripture-rooted storytelling and design in Unreal Engine 5. Join the waitlist for the premiere slate.",
    url: "https://biblestemstudios.com",
    siteName: "BibleStem Studios",
    images: [
      {
        url: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1600&q=80",
        width: 1600,
        height: 900,
        alt: "Cinematic desert light for BibleStem Studios",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "BibleStem Studios — UE5 Scripture Films Coming Soon",
    description:
      "Cinematic Bible storytelling crafted in Unreal Engine 5. Join the BibleStem Studios waitlist for premiere updates.",
    images: [
      "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1600&q=80",
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${playfair.variable} antialiased`}>
        <div className="grain-overlay" aria-hidden="true" />
        <div className="relative flex min-h-screen flex-col">
          <AnnouncementBar />
          <NavBar />
          <main className="relative flex-1 bg-gradient-to-b from-black/60 via-black/80 to-black">
            <div className="screen-gradient absolute inset-0 -z-10 opacity-90" />
            <div className="relative mx-auto w-full max-w-6xl px-6 pb-16 pt-12 outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-gold/60 lg:px-10">
              {children}
            </div>
          </main>
          <SiteFooter />
        </div>
        <Analytics />
      </body>
    </html>
  );
}
