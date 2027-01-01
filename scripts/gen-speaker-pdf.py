"""Generates the one-page speaker PDFs (EN/CS/DE) from the speaker-kit text in lib/i18n.ts.

Usage:  python scripts/gen-speaker-pdf.py
Output: public/speaker-kit-en.pdf, speaker-kit-cs.pdf, speaker-kit-de.pdf
Needs reportlab, Pillow and Node 22+. Re-run after editing the speaker kit, then commit the PDFs.
"""
import json, os, subprocess
from reportlab.lib.pagesizes import A4
from reportlab.lib.colors import HexColor
from reportlab.lib.utils import ImageReader, simpleSplit
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen import canvas
from PIL import Image, ImageDraw

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
FONTS = "C:/Windows/Fonts"
pdfmetrics.registerFont(TTFont("R", os.path.join(FONTS, "segoeui.ttf")))
pdfmetrics.registerFont(TTFont("B", os.path.join(FONTS, "segoeuib.ttf")))
NAVY, ACCENT, INK, MUTED, LINE = HexColor("#060b17"), HexColor("#2f6fdb"), HexColor("#10192e"), HexColor("#55617a"), HexColor("#d5dbe8")

raw = subprocess.run(
    ["node", "--experimental-strip-types", "--no-warnings", "-e",
     "import('./lib/i18n.ts').then(m=>console.log(JSON.stringify({en:m.dict.en.kit,cs:m.dict.cs.kit,de:m.dict.de.kit})))"],
    cwd=ROOT, capture_output=True, text=True, encoding="utf-8", check=True).stdout
kits = json.loads(raw.strip().splitlines()[-1])
talks = json.loads(subprocess.run(
    ["node", "--experimental-strip-types", "--no-warnings", "-e",
     "import('./app/talks.ts').then(m=>console.log(JSON.stringify(m.talksByYear.flatMap(y=>y.talks))))"],
    cwd=ROOT, capture_output=True, text=True, encoding="utf-8", check=True).stdout.strip().splitlines()[-1])
MONTHS = {
    "cs": dict(Jan="led", Feb="úno", Mar="bře", Apr="dub", May="kvě", Jun="čvn", Jul="čvc", Aug="srp", Sep="zář", Oct="říj", Nov="lis", Dec="pro"),
    "de": dict(Jan="Jan", Feb="Feb", Mar="Mär", Apr="Apr", May="Mai", Jun="Jun", Jul="Jul", Aug="Aug", Sep="Sep", Oct="Okt", Nov="Nov", Dec="Dez"),
}
def fdate(loc, d):
    parts = d.split()
    return d if loc == "en" else " ".join(parts[:-2] + [MONTHS[loc].get(parts[-2], parts[-2]), parts[-1]])
RECENT = {"en": "Recent appearances", "cs": "Poslední vystoupení", "de": "Aktuelle Auftritte"}

# round photo
ph = Image.open(os.path.join(ROOT, "public", "jaroslav.jpg")).convert("RGB")
s = min(ph.size); ph = ph.crop(((ph.width - s) // 2, 0, (ph.width - s) // 2 + s, s)).resize((400, 400), Image.LANCZOS)
m = Image.new("L", (400, 400), 0); ImageDraw.Draw(m).ellipse((0, 0, 399, 399), fill=255)
ph.putalpha(m)
PHOTO = os.path.join(ROOT, "scripts", ".photo-round.png"); ph.save(PHOTO)

ROLE = {"en": "Head of Technology, Dlubal Software", "cs": "Head of Technology, Dlubal Software", "de": "Head of Technology, Dlubal Software"}
W, H = A4; M = 42

def para(c, text, x, y, width, font="R", size=9.5, color=INK, lead=13.2):
    c.setFont(font, size); c.setFillColor(color)
    for line in simpleSplit(text, font, size, width):
        c.drawString(x, y, line); y -= lead
    return y

def build(loc):
    k = kits[loc]
    out = os.path.join(ROOT, "public", f"speaker-kit-{loc}.pdf")
    c = canvas.Canvas(out, pagesize=A4)
    c.setTitle(f"Jaroslav Brož – {k['title']}"); c.setAuthor("Jaroslav Brož")
    # header band
    c.setFillColor(NAVY); c.rect(0, H - 128, W, 128, stroke=0, fill=1)
    c.drawImage(ImageReader(PHOTO), W - M - 92, H - 112, 92, 92, mask="auto")
    c.setStrokeColor(ACCENT); c.setLineWidth(2.2); c.circle(W - M - 46, H - 66, 46, stroke=1, fill=0)
    c.setFillColor(ACCENT); c.setFont("R", 8.5); c.drawString(M, H - 42, k["eyebrow"].upper())
    c.setFillColor(HexColor("#eef2f9")); c.setFont("B", 27); c.drawString(M, H - 76, "Jaroslav Brož")
    c.setFillColor(HexColor("#94a3bd")); c.setFont("R", 11.5); c.drawString(M, H - 98, ROLE[loc])
    y = H - 154
    # short bio
    c.setFillColor(MUTED); c.setFont("B", 8); c.drawString(M, y, k["shortBio"].upper()); y -= 15
    y = para(c, k["shortBioText"], M, y, W - 2 * M, size=10.5, lead=14.5) - 6
    # long bio
    c.setFillColor(MUTED); c.setFont("B", 8); c.drawString(M, y, k["longBio"].upper()); y -= 14
    for p in k["longBioText"]:
        y = para(c, p, M, y, W - 2 * M, size=9, color=MUTED, lead=12.2) - 3
    y -= 6
    # topics
    c.setFillColor(MUTED); c.setFont("B", 8); c.drawString(M, y, k["topicsTitle"].upper()); y -= 16
    for i, t in enumerate(k["topics"], 1):
        c.setFillColor(ACCENT); c.setFont("B", 10); c.drawString(M, y, f"0{i}")
        c.setFillColor(INK); c.setFont("B", 10)
        ty = y
        for line in simpleSplit(t["title"], "B", 10, W - 2 * M - 28):
            c.drawString(M + 28, ty, line); ty -= 12.5
        ty = para(c, t["text"], M + 28, ty, W - 2 * M - 28, size=8.8, color=MUTED, lead=11.6)
        y = ty - 7
    y -= 2
    # details
    c.setFillColor(MUTED); c.setFont("B", 8); c.drawString(M, y, k["detailsTitle"].upper()); y -= 6
    c.setStrokeColor(LINE); c.setLineWidth(0.6); c.line(M, y, W - M, y); y -= 13
    for key, val in k["details"]:
        c.setFillColor(INK); c.setFont("B", 9); c.drawString(M, y, key)
        end = para(c, val, M + 92, y, W - 2 * M - 92, size=9, color=MUTED, lead=11.6)
        y = end - 3.5
        c.line(M, y + 8, W - M, y + 8)
    # recent appearances (latest conferences and webinars that fit)
    y -= 12
    c.setFillColor(MUTED); c.setFont("B", 8); c.drawString(M, y, RECENT[loc].upper()); y -= 14
    for t in [t for t in talks if t["kind"] != "Podcast"][:6]:
        need = 11.2 + 10.8 * len(simpleSplit(t["title"], "R", 8.4, W - 2 * M - 62)) + 4
        if y - need < 104: break   # keep clear of the footer band
        c.setFillColor(ACCENT); c.setFont("B", 8.5); c.drawString(M, y, fdate(loc, t["date"]))
        c.setFillColor(INK); c.setFont("B", 8.8)
        head = t["event"] + (" · " + t["place"] if t.get("place") else "")
        c.drawString(M + 62, y, head); y -= 11.2
        y = para(c, t["title"], M + 62, y, W - 2 * M - 62, size=8.4, color=MUTED, lead=10.8) - 4
    # contact footer
    c.setFillColor(NAVY); c.rect(0, 0, W, 86, stroke=0, fill=1)
    c.setFillColor(HexColor("#eef2f9")); c.setFont("B", 13); c.drawString(M, 56, k["book"])
    c.setFillColor(HexColor("#94a3bd")); c.setFont("R", 9); 
    for n, line in enumerate(simpleSplit(k["bookText"], "R", 9, W - 2 * M - 200)[:2]): c.drawString(M, 41 - n * 11.5, line)
    c.setFillColor(ACCENT); c.setFont("B", 10.5)
    c.drawRightString(W - M, 56, "speaking@jaroslavbroz.com")
    c.setFillColor(HexColor("#94a3bd")); c.setFont("R", 9.5)
    c.drawRightString(W - M, 40, "jaroslavbroz.com/" + ("" if loc == "en" else loc + "/") + "speaker-kit/")
    c.linkURL("mailto:speaking@jaroslavbroz.com", (W - M - 170, 50, W - M, 66))
    c.linkURL("https://jaroslavbroz.com/" + ("" if loc == "en" else loc + "/") + "speaker-kit/", (W - M - 200, 34, W - M, 48))
    if y < 100: print("  WARNING: content overflows into footer for", loc, round(y))
    c.showPage(); c.save()
    print("  ", os.path.basename(out), "bottom of content at", round(y), "pt")

for loc in ("en", "cs", "de"): build(loc)
os.remove(PHOTO)
