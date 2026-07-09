import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://pinobiomedical.com"),
  title: "PINO Biomedical Solutions | Biomedical Equipment Repair & Maintenance in Entebbe, Uganda",
  description:
    "PINO Biomedical Solutions provides comprehensive biomedical equipment repair, maintenance, sales, installation, and technical advisory services for healthcare facilities in Entebbe, Kampala, and across East Africa. Led by Lead Biomedical Technician Kyanamira Chrispine.",
  keywords: [
    "biomedical equipment repair Uganda",
    "medical equipment maintenance Entebbe",
    "biomedical engineering Kampala",
    "hospital equipment service East Africa",
    "PINO Biomedical Solutions",
    "medical device installation Uganda",
    "biomedical technician Entebbe",
    "healthcare equipment maintenance",
  ],
  authors: [{ name: "Kyanamira Chrispine" }],
  creator: "PINO Biomedical Solutions",
  publisher: "PINO Biomedical Solutions",
  icons: {
    icon: "/logo-icon.png",
    apple: "/logo-icon.png",
  },
  openGraph: {
    title: "PINO Biomedical Solutions | Biomedical Equipment Repair & Maintenance",
    description:
      "Comprehensive equipment services for healthcare facilities in Entebbe, Uganda. Repair, maintenance, sales, installation, and technical advisory led by Kyanamira Chrispine.",
    url: "https://pinobiomedical.com",
    siteName: "PINO Biomedical Solutions",
    images: [
      {
        url: "/logo-cropped.png",
        width: 400,
        height: 400,
        alt: "PINO Biomedical Solutions Logo",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "PINO Biomedical Solutions | Biomedical Equipment Repair & Maintenance",
    description:
      "Comprehensive equipment services for healthcare facilities in Entebbe, Uganda.",
    images: ["/logo-cropped.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://pinobiomedical.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${poppins.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
