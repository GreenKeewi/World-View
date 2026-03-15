import type { Metadata } from "next"
import { Geist_Mono, Inter } from "next/font/google"

import { ExplanationProvider } from "@/components/explanations/explanation-provider"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils"
import "./globals.css"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })
const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
})

export const metadata: Metadata = {
  title: "World View",
  description: "Investor-focused geopolitical intelligence dashboard",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(inter.variable, geistMono.variable)}
    >
      <body>
        <ThemeProvider>
          <ExplanationProvider>{children}</ExplanationProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
