import json,re
P=[('Inge','#E3F1FD'),('Marijke','#FFF6C7'),('Kyra','#EFE8FD')]
f='src/components/pages/OverOnsContent.tsx'; s=open(f,encoding='utf-8').read()
j=s.index('<li className="oo-join"'); i=s.rindex('<li className="oo-person"',0,j); li=s[i:j]
assert li.count('oeka')==7 and li.count('#EFE8FD')==1 and 'Inge' not in s
s=s[:j]+''.join(li.replace('Loeka',n).replace('loeka',n.lower()).replace('#EFE8FD',c) for n,c in P)+s[j:]
open(f,'w',encoding='utf-8').write(s)
for l in 'ar de en es fr pl tr'.split():
    f=f'src/i18n/dict/{l}/OverOns.json'; d=json.load(open(f,encoding='utf-8')); A=d['A']
    for n,_ in P:
        for k in('Portret van ','Mail '): A[k+n]=A[k+'Loeka'].replace('Loeka',n)
    open(f,'w',encoding='utf-8').write(json.dumps(d,ensure_ascii=False,separators=(',',':')))
f='src/styles/pages/overOns.css'; s=open(f,encoding='utf-8').read()
def r(a,b):
    global s
    assert s.count(a)==1,(a,s.count(a)); s=s.replace(a,b)
a='.oo-team .oo-person:nth-child(13):hover > div:first-child{box-shadow:0 0 0 3px #FFFFFF,0 0 0 5px #EFE8FD}\n'
r(a,a+''.join(a.replace('13',str(14+k)).replace('#EFE8FD',c) for k,(_,c) in enumerate(P)))
r('13 people + this card fill every row (span 3 of 4 columns, 2 of 3, 1 of 2)','16 people + this card fill every row (span 4 of 4 columns, 2 of 3, 2 of 2)')
r('.oo-join{grid-column:auto / span 3 !important','.oo-join{grid-column:auto / span 4 !important')
r('.oo-join{grid-column:auto / span 1 !important','.oo-join{grid-column:auto / span 2 !important')
open(f,'w',encoding='utf-8').write(s)
