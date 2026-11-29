import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Nav } from "@/components/Nav";
import { site } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.kyleextrem.com"),
  title: {
    default: site.name,
    template: `%s · ${site.name}`,
  },
  description: `${site.identity} I run Digest Media: Newcastle Digest, Testimo and Digest Studio.`,
  openGraph: {
    type: "website",
    locale: "en_AU",
    url: "https://www.kyleextrem.com",
    siteName: site.name,
    title: site.name,
    description: `${site.identity} I run Digest Media.`,
  },
  twitter: {
    card: "summary_large_image",
    title: site.name,
    description: `${site.identity} I run Digest Media.`,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("theme");if(t==="dark"){document.documentElement.setAttribute("data-theme","dark");}}catch(e){}})();`,
          }}
        />
      </head>
      <body className={`${GeistSans.className} antialiased`}>
        <Nav />
        {children}
      </body>
    </html>
  );
}
