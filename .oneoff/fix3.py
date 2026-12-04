import json, pathlib
# Footer: title in first person, role with name
p = pathlib.Path("src/components/layout/Footer.tsx"); s = p.read_text(encoding="utf-8")
for old, new in [('title: t("Mag Karim je af en toe mailen?"),', 'title: t("Mag ik je af en toe mailen?"),'),
                 ('role: "Founder / Owner",', 'role: "Karim · Founder / Owner",')]:
    assert s.count(old) == 1, old
    s = s.replace(old, new)
p.write_text(s, encoding="utf-8")
# Button: same look and hover as the social buttons (YouTube)
c = pathlib.Path("src/styles/achieve.css"); cs = c.read_text(encoding="utf-8")
old = ".foot-news-form button{height:48px;padding:0 24px;border:0;border-radius:8px;background:#FAE84E;color:#1F246C;font:inherit;font-weight:700;font-size:16px;cursor:pointer;white-space:nowrap;transition:filter .2s ease}\n.foot-news-form button:hover{filter:brightness(1.06)}\n"
assert cs.count(old) == 1
new = ".foot-news-form button{height:48px;padding:0 24px;border:1px solid rgba(255,255,255,.3);border-radius:8px;background:transparent;color:#FFFFFF;font:inherit;font-weight:600;font-size:16px;cursor:pointer;white-space:nowrap;display:inline-flex;align-items:center;justify-content:center}\n"
cs = cs.replace(old, new)
c.write_text(cs, encoding="utf-8")
T = {"en":"Can I email you now and then?","es":"¿Puedo escribirte de vez en cuando?","fr":"Puis-je vous écrire de temps en temps ?","de":"Darf ich dir ab und zu eine E-Mail schicken?","pl":"Czy mogę od czasu do czasu do Ciebie napisać?","tr":"Sana ara sıra e-posta gönderebilir miyim?","ar":"هل يمكنني مراسلتك من حين لآخر؟"}
OLD = "Mag Karim je af en toe mailen?"; NEW = "Mag ik je af en toe mailen?"
for loc, v in T.items():
    f = pathlib.Path(f"src/i18n/dict/{loc}/Main.json"); d = json.loads(f.read_text(encoding="utf-8"))
    assert OLD in d["D"] and NEW not in d["D"], loc
    del d["D"][OLD]; d["D"][NEW] = v
    f.write_text(json.dumps(d, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
print("ok")
p = pathlib.Path("src/components/layout/NewsletterSignup.tsx"); s = p.read_text(encoding="utf-8")
old = '''            <button type="submit" disabled={state === "busy"}>
              {text.button}
            </button>'''
assert s.count(old) == 1
s = s.replace(old, '''            <button type="submit" className="social-btn" disabled={state === "busy"}>
              {text.button}
              <svg
                className="slide-arrow"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14M13 6l6 6-6 6"></path>
              </svg>
            </button>''')
p.write_text(s, encoding="utf-8")
print("component ok")
