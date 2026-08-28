#!/usr/bin/env python3
from __future__ import annotations
import csv, hashlib, json, sys
from pathlib import Path
from PIL import Image
root=Path(sys.argv[1] if len(sys.argv)>1 else 'public')
out=Path(sys.argv[2] if len(sys.argv)>2 else '.audit/assets.csv')
rows=[]
for p in sorted(x for x in root.rglob('*') if x.is_file()):
    row={'path':str(p),'ext':p.suffix.lower(),'bytes':p.stat().st_size,'sha256':hashlib.sha256(p.read_bytes()).hexdigest(),'width':'','height':'','aspect_ratio':'','mode':'','has_alpha':'','icc_profile':'','exif_orientation':''}
    try:
        with Image.open(p) as im:
            row.update(width=im.width,height=im.height,aspect_ratio=round(im.width/im.height,6) if im.height else '',mode=im.mode,has_alpha=('A' in im.getbands()),icc_profile=bool(im.info.get('icc_profile')),exif_orientation=im.getexif().get(274,''))
    except Exception: pass
    rows.append(row)
out.parent.mkdir(parents=True,exist_ok=True)
with out.open('w',newline='',encoding='utf-8') as f:
    w=csv.DictWriter(f,fieldnames=rows[0].keys() if rows else ['path']); w.writeheader(); w.writerows(rows)
out.with_suffix('.json').write_text(json.dumps(rows,ensure_ascii=False,indent=2),encoding='utf-8')
print(f'{len(rows)} files -> {out}')
