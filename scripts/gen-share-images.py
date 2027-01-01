"""Generates per-page social share images (1200x630) into public/share/.

Usage:  python scripts/gen-share-images.py
Needs Pillow and Node 22+. Re-run after adding a case study or an Insights post, then commit the PNGs.
"""
import json, os, re, subprocess, sys, textwrap
from PIL import Image, ImageDraw, ImageFont, ImageFilter

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
OUT = os.path.join(ROOT, "public", "share")
os.makedirs(OUT, exist_ok=True)
W, H = 1200, 630
BG1, BG2, ACCENT, GOOD, FG, MUTED = (12, 20, 38), (6, 11, 23), (91, 155, 255), (52, 211, 153), (238, 242, 249), (148, 163, 189)

def font(bold, size):
    names = ["segoeuib.ttf", "arialbd.ttf"] if bold else ["segoeui.ttf", "arial.ttf"]
    for n in names:
        for d in ("C:/Windows/Fonts", "/usr/share/fonts/truetype/dejavu", "/Library/Fonts"):
            p = os.path.join(d, n)
            if os.path.exists(p):
                return ImageFont.truetype(p, size)
    return ImageFont.load_default()

photo = Image.open(os.path.join(ROOT, "public", "jaroslav.jpg")).convert("RGB")
s = min(photo.size); photo = photo.crop(((photo.width - s) // 2, 0, (photo.width - s) // 2 + s, s)).resize((300, 300), Image.LANCZOS)

def base():
    img = Image.new("RGB", (W, H), BG2)
    px = img.load()
    for y in range(H):
        for x in range(W):
            t = (x / W + y / H) / 2
            px[x, y] = tuple(int(BG1[i] * (1 - t) + BG2[i] * t) for i in range(3))
    glow = Image.new("RGB", (W, H), (0, 0, 0))
    ImageDraw.Draw(glow).ellipse((760, -260, 1400, 380), fill=(28, 52, 96))
    img = Image.blend(img, Image.composite(glow, img, glow.convert("L")), 0.0)
    g = Image.new("RGB", (W, H), ACCENT)
    mask = Image.new("L", (W, H), 0)
    ImageDraw.Draw(mask).ellipse((760, -260, 1400, 380), fill=70)
    mask = mask.filter(ImageFilter.GaussianBlur(120))
    img = Image.composite(g, img, mask)
    d = ImageDraw.Draw(img)
    d.rounded_rectangle((24, 24, W - 24, H - 24), 28, outline=(255, 255, 255, 25), width=1, fill=None)
    d.rounded_rectangle((24, 24, W - 24, H - 24), 28, outline=(34, 44, 66), width=2)
    # photo with gradient ring
    ring = Image.new("RGB", (340, 340))
    rp = ring.load()
    for y in range(340):
        for x in range(340):
            t = (x + y) / 680
            rp[x, y] = tuple(int(ACCENT[i] * (1 - t) + GOOD[i] * t) for i in range(3))
    rm = Image.new("L", (340, 340), 0); ImageDraw.Draw(rm).ellipse((0, 0, 339, 339), fill=255)
    img.paste(ring, (820, 150), rm)
    pm = Image.new("L", (300, 300), 0); ImageDraw.Draw(pm).ellipse((0, 0, 299, 299), fill=255)
    img.paste(photo, (840, 170), pm)
    return img

def card(eyebrow, title, subtitle, dest):
    img = base(); d = ImageDraw.Draw(img)
    d.text((80, 84), eyebrow.upper(), font=font(False, 22), fill=ACCENT, spacing=6)
    size = 68 if len(title) <= 22 else 52 if len(title) <= 44 else 44
    width = 14 if size == 68 else 20 if size == 52 else 25
    lines = textwrap.wrap(title, width=width)[:4]
    y = 140
    for ln in lines:
        d.text((80, y), ln, font=font(True, size), fill=FG)
        y += int(size * 1.18)
    d.rounded_rectangle((80, y + 14, 200, y + 19), 3, fill=ACCENT)
    y += 46
    for ln in textwrap.wrap(subtitle, width=34)[:3]:
        d.text((80, y), ln, font=font(False, 28), fill=MUTED)
        y += 38
    d.text((80, H - 90), "jaroslavbroz.com", font=font(True, 30), fill=ACCENT)
    d.text((840, 520), "Jaroslav Brož", font=font(True, 30), fill=FG)
    d.text((840, 560), "Head of Technology, Dlubal", font=font(False, 20), fill=MUTED)
    img.save(os.path.join(OUT, dest), optimize=True, format="PNG") if False else \
        img.quantize(colors=256, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.FLOYDSTEINBERG).save(os.path.join(OUT, dest), optimize=True)
    print("  ", dest)

dump = subprocess.run(
    ["node", "--experimental-strip-types", "--no-warnings", "-e",
     "import('./lib/cases.ts').then(m=>console.log(JSON.stringify({cases:m.cases,ui:Object.fromEntries(Object.entries(m.caseUi).map(([k,v])=>[k,v.eyebrow]))})))"],
    cwd=ROOT, capture_output=True, text=True, encoding="utf-8", check=True).stdout
data = json.loads(dump.strip().splitlines()[-1])
for loc, lst in data["cases"].items():
    for c in lst:
        card(data["ui"][loc], c["name"], c["tagline"], f"case-{loc}-{c['slug']}.png")

ins = os.path.join(ROOT, "content", "insights")
for f in sorted(os.listdir(ins)):
    if not f.endswith(".md") or f.startswith("_"): continue
    txt = open(os.path.join(ins, f), encoding="utf-8").read()
    fm = txt.split("---")[1]
    if re.search(r"^draft:\s*true", fm, re.M): continue
    if re.search(r"^external:", fm, re.M): continue
    title = re.search(r"^title:\s*(.+)$", fm, re.M).group(1).strip().strip("\"'")
    cat = re.search(r"^category:\s*(.+)$", fm, re.M)
    card((cat.group(1).strip().strip("\"'") if cat else "Insights"), title, "Jaroslav Brož · Insights", f"post-{f[:-3]}.png")
