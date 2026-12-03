"""Lossless file encoding only: verify every decoded RGBA pixel is unchanged."""
import json, hashlib
from pathlib import Path
from PIL import Image
from concurrent.futures import ThreadPoolExecutor

root=Path(__file__).resolve().parents[1]
audit=json.loads((root/'output/published-image-audit.json').read_text(encoding='utf-8-sig'))
assert not audit['errors']
out=root/'assets/images/current'
out.mkdir(parents=True,exist_ok=True)
mapping={}
saved=0
paths=sorted((root/p for p in audit['productImages'] if p.lower().endswith('.png')),key=lambda p:p.stat().st_size,reverse=True)
def encode(source):
    if source.stat().st_size<500_000:
        return None
    name=hashlib.sha256(source.read_bytes()).hexdigest()[:20]+'.webp'
    target=out/name
    with Image.open(source) as image:
        original=image.convert('RGBA')
        valid=False
        if target.exists():
            try:
                with Image.open(target) as encoded:
                    valid=original.size==encoded.size and original.tobytes()==encoded.convert('RGBA').tobytes()
            except Exception:
                pass
        if not valid:
            original.save(target,format='WEBP',lossless=True,exact=True,method=4)
        with Image.open(target) as encoded:
            if original.size!=encoded.size or original.tobytes()!=encoded.convert('RGBA').tobytes():
                target.unlink()
                return None
    reduction=source.stat().st_size-target.stat().st_size
    if reduction<=0:
        target.unlink()
        return None
    return source.relative_to(root).as_posix(),target.relative_to(root).as_posix(),reduction
with ThreadPoolExecutor(max_workers=4) as workers:
    for result in workers.map(encode,paths):
        if not result:
            continue
        source,target,reduction=result
        mapping[source]=target
        saved+=reduction
        if len(mapping)%25==0:
            print(f'{len(mapping)} photos; saved {saved/1048576:.1f} MB',flush=True)
(root/'output/current-photo-encoding.json').write_text(json.dumps({'savedBytes':saved,'mapping':mapping},indent=2)+'\n')
print(f'Finished: {len(mapping)} lossless photos; {saved/1048576:.1f} MB saved',flush=True)
