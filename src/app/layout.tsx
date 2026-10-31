import type { Metadata, Viewport } from "next";
import { DM_Sans, JetBrains_Mono } from "next/font/google";
import { profile } from "@/data/profile";
import "./globals.css";

const sans = DM_Sans({ subsets: ["latin"], display: "swap", variable: "--font-dm-sans" });
const mono = JetBrains_Mono({ subsets: ["latin"], display: "swap", variable: "--font-jetbrains" });

const title = `${profile.name} · aspiring aerospace or mechatronics engineer`;
const description =
  "Filippo Odorico, Italian student working toward aerospace or mechatronics engineering. Contact, GitHub and socials.";

export const metadata: Metadata = {
  metadataBase: new URL(profile.site),
  title,
  description,
  authors: [{ name: profile.name, url: profile.site }],
  openGraph: { type: "website", url: profile.site, title, description, siteName: profile.name, locale: "en_US" },
  twitter: { card: "summary", title, description },
};

export const viewport: Viewport = {
  themeColor: "#020308",
  colorScheme: "dark",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
