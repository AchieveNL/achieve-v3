"""Replace Denise by Deborah (Research strategist) on the whole site."""
import base64, hashlib, io, pathlib, subprocess
from PIL import Image
root = pathlib.Path(".")
here = pathlib.Path(__file__).parent
data = base64.b64decode("".join((here / "deborah-md.b64").read_text().split()))
assert hashlib.sha256(data).hexdigest() == "5012b60b527bdd7816109cd22e8ade33c9d587364e1afe9dbae641b20f4fba87", "portrait corrupted"
(root / "public/media/team/md/deborah.webp").write_bytes(data)
im = Image.open(io.BytesIO(data)).convert("RGBA").resize((256, 256), Image.LANCZOS)
im.save(root / "public/media/team/small/deborah.webp", "WEBP", quality=80, method=6)
for size in ("md", "small"):
    subprocess.run(["git", "rm", "-q", f"public/media/team/{size}/denise.webp"], check=True)
changed = 0
for p in list(root.glob("src/**/*.tsx")) + list(root.glob("src/**/*.ts")) + list(root.glob("src/**/*.css")) + list(root.glob("src/i18n/dict/*/*.json")):
    s = p.read_text(encoding="utf-8")
    t = s.replace("denise", "deborah").replace("Denise", "Deborah").replace("Growth advisor", "Research strategist")
    if t != s:
        p.write_text(t, encoding="utf-8"); changed += 1
print("files changed:", changed)
