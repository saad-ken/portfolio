import type { Metadata } from "next";
import { Space_Grotesk, Inter, Geist_Mono } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/providers/SmoothScroll";
import CustomCursor from "@/components/ui/CustomCursor";
import ScrollProgress from "@/components/ui/ScrollProgress";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Mohammed Saad Siddiqui — QA Automation Engineer",
  description:
    "Portfolio of Mohammed Saad Siddiqui, a QA Automation Engineer specializing in Playwright, Selenium, and CI/CD-integrated test automation frameworks.",
  keywords: [
    "Saad Siddiqui",
    "QA Automation Engineer",
    "Playwright",
    "Selenium",
    "SDET",
    "Software Test Engineer",
  ],
  authors: [{ name: "Mohammed Saad Siddiqui" }],
  openGraph: {
    title: "Mohammed Saad Siddiqui — QA Automation Engineer",
    description:
      "3+ years building Playwright & Selenium automation frameworks integrated with CI/CD. Explore my work.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground cursor-none-desktop">
        <SmoothScroll>
          <div className="noise" />
          <ScrollProgress />
          <CustomCursor />
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
