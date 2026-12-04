import json, pathlib
def edit(path, pairs):
    p = pathlib.Path(path); s = p.read_text(encoding="utf-8")
    for old, new, *cnt in pairs:
        n = cnt[0] if cnt else 1
        assert s.count(old) == n, (path, old[:70], s.count(old))
        s = s.replace(old, new, 1) if n != 1 else s.replace(old, new)
    p.write_text(s, encoding="utf-8")

IMP = 'import { NewsletterCard } from "@/components/sections/NewsletterCard";\n'
CHECK_LABEL = '''<label
{I}  style={{
{I}    display: "flex",
{I}    alignItems: "flex-start",
{I}    gap: "12px",
{I}    fontSize: "13px",
{I}    fontWeight: "400",
{I}    lineHeight: "1.5",
{I}    color: "#5A6273",
{I}    cursor: "pointer",
{I}    padding: "4px 0",
{I}  }}
{I}>
{I}  <input
{I}    type="checkbox"
{I}    name="nieuwsbrief"
{I}    style={{ width: "18px", height: "18px", margin: "1px 0 0", flexShrink: "0", accentColor: "#8639FA", cursor: "pointer" }}
{I}  />
{I}  <span>{t("Stuur me af en toe een mail van Karim. Afmelden kan altijd.")}</span>
{I}</label>
'''

# Bedankt: card at the end of the page
edit("src/components/pages/BedanktContent.tsx", [
  ('import { reviewLinks } from "@/data/reviews";\n', 'import { reviewLinks } from "@/data/reviews";\n' + IMP),
  ('      </section>\n    </>\n  );\n}', '      </section>\n      <NewsletterCard source="Bedankt-pagina" title={t("Tot ik reageer: mag ik je af en toe mailen?")} style={{ padding: "0 40px 88px" }} />\n    </>\n  );\n}'),
])

# Guides (Meta, TikTok): card between the steps and the FAQ
edit("src/components/pages/handleiding/GuidePage.tsx", [
  ('import { useTr } from "@/i18n/I18nProvider";\n', 'import { useTr } from "@/i18n/I18nProvider";\n' + IMP),
  ('      <section className="faq on-light">', '      <NewsletterCard source="Handleiding" style={{ padding: "0 24px 72px" }} />\n\n      <section className="faq on-light">'),
])

# Over ons: card under the team
edit("src/components/pages/OverOnsContent.tsx", [
  ('import { Accent } from "@/components/ui/Accent";\n', 'import { Accent } from "@/components/ui/Accent";\n' + IMP),
  ('<section id="waarden"', '<NewsletterCard source="Over ons" style={{ background: "#F2F8FE", padding: "0 40px 112px", marginTop: "-56px" }} />\n<section id="waarden"'),
])

# Contact page form: optional checkbox + subscribe
I = " " * 12
p = pathlib.Path("src/components/pages/ContactContent.tsx"); s = p.read_text(encoding="utf-8")
for old, new in [
  ('import { sendLead, type LeadValue } from "@/lib/sendLead";\n', 'import { sendLead, type LeadValue } from "@/lib/sendLead";\nimport { subscribeToMails } from "@/lib/klaviyo";\n'),
  ('  const { t, ta, href } = useTr();\n', '  const { t, ta, href, locale } = useTr();\n'),
  ('    lead.bron = window.location.pathname;\n    btn.disabled = true;\n',
   '    lead.bron = window.location.pathname;\n    btn.disabled = true;\n    if (lead.nieuwsbrief === "ja" && typeof lead.email === "string") {\n      const naam = typeof lead.naam === "string" ? lead.naam.trim().split(/\\s+/)[0] : undefined;\n      await subscribeToMails({ email: lead.email, firstName: naam, locale, source: "Contactformulier" });\n    }\n'),
]:
    assert s.count(old) == 1, old[:60]; s = s.replace(old, new)
anchor = '{t(".")}\n              </span>\n            </label>\n            <button\n              type="button"\n              className="glow"\n              onClick={h.send}'
assert s.count(anchor) == 1
s = s.replace(anchor, '{t(".")}\n              </span>\n            </label>\n' + I + CHECK_LABEL.replace("{I}", I) + I + '<button\n              type="button"\n              className="glow"\n              onClick={h.send}')
p.write_text(s, encoding="utf-8")

# Homepage contact form (ContactCta)
I = " " * 18
p = pathlib.Path("src/components/sections/ContactCta.tsx"); s = p.read_text(encoding="utf-8")
for old, new in [
  ('import { sendLead } from "@/lib/sendLead";\n', 'import { sendLead } from "@/lib/sendLead";\nimport { subscribeToMails } from "@/lib/klaviyo";\n'),
  ('  const { t, ta, href, lk } = useTr();\n', '  const { t, ta, href, lk, locale } = useTr();\n'),
  ('    setErr(null);\n    setSent(true);\n',
   '    setErr(null);\n    setSent(true);\n    if (q<HTMLInputElement>("nieuwsbrief")?.checked) {\n      await subscribeToMails({ email: mail!.value, firstName: naam!.value.trim().split(/\\s+/)[0], locale, source: "Contactformulier homepage" });\n    }\n'),
]:
    assert s.count(old) == 1, old[:60]; s = s.replace(old, new)
anchor = '                    </>\n                  )}\n                  <button\n                    type="button"\n                    onClick={h.ctaSend}'
assert s.count(anchor) == 1
s = s.replace(anchor, '                    </>\n                  )}\n' + I + CHECK_LABEL.replace("{I}", I) + I + '<button\n                    type="button"\n                    onClick={h.ctaSend}')
p.write_text(s, encoding="utf-8")

# CSS for the card variant
c = pathlib.Path("src/styles/achieve.css"); cs = c.read_text(encoding="utf-8")
cs = cs.rstrip("\n") + "\n/* Newsletter signup as a card inside a page (NewsletterCard.tsx) */\n.foot-news--card{max-width:1120px;background:#1F246C;border:0;border-radius:16px;padding:48px}\n@media (max-width:600px){.news-card-wrap{padding-left:20px !important;padding-right:20px !important}.foot-news--card{padding:32px 24px}}\n"
c.write_text(cs, encoding="utf-8")

T = {
 "Tot ik reageer: mag ik je af en toe mailen?": {"en":"Until I get back to you: can I email you now and then?","es":"Mientras te respondo: ¿puedo escribirte de vez en cuando?","fr":"En attendant ma réponse : puis-je vous écrire de temps en temps ?","de":"Bis ich mich melde: Darf ich dir ab und zu eine E-Mail schicken?","pl":"Zanim odpiszę: czy mogę od czasu do czasu do Ciebie napisać?","tr":"Sana dönene kadar: ara sıra e-posta gönderebilir miyim?","ar":"إلى أن أرد عليك: هل يمكنني مراسلتك من حين لآخر؟"},
 "Stuur me af en toe een mail van Karim. Afmelden kan altijd.": {"en":"Send me an email from Karim now and then. You can unsubscribe at any time.","es":"Envíame de vez en cuando un correo de Karim. Puedo darme de baja cuando quiera.","fr":"Envoyez-moi de temps en temps un e-mail de Karim. Désinscription possible à tout moment.","de":"Schick mir ab und zu eine E-Mail von Karim. Abmelden ist jederzeit möglich.","pl":"Wysyłaj mi od czasu do czasu e-mail od Karima. Mogę się wypisać w każdej chwili.","tr":"Bana ara sıra Karim'den e-posta gönder. İstediğim zaman abonelikten çıkabilirim.","ar":"أرسل لي رسالة من كريم من حين لآخر. يمكنني إلغاء الاشتراك في أي وقت."},
}
for loc in ["en","es","fr","de","pl","tr","ar"]:
    f = pathlib.Path(f"src/i18n/dict/{loc}/Main.json"); d = json.loads(f.read_text(encoding="utf-8"))
    for k, v in T.items():
        assert k not in d["D"], (loc, k)
        d["D"][k] = v[loc]
    f.write_text(json.dumps(d, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
print("ok")
