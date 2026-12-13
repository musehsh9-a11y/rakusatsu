import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { Bid } from "@/lib/bids"

export function BidCard({ bid }: { bid: Bid }) {
  return (
    <a href={bid.ExternalDocumentURI} target="_blank" rel="noopener noreferrer">
      <Card className="transition-colors hover:bg-accent/50">
        <CardHeader className="flex flex-row items-center gap-2 pb-2">
          <Badge variant="secondary">{bid.PrefectureName}</Badge>
          <span className="text-xs text-muted-foreground">
            {bid.CftIssueDate.slice(0, 10)}
          </span>
        </CardHeader>
        <CardContent className="flex flex-col gap-1">
          <CardTitle className="text-base leading-relaxed">
            {bid.ProjectName}
          </CardTitle>
          <p className="text-sm text-muted-foreground">{bid.OrganizationName}</p>
        </CardContent>
      </Card>
    </a>
  )
}
