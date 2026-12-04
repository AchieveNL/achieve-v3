import pathlib
p = pathlib.Path("src/components/pages/ContactContent.tsx"); s = p.read_text(encoding="utf-8")
old = '                <option translate="no">{"Email Marketing"}</option>\n'
assert s.count(old) == 1 and "Conversion Rate Optimization" not in s
p.write_text(s.replace(old, old + '                <option translate="no">{"Conversion Rate Optimization"}</option>\n'), encoding="utf-8")
print("ok")
