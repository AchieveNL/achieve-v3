import io,os,sys
from PIL import Image,ImageDraw,ImageChops
from playwright.sync_api import sync_playwright
T='public/media/team';S='public/media/signature';OUT=sys.argv[1] if len(sys.argv)>1 else S
BG=(239,232,253)
# midden van het hoofd (kruin-kin, links-rechts) in de oude uitsnede van 260 px
C=dict(abdelmonim=(136,146),niek=(132,144),jonas=(137,145),seyma=(130,153),deborah=(141,153),ricardo=(135,136),yahya=(132,136),salomy=(130,142),linda=(130,141),lenny=(129,147),laura=(128,143),loeka=(137,140),inge=(133,140),marijke=(143,137),kyra=(130,140),jim=(133,150))
K=(135,110)
def mask(n):
    m=Image.new('L',(n*4,n*4),0);ImageDraw.Draw(m).ellipse((0,0,n*4-1,n*4-1),fill=255);return m.resize((n,n),Image.LANCZOS)
M=mask(1040)
def gif(rgb,path):
    # rgb 1040x1040, rond uitsnijden, op wit gladmaken, buiten de cirkel transparant
    im=Image.composite(rgb,Image.new('RGB',rgb.size,'white'),M).resize((260,260),Image.LANCZOS)
    a=M.resize((260,260),Image.LANCZOS)
    q=im.quantize(255,method=Image.Quantize.MAXCOVERAGE,kmeans=2,dither=Image.Dither.NONE);p=q.getpalette()[:765];p+=[0]*(765-len(p))+[255,255,255]
    q.putpalette(p);q.paste(255,mask=a.point(lambda v:255 if v<3 else 0));q.save(path,transparency=255,optimize=True)
with sync_playwright() as pw:
    b=pw.chromium.launch(channel='chrome');g=b.new_page(viewport={'width':1331,'height':1331})
    for n,(cx,cy) in C.items():
        f=f'{T}/{n}.svg'
        if os.path.exists(f):
            s=open(f).read();s=s[s.index('<svg'):]
            g.set_content('<style>body{margin:0}svg{width:1331px;height:1331px;display:block}</style>'+s)
            l=Image.open(io.BytesIO(g.screenshot(omit_background=True))).convert('RGBA')
        else:
            l=Image.open(f'{T}/md/{n}.webp').convert('RGBA');l=l.resize((1331,round(1331*l.height/l.width)),Image.LANCZOS)
        r=Image.new('RGB',(1040,1040),BG);r.paste(l,(-146+(130-cx)*4,(130-cy)*4),l);gif(r,f'{OUT}/{n}.gif')
        bot=l.height+(130-cy)*4
        if bot<1040:print('let op, tekening eindigt binnen het vak:',n,bot)
    b.close()

# Karim: bewegend plaatje (knipoog); alle beelden even ver verschuiven, animatie blijft gelijk
a=Image.open(f'{S}/karim.gif');fr=[];du=[]
m0=mask(260);near=Image.new('L',(260,260),0);ImageDraw.Draw(near).ellipse((2,2,257,257),fill=255)
dx,dy=130-K[0],130-K[1]
for i in range(a.n_frames):
    a.seek(i);du.append(a.info['duration']);f=Image.composite(a.convert('RGB'),Image.new('RGB',(260,260),BG),near)
    r=Image.new('RGB',(260,260),BG);r.paste(f,(dx,dy));fr.append(Image.composite(r,Image.new('RGB',(260,260),'white'),m0))
sh=Image.new('RGB',(260,260*len(fr)))
for i,f in enumerate(fr):sh.paste(f,(0,260*i))
q=sh.quantize(255,method=Image.Quantize.MAXCOVERAGE,kmeans=2,dither=Image.Dither.NONE);p=q.getpalette()[:765];p+=[0]*(765-len(p))+[255,255,255];q.putpalette(p)
out=[]
for i in range(len(fr)):
    c=q.crop((0,260*i,260,260*i+260));c.paste(255,mask=m0.point(lambda v:255 if v<3 else 0));out.append(c)
out[0].save(f'{OUT}/karim.gif',save_all=True,append_images=out[1:],duration=du,loop=0,transparency=255,disposal=1,optimize=False)
