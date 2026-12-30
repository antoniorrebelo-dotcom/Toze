# Gera as miniaturas (480 px) das fotos das galerias em src/assets/mini.
# Uso: python3 scripts/miniaturas.py   (ou npm run miniaturas)
import glob, os
from PIL import Image, ImageOps

os.makedirs("src/assets/mini", exist_ok=True)
for f in glob.glob("src/assets/*.jpg"):
    nome = os.path.basename(f)
    if not (nome.startswith("carnaval-") or nome.startswith("rally-carrinhos") or nome.startswith("biketour-") or nome.startswith("cocoloto-2026-") or nome.startswith("comedy-")) or "capa" in nome:
        continue
    out = os.path.join("src/assets/mini", nome)
    if os.path.exists(out) and os.path.getmtime(out) >= os.path.getmtime(f):
        continue
    im = ImageOps.exif_transpose(Image.open(f)).convert("RGB")
    if im.width > 480:
        im = im.resize((480, round(im.height * 480 / im.width)), Image.LANCZOS)
    im.save(out, quality=74, optimize=True, progressive=True)
    print("miniatura:", nome)
