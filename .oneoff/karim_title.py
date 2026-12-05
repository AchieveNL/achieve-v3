import pathlib
R = [
 ('t("Founder / Owner / Digital Creative")', 't("Owner / Founder")', ["src/components/sections/Team.tsx", "src/components/pages/OverOnsContent.tsx"]),
 ('"Karim · Founder / Owner"', '"Karim · Owner / Founder"', ["src/components/sections/NewsletterCard.tsx", "src/components/layout/Footer.tsx"]),
]
for old, new, files in R:
    for f in files:
        p = pathlib.Path(f); s = p.read_text(encoding="utf-8")
        assert s.count(old) == 1, (f, s.count(old))
        p.write_text(s.replace(old, new), encoding="utf-8"); print("ok", f)
