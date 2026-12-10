# Makes print/menu-qr.(svg|png) and the A6 table card (PNG + PDF).
# Needs: pip install segno pillow   (Windows fonts Georgia + Segoe UI)
# Usage: python print/make_card.py <folder-with-segno-or-.> print <menu-url>
# For the real launch, use the owner's domain, e.g. https://gardenviewmatheran.in/menu/
import sys, os
sys.path.insert(0, sys.argv[1])
import segno
from PIL import Image, ImageDraw, ImageFont

out = sys.argv[2]; url = sys.argv[3]
os.makedirs(out, exist_ok=True)
FOREST, DARK, SAFFRON, GLOW, CREAM = '#1D4A33', '#12301F', '#C94E1C', '#F08A4B', '#FBF6EA'

qr = segno.make(url, error='q', micro=False)
qr.save(os.path.join(out, 'menu-qr.svg'), scale=10, border=4, dark=DARK, light='#ffffff')
qr.save(os.path.join(out, 'menu-qr.png'), scale=30, border=4, dark=DARK, light='#ffffff')

F = 'C:/Windows/Fonts/'
def font(name, size): return ImageFont.truetype(F + name, size)

W, H = 1240, 1748  # A6 portrait at 300 dpi
card = Image.new('RGB', (W, H), CREAM)
d = ImageDraw.Draw(card)

def center(text, y, f, fill):
    w = d.textlength(text, font=f); d.text(((W - w) / 2, y), text, font=f, fill=fill)

def jaali(y0, y1):
    for x in range(-60, W + 60, 84):
        for y in range(y0 - 42, y1 + 42, 84):
            d.polygon([(x, y - 34), (x + 34, y), (x, y + 34), (x - 34, y)], outline='#2A5A40', width=3)
            d.ellipse([x - 12, y - 12, x + 12, y + 12], outline='#2A5A40', width=3)

def veg(x, y, s):
    d.rounded_rectangle([x, y, x + s, y + s], radius=4, outline='#2B8A3E', width=5, fill='#ffffff')
    m = s * 0.24; d.ellipse([x + m, y + m, x + s - m, y + s - m], fill='#2B8A3E')

# top band
d.rectangle([0, 0, W, 360], fill=FOREST); jaali(0, 360)
d.rectangle([0, 360, W, 440], fill=CREAM); d.rectangle([0, 352, W, 362], fill=SAFFRON)
center('Garden View', 70, font('georgiab.ttf', 132), '#ffffff')
center('RESTAURANT  ·  PURE VEG', 238, font('segoeuib.ttf', 44), GLOW)

center('Scan for our menu', 430, font('georgiai.ttf', 92), SAFFRON)
center('Full menu with prices on your phone', 560, font('segoeui.ttf', 44), '#4A574E')

# QR in a white rounded panel
qsize = 720
qimg = Image.open(os.path.join(out, 'menu-qr.png')).convert('RGB').resize((qsize, qsize), Image.NEAREST)
px = (W - qsize) // 2; py = 660
d.rounded_rectangle([px - 34, py - 34, px + qsize + 34, py + qsize + 34], radius=40, fill='#ffffff', outline=FOREST, width=6)
card.paste(qimg, (px, py))

center('Open your phone camera and point it here', py + qsize + 64, font('segoeui.ttf', 40), '#17251C')
f = font('segoeuib.ttf', 46); label = '100% Pure Vegetarian'
w = d.textlength(label, font=f); x0 = (W - w - 66) / 2
veg(x0, 1540 - 2, 46); d.text((x0 + 66, 1530), label, font=f, fill=DARK)

# bottom band
d.rectangle([0, H - 110, W, H], fill=DARK)
center('Open daily 9 AM – 11 PM  ·  +91 96732 60806', H - 86, font('segoeuib.ttf', 40), '#ffffff')

card.save(os.path.join(out, 'table-card-A6.png'), dpi=(300, 300))
card.save(os.path.join(out, 'table-card-A6.pdf'), resolution=300)
print('saved', os.listdir(out))
