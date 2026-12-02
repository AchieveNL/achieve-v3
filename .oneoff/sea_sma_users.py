# Eenmalig: ChatGPT-gebruikers op de SEA- en SMA-looptijdpagina bijwerken (900 miljoen -> 1 miljard+, bron TechCrunch feb -> OpenAI sep 2026).
import json
def q(s): return json.dumps(s, ensure_ascii=False)
vals = {
 'ar': ('900 مليون', '1 مليار+', 'المصدر: TechCrunch، فبراير 2026', 'المصدر: OpenAI، سبتمبر 2026'),
 'de': ('900 Millionen', '1 Milliarde+', 'Quelle: TechCrunch, Februar 2026', 'Quelle: OpenAI, September 2026'),
 'en': ('900 million', '1 billion+', 'Source: TechCrunch, February 2026', 'Source: OpenAI, September 2026'),
 'es': ('900 millones', '1.000 millones+', 'Fuente: TechCrunch, febrero de 2026', 'Fuente: OpenAI, septiembre de 2026'),
 'fr': ('900 millions', '1 milliard+', 'Source : TechCrunch, février 2026', 'Source : OpenAI, septembre 2026'),
 'pl': ('900 milionów', '1 miliard+', 'Źródło: TechCrunch, luty 2026', 'Źródło: OpenAI, wrzesień 2026'),
 'tr': ('900 milyon', '1 milyar+', 'Kaynak: TechCrunch, Şubat 2026', 'Kaynak: OpenAI, Eylül 2026'),
}
NK_OLD, NK_NEW = '900 miljoen', '1 miljard+'
SK_OLD, SK_NEW = 'Bron: TechCrunch, februari 2026', 'Bron: OpenAI, september 2026'
for page in ('DienstSEA', 'DienstSMALooptijd'):
    for lang, (on, nn, os_, ns) in vals.items():
        p = f'src/i18n/dict/{lang}/{page}.json'
        t = open(p, encoding='utf-8').read()
        for old, new in [(q(NK_OLD) + ':' + q(on), q(NK_NEW) + ':' + q(nn)),
                         (q(SK_OLD) + ':' + q(os_), q(SK_NEW) + ':' + q(ns))]:
            assert t.count(old) == 1, (p, old)
            t = t.replace(old, new)
        json.loads(t)
        open(p, 'w', encoding='utf-8').write(t)
for p in ('src/components/services/DienstSEAContent.tsx', 'src/components/services/DienstSMALooptijdContent.tsx'):
    t = open(p, encoding='utf-8').read()
    for old, new in [(f't("{NK_OLD}")', f't("{NK_NEW}")'), (f't("{SK_OLD}")', f't("{SK_NEW}")')]:
        assert t.count(old) == 1, (p, old)
        t = t.replace(old, new)
    open(p, 'w', encoding='utf-8').write(t)
print("ok")
