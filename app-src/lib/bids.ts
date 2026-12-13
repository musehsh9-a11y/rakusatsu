import raw from "@/data-bids.json"

export type Bid = {
  Key: string
  ProjectName: string
  OrganizationName: string
  PrefectureName: string
  LgCode: string
  CftIssueDate: string
  ExternalDocumentURI: string
  genre?: string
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

export const genres = ["清掃", "警備", "設備保守・点検"].map((name) => ({
  name,
  slug: { "清掃": "seiso", "警備": "keibi", "設備保守・点検": "hoshu" }[name] as string,
  bids: bids.filter((b) => (b.genre ?? "清掃") === name),
}))
