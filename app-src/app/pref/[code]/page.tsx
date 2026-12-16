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
    title: `${pref.name}の入札一覧｜らくさつ`,
    description: `${pref.name}で公告された清掃・警備・設備保守の入札案件一覧。直近15日間で${pref.bids.length}件。メールでの新着配信は準備中です。`,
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
          らくさつ
        </Link>
        <h1 className="text-4xl font-bold leading-tight tracking-tight">
          {pref.name}の入札
        </h1>
        <p className="text-lg text-muted-foreground">
          直近15日間に{pref.name}で公告された清掃・警備・設備保守の入札{" "}
          {pref.bids.length}件です。
        </p>
        <div className="flex flex-col items-start gap-3">
          <Button asChild size="lg">
            <a href="mailto:musehsh9@gmail.com?subject=%E3%82%89%E3%81%8F%E3%81%95%E3%81%A4%E5%85%88%E8%A1%8C%E7%99%BB%E9%8C%B2">
              無料で先行登録する
            </a>
          </Button>
          <p className="text-sm text-muted-foreground">
            配信開始時にメールでお知らせします。登録は無料です。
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
        本サービスは官公需情報ポータルサイトの公開情報を、キーワード（清掃／警備／保守／点検等）で検索して作成しています。案件名にキーワードを含まない公告や、都道府県が特定できない全国機関の公告は含まれない場合があります。公告の正確な内容は各機関の公式公告をご確認ください。
      </footer>
    </div>
  )
}
