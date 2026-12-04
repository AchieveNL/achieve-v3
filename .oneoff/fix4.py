import json, pathlib
p = pathlib.Path("src/components/layout/Footer.tsx"); s = p.read_text(encoding="utf-8")
old = '            label: t("E-mailadres"),\n'
assert s.count(old) == 1
s = s.replace(old, '            nameLabel: t("Voornaam"),\n            namePlaceholder: t("Je voornaam"),\n            nameMissing: t("Vul je voornaam in."),\n' + old)
p.write_text(s, encoding="utf-8")
c = pathlib.Path("src/styles/achieve.css"); cs = c.read_text(encoding="utf-8")
for old, new in [
  ("grid-template-columns:minmax(0,1fr) minmax(0,520px);gap:24px 64px", "grid-template-columns:minmax(0,1fr) minmax(0,600px);gap:24px 64px"),
  (".foot-news-form{display:flex;gap:8px}", ".foot-news-form{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.4fr) auto;gap:8px}"),
  (".foot-news-form input{flex:1;min-width:0;", ".foot-news-form input{min-width:0;"),
  (".foot-news-form{flex-direction:column}.foot-news-form input{flex:none;width:100%}.foot-news-form button{width:100%}", ".foot-news-form{grid-template-columns:minmax(0,1fr)}.foot-news-form button{width:100%}"),
]:
    assert cs.count(old) == 1, old
    cs = cs.replace(old, new)
c.write_text(cs, encoding="utf-8")
T = {
 "Voornaam": {"en":"First name","es":"Nombre","fr":"Prénom","de":"Vorname","pl":"Imię","tr":"Ad","ar":"الاسم الأول"},
 "Je voornaam": {"en":"Your first name","es":"Tu nombre","fr":"Votre prénom","de":"Dein Vorname","pl":"Twoje imię","tr":"Adın","ar":"اسمك الأول"},
 "Vul je voornaam in.": {"en":"Please enter your first name.","es":"Escribe tu nombre.","fr":"Veuillez indiquer votre prénom.","de":"Bitte gib deinen Vornamen ein.","pl":"Podaj swoje imię.","tr":"Lütfen adını yaz.","ar":"يرجى إدخال اسمك الأول."},
}
for loc in ["en","es","fr","de","pl","tr","ar"]:
    f = pathlib.Path(f"src/i18n/dict/{loc}/Main.json"); d = json.loads(f.read_text(encoding="utf-8"))
    for k, v in T.items():
        if k in d["D"]:
            print("bestaat al", loc, k, d["D"][k]); continue
        d["D"][k] = v[loc]
    f.write_text(json.dumps(d, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
print("ok")
