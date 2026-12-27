# Dev-only: renders public/og/<slug>.jpg (1200x630) for every generated page.
# Frame = the page's hero film (source-videos/vN.mp4 at 0.4s). Needs Pillow + ffmpeg-static.
# Run: node --input-type=module -e "import {pages} from './site/content.mjs'; console.log(JSON.stringify(pages.map(p=>({slug:p.slug,name:p.name,kind:p.kind||'Destination',film:p.film,rows:p.rows}))))" > og-pages.json && python scripts/_og.py og-pages.json <fontdir>
import json, os, subprocess, sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
pages = json.load(open(sys.argv[1], encoding='utf8')); fonts = sys.argv[2]
ff = os.path.join(root, 'node_modules', 'ffmpeg-static', 'ffmpeg.exe')
W, H = 1200, 630
GOLD, SNOW, MUTED = (242, 181, 68), (244, 240, 232), (176, 172, 164)
light = lambda s: ImageFont.truetype(os.path.join(fonts, 'inter-300.ttf'), s)
med = lambda s: ImageFont.truetype(os.path.join(fonts, 'inter-500.ttf'), s)
serif = lambda s: ImageFont.truetype(os.path.join(fonts, 'serif-i.ttf'), s)
os.makedirs(os.path.join(root, 'public', 'og'), exist_ok=True)
tmp = os.path.join(root, 'public', 'og', '_frame.png')
for p in pages:
    src = os.path.join(root, 'source-videos', f"v{p['film'] + 1}.mp4")
    subprocess.run([ff, '-y', '-loglevel', 'error', '-ss', '0.4', '-i', src, '-frames:v', '1', tmp], check=True)
    im = Image.open(tmp).convert('RGB')
    s = max(W / im.width, H / im.height)
    im = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)
    im = im.crop(((im.width - W) // 2, (im.height - H) // 2, (im.width - W) // 2 + W, (im.height - H) // 2 + H))
    # grade: darken towards the lower-left where the words sit
    shade = Image.new('L', (W, H))
    d = ImageDraw.Draw(shade)
    for y in range(H):
        d.line([(0, y), (W, y)], fill=int(90 + 150 * (y / H) ** 1.3))
    left = Image.linear_gradient('L').rotate(90).resize((W, H))
    mask = Image.blend(shade, left, 0.35)
    im = Image.composite(Image.new('RGB', (W, H), (7, 9, 12)), im, mask)
    d = ImageDraw.Draw(im)
    rows = [r[0] for r in p['rows']]; em = [len(r) > 1 and r[1] for r in p['rows']]
    size = 74 if max(len(r) for r in rows) < 22 else 60
    y = H - 64 - len(rows) * size * 1.02
    for t, e in zip(rows, em):
        f = serif(int(size * 1.1)) if e else light(size)
        d.text((64, y), t, font=f, fill=GOLD if e else SNOW)
        y += size * 1.02
    # brand line
    d.line([(64, 72), (112, 72)], fill=GOLD, width=2)
    d.text((128, 60), 'TRAVEL QUE HOLIDAYS', font=med(20), fill=SNOW)
    kind = (p['name'] if p['kind'] == 'Travel Que' else p['kind']).upper()
    tw = d.textlength(kind, font=med(18))
    d.text((W - 64 - tw, 62), kind, font=med(18), fill=MUTED)
    im.save(os.path.join(root, 'public', 'og', p['slug'] + '.jpg'), quality=84, optimize=True, progressive=True)
    print('og', p['slug'])
os.remove(tmp)
