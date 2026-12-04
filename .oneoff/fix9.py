import json, pathlib
Q = "Wat is Conversion Rate Optimization en wat levert het op?"
A = "Met [Conversion Rate Optimization]{i} worden meer van je bezoekers klant. We zoeken uit waar ze afhaken, bijvoorbeeld bij het afrekenen of door een trage site, en testen verbeteringen voordat we ze doorvoeren. Je ziet in cijfers wat werkt, en we houden alleen wat aantoonbaar meer oplevert. Dat werkt ook door in je advertenties en e-mails: elke bezoeker die je binnenhaalt, levert meer op."
TIP = "Conversie: een bezoeker die doet wat je wilt, zoals een aankoop of een aanvraag."
p = pathlib.Path("src/components/pages/FAQContent.tsx"); s = p.read_text(encoding="utf-8")
assert Q not in s
# paragraph 40
old = '["UGC (user-generated content): video\'s gemaakt door echte mensen in plaats van door een reclamebureau."]]];'
assert s.count(old) == 1
s = s.replace(old, old[:-2] + ', [' + json.dumps(A, ensure_ascii=False) + ', ["DienstCRO"], [' + json.dumps(TIP, ensure_ascii=False) + ']]];')
# question
old = '["Hoe kiezen jullie de makers van UGC?", [39]]];'
assert s.count(old) == 1
s = s.replace(old, '["Hoe kiezen jullie de makers van UGC?", [39]], [' + json.dumps(Q, ensure_ascii=False) + ', [40]]];')
# rendered item, a copy of the UGC item
start = s.index('<details className="fq-item"', s.rindex('<details className="fq-item"', 0, s.index('{rich(39)}')))
end = s.index('</details>', s.index('{rich(39)}')) + len('</details>')
item = s[start:end]
assert item.count('{t("Hoe kiezen jullie de makers van UGC?")}') == 1 and item.count('{rich(39)}') == 1
new = item.replace('{t("Hoe kiezen jullie de makers van UGC?")}', '{t(' + json.dumps(Q, ensure_ascii=False) + ')}').replace('{rich(39)}', '{rich(40)}')
s = s[:end] + new + s[end:]
p.write_text(s, encoding="utf-8")

T = {
 "en": ("What is Conversion Rate Optimization and what does it deliver?", "With [Conversion Rate Optimization]{i}, more of your visitors become customers. We find out where they drop off, for example at checkout or because of a slow site, and test improvements before we roll them out. You see in numbers what works, and we only keep what demonstrably delivers more. It also pays off in your ads and emails: every visitor you bring in delivers more.", "Conversion: a visitor who does what you want, such as a purchase or an enquiry."),
 "es": ("¿Qué es Conversion Rate Optimization y qué aporta?", "Con [Conversion Rate Optimization]{i}, más visitantes se convierten en clientes. Averiguamos dónde abandonan, por ejemplo al pagar o por una web lenta, y probamos mejoras antes de aplicarlas. Ves en cifras lo que funciona, y solo mantenemos lo que demuestra dar más resultado. También se nota en tus anuncios y correos: cada visitante que atraes rinde más.", "Conversión: un visitante que hace lo que quieres, como una compra o una solicitud."),
 "fr": ("Qu'est-ce que la Conversion Rate Optimization et qu'est-ce que ça rapporte ?", "Avec la [Conversion Rate Optimization]{i}, davantage de visiteurs deviennent clients. Nous identifions où ils décrochent, par exemple au paiement ou à cause d'un site lent, et nous testons des améliorations avant de les mettre en place. Vous voyez en chiffres ce qui fonctionne, et nous ne gardons que ce qui rapporte manifestement plus. L'effet se ressent aussi sur vos publicités et vos e-mails : chaque visiteur attiré rapporte davantage.", "Conversion : un visiteur qui fait ce que vous souhaitez, comme un achat ou une demande."),
 "de": ("Was ist Conversion Rate Optimization und was bringt sie?", "Mit [Conversion Rate Optimization]{i} werden mehr deiner Besucher zu Kunden. Wir finden heraus, wo sie abspringen, zum Beispiel beim Bezahlen oder wegen einer langsamen Website, und testen Verbesserungen, bevor wir sie umsetzen. Du siehst in Zahlen, was funktioniert, und wir behalten nur, was nachweislich mehr bringt. Das wirkt sich auch auf deine Anzeigen und E-Mails aus: Jeder Besucher, den du gewinnst, bringt mehr.", "Conversion: ein Besucher, der tut, was du möchtest, zum Beispiel einen Kauf oder eine Anfrage."),
 "pl": ("Czym jest Conversion Rate Optimization i co daje?", "Dzięki [Conversion Rate Optimization]{i} więcej odwiedzających staje się klientami. Sprawdzamy, gdzie rezygnują, na przykład przy płatności albo przez wolną stronę, i testujemy ulepszenia, zanim je wdrożymy. W liczbach widzisz, co działa, a zostawiamy tylko to, co wyraźnie daje więcej. Przekłada się to też na Twoje reklamy i e-maile: każdy pozyskany odwiedzający daje więcej.", "Konwersja: odwiedzający, który robi to, czego chcesz, na przykład kupuje lub wysyła zapytanie."),
 "tr": ("Conversion Rate Optimization nedir ve ne kazandırır?", "[Conversion Rate Optimization]{i} ile ziyaretçilerinin daha fazlası müşteriye dönüşür. Nerede vazgeçtiklerini buluruz, örneğin ödeme adımında ya da yavaş bir site yüzünden, ve iyileştirmeleri uygulamadan önce test ederiz. Neyin işe yaradığını rakamlarla görürsün; yalnızca kanıtlanmış şekilde daha fazla kazandıranı tutarız. Bunun etkisi reklamlarına ve e-postalarına da yansır: kazandığın her ziyaretçi daha fazla getirir.", "Dönüşüm: istediğin şeyi yapan ziyaretçi, örneğin bir satın alma veya talep."),
 "ar": ("ما هو Conversion Rate Optimization وما الذي يحققه؟", "مع [Conversion Rate Optimization]{i} يتحول عدد أكبر من زوارك إلى عملاء. نكتشف أين يتوقفون، مثلًا عند الدفع أو بسبب بطء الموقع، ونختبر التحسينات قبل تطبيقها. ترى بالأرقام ما ينجح، ولا نحتفظ إلا بما يثبت أنه يحقق نتائج أفضل. وينعكس ذلك أيضًا على إعلاناتك ورسائلك: كل زائر تجذبه يحقق المزيد.", "التحويل: زائر يقوم بما تريده، مثل الشراء أو إرسال طلب."),
}
for loc, (q, a, tip) in T.items():
    f = pathlib.Path(f"src/i18n/dict/{loc}/FAQ.json"); d = json.loads(f.read_text(encoding="utf-8"))
    for k, v in [(Q, q), (A, a), (TIP, tip)]:
        assert k not in d["D"], (loc, k[:30])
        assert k.count("[") == v.count("[") and k.count("{i}") == v.count("{i}")
        d["D"][k] = v
    f.write_text(json.dumps(d, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
print("ok")
