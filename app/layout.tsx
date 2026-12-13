import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Noto_Sans_Bengali } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/lib/i18n";
import Navbar from "@/src/components/layout/Navbar";
import FloatingWhatsApp from "@/src/components/layout/FloatingWhatsApp";
import Footer from "@/src/components/sections/Footer";
import { ThemeProvider } from "@/src/components/ThemeProvider";
import PageTransition from "@/src/components/layout/PageTransition";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jetbrains-mono",
});

const notoSansBengali = Noto_Sans_Bengali({
  subsets: ["bengali"],
  display: "swap",
  variable: "--font-noto-bengali",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fcfcfd" },
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL("https://devcsl.tech"),
  title: {
    default: "Omar Faruk — Full-Stack Software & DevOps Engineer | DEV.CSL",
    template: "%s | Omar Faruk — DEV.CSL",
  },
  description:
    "Full-stack software engineer and DevOps architect (CSE, SUST-affiliated). Creator of the SEC Admission Portal, CertiChain (ICCIT 2026), Detect Vehicle AI, and Hive. Specializing in Next.js, TypeScript, distributed systems, and production cloud infrastructure.",
  keywords: [
    "Omar Faruk",
    "cslomarfaruk",
    "DEV CSL",
    "devcsl.tech",
    "Full-Stack Software Engineer",
    "DevOps Engineer",
    "Next.js Developer",
    "React",
    "TypeScript",
    "Node.js",
    "Linux VPS Infrastructure",
    "Docker",
    "Cloudflare",
    "CertiChain",
    "Zero-Knowledge Proofs",
    "Computer Vision",
    "FastAPI",
    "Sylhet Engineering College",
  ],
  authors: [{ name: "Omar Faruk", url: "https://devcsl.tech" }],
  creator: "Omar Faruk",
  publisher: "DEV.CSL",
  formatDetection: {
    email: true,
    telephone: true,
    address: true,
  },
  alternates: {
    canonical: "https://devcsl.tech",
    languages: {
      "en-US": "https://devcsl.tech/?lang=en",
      "bn-BD": "https://devcsl.tech/?lang=bn",
    },
  },
  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
    apple: "/apple-icon.png",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Omar Faruk — Full-Stack Software & DevOps Engineer | DEV.CSL",
    description:
      "Production web platforms, AI/computer vision pipelines, blockchain verification systems (ICCIT 2026), and resilient cloud infrastructure.",
    url: "https://devcsl.tech",
    siteName: "DEV.CSL",
    locale: "en_US",
    alternateLocale: ["bn_BD"],
    type: "website",
    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 630,
        alt: "DEV.CSL — Omar Faruk",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Omar Faruk — Full-Stack Software & DevOps Engineer | DEV.CSL",
    description:
      "Full-stack software engineer building production SaaS, AI/CV systems, blockchain verification (ICCIT 2026), and cloud infrastructure.",
    images: ["/logo.png"],
    creator: "@cslomarfaruk",
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "DEV.CSL",
  },
  manifest: "/manifest.webmanifest",
  category: "technology",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} ${notoSansBengali.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased min-h-screen bg-brand text-text-primary">
        <ThemeProvider defaultTheme="system" storageKey="devcsl-theme">
          <LanguageProvider>
            <Navbar />
            <PageTransition>{children}</PageTransition>
            <FloatingWhatsApp />
            <Footer />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
