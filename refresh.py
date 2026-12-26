import re, json, time, datetime, urllib.request, html
from pathlib import Path
req=urllib.request.Request("https://clickfix.pro/index.php",headers={"User-Agent":"IrfanRS-Portfolio/1.0 (+https://irfanrastam.github.io/)"})
page=urllib.request.urlopen(req,timeout=25).read(5000000).decode("utf8","replace")
rows=[]
for row in re.findall(r'<tr\b[^>]*>(.*?)</tr>',page,re.I|re.S):
    line=html.unescape(re.sub('<[^>]*>', ' ',row))
    date=re.search(r'(\d{4}-\d\d-\d\d \d\d:\d\d:\d\d)\s*UTC',line)
    if date and 'ClearFake' in line:
        stamp=int(datetime.datetime.fromisoformat(date[1]+'+00:00').timestamp())
        geo=re.search(r'\(([A-Z]{2})\)',line)
        rows.append([stamp,geo[1] if geo else ''])
if len(rows)<5 or max(x[0] for x in rows)>time.time()+300: raise ValueError('Unexpected source data')
path=Path('observations.json')
old=json.loads(path.read_text())
if max(x[0] for x in rows)<old[0][0]: raise ValueError('Older source snapshot')
rows+= [x for x in old if x[0]<min(y[0] for y in rows) and x[0]>time.time()-180000]
path.write_text(json.dumps(sorted(rows,reverse=True)[:12000],separators=(',',':')))
