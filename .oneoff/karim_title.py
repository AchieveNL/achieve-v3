import pathlib
OLD = 't("Owner / Digital Creative")'
NEW = 't("Founder / Owner / Digital Creative")'
for f in ["src/components/sections/Team.tsx", "src/components/pages/OverOnsContent.tsx"]:
    p = pathlib.Path(f)
    s = p.read_text(encoding="utf-8")
    assert s.count(OLD) == 1, (f, s.count(OLD))
    p.write_text(s.replace(OLD, NEW), encoding="utf-8")
    print("ok", f)
