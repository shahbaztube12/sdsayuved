import type React from "react"
import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  // Updated metadata for SDS Ayurveda brand
  title: "SDS Ayurveda - Premium Ayurvedic Wellness Products",
  description:
    "Discover Envee Nabhi Power Oil, India's #1 Ayurvedic Nabhi Oil for liver, kidney support, blood sugar balance, and digestive wellness. 100% natural with no side effects.",
  generator: "v0.app",
  keywords: [
    "Ayurveda",
    "Nabhi Oil",
    "Wellness",
    "Natural Remedies",
    "SDS Ayurveda",
    "Liver Support",
    "Kidney Health",
    "Blood Sugar",
  ],
  authors: [{ name: "SDS Ayurveda" }],
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export const viewport: Viewport = {
  themeColor: "#4a9d5f",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="hi">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
