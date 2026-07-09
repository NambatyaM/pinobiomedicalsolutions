import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Equipment Gallery | PINO Biomedical Solutions",
  description:
    "Browse the full catalogue of biomedical and medical equipment we service, repair, and supply — from diagnostic tools and imaging machines to surgical instruments and examination furniture. Available across Uganda and East Africa.",
  keywords: [
    "biomedical equipment Uganda",
    "medical equipment gallery",
    "ultrasound machine",
    "ECG machine",
    "dental chair",
    "patient monitor",
    "medical equipment repair Entebbe",
  ],
  openGraph: {
    title: "Equipment Gallery | PINO Biomedical Solutions",
    description:
      "Browse the full catalogue of biomedical and medical equipment we service, repair, and supply across Uganda and East Africa.",
    url: "https://pinobiomedical.com/gallery",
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
};

export default function GalleryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
