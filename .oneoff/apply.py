import re
p='src/components/pages/OverOnsContent.tsx';s=open(p).read()
end='<li className="oo-join"';assert s.count(end)==1
j=s.index(end);i=s.rindex('<li className="oo-person"',0,j);card=s[i:j]
assert card.count('Kyra')==3 and card.count('kyra')==4,(card.count('Kyra'),card.count('kyra'))
new=card.replace('Kyra','Jim').replace('kyra','jim').replace('background: "#EFE8FD"','background: "#E3F1FD"')
s=s[:j]+new+s[j:];open(p,'w').write(s)
for l in 'en de es fr pl tr ar'.split():
    p=f'src/i18n/dict/{l}/OverOns.json';s=open(p).read()
    m=re.findall(r'"Portret van Kyra":"[^"]*","Mail Kyra":"[^"]*"',s);assert len(m)==1,(l,m)
    n=m[0].replace('Kyra','Jim');print(l,n);s=s.replace(m[0],m[0]+','+n);open(p,'w').write(s)
def sub(p,a,b):
    s=open(p).read();assert s.count(a)==1,(a,s.count(a));open(p,'w').write(s.replace(a,b))
c='src/styles/pages/overOns.css'
r='.oo-team .oo-person:nth-child(16):hover > div:first-child{box-shadow:0 0 0 3px #FFFFFF,0 0 0 5px #EFE8FD}\n'
sub(c,r,r+r.replace('(16)','(17)').replace('#EFE8FD','#E3F1FD'))
sub(c,'16 people + this card fill every row (span 4 of 4 columns, 2 of 3, 2 of 2)','17 people + this card fill every row (span 3 of 4 columns, 1 of 3, 1 of 2)')
sub(c,'.oo-join{grid-column:auto / span 4 !important','.oo-join{grid-column:auto / span 3 !important')
sub(c,'.oo-join{grid-column:auto / span 2 !important}.oo-story','.oo-join{grid-column:auto / span 1 !important}.oo-story')
sub(c,'.oo-join{grid-column:auto / span 2 !important;padding:20px 12px','.oo-join{grid-column:auto / span 1 !important;padding:20px 12px')
sub(c,'.oo-join:hover{transform:translateY(-8px)}\n','.oo-join:hover{transform:translateY(-8px)}\n.oo-join .svc-arrow{flex-shrink:0}\n')
c='src/styles/achieve.css'
s=open(c).read();m=re.findall(r'.*img\[src\*="/kyra\."\].*\n',s);assert len(m)==1
sub(c,m[0],m[0]+m[0].replace('kyra','jim').replace('left:-8.5%','left:-10%'))
