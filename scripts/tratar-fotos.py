"""Converte as fotos geradas (PNG) em JPG otimizados para public/.
uso: python scripts/tratar-fotos.py [pasta_brutas]   (padrão: D:/verite-estudio/brutas)
Fotos de produto vão para public/produtos; as editoriais (hero, ateliê, categorias...) para public/editorial."""
import sys
from pathlib import Path
from PIL import Image, ImageEnhance

RAIZ = Path(__file__).resolve().parent.parent
BRUTAS = Path(sys.argv[1] if len(sys.argv) > 1 else "D:/verite-estudio/brutas")
EDITORIAL = {"hero", "hero-m", "atelier", "boutique", "campanha", "colecao"}

feitas = 0
for png in sorted(BRUTAS.glob("*.png")):
    nome = png.stem
    destino = RAIZ / "public" / ("editorial" if nome in EDITORIAL or nome.startswith("cat-") else "produtos") / f"{nome}.jpg"
    if destino.exists() and destino.stat().st_mtime > png.stat().st_mtime:
        continue
    destino.parent.mkdir(parents=True, exist_ok=True)
    im = Image.open(png).convert("RGB")
    # leve ajuste de contraste para o tom editorial da casa, sem mudar cor
    im = ImageEnhance.Contrast(im).enhance(1.03)
    im.save(destino, "JPEG", quality=88, optimize=True, progressive=True)
    feitas += 1
print(f"{feitas} fotos tratadas")
