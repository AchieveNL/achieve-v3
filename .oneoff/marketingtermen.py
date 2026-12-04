import json, pathlib
def edit(path, pairs):
    p = pathlib.Path(path); s = p.read_text(encoding="utf-8")
    for old, new in pairs:
        assert s.count(old) == 1, (path, old[:60]); s = s.replace(old, new)
    p.write_text(s, encoding="utf-8")
cfg = [('  Handleidingen: "handleidingen",\n', '  Handleidingen: "handleidingen",\n  Marketingtermen: "marketingtermen",\n')]
cfg += [('handleidingen: "guides", "meta-toegang": "meta-access",', 'handleidingen: "guides", marketingtermen: "marketing-terms", "meta-toegang": "meta-access",'),
        ('handleidingen: "anleitungen",', 'handleidingen: "anleitungen", marketingtermen: "marketing-begriffe",'),
        ('handleidingen: "guides", "meta-toegang": "acces-meta",', 'handleidingen: "guides", marketingtermen: "termes-marketing", "meta-toegang": "acces-meta",'),
        ('handleidingen: "guias",', 'handleidingen: "guias", marketingtermen: "terminos-de-marketing",'),
        ('handleidingen: "poradniki",', 'handleidingen: "poradniki", marketingtermen: "pojecia-marketingowe",'),
        ('handleidingen: "kilavuzlar",', 'handleidingen: "kilavuzlar", marketingtermen: "pazarlama-terimleri",')]
edit("src/i18n/config.ts", cfg)
edit("src/components/layout/Footer.tsx", [(
'''                      {t("Handleidingen")}
                    </a>
                  </li>
''', '''                      {t("Handleidingen")}
                    </a>
                  </li>
                  <li>
                    <a
                      href={href("Marketingtermen")}
                      aria-current={navSection(page) === "Marketingtermen" ? "page" : undefined}
                      className="foot-link"
                      style={{ color: "#D5DAE3", textDecoration: "none", padding: "8px 0", display: "inline-block" }}
                    >
                      {t("Marketingtermen")}
                    </a>
                  </li>
''')])
MAIN = {"en": "Marketing terms", "es": "Términos de marketing", "fr": "Termes marketing", "de": "Marketingbegriffe", "pl": "Pojęcia marketingowe", "tr": "Pazarlama terimleri", "ar": "مصطلحات التسويق"}
UI = {
 "Marketingtermen uitgelegd in gewone taal | Achieve": {"en":"Marketing terms explained in plain language | Achieve","es":"Términos de marketing explicados con palabras sencillas | Achieve","fr":"Les termes marketing expliqués simplement | Achieve","de":"Marketingbegriffe einfach erklärt | Achieve","pl":"Pojęcia marketingowe wyjaśnione prostym językiem | Achieve","tr":"Pazarlama terimleri sade bir dille | Achieve","ar":"مصطلحات التسويق بلغة بسيطة | Achieve"},
 "Van ROAS en CTA tot SEO en double opt-in: alle marketingtermen die we op onze site gebruiken, kort uitgelegd zonder vakjargon.": {"en":"From ROAS and CTA to SEO and double opt-in: every marketing term we use on our site, explained briefly and without jargon.","es":"De ROAS y CTA a SEO y doble opt-in: todos los términos de marketing que usamos en nuestra web, explicados de forma breve y sin jerga.","fr":"Du ROAS et du CTA au SEO et au double opt-in : tous les termes marketing utilisés sur notre site, expliqués brièvement et sans jargon.","de":"Von ROAS und CTA bis SEO und Double-Opt-in: alle Marketingbegriffe auf unserer Website, kurz und ohne Fachchinesisch erklärt.","pl":"Od ROAS i CTA po SEO i double opt-in: wszystkie pojęcia marketingowe z naszej strony, wyjaśnione krótko i bez żargonu.","tr":"ROAS ve CTA'dan SEO ve çift onaya: sitemizde kullandığımız tüm pazarlama terimleri, kısaca ve jargonsuz.","ar":"من ROAS وCTA إلى SEO والاشتراك المزدوج: كل مصطلحات التسويق التي نستخدمها في موقعنا، بشرح قصير وبلا مصطلحات معقدة."},
 "Marketingtermen": MAIN,
 "Marketing in": {"en":"Marketing in","es":"Marketing en","fr":"Le marketing en","de":"Marketing in","pl":"Marketing","tr":"Pazarlama,","ar":"التسويق"},
 "gewone taal.": {"en":"plain language.","es":"palabras sencillas.","fr":"langage simple.","de":"einfacher Sprache.","pl":"prostym językiem.","tr":"sade bir dille.","ar":"بلغة بسيطة."},
 "Kom je een woord tegen op onze site dat je niet kent? Hier staat wat het betekent, kort en zonder vakjargon.": {"en":"Come across a word on our site you don't know? Here's what it means, short and without jargon.","es":"¿Te encuentras una palabra en nuestra web que no conoces? Aquí tienes lo que significa, breve y sin jerga.","fr":"Vous tombez sur un mot inconnu sur notre site ? Voici ce qu'il veut dire, en bref et sans jargon.","de":"Du stößt auf unserer Website auf ein Wort, das du nicht kennst? Hier steht, was es bedeutet, kurz und ohne Fachchinesisch.","pl":"Trafiłeś na naszej stronie na słowo, którego nie znasz? Tutaj znajdziesz, co oznacza, krótko i bez żargonu.","tr":"Sitemizde bilmediğin bir kelimeyle mi karşılaştın? Ne anlama geldiği burada, kısa ve jargonsuz.","ar":"صادفت كلمة لا تعرفها في موقعنا؟ هنا تجد معناها، باختصار وبلا مصطلحات معقدة."},
 "Zoek een term": {"en":"Search for a term","es":"Busca un término","fr":"Rechercher un terme","de":"Begriff suchen","pl":"Szukaj pojęcia","tr":"Terim ara","ar":"ابحث عن مصطلح"},
 "Zoek een term, bijvoorbeeld ROAS of conversie": {"en":"Search for a term, for example ROAS or conversion","es":"Busca un término, por ejemplo ROAS o conversión","fr":"Rechercher un terme, par exemple ROAS ou conversion","de":"Begriff suchen, zum Beispiel ROAS oder Conversion","pl":"Szukaj pojęcia, na przykład ROAS lub konwersja","tr":"Terim ara, örneğin ROAS veya dönüşüm","ar":"ابحث عن مصطلح، مثل ROAS أو التحويل"},
 "term gevonden": {"en":"term found","es":"término encontrado","fr":"terme trouvé","de":"Begriff gefunden","pl":"znalezione pojęcie","tr":"terim bulundu","ar":"مصطلح"},
 "termen gevonden": {"en":"terms found","es":"términos encontrados","fr":"termes trouvés","de":"Begriffe gefunden","pl":"znalezionych pojęć","tr":"terim bulundu","ar":"مصطلحات"},
 "termen, en er komen er steeds meer bij": {"en":"terms, with more added all the time","es":"términos, y añadimos más continuamente","fr":"termes, et nous en ajoutons sans cesse","de":"Begriffe, und es kommen laufend neue dazu","pl":"pojęć, a wciąż dochodzą nowe","tr":"terim, ve sürekli yenileri ekleniyor","ar":"مصطلحًا، ونضيف المزيد باستمرار"},
 "Beginletter": {"en":"First letter","es":"Letra inicial","fr":"Première lettre","de":"Anfangsbuchstabe","pl":"Pierwsza litera","tr":"Baş harf","ar":"الحرف الأول"},
 "Alles": {"en":"All","es":"Todo","fr":"Tout","de":"Alle","pl":"Wszystko","tr":"Tümü","ar":"الكل"},
 "Geen term gevonden voor": {"en":"No term found for","es":"No hemos encontrado ningún término para","fr":"Aucun terme trouvé pour","de":"Kein Begriff gefunden für","pl":"Nie znaleziono pojęcia dla","tr":"Şu arama için terim bulunamadı:","ar":"لم نجد مصطلحًا لـ"},
 "Mis je een woord? Mail het naar": {"en":"Missing a word? Email it to","es":"¿Echas en falta una palabra? Envíala a","fr":"Un mot manque ? Envoyez-le à","de":"Fehlt ein Wort? Schick es an","pl":"Brakuje słowa? Wyślij je na","tr":"Bir kelime mi eksik? Şu adrese gönder:","ar":"هل تفتقد كلمة؟ أرسلها إلى"},
 ", dan zetten we het erbij.": {"en":" and we'll add it.","es":" y la añadiremos.","fr":" et nous l'ajouterons.","de":", dann ergänzen wir es.",'pl':", a dodamy je.","tr":", biz de ekleyelim.","ar":" وسنضيفها."},
 "Gebruikt bij": {"en":"Used in","es":"Se usa en","fr":"Utilisé dans","de":"Verwendet bei","pl":"Używane w","tr":"Kullanıldığı yer","ar":"يُستخدم في"},
}
for loc in ["en","es","fr","de","pl","tr","ar"]:
    f = pathlib.Path(f"src/i18n/dict/{loc}/Main.json"); d = json.loads(f.read_text(encoding="utf-8"))
    assert "Marketingtermen" not in d["D"]; d["D"]["Marketingtermen"] = MAIN[loc]
    f.write_text(json.dumps(d, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    g = pathlib.Path(f"src/i18n/dict/{loc}/Marketingtermen.json"); assert not g.exists()
    a = {k: v[loc] for k, v in UI.items() if k in ("Zoek een term, bijvoorbeeld ROAS of conversie", "Beginletter")}
    g.write_text(json.dumps({"D": {k: v[loc] for k, v in UI.items()}, "A": a, "P": []}, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
print("ok")
