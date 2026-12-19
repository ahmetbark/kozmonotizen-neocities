"""Collect only public Spotify links, never remote scripts."""
from pathlib import Path
import urllib.request as http, re, html, json
def read(path):
    req=http.Request("https://open.spotify.com/"+path,headers={"User-Agent":"Mozilla/5.0 (compatible; Kozmonotizen/1.0; +https://kozmonotizen.neocities.org/)"})
    return http.urlopen(req,timeout=10).read(4000000).decode("utf8","replace")
try:
    profile=read("user/21vmivdyyzsuog7dige5e6p4y")
    for pid in dict.fromkeys(re.findall(r'/playlist/([a-zA-Z0-9]{22})',profile)):
        try:
            page=read('embed/playlist/'+pid)
            data=json.loads(re.search(r'<script[^>]*id="__NEXT_DATA__"[^>]*>(.*?)</script>',page,re.S)[1])
            entity=data['props']['pageProps']['state']['data']['entity']
            name=entity.get('title') or entity.get('name','')
            print('playlist:',pid,name[:70],len(entity.get('trackList',[])))
            if 'tenforward' not in re.sub('[^a-z]','',name.lower()):continue
            ids=[t['uri'].split(':')[-1] for t in entity['trackList'] if re.fullmatch('spotify:track:[a-zA-Z0-9]{22}',t.get('uri',''))]
            if ids:
                Path('public/js/forward.js').write_text('window.tenForward='+json.dumps(dict(id=pid,tracks=ids))+';\n')
                print('forward tracks',len(ids))
                break
        except Exception as err: print('playlist:',pid,type(err).__name__,str(err)[:75])
except Exception as err: print('playlist:',type(err).__name__)
