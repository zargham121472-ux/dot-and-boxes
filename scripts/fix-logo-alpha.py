"""Remove baked-in checkerboard / matte from logo PNG (true alpha)."""
from PIL import Image
import numpy as np
import os

DILATE = 32


def main() -> None:
    root = os.path.join(os.path.dirname(__file__), '..')
    path = os.path.join(root, 'assets', 'branding', 'logo.png')
    img = Image.open(path).convert('RGBA')
    data = np.array(img, dtype=np.uint8)
    r, g, b, a = data[:, :, 0], data[:, :, 1], data[:, :, 2], data[:, :, 3]

    sat = np.maximum.reduce([r, g, b]) - np.minimum.reduce([r, g, b])
    lit = np.maximum.reduce([r, g, b])
    colorful = sat > 45

    near = colorful.copy()
    for _ in range(DILATE):
        near[1:, :] |= near[:-1, :]
        near[:-1, :] |= near[1:, :]
        near[:, 1:] |= near[:, :-1]
        near[:, :-1] |= near[:, 1:]

    grey_matte = (sat < 32) & (lit >= 160) & (lit < 252)
    white_matte = (lit >= 248) & (sat < 18) & (~near)
    fringe = (sat < 28) & (lit >= 252) & (~near)

    remove = grey_matte | white_matte | fringe
    data[:, :, 3] = np.where(remove, 0, a)

    out = Image.fromarray(data, 'RGBA')
    bbox = out.getbbox()
    if bbox:
        out = out.crop(bbox)

    out.save(path, optimize=True)
    print(f'Saved transparent logo {out.size}')


if __name__ == '__main__':
    main()
