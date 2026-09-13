#!/usr/bin/env python3
"""Baixa thumbs do Commons e monta folha de contato numerada (para revisao visual).

Uso: python3 kyc_sheet.py saida.png <url1> <url2> ...
Cada celula leva o numero (1..N) desenhado no canto; 3 colunas.
"""
import io
import pathlib
import sys
import urllib.request

from PIL import Image, ImageDraw, ImageFont

UA = 'know-your-cs-curation/1.0 (educational wiki; contact: felos)'
CELL = 340


def fetch(url):
    req = urllib.request.Request(url, headers={'User-Agent': UA})
    return Image.open(io.BytesIO(urllib.request.urlopen(req, timeout=30).read()))


def main(out, urls):
    n = len(urls)
    cols = 3
    rows = (n + cols - 1) // cols
    W, H = cols * CELL, rows * CELL
    sheet = Image.new('RGB', (W, H), (250, 250, 248))
    draw = ImageDraw.Draw(sheet)
    try:
        font = ImageFont.truetype('/usr/share/fonts/TTF/DejaVuSans-Bold.ttf', 26)
    except Exception:
        font = ImageFont.load_default()
    for i, u in enumerate(urls):
        try:
            im = fetch(u)
            if getattr(im, 'is_animated', False):
                im.seek(0)
            im = im.convert('RGB')
            im.thumbnail((CELL - 16, CELL - 16))
            x = (i % cols) * CELL + (CELL - im.width) // 2
            y = (i // cols) * CELL + (CELL - im.height) // 2
            sheet.paste(im, (x, y))
        except Exception as e:
            x = (i % cols) * CELL + 10
            y = (i // cols) * CELL + 10
            draw.text((x, y), f'{i+1}: ERRO {e}'[:40], fill=(180, 0, 0), font=font)
        x0 = (i % cols) * CELL
        y0 = (i // cols) * CELL
        draw.rectangle([x0 + 6, y0 + 6, x0 + 60, y0 + 44], fill=(0, 0, 0))
        draw.text((x0 + 16, y0 + 10), str(i + 1), fill=(255, 255, 255), font=font)
    p = pathlib.Path(out)
    sheet.save(p)
    print(str(p), f'{W}x{H}', 'cells:', n)


if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2:])
