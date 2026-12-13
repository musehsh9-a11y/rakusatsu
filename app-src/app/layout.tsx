import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"

const fontSans = Geist({
  subsets: ["latin"],
  variable: "--font-sans",
})

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://nyusatsu-seiso.musehsh9.workers.dev"),
  title: "清掃入札ナビ｜清掃業者のための入札公告チェック",
  description:
    "全国の自治体・公的機関の清掃業務入札公告を毎日チェック。新着だけをメールでお届けします。",
  alternates: { canonical: "/" },
  openGraph: {
    title: "清掃入札ナビ｜清掃業者のための入札公告チェック",
    description:
      "全国の自治体・公的機関の清掃業務入札公告を毎日チェック。新着だけをメールでお届けします。",
    type: "website",
    locale: "ja_JP",
  },
  twitter: { card: "summary" },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="ja"
      suppressHydrationWarning
      className={`${fontSans.variable} ${fontMono.variable} font-sans antialiased`}
    >
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  )
}
