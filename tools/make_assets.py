#!/usr/bin/env python3
"""Generate assets/print.png and assets/demo.gif (PIL, deterministic)."""
import math, os
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
ACC = (248, 113, 113)
BG, PANEL, LINE, TXT, MUT = (11,15,23), (22,32,47), (38,52,76), (232,237,245), (159,176,199)
TITLE = 'African Cuisine Explorer'
SUB = 'West and East African dishes, staples and quantities.'
STATS = [('Cook (min)', 55), ('Rice (g)', 360), ('Protein (g)', 480), ('Heat score', 6)]
N = 1969

def font(size, bold=False):
    name = "DejaVuSans-Bold.ttf" if bold else "DejaVuSans.ttf"
    for base in ("/usr/share/fonts/truetype/dejavu/", "/usr/share/fonts/"):
        p = base + name
        if os.path.exists(p):
            return ImageFont.truetype(p, size)
    return ImageFont.load_default()

def motif(d, cx, cy, s, phase=0.0):
    # Clay bowl of grains: patterned band, three grain mounds, steam.
    for dx in (-56, 0, 56):
        pts = [(cx+(dx+10*math.sin((yy+phase*24)/13))*s, cy-yy*s) for yy in range(58, 118, 5)]
        d.line(pts, fill=ACC, width=max(2, int(6*s)))
    d.ellipse([cx-128*s, cy-44*s, cx+128*s, cy+4*s], fill=(59,29,22), outline=ACC, width=4)
    for dx, col in ((-58, (245,217,168)), (0, (251,231,189)), (58, (217,164,91))):
        d.pieslice([cx+(dx-46)*s, cy-52*s, cx+(dx+46)*s, cy+6*s], 180, 360, fill=col)
    for dx, dy in ((-70,-34), (-24,-44), (28,-40), (74,-30), (2,-30)):
        d.ellipse([cx+(dx-5)*s, cy+(dy-4)*s, cx+(dx+5)*s, cy+(dy+4)*s], fill=(146,64,14))
    d.polygon([(cx-128*s, cy-20*s), (cx+128*s, cy-20*s), (cx+96*s, cy+62*s), (cx-96*s, cy+62*s)],
              fill=(124,45,18), outline=(67,20,7), width=3)
    pts = []
    for i in range(13):
        x = cx + (-104 + i*17.3)*s
        pts.append((x, cy + (6 if i % 2 == 0 else 24)*s))
    d.line(pts, fill=(250,204,21), width=max(2, int(5*s)))
    d.ellipse([cx-56*s, cy+66*s, cx+56*s, cy+82*s], fill=(67,20,7))

def frame(wpx, hpx, phase=0.0, full=True):
    img = Image.new("RGB", (wpx, hpx), BG)
    d = ImageDraw.Draw(img)
    for i in range(160):
        d.line([(wpx-i*3, 0), (wpx, i*2)], fill=tuple(int(BG[c]+(ACC[c]-BG[c])*0.10*(1-i/160)) for c in range(3)))
    d.text((48, 40), f"ara{N}", font=font(30, True), fill=ACC)
    d.text((48, 82), TITLE, font=font(44 if full else 34, True), fill=TXT)
    d.text((48, 140 if full else 128), SUB[:74], font=font(21), fill=MUT)
    for i, lab in enumerate(("EN", "PT", "ES")):
        x = wpx-250+i*66
        d.rounded_rectangle([x, 44, x+56, 84], radius=20, fill=ACC if i == 0 else PANEL, outline=LINE)
        d.text((x+14, 54), lab, font=font(19, True), fill=BG if i == 0 else MUT)
    motif(d, wpx//2, int(hpx*0.52), 1.45 if full else 1.05, phase)
    if full:
        cw = (wpx-96-3*16)//4
        for i, (lab, val) in enumerate(STATS[:4]):
            x = 48+i*(cw+16); y = hpx-168
            d.rounded_rectangle([x, y, x+cw, y+118], radius=18, fill=PANEL, outline=LINE, width=2)
            d.text((x+20, y+18), str(val), font=font(38, True), fill=ACC)
            d.text((x+20, y+72), lab.upper()[:26], font=font(16, True), fill=MUT)
    return img

def main():
    os.makedirs(os.path.join(ROOT, "assets"), exist_ok=True)
    frame(1280, 800).save(os.path.join(ROOT, "assets", "print.png"))
    frames = [frame(800, 500, phase=i*0.45, full=False) for i in range(14)]
    frames[0].save(os.path.join(ROOT, "assets", "demo.gif"), save_all=True,
                   append_images=frames[1:], duration=110, loop=0)
    print("assets ok")

if __name__ == "__main__":
    main()
