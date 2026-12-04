import json, pathlib
T = {
"Mag Karim je af en toe mailen?": {
 "en":"Can Karim email you now and then?","es":"¿Puede Karim escribirte de vez en cuando?","fr":"Karim peut-il vous écrire de temps en temps ?","de":"Darf Karim dir ab und zu eine E-Mail schicken?","pl":"Czy Karim może od czasu do czasu do Ciebie napisać?","tr":"Karim ara sıra sana e-posta gönderebilir mi?","ar":"هل يمكن لكريم أن يراسلك من حين لآخر؟"},
"Founder / Owner / Digital Creative bij Achieve": {
 "en":"Founder / Owner / Digital Creative at Achieve","es":"Founder / Owner / Digital Creative en Achieve","fr":"Founder / Owner / Digital Creative chez Achieve","de":"Founder / Owner / Digital Creative bei Achieve","pl":"Founder / Owner / Digital Creative w Achieve","tr":"Achieve'de Founder / Owner / Digital Creative","ar":"Founder / Owner / Digital Creative · Achieve"},
"Alleen als ik echt iets te vertellen heb: een nieuwe kans, een inzicht uit ons klantwerk of een tip die je meteen kunt gebruiken.": {
 "en":"Only when I really have something to share: a new opportunity, an insight from our client work or a tip you can use right away.",
 "es":"Solo cuando de verdad tengo algo que contar: una nueva oportunidad, una idea sacada de nuestro trabajo con clientes o un consejo que puedes aplicar enseguida.",
 "fr":"Seulement quand j'ai vraiment quelque chose à partager : une nouvelle opportunité, un enseignement tiré de notre travail avec nos clients ou un conseil que vous pouvez appliquer tout de suite.",
 "de":"Nur wenn ich wirklich etwas zu erzählen habe: eine neue Chance, eine Erkenntnis aus unserer Kundenarbeit oder ein Tipp, den du sofort nutzen kannst.",
 "pl":"Tylko wtedy, gdy naprawdę mam coś do powiedzenia: nową szansę, wniosek z pracy z klientami albo wskazówkę, którą od razu wykorzystasz.",
 "tr":"Sadece gerçekten anlatacak bir şeyim olduğunda: yeni bir fırsat, müşteri çalışmalarımızdan bir içgörü ya da hemen kullanabileceğin bir ipucu.",
 "ar":"فقط عندما يكون لديّ ما يستحق المشاركة: فرصة جديدة، أو فكرة من عملنا مع العملاء، أو نصيحة يمكنك تطبيقها فورًا."},
"E-mailadres": {"en":"Email address","es":"Correo electrónico","fr":"Adresse e-mail","de":"E-Mail-Adresse","pl":"Adres e-mail","tr":"E-posta adresi","ar":"البريد الإلكتروني"},
"Je e-mailadres": {"en":"Your email address","es":"Tu correo electrónico","fr":"Votre adresse e-mail","de":"Deine E-Mail-Adresse","pl":"Twój adres e-mail","tr":"E-posta adresin","ar":"بريدك الإلكتروني"},
"Aanmelden": {"en":"Sign up","es":"Suscribirme","fr":"M'inscrire","de":"Anmelden","pl":"Zapisz się","tr":"Kaydol","ar":"اشترك"},
"Je krijgt eerst een mail om te bevestigen. Afmelden kan altijd.": {
 "en":"You'll first get an email to confirm. You can unsubscribe at any time.","es":"Primero recibirás un correo para confirmar. Puedes darte de baja cuando quieras.","fr":"Vous recevrez d'abord un e-mail de confirmation. Désinscription possible à tout moment.","de":"Du bekommst zuerst eine E-Mail zur Bestätigung. Abmelden ist jederzeit möglich.","pl":"Najpierw dostaniesz e-mail z prośbą o potwierdzenie. Możesz się wypisać w każdej chwili.","tr":"Önce onaylaman için bir e-posta alacaksın. Aboneliğinden istediğin zaman çıkabilirsin.","ar":"ستصلك أولًا رسالة لتأكيد اشتراكك. يمكنك إلغاء الاشتراك في أي وقت."},
"Bijna klaar! Check je inbox en bevestig je aanmelding.": {
 "en":"Almost done! Check your inbox and confirm your sign-up.","es":"¡Casi listo! Revisa tu bandeja de entrada y confirma tu suscripción.","fr":"Presque terminé ! Consultez votre boîte de réception et confirmez votre inscription.","de":"Fast geschafft! Schau in dein Postfach und bestätige deine Anmeldung.","pl":"Prawie gotowe! Sprawdź skrzynkę i potwierdź zapis.","tr":"Neredeyse tamam! Gelen kutunu kontrol et ve kaydını onayla.","ar":"اقتربت! تحقق من بريدك الوارد وأكّد اشتراكك."},
"Dat lukte niet. Probeer het later nog eens of mail naar info@achieve.nl.": {
 "en":"That didn't work. Please try again later or email info@achieve.nl.","es":"No ha funcionado. Inténtalo más tarde o escribe a info@achieve.nl.","fr":"Cela n'a pas fonctionné. Réessayez plus tard ou écrivez à info@achieve.nl.","de":"Das hat nicht geklappt. Versuch es später noch einmal oder schreib an info@achieve.nl.","pl":"Nie udało się. Spróbuj ponownie później lub napisz na info@achieve.nl.","tr":"Olmadı. Lütfen daha sonra tekrar dene ya da info@achieve.nl adresine yaz.","ar":"لم ينجح ذلك. حاول مرة أخرى لاحقًا أو راسلنا على info@achieve.nl."},
}
for loc in ["en","es","fr","de","pl","tr","ar"]:
    p = pathlib.Path(f"src/i18n/dict/{loc}/Main.json")
    s = p.read_text(encoding="utf-8")
    d = json.loads(s)
    assert json.dumps(d, ensure_ascii=False, separators=(",", ":")) == s
    for k, v in T.items():
        if k in d["D"]:
            print("  bestaat al", loc, k, "->", d["D"][k]); continue
        d["D"][k] = v[loc]
    assert "Vul een geldig e-mailadres in." in d["D"]
    p.write_text(json.dumps(d, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    print("ok", loc)
