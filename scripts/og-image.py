#!/usr/bin/env python3
"""Draws public/og-image.png (1200x630 social card) from src/features/landing/assets/dashboard.png and the Axiforma fonts.

    python3 scripts/og-image.py

Rerun after the dashboard screenshot changes (copy a fresh one from e2e/out first, see e2e/smoke.mjs).
"""
from PIL import Image, ImageDraw, ImageFont, ImageFilter

W, H = 1200, 630
bg = Image.new('RGB', (W, H), (5, 16, 51))
glow = Image.new('RGB', (W, H), (5, 16, 51))
d = ImageDraw.Draw(glow)
d.ellipse((-200, -250, 600, 350), fill=(19, 82, 241))
d.ellipse((700, -300, 1400, 300), fill=(139, 124, 246))
bg = Image.blend(bg, glow.filter(ImageFilter.GaussianBlur(160)), 0.55)
bold = ImageFont.truetype('src/shared/ui/fonts/Axiforma-Bold.ttf', 64)
regular = ImageFont.truetype('src/shared/ui/fonts/AxiformaRegular.ttf', 30)
d = ImageDraw.Draw(bg)
d.text((64, 70), 'Know who attends what,', font=bold, fill=(255, 255, 255))
d.text((64, 148), 'every school year.', font=bold, fill=(139, 180, 255))
d.text((64, 250), 'Activity Tracker: attendance and activities', font=regular, fill=(200, 215, 245))
d.text((64, 292), 'for non-profits. Live demo, open source.', font=regular, fill=(200, 215, 245))
shot = Image.open('src/features/landing/assets/dashboard.png').convert('RGB')
shot = shot.resize((1000, int(shot.height * 1000 / shot.width)))
mask = Image.new('L', shot.size, 0)
ImageDraw.Draw(mask).rounded_rectangle((0, 0, *shot.size), 24, fill=255)
bg.paste(shot, (100, 380), mask)
bg.save('public/og-image.png', optimize=True)
