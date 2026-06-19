import type { Metadata } from "next";
import { Sofia_Sans_Extra_Condensed, Roboto_Condensed } from "next/font/google";
import "./globals.css";

const sofiaSans = Sofia_Sans_Extra_Condensed({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800", "900"],
  display: "swap",
});

const robotoCondensed = Roboto_Condensed({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const SITE_URL = "https://vfg-mockup-deploy.vercel.app";
const DESCRIPTION =
  "Ventura’s community goods. Wear your city — every order funds the work that keeps it moving forward. Premium local-pride merch from Ventura Forward.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Ventura Forward Goods — Share the Stoke",
  description: DESCRIPTION,
  openGraph: {
    title: "Ventura Forward Goods — Share the Stoke",
    description: DESCRIPTION,
    url: SITE_URL,
    siteName: "Ventura Forward Goods",
    type: "website",
    locale: "en_US",
    images: [{ url: "/hero_bg.jpeg", alt: "Ventura coastline at golden hour" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ventura Forward Goods — Share the Stoke",
    description: DESCRIPTION,
    images: ["/hero_bg.jpeg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${sofiaSans.variable} ${robotoCondensed.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
        {children}
      </body>
    </html>
  );
}
