"""Read only the public shelves. Never render remote markup."""
import concurrent.futures, json, re, html, urllib.request, xml.etree.ElementTree as ET
from pathlib import Path
urls = {
 "letterboxd":"https://letterboxd.com/kozmonotizen/rss/",
 "goodreads":"https://www.goodreads.com/review/list_rss/171101400?shelf=read",
 "spotify":"https://open.spotify.com/user/21vmivdyyzsuog7dige5e6p4y",
}
def read(key):
    items=[]
    try:
        req=urllib.request.Request(urls[key],headers={"User-Agent":"Mozilla/5.0 (compatible; Kozmonotizen/1.0; +https://kozmonotizen.neocities.org/)"})
        with urllib.request.urlopen(req,timeout=12) as res:
            raw=res.read(3000000)
        if key=="spotify":
            for pid in dict.fromkeys(re.findall(r'/playlist/([a-zA-Z0-9]{22})',raw.decode('utf8','replace'))):
                items.append({"url":"https://open.spotify.com/playlist/"+pid})
        else:
            for row in ET.fromstring(raw).findall(".//item"):
                title=(row.findtext("title") or "").strip()
                link=row.findtext("link") or ""
                author=row.findtext("author_name") or ""
                cover=row.findtext("book_large_image_url") or row.findtext("book_medium_image_url") or ""
                if key=="letterboxd":
                    img=re.search(r'<img[^>]+src="([^"]+)"',row.findtext("description") or "")
                    cover=img[1] if img else ""
                    if "/film/" not in link: continue
                if title and link: items.append(dict(title=html.unescape(title)[:160],author=author[:100],url=link,image=cover))
    except Exception as exc:
        print(key,type(exc).__name__)
    print(key,len(items),"public entries")
    return key,items[:24]
with concurrent.futures.ThreadPoolExecutor(max_workers=3) as pool:
    data=dict(pool.map(read,urls))
Path("public/js/shelves.js").write_text("window.shelves="+json.dumps(data,ensure_ascii=True).replace("<","\\u003c")+";\n")
