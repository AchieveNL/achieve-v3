import json, pathlib
def edit(path, pairs):
    p = pathlib.Path(path); s = p.read_text(encoding="utf-8")
    for old, new in pairs:
        assert s.count(old) == 1, (path, old[:60]); s = s.replace(old, new)
    p.write_text(s, encoding="utf-8")
GA1 = "Met jouw toestemming gebruiken we Google Analytics 4, via Google Tag Manager. Zo zien we hoe bezoekers onze site gebruiken, bijvoorbeeld welke pagina's ze bekijken, en kunnen we de site verbeteren. Google Analytics plaatst daarvoor cookies die maximaal 2 jaar bewaard blijven. Grondslag: jouw toestemming."
GA2 = "Klik je op Weigeren, dan laden we Google Tag Manager en Google Analytics helemaal niet. Je keuze bewaren we 12 maanden in je browser. Je kunt hem altijd wijzigen via Cookie-instellingen onderaan de pagina."
CAL = "Open je de agenda voor een groeigesprek, dan kan Calendly eigen cookies plaatsen die nodig zijn om de agenda te laten werken."
US = "FormSubmit, Calendly, Vercel, Klaviyo en Google zijn Amerikaanse bedrijven. Gaan gegevens buiten de EU, dan gebeurt dat alleen met passende waarborgen, zoals de standaardcontractbepalingen van de Europese Commissie of het EU-VS Data Privacy Framework. Verder delen we gegevens alleen als de wet ons daartoe verplicht."
edit("src/data/privacy.ts", [
('export const privacyUpdated = "Laatst gewijzigd op 8 november 2026";', 'export const privacyUpdated = "Laatst gewijzigd op 4 december 2026";'),
('          { b: "Nieuwsbrief:", text: "tot je je afmeldt." },\n', '          { b: "Nieuwsbrief:", text: "tot je je afmeldt." },\n          { b: "Websitestatistieken (Google Analytics):", text: "maximaal 14 maanden." },\n'),
('          { b: "Klaviyo:", text: "nieuwsbrief" },\n', '          { b: "Klaviyo:", text: "nieuwsbrief" },\n          { b: "Google:", text: "websitestatistieken via Google Analytics, alleen met jouw toestemming" },\n'),
('        p: "FormSubmit, Calendly, Vercel en Klaviyo zijn Amerikaanse bedrijven. Gaan gegevens buiten de EU, dan gebeurt dat alleen met passende waarborgen, zoals de standaardcontractbepalingen van de Europese Commissie of het EU-VS Data Privacy Framework. Verder delen we gegevens alleen als de wet ons daartoe verplicht.",', '        p: ' + json.dumps(US, ensure_ascii=False) + ','),
('''      {
        p: "Achieve.nl plaatst geen cookies om je te volgen of te analyseren. Open je de agenda voor een groeigesprek, dan kan Calendly eigen cookies plaatsen die nodig zijn om de agenda te laten werken.",
      },''', '      { p: ' + json.dumps(GA1, ensure_ascii=False) + ' },\n      { p: ' + json.dumps(GA2, ensure_ascii=False) + ' },\n      { p: ' + json.dumps(CAL, ensure_ascii=False) + ' },'),
])
T = json.loads(pathlib.Path(".oneoff/privacy.json").read_text(encoding="utf-8"))
keys = {"date": "Laatst gewijzigd op 4 december 2026", "ga1": GA1, "ga2": GA2, "cal": CAL, "us": US, "statsb": "Websitestatistieken (Google Analytics):", "statst": "maximaal 14 maanden.", "gb": "Google:", "gt": "websitestatistieken via Google Analytics, alleen met jouw toestemming"}
for loc in ["en", "de", "fr", "es", "pl", "tr", "ar"]:
    f = pathlib.Path(f"src/i18n/dict/{loc}/Privacy.json"); d = json.loads(f.read_text(encoding="utf-8"))
    for k, nl in keys.items():
        d["D"][nl] = T[loc][k]
    f.write_text(json.dumps(d, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
pathlib.Path(".oneoff/privacy.json").unlink()
print("ok")
