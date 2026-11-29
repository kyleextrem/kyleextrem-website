import type { Metadata } from "next";
import localFont from "next/font/local";
import { Playfair_Display } from "next/font/google";
import { Nav } from "@/components/Nav";
import { siteConfig } from "@/lib/config/site";
import "./globals.css";

const geistSans = localFont({
  src: "../node_modules/geist/dist/fonts/geist-sans/Geist-Variable.woff2",
  variable: "--font-geist-sans",
  weight: "100 900",
});

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-playfair-display",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: "Kyle Extrem · Newcastle, NSW",
    template: "%s · Kyle Extrem",
  },
  description: siteConfig.description,
  openGraph: {
    type: "website",
    locale: "en_AU",
    url: siteConfig.siteUrl,
    siteName: siteConfig.name,
    title: "Kyle Extrem · Newcastle, NSW",
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Kyle Extrem · Newcastle, NSW",
    description: siteConfig.description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${playfairDisplay.variable}`}>
      <head>
        <script
          // Read theme preference before rendering to avoid FOUC.
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("theme");if(t==="dark"){document.documentElement.setAttribute("data-theme","dark");}}catch(e){}})();`,
          }}
        />
      </head>
      <body className={`${geistSans.className} font-sans`}>
        <Nav />
        {children}
      </body>
    </html>
  );
}
