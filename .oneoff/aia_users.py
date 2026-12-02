# Eenmalig: ChatGPT-gebruikers op de AIA-dienstpagina bijwerken (900 mln+ -> 1 mld+, bron juni -> september 2026).
import json
def q(s): return json.dumps(s, ensure_ascii=False)
vals = {
 'ar': ('1 مليار+', 'المصدر: OpenAI، سبتمبر 2026', '900 مليون+', 'المصدر: OpenAI، يونيو 2026'),
 'de': ('1 Mrd.+', 'Quelle: OpenAI, September 2026', '900 Mio.+', 'Quelle: OpenAI, Juni 2026'),
 'en': ('1B+', 'Source: OpenAI, September 2026', '900M+', 'Source: OpenAI, June 2026'),
 'es': ('1.000 M+', 'Fuente: OpenAI, septiembre de 2026', '900 M+', 'Fuente: OpenAI, junio de 2026'),
 'fr': ('1 Md+', 'Source : OpenAI, septembre 2026', '900 M+', 'Source : OpenAI, juin 2026'),
 'pl': ('1 mld+', 'Źródło: OpenAI, wrzesień 2026', '900 mln+', 'Źródło: OpenAI, czerwiec 2026'),
 'tr': ('1 mr+', 'Kaynak: OpenAI, Eylül 2026', '900 mn+', 'Kaynak: OpenAI, Haziran 2026'),
}
for lang, (n, s, on, os_) in vals.items():
    p = f'src/i18n/dict/{lang}/DienstAIA.json'
    t = open(p, encoding='utf-8').read()
    for old, new in [(q('900 mln+') + ':' + q(on), q('1 mld+') + ':' + q(n)),
                     (q('Bron: OpenAI, juni 2026') + ':' + q(os_), q('Bron: OpenAI, september 2026') + ':' + q(s))]:
        assert t.count(old) == 1, (lang, old)
        t = t.replace(old, new)
    json.loads(t)
    open(p, 'w', encoding='utf-8').write(t)
p = 'src/components/services/DienstAIAContent.tsx'
t = open(p, encoding='utf-8').read()
for old, new in [('t("900 mln+")', 't("1 mld+")'), ('t("Bron: OpenAI, juni 2026")', 't("Bron: OpenAI, september 2026")')]:
    assert t.count(old) == 1, old
    t = t.replace(old, new)
open(p, 'w', encoding='utf-8').write(t)
print("ok")
