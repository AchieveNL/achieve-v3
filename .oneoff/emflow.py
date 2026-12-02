# Eenmalig: de voorbeeldflow op de Email Marketing-pagina vertaalbaar maken (t/ta + vertalingen in 7 talen).
import json
data = json.load(open('.oneoff/emflow.json', encoding='utf-8'))
p = 'src/components/services/DienstEmailMarketingContent.tsx'
t = open(p, encoding='utf-8').read()
for k in data['D']:
    old, new = '{' + json.dumps(k, ensure_ascii=False) + '}', '{t(' + json.dumps(k, ensure_ascii=False) + ')}'
    n = t.count(old)
    assert n >= 1, k
    t = t.replace(old, new)
for k in data['A']:
    old, new = 'aria-label=' + json.dumps(k, ensure_ascii=False), 'aria-label={ta(' + json.dumps(k, ensure_ascii=False) + ')}'
    assert t.count(old) == 1, k
    t = t.replace(old, new)
old = 'className="em-flow"\n                  translate="no"\n'
assert t.count(old) == 1
t = t.replace(old, 'className="em-flow"\n')
open(p, 'w', encoding='utf-8').write(t)
for lang in ['en', 'de', 'es', 'fr', 'pl', 'tr', 'ar']:
    q = f'src/i18n/dict/{lang}/DienstEmailMarketing.json'
    d = json.load(open(q, encoding='utf-8'))
    for sec in ('D', 'A'):
        for k, v in data[sec].items():
            d[sec][k] = v[lang]
    open(q, 'w', encoding='utf-8').write(json.dumps(d, ensure_ascii=False, separators=(',', ':')))
print('ok')
