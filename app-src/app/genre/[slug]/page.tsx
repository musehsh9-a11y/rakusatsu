import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { BidCard } from "@/components/bid-card"
import { genres } from "@/lib/bids"

export function generateStaticParams() {
  return genres.map((genre) => ({ slug: genre.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const genre = genres.find((g) => g.slug === slug)
  if (!genre) return {}
  return {
    title: `${genre.name}の入札一覧｜清掃入札ナビ`,
    description: `全国の自治体・公的機関で公告された${genre.name}業務の入札案件一覧。直近14日間で${genre.bids.length}件。毎日チェックして新着をお届けします。`,
    alternates: { canonical: `/genre/${slug}` },
  }
}

export default async function GenrePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const genre = genres.find((g) => g.slug === slug)
  if (!genre) notFound()

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col px-5">
      <header className="flex flex-col gap-6 py-12 sm:py-20">
        <Link href="/" className="text-sm font-semibold tracking-wide">
          清掃入札ナビ
        </Link>
        <h1 className="break-keep text-4xl font-bold leading-[1.2] tracking-tight sm:text-5xl sm:leading-[1.15]">
          {genre.name}の入札
        </h1>
        <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">
          直近14日間に公告された{genre.name}業務の入札 {genre.bids.length}
          件です。毎日チェックして、新着だけをメールでお届けします。
        </p>
        <div className="flex flex-col items-stretch gap-3 sm:items-start">
          <Button asChild size="lg" className="h-12 w-full px-8 text-base sm:w-auto">
            <a href="mailto:musehsh9@gmail.com?subject=%E6%B8%85%E6%8E%83%E5%85%A5%E6%9C%AD%E3%83%8A%E3%83%93%E5%85%88%E8%A1%8C%E7%99%BB%E9%8C%B2">
              無料で先行登録する
            </a>
          </Button>
          <p className="text-sm text-muted-foreground">
            週1回の無料ダイジェストから。いつでも解除できます。
          </p>
        </div>
      </header>

      <section className="flex flex-col gap-3">
        {genre.bids.slice(0, 100).map((bid) => (
          <BidCard key={bid.Key} bid={bid} />
        ))}
      </section>

      <Separator className="mt-16" />
      <footer className="py-8 text-xs text-muted-foreground">
        本サービスは官公需情報ポータルサイト等の公開情報をもとに作成しています。公告の正確な内容は各機関の公式公告をご確認ください。
      </footer>
    </div>
  )
}
