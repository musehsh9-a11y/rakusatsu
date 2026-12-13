import type { Metadata } from "next"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"

export const metadata: Metadata = {
  metadataBase: new URL("https://nyusatsu-seiso.musehsh9.workers.dev"),
  title: "らくさつ｜清掃・警備・設備保守の入札公告チェック",
  description:
    "全国の自治体・公的機関の清掃業務入札公告を毎日チェック。新着だけをメールでお届けします。",
  alternates: { canonical: "/" },
  openGraph: {
    title: "らくさつ｜清掃・警備・設備保守の入札公告チェック",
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
      className="font-sans antialiased"
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "らくさつ",
              url: "https://nyusatsu-seiso.musehsh9.workers.dev/",
              description:
                "全国の自治体・公的機関の清掃・警備・設備保守の入札公告を毎日チェックして新着をお届けします。",
              inLanguage: "ja",
            }),
          }}
        />
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  )
}
