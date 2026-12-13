import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { BidCard } from "@/components/bid-card"
import { prefs } from "@/lib/bids"

export function generateStaticParams() {
  return prefs.map((pref) => ({ code: pref.code }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ code: string }>
}): Promise<Metadata> {
  const { code } = await params
  const pref = prefs.find((p) => p.code === code)
  if (!pref) return {}
  return {
    title: `${pref.name}の清掃入札一覧｜清掃入札ナビ`,
    description: `${pref.name}で公告された清掃業務の入札案件一覧。直近14日間で${pref.bids.length}件。自治体・公的機関の清掃入札を毎日チェックして新着をお届けします。`,
    alternates: { canonical: `/pref/${code}` },
  }
}

export default async function PrefPage({
  params,
}: {
  params: Promise<{ code: string }>
}) {
  const { code } = await params
  const pref = prefs.find((p) => p.code === code)
  if (!pref) notFound()

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col px-5">
      <header className="flex flex-col gap-5 py-16">
        <Link href="/" className="text-sm font-semibold tracking-wide">
          清掃入札ナビ
        </Link>
        <h1 className="text-4xl font-bold leading-tight tracking-tight">
          {pref.name}の清掃入札
        </h1>
        <p className="text-lg text-muted-foreground">
          直近14日間に{pref.name}で公告された清掃業務の入札 {pref.bids.length}
          件です。
        </p>
        <div className="flex flex-col items-start gap-3">
          <Button asChild size="lg">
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
        {pref.bids.map((bid) => (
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
