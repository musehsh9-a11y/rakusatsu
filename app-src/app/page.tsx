import Link from "next/link"
import { Badge } from "@/components/ui/badge"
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
import { bids, prefs } from "@/lib/bids"

export default function Page() {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col px-5">
      <header className="flex flex-col gap-6 py-12 sm:py-20">
        <div className="flex items-center gap-2">
          <Badge variant="secondary">清掃業者向け</Badge>
          <span className="text-sm font-semibold tracking-wide">清掃入札ナビ</span>
        </div>
        <h1 className="break-keep text-4xl font-bold leading-[1.2] tracking-tight sm:text-5xl sm:leading-[1.15]">
          清掃の入札公告、
          <br />
          見逃していませんか。
        </h1>
        <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">
          全国の自治体・公的機関が出す清掃業務の入札公告を毎日チェックして、新着だけをメールでお届けします。公告サイトを毎日見回る手間は、もう要りません。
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
        <div className="grid grid-cols-3 gap-3 pt-4">
          <Card className="py-0">
            <CardContent className="flex flex-col gap-1 px-4 py-4 sm:px-5">
              <span className="text-2xl font-bold tracking-tight sm:text-3xl">{bids.length}件</span>
              <span className="text-xs text-muted-foreground">直近14日間の清掃入札</span>
            </CardContent>
          </Card>
          <Card className="py-0">
            <CardContent className="flex flex-col gap-1 px-4 py-4 sm:px-5">
              <span className="text-2xl font-bold tracking-tight sm:text-3xl">{prefs.length}都道府県</span>
              <span className="text-xs text-muted-foreground">公告があった地域</span>
            </CardContent>
          </Card>
          <Card className="py-0">
            <CardContent className="flex flex-col gap-1 px-4 py-4 sm:px-5">
              <span className="text-2xl font-bold tracking-tight sm:text-3xl">毎日</span>
              <span className="text-xs text-muted-foreground">新着チェック</span>
            </CardContent>
          </Card>
        </div>
      </header>

      <section className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <h2 className="text-xl font-semibold tracking-tight">
            直近14日間の清掃入札 {bids.length}件
          </h2>
          <p className="text-sm text-muted-foreground">
            実際に公告された案件です。タップすると公式公告が開きます。
          </p>
        </div>
        <div className="flex flex-col gap-3">
          {bids.slice(0, 50).map((bid) => (
            <BidCard key={bid.Key} bid={bid} />
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-4 pt-12">
        <div className="flex flex-col gap-1">
          <h2 className="text-xl font-semibold tracking-tight">都道府県別</h2>
          <p className="text-sm text-muted-foreground">
            地域ごとの清掃入札一覧です。
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {prefs.map((pref) => (
            <Link key={pref.code} href={`/pref/${pref.code}`}>
              <Badge variant="outline" className="px-3 py-1 text-sm">
                {pref.name}（{pref.bids.length}件）
              </Badge>
            </Link>
          ))}
        </div>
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
                <li>週1回ダイジェスト</li>
                <li>全国の清掃入札一覧</li>
              </ul>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardDescription>有料版</CardDescription>
              <CardTitle className="text-3xl">月額2,980円</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="flex flex-col gap-1 text-sm text-muted-foreground">
                <li>毎日配信</li>
                <li>締切3日前アラート</li>
                <li>参加資格チェック</li>
                <li>地域の絞り込み</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      <Separator className="mt-16" />
      <footer className="py-8 text-xs text-muted-foreground">
        本サービスは官公需情報ポータルサイト等の公開情報をもとに作成しています。公告の正確な内容は各機関の公式公告をご確認ください。
      </footer>
    </div>
  )
}
