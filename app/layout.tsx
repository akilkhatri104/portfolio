import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { siteUrl } from "./data";
import "./globals.css";

const geist = Geist({ subsets: ["latin"] });
const title = "Akil Khatri | Full-Stack Engineer";
const description =
  "Explore Akil Khatri’s full-stack engineering portfolio, including conversational PDF search, video APIs, and AI applications built with Next.js, React, and Node.js.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  authors: [{ name: "Akil Khatri", url: siteUrl }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    title,
    description,
    url: "/",
    siteName: "Akil Khatri",
    firstName: "Akil",
    lastName: "Khatri",
    images: [{ url: "/PFP.png", width: 613, height: 613, alt: "Akil Khatri" }],
  },
  twitter: {
    card: "summary",
    creator: "@AkilKhatri61892",
    title,
    description,
    images: ["/PFP.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={geist.className}>{children}</body>
    </html>
  );
}
