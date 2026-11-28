"""CRO on Tarieven gets its own address: /tarieven#conversion-rate-optimization."""
import sys

def once(p, old, new):
    s = open(p, encoding="utf-8").read()
    if s.count(old) != 1: sys.exit(f"{p}: expected 1x {old!r}, found {s.count(old)}")
    open(p, "w", encoding="utf-8").write(s.replace(old, new))

T = "src/components/pages/TarievenContent.tsx"
once(T, '"aia", "cro", "smm"', '"aia", "conversion-rate-optimization", "smm"')
once(T, '{ id: "cro", name: "Conversion Rate Optimization"', '{ id: "conversion-rate-optimization", name: "Conversion Rate Optimization"')
once(T, 'tfIs_cro: sel === "cro",', 'tfIs_cro: sel === "conversion-rate-optimization",')
once("src/components/layout/Header.tsx", '{ a: "cro", svc: "cro",', '{ a: "conversion-rate-optimization", svc: "cro",')
print("tarieven address set")
