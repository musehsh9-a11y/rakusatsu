#!/usr/bin/env python3
"""sitemap.xml と robots.txt を生成する。"""
import json, os
from datetime import date

BASE = "https://nyusatsu-seiso.musehsh9.workers.dev"
ROOT = os.path.dirname(os.path.abspath(__file__))
rows = json.load(open(os.path.join(ROOT, "app-src/data-bids.json")))
prefs = sorted({r["LgCode"] for r in rows if r.get("LgCode")})
urls = ["/", "/genre/seiso", "/genre/keibi", "/genre/hoshu"] + [f"/pref/{c}" for c in prefs]
today = date.today().isoformat()
items = "\n".join(
    f"  <url><loc>{BASE}{u}</loc><lastmod>{today}</lastmod></url>" for u in urls
)
sitemap = f'''<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
{items}
</urlset>
'''
os.makedirs(os.path.join(ROOT, "app-src/public"), exist_ok=True)
open(os.path.join(ROOT, "app-src/public/sitemap.xml"), "w").write(sitemap)
open(os.path.join(ROOT, "app-src/public/robots.txt"), "w").write(
    f"User-agent: *\nAllow: /\nSitemap: {BASE}/sitemap.xml\n"
)
print(f"{len(urls)} urls")
