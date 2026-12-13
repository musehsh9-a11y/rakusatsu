import { ArrowUpRight, Building2, CalendarDays } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import type { Bid } from "@/lib/bids"

export function BidCard({ bid }: { bid: Bid }) {
  return (
    <a
      href={bid.ExternalDocumentURI}
      target="_blank"
      rel="noopener noreferrer"
      className="group block"
    >
      <Card className="py-0 transition-colors group-hover:bg-accent/50">
        <CardContent className="flex items-start gap-4 px-5 py-4">
          <div className="flex min-w-0 flex-1 flex-col gap-2">
            <div className="flex items-center gap-2">
              <Badge variant="secondary">{bid.PrefectureName}</Badge>
              <Badge variant="outline">{bid.genre ?? "清掃"}</Badge>
              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                <CalendarDays className="size-3.5" />
                {bid.CftIssueDate.slice(0, 10)}
              </span>
            </div>
            <p className="font-semibold leading-relaxed">{bid.ProjectName}</p>
            <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <Building2 className="size-4 shrink-0" />
              <span className="truncate">{bid.OrganizationName}</span>
            </p>
          </div>
          <ArrowUpRight className="mt-1 size-5 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </CardContent>
      </Card>
    </a>
  )
}
