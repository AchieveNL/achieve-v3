import io
from PIL import Image
from playwright.sync_api import sync_playwright
svg=open('public/media/team/jim.svg').read()
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome');g=b.new_page(viewport={'width':1280,'height':1280})
    g.set_content('<style>body{margin:0}svg{width:1280px;height:1280px;display:block}</style>'+svg)
    im=Image.open(io.BytesIO(g.screenshot(omit_background=True))).convert('RGBA');b.close()
for d,n in (('md',640),('small',256)):
    im.resize((n,n),Image.LANCZOS).save(f'public/media/team/{d}/jim.webp',quality=86,method=6)
