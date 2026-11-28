"""One-off edits for achieve-v3: CRO pricing on /tarieven#cro, AI-native advertising rename. Run from the repo root."""
import glob, re, sys

def rd(p): return open(p, encoding="utf-8").read()
def wr(p, s): open(p, "w", encoding="utf-8").write(s)
def once(s, old, new, p):
    if s.count(old) != 1: sys.exit(f"{p}: expected 1x {old[:60]!r}, found {s.count(old)}")
    return s.replace(old, new)

# 1. CROPricing component: pricing + "Goed om te weten" from the CRO page, shared with Tarieven.
p = "src/components/services/DienstCROContent.tsx"
L = rd(p).split("\n")
def idx(start, frm=0):
    for i in range(frm, len(L)):
        if L[i].startswith(start): return i
    sys.exit(f"not found: {start}")
comp = idx("export function DienstCROContent()")
h0 = idx("  const tfmTrackRef = useRef<HTMLDivElement>(null);", comp)
h1 = idx("  }, [tfmReq, tfmGo]);", h0)
d0 = idx("  const desc = (f: Feature) =>", h1)
d1 = idx("  return (", d0) - 1
s0 = idx('      <section id="pakketten"', comp)
s1 = idx("      </section>", idx('      <section id="goed-om-te-weten"', s0))
top = "\n".join(L[:comp]).replace('import { Reviews } from "@/components/sections/Reviews";\n', "")
top = top.replace('"use client";\n', '"use client";\n\n/** CRO plans (Basic / Advanced / Premium) and "Goed om te weten". Used on the service page and on Tarieven (inTarieven: Tarieven spacing and ids). */', 1)
body = "\n".join(L[s0:s1 + 1])
body = once(body, '<section id="pakketten" className="pj-wrap pj-sec" style={secLight}>',
            '<section id={inTarieven ? undefined : "pakketten"} className={inTarieven ? "pj-wrap pj-sec tf-res1" : "pj-wrap pj-sec"} style={inTarieven ? { ...secLight, padding: "88px 40px 112px" } : secLight}>', p)
body = once(body, '<section id="goed-om-te-weten" className="pj-wrap pj-sec" style={secWhite}>',
            '<section id={inTarieven ? "faq" : "goed-om-te-weten"} className="pj-wrap pj-sec" style={secWhite}>', p)
cro = (top + "\n\nexport function CROPricing({ inTarieven = false }: { inTarieven?: boolean }) {\n  const { t, ta, href } = useTr();\n"
       + "\n".join(L[h0:h1 + 1]) + "\n" + "\n".join(L[d0:d1 + 1]) + "\n  return (\n    <>\n" + body + "\n    </>\n  );\n}\n")
wr("src/components/services/CROPricing.tsx", cro)
page = L[:h0] + L[h1 + 1:d0] + L[d1 + 1:s0] + ["      <CROPricing />"] + L[s1 + 1:]
src = "\n".join(page)
src = once(src, 'import { Tip } from "@/components/ui/Tip";\n', 'import { Tip } from "@/components/ui/Tip";\nimport { CROPricing } from "@/components/services/CROPricing";\n', p)
wr(p, src)

# 2. Tarieven: CRO as its own service, /tarieven#cro opens it.
p = "src/components/pages/TarievenContent.tsx"
s = rd(p)
s = once(s, 'import { AIAPricing } from "@/components/services/AIAPricing";\n', 'import { AIAPricing } from "@/components/services/AIAPricing";\nimport { CROPricing } from "@/components/services/CROPricing";\n', p)
s = once(s, '"sma", "aia", "smm", "dash"]', '"sma", "aia", "cro", "smm", "dash"]', p)
s = once(s, '    { id: "aia", name: "AI Advertising", sub: "Advertenties in ChatGPT", price: "€999" },\n',
         '    { id: "aia", name: "AI Advertising", sub: "Advertenties in ChatGPT", price: "€999" },\n    { id: "cro", name: "Conversion Rate Optimization", sub: "Meer klanten uit je bezoekers", price: "€797" },\n', p)
s = once(s, '    tfIs_aia: sel === "aia",\n', '    tfIs_aia: sel === "aia",\n    tfIs_cro: sel === "cro",\n', p)
s = once(s, "      {h.tfIs_aia && <AIAPricing inTarieven />}\n", "      {h.tfIs_aia && <AIAPricing inTarieven />}\n      {h.tfIs_cro && <CROPricing inTarieven />}\n", p)
wr(p, s)

# 3. Tarieven menu: CRO links to /tarieven#cro like the others.
p = "src/components/layout/Header.tsx"
s = rd(p)
s = once(s, '{ a: "pakketten", page: "DienstCRO", svc: "cro",', '{ a: "cro", svc: "cro",', p)
s = once(s, 'type Price = { a: string; page?: "DienstCRO"; svc: string;', 'type Price = { a: string; svc: string;', p)
s = once(s, 'href={p.page ? href(p.page, p.a) : href("Tarieven", p.a)}', 'href={href("Tarieven", p.a)}', p)
s = once(s, "link (pricing anchor or page)", "link (pricing anchor)", p)
wr(p, s)

# 4. AI Advertising is now called AI-native advertising (texts and their translation keys).
n = 0
for f in glob.glob("src/**/*.tsx", recursive=True) + glob.glob("src/i18n/dict/**/*.json", recursive=True):
    s = rd(f)
    t = re.sub(r"AI [Aa]dvertising", "AI-native advertising", s)
    if t != s:
        n += 1
        wr(f, t)
print("renamed in", n, "files")

# 5. New CRO menu picture (public/media/nav/cro.webp, made in Figma).
import os
if os.path.exists("public/media/nav/cro.webp"):
    for p in ["src/components/layout/ServicesMenu.tsx", "src/components/layout/Header.tsx"]:
        s = rd(p)
        s = re.sub(r'(svc: "cro", name: "Conversion Rate Optimization", (?:desc: "[^"]*", )?img: )"web-development"', r'\1"cro"', s)
        wr(p, s)

# 6. Drop declarations and imports a file no longer uses (after the split above).
def prune(p):
    s = rd(p)
    while True:
        lines = s.split("\n")
        ex = next(i for i, l in enumerate(lines) if l.startswith("export function"))
        starts = [i for i in range(ex) if re.match(r"(const|function|type) [A-Za-z]", lines[i])] + [ex]
        drop = None
        for a, b in zip(starts, starts[1:]):
            name = re.match(r"(?:const|function|type) ([A-Za-z0-9_]+)", lines[a]).group(1)
            rest = "\n".join(lines[:a] + lines[b:])
            if not re.search(r"\b" + name + r"\b", rest):
                # also take the comment lines directly above
                c = a
                while c > 0 and (lines[c - 1].startswith("/*") or lines[c - 1].startswith(" *") or lines[c - 1].startswith("//")):
                    c -= 1
                e = b
                while e > a and lines[e - 1].strip() == "":
                    e -= 1
                drop = (c, e)
                break
        if not drop:
            break
        s = "\n".join(lines[:drop[0]] + lines[drop[1]:])
        s = re.sub(r"\n{3,}", "\n\n", s)
    body = s.split("\n", 1)[1]
    def fix_imp(m):
        names = [n.strip() for n in m.group(1).split(",") if n.strip()]
        keep = [n for n in names if re.search(r"\b" + n.replace("type ", "").strip() + r"\b", s.replace(m.group(0), ""))]
        return "import { " + ", ".join(keep) + " } from " + m.group(2) + ";" if keep else ""
    s = re.sub(r"import \{ ([^}]*) \} from (\"[^\"]+\");", fix_imp, s)
    s = re.sub(r"\n{3,}", "\n\n", s)
    wr(p, s)

for p in ["src/components/services/CROPricing.tsx", "src/components/services/DienstCROContent.tsx"]:
    prune(p)

# 7. New URL for AI-native advertising: /diensten/ai-native-advertising, old address redirects (301) in every language.
p = "src/i18n/config.ts"
wr(p, once(rd(p), 'DienstAIA: "diensten/ai-advertising",', 'DienstAIA: "diensten/ai-native-advertising",', p))
os.rename("src/app/[locale]/diensten/ai-advertising", "src/app/[locale]/diensten/ai-native-advertising")
p = "redirects.ts"
s = rd(p)
s = once(s, """// Strategy was renamed Brand Strategy on 24 Oct 2026: its old new-site address points to the new one in every language.
const renamed: Redirect[] = (["nl", "en", "es", "fr", "de", "pl", "tr", "ar"] as Locale[]).flatMap((l) =>
  l === "nl"
    ? [r("/diensten/strategy", "/diensten/brand-strategy")]
    : [
        r(`/${l}/diensten/strategy`, loc(l, `/${l}/diensten/brand-strategy`)),
        r(loc(l, `/${l}/diensten/strategy`), loc(l, `/${l}/diensten/brand-strategy`)),
      ],
);""", """// Renamed services: the old new-site address points to the new one in every language.
// Strategy became Brand Strategy (24 Oct 2026), AI Advertising became AI-native advertising (28 Nov 2026).
const renamed: Redirect[] = [
  ["strategy", "brand-strategy"],
  ["ai-advertising", "ai-native-advertising"],
].flatMap(([from, to]) =>
  (["nl", "en", "es", "fr", "de", "pl", "tr", "ar"] as Locale[]).flatMap((l) =>
    l === "nl"
      ? [r(`/diensten/${from}`, `/diensten/${to}`)]
      : [r(`/${l}/diensten/${from}`, loc(l, `/${l}/diensten/${to}`)), r(loc(l, `/${l}/diensten/${from}`), loc(l, `/${l}/diensten/${to}`))],
  ),
);""", p)
wr(p, s)
