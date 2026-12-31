import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ThemeProvider from "@/components/providers/ThemeProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Saurabh Raj Kathayat | Frontend Developer",
  description:
    "Motivated Frontend Developer with expertise in MERN stack, React.js, Next.js, and TypeScript. Building scalable, production-ready web applications.",
  keywords: [
    "Saurabh Raj Kathayat",
    "Frontend Developer",
    "React Developer",
    "Next.js Developer",
    "MERN Stack",
    "TypeScript",
    "Nepal Developer",
  ],
  authors: [{ name: "Saurabh Raj Kathayat" }],
  openGraph: {
    title: "Saurabh Raj Kathayat | Frontend Developer",
    description:
      "Motivated Frontend Developer with expertise in MERN stack, React.js, Next.js, and TypeScript.",
    type: "website",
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
      className={`${geistSans.variable} ${geistMono.variable} dark`}
      suppressHydrationWarning
    >
      <body className="min-h-screen antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
