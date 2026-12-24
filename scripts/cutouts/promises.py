#!/usr/bin/env python3
"""python3 scripts/cutouts/promises.py

The four trust icons are drawings with a frame and a caption baked into the
file, each on a different background (one is a painted checkerboard). This
lifts only the drawing, as one ink colour on transparent, and evens out the
line weights so the four read as one set."""
from PIL import Image, ImageFilter
import numpy as np
from pathlib import Path
P = str(Path(__file__).resolve().parents[2] / 'public/images') + '/'
INK=(15,68,52); SIZE=192
# name: (crop box in the 1024 file, luminance between line and ground, extra weight)
JOBS={'no-artificial-colors':((222,132,838,758),188,0),
      'zero-preservatives':((330,194,704,628),150,0),
      'locally-sourced':((372,268,662,572),140,3),
      'hygienically-packed':((296,138,726,652),134,5)}
for n,(box,cut,grow) in JOBS.items():
    im=Image.open(P+n+'.webp').convert('L').crop(box); w,h=im.size; s=4*SIZE/max(w,h)
    im=im.resize((round(w*s),round(h*s)),Image.LANCZOS).filter(ImageFilter.GaussianBlur(1.6))
    a=np.asarray(im).astype(float); m=1/(1+np.exp((a-cut)/5))
    m=Image.fromarray((m*255).astype('uint8'))
    if grow: m=m.filter(ImageFilter.MaxFilter(grow*2+1))
    sq=Image.new('L',(4*SIZE,4*SIZE),0); sq.paste(m,((4*SIZE-m.size[0])//2,(4*SIZE-m.size[1])//2))
    sq=sq.resize((SIZE,SIZE),Image.LANCZOS)
    out=Image.new('RGBA',(SIZE,SIZE),INK+(0,)); out.putalpha(sq)
    out.save(f'{P}cutouts/trust-{n}.webp',lossless=True,quality=80,method=6)
