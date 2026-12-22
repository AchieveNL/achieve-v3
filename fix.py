p='src/styles/achieve.css'
L=open(p).read().split('\n')
i=[k for k,l in enumerate(L) if 'img[src*="/deborah."]{left:-14.5%' in l]
assert len(i)==1
d=L[i[0]].replace('left:-14.5%','left:-8%')
q=d.replace('left:-8% !important;top:-8.5% !important;width:110% !important','left:LL% !important;top:-5% !important')
assert 'LL' in q
L[i[0]:i[0]+1]=[d]+[q.replace('/deborah.','/%s.'%n).replace('LL',v) for n,v in dict(lenny='-7.5',laura='-7.5',loeka='-9',inge='-8',marijke='-9.5',kyra='-8.5').items()]
open(p,'w').write('\n'.join(L))
