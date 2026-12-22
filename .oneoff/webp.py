import io
from PIL import Image
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome');g=b.new_page(viewport={'width':1280,'height':1280})
    for n in('inge','marijke','kyra'):
        s=open(f'public/media/team/{n}.svg').read().replace('width="3000" height="3000"','width="1280" height="1280"',1)
        g.set_content('<body style="margin:0;background:transparent">'+s)
        i=Image.open(io.BytesIO(g.screenshot(omit_background=True))).convert('RGBA')
        for d,z in(('md',640),('small',256)): i.resize((z,z),Image.LANCZOS).save(f'public/media/team/{d}/{n}.webp',quality=85,method=6)
