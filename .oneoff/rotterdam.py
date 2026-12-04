import pathlib
p = pathlib.Path("src/i18n/config.ts"); s = p.read_text(encoding="utf-8")
old = '  Marketingtermen: "marketingtermen",\n'
assert s.count(old) == 1
p.write_text(s.replace(old, old + '  MarketingbureauRotterdam: "marketingbureau-rotterdam",\n'), encoding="utf-8")
print("ok")
