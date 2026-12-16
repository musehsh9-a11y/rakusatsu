import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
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
    title: `${genre.name}の入札一覧｜らくさつ`,
    description: `全国の自治体・公的機関で公告された${genre.name}業務の入札案件一覧。直近15日間で${genre.bids.length}件。メールでの新着配信は準備中です。`,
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
          らくさつ
        </Link>
        <h1 className="break-keep text-4xl font-bold leading-[1.2] tracking-tight sm:text-5xl sm:leading-[1.15]">
          {genre.name}の入札
        </h1>
        <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">
          直近15日間に公告された{genre.name}業務の入札 {genre.bids.length}
          件です。メールでの新着配信は現在準備中で、先行登録いただいた方から順にご案内します。
        </p>
        <div className="flex flex-col items-stretch gap-3 sm:items-start">
          <Button asChild size="lg" className="h-12 w-full px-8 text-base sm:w-auto">
            <a href="mailto:musehsh9@gmail.com?subject=%E3%82%89%E3%81%8F%E3%81%95%E3%81%A4%E5%85%88%E8%A1%8C%E7%99%BB%E9%8C%B2">
              無料で先行登録する
            </a>
          </Button>
          <p className="text-sm text-muted-foreground">
            配信開始時にメールでお知らせします。登録は無料です。
          </p>
        </div>
      </header>

      {genre.bids.length > 100 && (
        <p className="pb-3 text-sm text-muted-foreground">
          新着100件を表示しています。
        </p>
      )}
      <section className="flex flex-col gap-3">
        {genre.bids.slice(0, 100).map((bid) => (
          <BidCard key={bid.Key} bid={bid} />
        ))}
      </section>

      <section className="flex flex-col gap-4 pt-12">
              <div className="flex flex-col gap-1">
                <h2 className="text-xl font-semibold tracking-tight">料金</h2>
                <p className="text-sm text-muted-foreground">まずは無料版から。</p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <Card>
                  <CardHeader>
                    <CardDescription>無料版</CardDescription>
                    <CardTitle className="text-3xl">0円</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="flex flex-col gap-1 text-sm text-muted-foreground">
                      <li>入札一覧の閲覧</li>
                      <li>週1回ダイジェスト（準備中）</li>
                    </ul>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardDescription>有料版（準備中）</CardDescription>
                    <CardTitle className="text-3xl">月額3,000円（予定）</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="flex flex-col gap-1 text-sm text-muted-foreground">
                      <li>毎日配信（予定）</li>
                      <li>地域・ジャンルの絞り込み配信（予定）</li>
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </section>

      <Separator className="mt-16" />
      <footer className="py-8 text-xs text-muted-foreground">
        本サービスは官公需情報ポータルサイトの公開情報を、キーワード（清掃／警備／保守／点検等）で検索して作成しています。案件名にキーワードを含まない公告や、都道府県が特定できない全国機関の公告は含まれない場合があります。公告の正確な内容は各機関の公式公告をご確認ください。
      </footer>
    </div>
  )
}
