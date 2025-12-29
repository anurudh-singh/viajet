import type { Metadata } from "next"
import type React from "react"
import { Inter } from "next/font/google"
import { LanguageProvider } from "@/context/language-context"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
})

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: "Fly Via Jets - Private Air Charter Services",
  description:
    "Elite private jet charter services. Luxury travel redefined with instant access to a global fleet of private jets and helicopters.",
  generator: "v0.dev",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} scroll-smooth dark`}>
      <body className={`${inter.className} antialiased bg-background text-foreground`}>
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  )
}
