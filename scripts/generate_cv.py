"""
Generate a professional CV PDF for the portfolio (dark sidebar + cyan accents,
matching the website theme). Pure reportlab.

Run:    python scripts/generate_cv.py
Output: public/Hout_Soksitchey_CV.pdf

Keep the data below in sync with lib/data.ts.
"""

import os
from reportlab.lib.pagesizes import A4
from reportlab.lib.utils import ImageReader
from reportlab.pdfgen import canvas

# ---------------- data (mirror of lib/data.ts) ----------------
NAME = "Hout Soksitchey"
ROLE = "Software Developer"
BORN = "February 2, 2007"
LOCATION = "Phnom Penh, Cambodia"
EMAIL = "soksithcheyhoout@gmail.com"
TELEGRAM = "https://t.me/kaixite"
TELEGRAM_LABEL = "t.me/kaixite"

SUMMARY = (
    "Software developer from Phnom Penh building practical products that solve "
    "real problems: payment APIs, school management systems, game top-up stores, "
    "and automation bots. I work across the whole stack, design clean APIs, "
    "integrate QR payments and checkout flows, wire up AI features, and ship "
    "reliable tools people use every day."
)

SKILLS = [
    ("Frontend", ["PHP", "Laravel", "React.js"]),
    ("Backend", ["Python", "Node.js", "Java"]),
    ("Integrations", ["KHQR / Payments", "AI / OpenAI", "Docker", "Git"]),
]

LANGUAGES = [("Khmer", "Native"), ("English", "Professional")]

EXPERIENCE = [
    {
        "role": "Software Engineering",
        "org": "BELTEI International University",
        "period": "Present - Year 3, Sem 1",
        "desc": "Studying software engineering while building production products: "
        "payment APIs, a school management system, a game top-up store, and Telegram bots.",
    },
    {
        "role": "Started Programming",
        "org": "Self-Taught",
        "period": "2024",
        "desc": "Began software development - learning full-stack web, APIs, and "
        "automation by building real projects from day one.",
    },
]

PROJECTS = [
    ("ByMeBank", "Payment API", "https://bymebank.xyz/",
     "Bank payment API - generates KHQR codes, accepts transfers, and verifies payments in real time."),
    ("School Management System", "Web Platform", "https://school-management-system-xjrx.onrender.com/",
     "Platform for schools to manage students, staff, and tuition with online payments and AI tools."),
    ("Game Top-Up Store", "E-Commerce", "https://robux-shop-web.onrender.com/",
     "Online store for in-game currency with instant delivery and secure QR checkout."),
    ("Telegram Bot", "Automation", "https://t.me/Apicheckingpayment_bot",
     "Bot that automates orders, payments, and notifications - a self-serve chat storefront."),
]

# ---------------- theme ----------------
CYAN = (0.176, 0.831, 0.749)      # #2dd4bf
DARK = (0.043, 0.055, 0.055)      # sidebar bg
INK = (0.12, 0.12, 0.13)          # main text
MUTE = (0.40, 0.42, 0.45)         # muted text
LIGHT = (0.86, 0.88, 0.88)        # sidebar text
LINE = (0.85, 0.86, 0.87)

OUT = os.path.join("public", "Hout_Soksitchey_CV.pdf")
PHOTO = os.path.join("public", "profile.jpg")

W, H = A4
SIDEBAR = 205


def wrap(c, text, font, size, max_w):
    c.setFont(font, size)
    words = text.split()
    lines, cur = [], ""
    for w in words:
        trial = (cur + " " + w).strip()
        if c.stringWidth(trial, font, size) <= max_w:
            cur = trial
        else:
            if cur:
                lines.append(cur)
            cur = w
    if cur:
        lines.append(cur)
    return lines


def main():
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    c = canvas.Canvas(OUT, pagesize=A4)
    c.setTitle(f"{NAME} - CV")
    c.setAuthor(NAME)

    # ===== sidebar =====
    c.setFillColorRGB(*DARK)
    c.rect(0, 0, SIDEBAR, H, fill=1, stroke=0)

    pad = 26
    sx = pad
    sw = SIDEBAR - pad * 2

    # photo (rounded portrait)
    ph_w, ph_h = sw, 165
    ph_x, ph_y = sx, H - 28 - ph_h
    if os.path.exists(PHOTO):
        c.saveState()
        p = c.beginPath()
        p.roundRect(ph_x, ph_y, ph_w, ph_h, 12)
        c.clipPath(p, stroke=0)
        try:
            c.drawImage(ImageReader(PHOTO), ph_x, ph_y, ph_w, ph_h,
                        preserveAspectRatio=False, mask="auto")
        except Exception:
            pass
        c.restoreState()
        c.setStrokeColorRGB(*CYAN)
        c.setLineWidth(1.2)
        c.roundRect(ph_x, ph_y, ph_w, ph_h, 12, fill=0, stroke=1)

    y = ph_y - 34

    def side_heading(label, yy):
        c.setFillColorRGB(*CYAN)
        c.setFont("Helvetica-Bold", 9)
        c.drawString(sx, yy, label.upper())
        c.setStrokeColorRGB(*CYAN)
        c.setLineWidth(0.8)
        c.line(sx, yy - 6, sx + 22, yy - 6)
        return yy - 20

    # CONTACT
    y = side_heading("Contact", y)
    c.setFont("Helvetica", 8.5)
    for label, val in [("Email", EMAIL), ("Telegram", TELEGRAM_LABEL),
                       ("Location", LOCATION), ("Born", BORN)]:
        c.setFillColorRGB(*CYAN)
        c.setFont("Helvetica-Bold", 7.5)
        c.drawString(sx, y, label.upper())
        y -= 11
        c.setFillColorRGB(*LIGHT)
        c.setFont("Helvetica", 8.5)
        for ln in wrap(c, val, "Helvetica", 8.5, sw):
            c.drawString(sx, y, ln)
            y -= 11
        y -= 6
    if os.path.exists(PHOTO):
        c.linkURL(f"mailto:{EMAIL}", (sx, y, sx + sw, y + 80), relative=0)

    y -= 8
    # SKILLS
    y = side_heading("Skills", y)
    for cat, items in SKILLS:
        c.setFillColorRGB(*LIGHT)
        c.setFont("Helvetica-Bold", 8.5)
        c.drawString(sx, y, cat)
        y -= 13
        c.setFont("Helvetica", 8.5)
        c.setFillColorRGB(0.62, 0.65, 0.66)
        for it in items:
            c.setFillColorRGB(*CYAN)
            c.circle(sx + 2, y + 3, 1.3, fill=1, stroke=0)
            c.setFillColorRGB(0.66, 0.69, 0.70)
            c.drawString(sx + 10, y, it)
            y -= 12
        y -= 6

    y -= 4
    # LANGUAGES
    y = side_heading("Languages", y)
    for lang, lvl in LANGUAGES:
        c.setFillColorRGB(*LIGHT)
        c.setFont("Helvetica-Bold", 8.5)
        c.drawString(sx, y, lang)
        c.setFillColorRGB(0.55, 0.58, 0.59)
        c.setFont("Helvetica", 8)
        c.drawRightString(sx + sw, y, lvl)
        y -= 14

    # ===== main column =====
    mx = SIDEBAR + 34
    mw = W - mx - 38
    my = H - 60

    c.setFillColorRGB(*INK)
    c.setFont("Times-Bold", 30)
    c.drawString(mx, my, NAME)
    my -= 22
    c.setFillColorRGB(*CYAN)
    c.setFont("Helvetica-Bold", 11)
    c.drawString(mx, my, ROLE.upper())
    my -= 18
    c.setStrokeColorRGB(*CYAN)
    c.setLineWidth(2)
    c.line(mx, my, mx + 46, my)
    my -= 26

    def main_heading(label, yy):
        c.setFillColorRGB(*INK)
        c.setFont("Helvetica-Bold", 12)
        c.drawString(mx, yy, label.upper())
        c.setStrokeColorRGB(*LINE)
        c.setLineWidth(0.8)
        c.line(mx, yy - 6, mx + mw, yy - 6)
        return yy - 20

    # PROFILE
    my = main_heading("Profile", my)
    c.setFillColorRGB(0.3, 0.32, 0.34)
    c.setFont("Helvetica", 9.5)
    for ln in wrap(c, SUMMARY, "Helvetica", 9.5, mw):
        c.drawString(mx, my, ln)
        my -= 13
    my -= 16

    # EXPERIENCE & EDUCATION
    my = main_heading("Experience & Education", my)
    for e in EXPERIENCE:
        c.setFillColorRGB(*INK)
        c.setFont("Helvetica-Bold", 10.5)
        c.drawString(mx, my, e["role"])
        c.setFillColorRGB(*MUTE)
        c.setFont("Helvetica-Oblique", 8.5)
        c.drawRightString(mx + mw, my, e["period"])
        my -= 13
        c.setFillColorRGB(*CYAN)
        c.setFont("Helvetica-Bold", 9)
        c.drawString(mx, my, e["org"])
        my -= 13
        c.setFillColorRGB(0.35, 0.37, 0.39)
        c.setFont("Helvetica", 9)
        for ln in wrap(c, e["desc"], "Helvetica", 9, mw):
            c.drawString(mx, my, ln)
            my -= 12
        my -= 12

    my -= 4
    # PROJECTS
    my = main_heading("Selected Projects", my)
    for title, cat, link, desc in PROJECTS:
        c.setFillColorRGB(*INK)
        c.setFont("Helvetica-Bold", 10.5)
        c.drawString(mx, my, title)
        tw = c.stringWidth(title, "Helvetica-Bold", 10.5)
        c.setFillColorRGB(*MUTE)
        c.setFont("Helvetica", 8)
        c.drawString(mx + tw + 8, my, f"- {cat}")
        c.linkURL(link, (mx, my - 2, mx + mw, my + 11), relative=0)
        my -= 13
        c.setFillColorRGB(0.35, 0.37, 0.39)
        c.setFont("Helvetica", 9)
        for ln in wrap(c, desc, "Helvetica", 9, mw):
            c.drawString(mx, my, ln)
            my -= 12
        c.setFillColorRGB(*CYAN)
        c.setFont("Helvetica-Oblique", 8)
        c.drawString(mx, my, link)
        my -= 16

    # footer
    c.setFillColorRGB(*MUTE)
    c.setFont("Helvetica", 7.5)
    c.drawRightString(W - 38, 26, f"{NAME} - Software Developer - {LOCATION}")

    c.showPage()
    c.save()
    print(f"Wrote {OUT}")


if __name__ == "__main__":
    main()
