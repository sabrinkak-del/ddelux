import type { Metadata } from "next"
import { Assistant, Playfair_Display } from "next/font/google"
import "./globals.css"

const assistant = Assistant({ 
  subsets: ["latin", "hebrew"],
  variable: "--font-assistant",
})

const playfair = Playfair_Display({ 
  subsets: ["latin"],
  variable: "--font-playfair",
})

export const metadata: Metadata = {
  title: "Ddelux CRM",
  description: "מרכז שליטה לנדל״ן יוקרתי - Luxury Real Estate CRM",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="he" dir="rtl">
      <body className={`${assistant.variable} ${playfair.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  )
}
