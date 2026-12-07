"""Build "switching from X" page data from Zuddl's own customer stories.

Reads zuddl.com/sitemap.xml, opens every /customer-stories/ page, pulls the
"Migrated from" field plus the proof already on the page (headline, stats,
quote, winning features), and groups it by the tool the customer left.
Also lists which of those tools already have a /compare/ page.

Run:  python tools/switch_pages.py > src/switch.json
Re-run on a schedule (a GitHub Action or a cron) and diff the output: any new
"Migrated from" value is a new switch page to write.
"""
import concurrent.futures as cf, html, json, re, sys, urllib.request
from collections import defaultdict

UA = {"User-Agent": "Mozilla/5.0 (switch-pages sample by Dhruv Paleja)"}
get = lambda u: urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=30).read().decode("utf-8", "ignore")
clean = lambda s: re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", s))).strip()

def field(t, label):
    m = re.search(r">\s*" + label + r"\s*</div>\s*<div[^>]*>(.*?)</div>", t, re.S)
    return clean(m.group(1)) if m else ""

def story(url):
    t = get(url)
    stats = [{"value": clean(v), "label": clean(l)} for v, l in re.findall(
        r'class="scs-stat-box[^"]*"><div class="h3-36px-j[^"]*">(.*?)</div><div class="b2-18px[^"]*">(.*?)</div>', t, re.S)]
    q = re.search(r'customers-grid-quote"><div class="h5-24px[^"]*">(.*?)</div><p[^>]*>(.*?)</p>.*?b1-ebook-600-cb-500">(.*?)</div><div[^>]*>(.*?)</div>', t, re.S)
    i = t.find(">Winning Features<")
    feats = [clean(x) for x in re.findall(r'winning-features-box">.*?<div class="b3-16px[^"]*">(.*?)</div>', t[i:i + 6000], re.S)] if i > 0 else []
    h1 = re.search(r"<h1[^>]*>(.*?)</h1>", t, re.S)
    return {
        "url": url, "slug": url.rstrip("/").split("/")[-1], "title": clean(h1.group(1)) if h1 else "",
        "migrated": [m.strip() for m in re.split(r",| and ", field(t, "Migrated from")) if m.strip()],
        "industry": field(t, "Industry"), "useCase": field(t, "Use Case"), "stats": stats,
        "quote": {"short": clean(q.group(1)), "long": clean(q.group(2)), "name": clean(q.group(3)), "role": clean(q.group(4))} if q else None,
        "features": [f for f in feats if f and f != "Winning Features"][:4],
    }

def main():
    sm = get("https://www.zuddl.com/sitemap.xml")
    locs = re.findall(r"<loc>([^<]+)</loc>", sm)
    stories = [u for u in locs if "/customer-stories/" in u]
    compares = sorted(u.rstrip("/").split("/")[-1] for u in locs if "/compare/" in u)
    with cf.ThreadPoolExecutor(8) as ex:
        all_ = list(ex.map(story, stories))
    by = defaultdict(list)
    for s in all_:
        for m in s["migrated"]:
            by[m].append(s)
    tools = sorted(by, key=lambda k: (-len(by[k]), k.lower()))
    out = {
        "storiesScanned": len(all_), "compares": compares,
        "tools": [{"name": k, "hasCompare": k.lower().replace(" ", "-") in compares, "stories": by[k]} for k in tools],
    }
    json.dump(out, sys.stdout, ensure_ascii=False, indent=1)

if __name__ == "__main__":
    main()
