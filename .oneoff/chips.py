"""Tarieven: service chips grouped like the Diensten menu (Merk en website, Content en social, Adverteren, Converteren en meten)."""
import re, sys
p = "src/components/pages/TarievenContent.tsx"
s = open(p, encoding="utf-8").read()
start = s.index("  const SVCS = [\n")
end = s.index("  ];\n", start) + len("  ];\n")
old = s[start:end]
rows = {m.group(1): m.group(0) for m in re.finditer(r'    \{ id: "([^"]+)", [^\n]*\},\n', old)}
order = [
    (0, ["strategy", "brand", "legal", "custom", "shopify", "hosting", "onderhoud"]),
    (1, ["video", "ugc", "smm"]),
    (2, ["sea", "sma", "aia"]),
    (3, ["email", "conversion-rate-optimization", "dash"]),
]
if sorted(rows) != sorted(i for _, ids in order for i in ids): sys.exit("unexpected services: " + ",".join(rows))
new = "  // Grouped like the Diensten menu; g = group index in SVC_GROUPS.\n  const SVCS = [\n"
for g, ids in order:
    for i in ids:
        new += rows[i].replace("    { id:", f"    {{ g: {g}, id:", 1)
new += "  ];\n  const SVC_GROUPS = [\"Merk en website\", \"Content en social\", \"Adverteren\", \"Converteren en meten\"];\n"
s = s[:start] + new + s[end:]

def once(a, b):
    global s
    if s.count(a) != 1: sys.exit("not found: " + a[:70])
    s = s.replace(a, b)

once("""        pick: pickSvc(x.id),
      };
    }),""", """        pick: pickSvc(x.id),
        group: x.g,
      };
    }),""")
once("""            style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "12px", maxWidth: "1040px" }}
          >
            {h.tfChips.map((c, c_i) => (
              <Fragment key={c_i}>""", """            style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "32px 40px", maxWidth: "1040px", width: "100%" }}
          >
            {SVC_GROUPS.map((g, g_i) => (
              <div key={g} className="tfc-group" role="group" aria-label={ta(g)}>
                <span className="tfc-label" aria-hidden="true">
                  {t(g)}
                </span>
                <div className="tfc-chips">
            {h.tfChips.filter((c) => c.group === g_i).map((c, c_i) => (
              <Fragment key={c_i}>""")
# close the two new wrappers after the chip map
i = s.index('className="tfc-row"')
j = s.index("              </Fragment>\n            ))}\n", i)
k = j + len("              </Fragment>\n            ))}\n")
s = s[:k] + "                </div>\n              </div>\n            ))}\n" + s[k:]
open(p, "w", encoding="utf-8").write(s)

css = "src/styles/pages/tarieven.css"
c = open(css, encoding="utf-8").read()
c += """
/* Service chips grouped like the Diensten menu */
.tfc-group{display:flex;flex-direction:column;align-items:flex-start;gap:12px;min-width:0}
.tfc-label{font-size:12px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:#8639FA}
.tfc-chips{display:flex;flex-wrap:wrap;gap:8px}
@media (max-width: 1024px){.tfc-row{grid-template-columns:1fr !important;gap:24px !important}}
@media (max-width: 720px){.tfc-row{display:flex !important;gap:12px !important}.tfc-group,.tfc-chips{display:contents}.tfc-label{display:none}}
"""
open(css, "w", encoding="utf-8").write(c)
print("chips grouped")
