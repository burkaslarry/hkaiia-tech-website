"""Derive brand assets from reference/Logo.jpeg.

Usage: python3 scripts/make-brand-assets.py
Writes transparent PNGs, traced SVGs, a gold brush stroke and the favicon.
Requires: opencv-python, numpy, and reference/Logo.jpeg (git-ignored).
"""
from pathlib import Path

import cv2
import numpy as np

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "reference" / "Logo.jpeg"
OUT = ROOT / "public" / "brand"
ICON = ROOT / "src" / "app" / "icon.svg"

NAVY = (13, 37, 75)      # #0D254B
GOLD = (200, 165, 111)   # #C8A56F
WHITE = (255, 255, 255)

MARK_BOX = (60, 330, 376, 648)   # x0, y0, x1, y1 in the source logo
TEXT_BOX = (378, 330, 990, 648)
TEXT_TOP = 60                     # source px of wordmark top inside TEXT_BOX

SCALE = 6
PAD = 24


def masks(box):
    """Return soft (navy, gold) coverage masks for a region of the logo."""
    x0, y0, x1, y1 = box
    img = cv2.imread(str(SRC))[y0:y1, x0:x1]
    img = cv2.resize(img, None, fx=SCALE, fy=SCALE, interpolation=cv2.INTER_CUBIC)
    b, g, r = [img[..., i].astype(np.int32) for i in range(3)]
    dark = (r + g + b) < 560
    warm = (r - b) > 28
    navy = (dark & ~warm).astype(np.uint8) * 255
    gold = ((r - b) > 22).astype(np.uint8) * 255
    k = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5, 5))
    navy = cv2.morphologyEx(navy, cv2.MORPH_CLOSE, k)
    gold = cv2.morphologyEx(gold, cv2.MORPH_CLOSE, k)
    return cv2.GaussianBlur(navy, (0, 0), 1.2), cv2.GaussianBlur(gold, (0, 0), 1.2)


def padded(mask, pad=PAD):
    return cv2.copyMakeBorder(mask, pad, pad, pad, pad, cv2.BORDER_CONSTANT, value=0)


def write_png(navy, gold, navy_rgb, path):
    n = padded(navy).astype(np.float32) / 255
    g = padded(gold).astype(np.float32) / 255
    rgb = np.zeros(n.shape + (3,), np.float32)
    for i in range(3):
        rgb[..., i] = n * navy_rgb[i] + (1 - n) * g * GOLD[i]
    out = np.zeros(n.shape + (4,), np.uint8)
    out[..., :3] = rgb.astype(np.uint8)
    out[..., 3] = (np.maximum(n, g) * 255).astype(np.uint8)
    cv2.imwrite(str(path), cv2.cvtColor(out, cv2.COLOR_RGBA2BGRA))


def path(mask, eps):
    cs, _ = cv2.findContours((mask > 127).astype(np.uint8), cv2.RETR_CCOMP, cv2.CHAIN_APPROX_NONE)
    d = []
    for c in cs:
        if cv2.contourArea(c) <= 60:
            continue
        pts = cv2.approxPolyDP(c, eps, True).reshape(-1, 2)
        d.append("M" + " L".join(f"{x:g} {y:g}" for x, y in pts) + " Z")
    return " ".join(d)


def svg_document(navy, gold, fill, eps):
    """One or two flat-colour layers; pass None for a layer to skip it."""
    n = padded(navy) if navy is not None else None
    g = padded(gold) if gold is not None else None
    h, w = (n if n is not None else g).shape
    layers = []
    if navy is not None:
        layers.append(f'  <path fill="{fill}" fill-rule="evenodd" d="{path(n, eps)}"/>')
    if gold is not None:
        layers.append(f'  <path fill="#C8A56F" fill-rule="evenodd" d="{path(g, eps)}"/>')
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" role="img">\n'
        + "\n".join(layers)
        + "\n</svg>\n"
    )


def main():
    OUT.mkdir(parents=True, exist_ok=True)

    mark_n, mark_g = masks(MARK_BOX)
    text_n, _ = masks(TEXT_BOX)
    text_n = text_n[TEXT_TOP * SCALE:, :]
    text_n = np.pad(text_n, ((0, mark_n.shape[0] - text_n.shape[0]), (0, 0)))  # bottom-align

    lock_n = np.zeros((mark_n.shape[0], mark_n.shape[1] + text_n.shape[1]), np.uint8)
    lock_g = np.zeros_like(lock_n)
    lock_n[:, : mark_n.shape[1]] = mark_n
    lock_g[:, : mark_n.shape[1]] = mark_g
    lock_n[:, mark_n.shape[1]:] = text_n

    for name, n, g, eps in (("mark", mark_n, mark_g, 2.0), ("full", lock_n, lock_g, 2.4)):
        write_png(n, g, NAVY, OUT / f"logo-{name}-navy.png")
        write_png(n, g, WHITE, OUT / f"logo-{name}-white.png")
        (OUT / f"logo-{name}-navy.svg").write_text(svg_document(n, g, "#0D254B", eps), encoding="utf-8")
        (OUT / f"logo-{name}-white.svg").write_text(svg_document(n, g, "#FFFFFF", eps), encoding="utf-8")

    (OUT / "brush-gold.svg").write_text(svg_document(None, mark_g, None, 2.0), encoding="utf-8")

    n, g = padded(mark_n), padded(mark_g)
    h, w = n.shape
    size, margin = 512, 84
    s = (size - 2 * margin) / h
    ICON.parent.mkdir(parents=True, exist_ok=True)
    ICON.write_text(
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {size} {size}">\n'
        f'  <rect width="{size}" height="{size}" rx="96" fill="#0D254B"/>\n'
        f'  <g transform="translate({margin} {margin}) scale({s:.5f})">\n'
        f'    <path fill="#FFFFFF" fill-rule="evenodd" d="{path(n, 2.0)}"/>\n'
        f'    <path fill="#C8A56F" fill-rule="evenodd" d="{path(g, 2.0)}"/>\n'
        f'  </g>\n'
        f'</svg>\n',
        encoding="utf-8",
    )

    for f in sorted(OUT.iterdir()):
        print(f.relative_to(ROOT), f.stat().st_size)
    print(ICON.relative_to(ROOT), ICON.stat().st_size)


if __name__ == "__main__":
    main()
