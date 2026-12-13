# One-off: AI-native advertising price €999 -> €997 (and 3-month total €2.997 -> €2.991)
import json, glob, re
src = {
 "src/components/services/DienstAIAContent.tsx": [('t("Vanaf €999")', 't("Vanaf €997")')],
 "src/components/layout/Header.tsx": [('img: "ai-advertising", price: "€999"', 'img: "ai-advertising", price: "€997"')],
 "src/components/pages/TarievenContent.tsx": [('sub: "Advertenties in ChatGPT", price: "€999"', 'sub: "Advertenties in ChatGPT", price: "€997"')],
 "src/components/services/AIAPricing.tsx": [('price: "€999", total: "€2.997 voor de hele test"', 'price: "€997", total: "€2.991 voor de hele test"')],
 "src/app/[locale]/diensten/ai-native-advertising/page.tsx": [("vanaf €999 per maand.", "vanaf €997 per maand.")],
}
for f, reps in src.items():
    s = open(f, encoding="utf-8").read()
    for a, b in reps:
        assert s.count(a) == 1, (f, a)
        s = s.replace(a, b)
    open(f, "w", encoding="utf-8").write(s)

def fixval(v):
    v = re.sub(r'(?<![\d.,])999(?!\d)', '997', v)
    return re.sub(r'2([.,\s  ]?)997', '2\\g<1>991', v)

def target(k):
    return k in ("€999", "Vanaf €999", "€2.997 voor de hele test") or (k.startswith("Adverteren in ChatGPT met Achieve") and "€999" in k)

total = 0
for f in sorted(glob.glob("src/i18n/dict/*/*.json")):
    raw = open(f, encoding="utf-8").read()
    d = json.loads(raw)
    cnt = [0]
    def walk(o):
        if not isinstance(o, dict):
            return o
        out = {}
        for k, v in o.items():
            if isinstance(v, str) and target(k):
                out[fixval(k)] = fixval(v); cnt[0] += 1
            else:
                out[k] = walk(v)
        return out
    n = walk(d)
    if cnt[0]:
        assert json.dumps(d, ensure_ascii=False, separators=(",", ":")) == raw.rstrip("\n"), "roundtrip " + f
        open(f, "w", encoding="utf-8").write(json.dumps(n, ensure_ascii=False, separators=(",", ":")) + raw[len(raw.rstrip("\n")):])
        total += cnt[0]
print("dict entries changed:", total)
assert total == 49, total
