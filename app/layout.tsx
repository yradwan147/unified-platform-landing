import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700", "800"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Unified Platform | AI-Powered Gamified Education",
  description:
    "Transform your classroom with AI-powered lesson planning, proven gamification templates, behavioral analytics, and Socratic AI tutoring. The future of engaging education.",
  keywords: [
    "gamified education",
    "AI lesson planning",
    "educational games",
    "student engagement",
    "learning analytics",
    "Socratic method",
    "interactive learning",
    "edtech",
    "gamification templates",
    "school management",
  ],
  authors: [{ name: "Unified Platform" }],
  openGraph: {
    title: "Unified Platform | AI-Powered Gamified Education",
    description:
      "Transform your classroom with AI-powered lesson planning and proven gamification templates.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Unified Platform | AI-Powered Gamified Education",
    description:
      "Transform your classroom with AI-powered lesson planning and proven gamification templates.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${jakarta.variable} ${inter.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
