import json, pathlib
p = pathlib.Path("src/components/layout/Footer.tsx")
s = p.read_text(encoding="utf-8")
old = 'role: t("Founder / Owner / Digital Creative bij Achieve"),'
assert s.count(old) == 1
p.write_text(s.replace(old, 'role: "Founder / Owner",'), encoding="utf-8")
K = "Founder / Owner / Digital Creative bij Achieve"
for loc in ["en","es","fr","de","pl","tr","ar"]:
    f = pathlib.Path(f"src/i18n/dict/{loc}/Main.json")
    d = json.loads(f.read_text(encoding="utf-8"))
    assert K in d["D"], loc
    del d["D"][K]
    f.write_text(json.dumps(d, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
print("ok")
