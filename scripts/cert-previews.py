"""Make preview images of the certificates in src/assets/certs/.

Each PDF's first page (or each photo) becomes src/assets/certs/previews/<name>.webp,
which the Honors section shows as the card thumbnail and the full-size preview.

Run after adding a certificate:  python scripts/cert-previews.py
Needs: pip install pymupdf pillow
"""
from pathlib import Path

import pymupdf
from PIL import Image

CERTS = Path(__file__).resolve().parent.parent / 'src' / 'assets' / 'certs'
OUT = CERTS / 'previews'
WIDTH = 1600  # px, wide enough for the full-size preview

# Photos taken sideways: degrees to turn them counter-clockwise.
ROTATE = {
    '3468139f-5a35-49b6-99bc-1aecb23f3226.jpg': 90,
}


def render(path: Path) -> Image.Image:
    if path.suffix.lower() == '.pdf':
        page = pymupdf.open(path)[0]
        zoom = WIDTH / page.rect.width
        pix = page.get_pixmap(matrix=pymupdf.Matrix(zoom, zoom), alpha=False)
        return Image.frombytes('RGB', (pix.width, pix.height), pix.samples)
    image = Image.open(path).convert('RGB')
    if path.name in ROTATE:
        image = image.rotate(ROTATE[path.name], expand=True)
    if image.width > WIDTH:
        image = image.resize((WIDTH, round(image.height * WIDTH / image.width)), Image.LANCZOS)
    return image


def main() -> None:
    OUT.mkdir(exist_ok=True)
    stems = set()
    for path in sorted(CERTS.iterdir()):
        if path.suffix.lower() not in {'.pdf', '.jpg', '.jpeg', '.png'}:
            continue
        stems.add(path.stem)
        target = OUT / f'{path.stem}.webp'
        render(path).save(target, 'WEBP', quality=82, method=6)
        print(f'{path.name} -> previews/{target.name}')
    # Remove previews whose certificate was deleted or renamed.
    for old in OUT.glob('*.webp'):
        if old.stem not in stems:
            old.unlink()
            print(f'removed stale previews/{old.name}')


if __name__ == '__main__':
    main()
