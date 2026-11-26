import type { Metadata, Viewport } from "next";
import { DM_Sans, JetBrains_Mono } from "next/font/google";
import { profile } from "@/data/profile";
import "./globals.css";

const sans = DM_Sans({ subsets: ["latin"], display: "swap", variable: "--font-dm-sans" });
const mono = JetBrains_Mono({ subsets: ["latin"], display: "swap", variable: "--font-jetbrains" });

const title = `${profile.name} · ${profile.role}`;
const description = `${profile.name}, ${profile.role.toLowerCase()} based in ${profile.location}. GitHub activity, contacts and socials.`;
const x = profile.socials.find((s) => s.id === "x")?.handle;

export const metadata: Metadata = {
  metadataBase: new URL(profile.site),
  title,
  description,
  applicationName: profile.name,
  authors: [{ name: profile.name, url: profile.site }],
  creator: profile.name,
  keywords: [profile.name, "Filippo", "Odorico", "mechatronic engineering student", "mechatronics student", "mechatronics", "mechatronic engineering", "engineering", "VDX Technologies", "Italy"],
  alternates: { canonical: "/" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  openGraph: { type: "profile", url: "/", title, description, siteName: profile.name, locale: "en_US", firstName: "Filippo", lastName: "Odorico" },
  twitter: { card: "summary_large_image", title, description, ...(x ? { creator: `@${x}` } : {}) },
  formatDetection: { email: false, telephone: false, address: false },
};

export const viewport: Viewport = {
  themeColor: "#020308",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
