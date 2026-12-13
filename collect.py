#!/usr/bin/env python3
"""官公需APIから清掃関連の入札公告を収集する。"""
import urllib.request, urllib.parse, xml.etree.ElementTree as ET
import json, os, time
from datetime import date, timedelta

KEYWORDS = ["清掃", "ビルメンテナンス", "庁舎管理", "施設管理"]
ROOT = os.path.dirname(os.path.abspath(__file__))

def search(keyword, start, end):
    params = {"Project_Name": keyword,
              "CFT_Issue_Date": f"{start}/{end}", "Count": 1000}
    url = "https://www.kkj.go.jp/api/?" + urllib.parse.urlencode(params)
    with urllib.request.urlopen(url, timeout=90) as r:
        root = ET.fromstring(r.read())
    out = []
    for h in root.findall(".//SearchResult"):
        d = {c.tag: (c.text or "").strip() for c in h if c.text}
        d["keyword"] = keyword
        out.append(d)
    return out

def collect(days=14):
    end = date.today()
    start = end - timedelta(days=days)
    seen = {}
    for kw in KEYWORDS:
        for row in search(kw, start.isoformat(), end.isoformat()):
            seen[row.get("Key")] = row
        time.sleep(2)
    rows = sorted(seen.values(), key=lambda r: r.get("CftIssueDate", ""), reverse=True)
    path = os.path.join(ROOT, "data", f"bids_{end.isoformat()}.json")
    with open(path, "w") as f:
        json.dump(rows, f, ensure_ascii=False, indent=1)
    print(f"{len(rows)}件 -> {path}")
    return rows

if __name__ == "__main__":
    collect()
