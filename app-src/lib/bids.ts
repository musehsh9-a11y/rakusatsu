import raw from "@/data-bids.json"

export type Bid = {
  Key: string
  ProjectName: string
  OrganizationName: string
  PrefectureName: string
  LgCode: string
  CftIssueDate: string
  ExternalDocumentURI: string
}

export const bids: Bid[] = (raw as Bid[]).filter(
  (b) => !b.ProjectName.includes("購入") && b.LgCode
)

export const prefs = Array.from(
  bids.reduce((map, b) => {
    const list = map.get(b.LgCode) ?? []
    list.push(b)
    map.set(b.LgCode, list)
    return map
  }, new Map<string, Bid[]>())
)
  .map(([code, list]) => ({ code, name: list[0].PrefectureName, bids: list }))
  .sort((a, b) => b.bids.length - a.bids.length)
