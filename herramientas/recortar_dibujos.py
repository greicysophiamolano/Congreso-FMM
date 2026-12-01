"""Recorta los dibujos del mapa como imágenes con fondo transparente y limpia la ilustración base.

Uso: python3 recortar_dibujos.py ORIGINAL.jpg CARPETA_REPO
Coordenadas en la cuadrícula de 1000 x 1067 (igual que data.js).
"""
import json, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage

SRC, REPO = sys.argv[1], sys.argv[2]
S, OUT = 3.6, 1.8                      # px por unidad: original / salida
A = np.array(Image.open(SRC).convert('RGB')).astype(int)
base = A.copy()
tomado = np.zeros(A.shape[:2], bool)   # píxeles que ya pertenecen a otro recorte
sprites = {}
sys.path.insert(0, REPO)


def colores_fondo(reg, k=3, min_frac=0.12):
    borde = np.concatenate([reg[0], reg[-1], reg[:, 0], reg[:, -1]])
    q = (borde // 12) * 12
    vals, cnt = np.unique(q, axis=0, return_counts=True)
    orden = np.argsort(-cnt)
    res = []
    for i in orden[:k]:
        if cnt[i] / len(borde) >= min_frac or not res:
            m = (q == vals[i]).all(1)
            res.append(np.median(borde[m], axis=0))
    return res


def cortar(nombre, caja, tol=36, limpiar=True, espejo=None, fondos=None):
    x1, y1, x2, y2 = [int(round(v * S)) for v in caja]
    reg = base[y1:y2, x1:x2].copy()
    bgs = fondos or colores_fondo(reg)
    cerca = np.zeros(reg.shape[:2], bool)
    for bg in bgs:
        cerca |= np.sqrt(((reg - bg) ** 2).sum(-1)) < tol
    lab, _ = ndimage.label(cerca)
    borde = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) - {0}
    fondo = np.isin(lab, list(borde))
    fg = ~fondo
    alpha = Image.fromarray((fg * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.6))
    rgba = np.dstack([reg.astype(np.uint8), np.array(alpha)])
    w, h = round((x2 - x1) / S * OUT), round((y2 - y1) / S * OUT)
    Image.fromarray(rgba, 'RGBA').resize((w, h), Image.LANCZOS).save(f'{REPO}/assets/sprites/{nombre}.png', optimize=True)
    tomado[y1:y2, x1:x2] |= fg
    if limpiar:
        dil = ndimage.binary_dilation(fg, iterations=4)
        sub = base[y1:y2, x1:x2]
        if espejo is not None:
            mx1 = int(round((2 * espejo - caja[2]) * S))
            parche = A[y1:y2, mx1:mx1 + (x2 - x1)][:, ::-1]
            sub[dil] = parche[dil]
        else:
            # rellena cada píxel con el color de fondo más cercano
            _, (iy, ix) = ndimage.distance_transform_edt(~(fondo & ~dil), return_indices=True)
            sub[:] = sub[iy, ix]
    sprites[nombre] = dict(x=round(x1 / S, 2), y=round(y1 / S, 2), w=round((x2 - x1) / S, 2), h=round((y2 - y1) / S, 2))


def moda(caja, k=1):
    x1, y1, x2, y2 = [int(round(v * S)) for v in caja]
    reg = A[y1:y2:3, x1:x2:3].reshape(-1, 3)
    q = (reg // 10) * 10
    vals, cnt = np.unique(q, axis=0, return_counts=True)
    return [np.median(reg[(q == vals[i]).all(1)], axis=0) for i in np.argsort(-cnt)[:k]]

CREMA = moda([20, 860, 990, 1060])


def punto(x, y):
    return np.median(A[int(y * S) - 3:int(y * S) + 3, int(x * S) - 3:int(x * S) + 3].reshape(-1, 3), axis=0)


PLAZA = [punto(271.6, 445.6), punto(307.7, 356.7)]

# ---------------- recortes ----------------
# Burbujas del mural (primero, para que no queden dentro de otros recortes)
cortar('burbuja0', [268, 312, 348, 352], tol=16, fondos=PLAZA)
cortar('burbuja1', [440, 302, 519, 334], tol=16, fondos=PLAZA + moda([509, 290, 737, 463], 1))
cortar('burbuja2', [398, 481, 510, 498], tol=18, fondos=moda([266, 478, 494, 651], 1))

# Texto de créditos que se monta sobre las notas: se separa primero
cortar('credito', [15, 1047, 540, 1059], tol=60, fondos=CREMA + moda([15, 1000, 540, 1046], 4))

# Voces del mural (notas adhesivas)
cols = [[13, 176], [176, 340], [340, 504], [502, 666], [664, 828], [826, 991]]
filas = [[871, 931], [933, 981], [983, 1063]]
k = 0
for f in filas:
    for c in cols:
        cortar(f'nota{k}', [c[0], f[0], c[1], f[1]], fondos=CREMA); k += 1

# Personas
x1, y1, x2, y2 = 12, 716, 988, 809
w = (x2 - x1) / 18
for i in range(18):
    cortar(f'persona{i}', [x1 + i * w - 1.5, y1, x1 + (i + 1) * w + 1.5, y2], fondos=CREMA)

# Elementos pequeños
cortar('carro', [568.5, 504, 595.5, 521], tol=30, espejo=621.1)
cortar('bici', [648.5, 618.5, 677.5, 633], tol=30, espejo=621.1)
cortar('balon', [341.8, 541.6, 354, 554.2], tol=30)
cortar('pajaro', [61, 133, 77.5, 138.5], tol=35)
cortar('actor', [443, 537, 458, 560.6], tol=30)
cortar('oveja', [123.5, 252.5, 148, 270.5], tol=34)
cortar('arbol0', [27, 174, 47, 201], tol=34)
cortar('arbol1', [180, 226, 196.5, 251.5], tol=34)
cortar('arbol2', [232, 229, 249, 253], tol=34)
cortar('arbol3', [592.5, 546, 615, 576], tol=34)
cortar('arbol4', [626.5, 550, 646.5, 577.5], tol=34)
cortar('arbol5', [26, 508, 43, 532], tol=34)

# Lugares (edificios con su etiqueta)
import subprocess
datos = json.loads(subprocess.check_output(['node', '-e', f'global.window={{}};require("{REPO}/data.js");console.log(JSON.stringify(window.MAPA))']))
saltar = {'Montañas y río', 'Laguna', 'Cancha · Torneo de fútbol', 'Pista de motos y carros', 'Piscina', 'Parque infantil', 'Casas de nuestras familias'}
ajuste = {'Salón comunal': [333, 313, 432, 390], 'Mirador': [192, 216.5, 245, 284], 'Hospital': [508, 110, 616, 212], 'Psicología y salud mental': [626, 108, 732, 212], 'Universidad': [372, 104, 491, 196], 'Teatro': [404, 492, 490, 586], 'Museo': [404, 586, 490, 651], 'Escuela': [390, 196, 491, 282], 'Líderes sociales': [418, 358, 490, 424]}
zonas = {z['id']: (PLAZA if z['id'] == 'plaza' else moda(z['box'], 1)) for z in datos['zonas']}
for i, l in enumerate(datos['lugares']):
    if l['nombre'] in saltar:
        continue
    cortar(f'lugar{i}', ajuste.get(l['nombre'], l['box']), fondos=zonas[l['zona']], tol=18 if l['zona'] == 'plaza' else 22)
    sprites[f'lugar{i}']['nombre'] = l['nombre']

cortar('corazon', [665, 137, 684.5, 153.5], tol=35, limpiar=False)

# Balón: redibuja el círculo central debajo
d = Image.fromarray(base.astype(np.uint8))
tmp = d.copy(); dr = ImageDraw.Draw(tmp)
cx, cy, r = 266 * S + 258, 478 * S + 320, 62
dr.ellipse([cx - r, cy - r, cx + r, cy + r], outline=(255, 255, 255), width=6)
caja = (int(341 * S), int(541 * S), int(355 * S), int(555 * S)); d.paste(tmp.crop(caja), caja)

d.resize((2400, 2560), Image.LANCZOS).save(f'{REPO}/assets/mapa.jpg', quality=82, optimize=True, progressive=True)
d.resize((1200, 1280), Image.LANCZOS).save(f'{REPO}/assets/mapa-1200.jpg', quality=80, optimize=True, progressive=True)
d.save('/home/claude/work/base-full.png')

# ---------------- eje del río ----------------
rio = []
azul = np.array([124, 197, 232])
for yy in range(200, 650, 6):
    fila = A[int(yy * S), :int(260 * S)]
    m = np.sqrt(((fila - azul) ** 2).sum(-1)) < 45
    xs = np.where(m)[0]
    if len(xs) > 8:
        # toma el tramo continuo más largo
        cortes = np.split(xs, np.where(np.diff(xs) > 3)[0] + 1)
        t = max(cortes, key=len)
        if len(t) > 8:
            rio.append([round(t.mean() / S, 1), yy, round(len(t) / S, 1)])

with open(f'{REPO}/sprites-data.js', 'w') as f:
    f.write('window.SPRITES = ' + json.dumps(sprites, ensure_ascii=False, separators=(',', ':')) + ';\n')
    f.write('window.RIO = ' + json.dumps(rio, separators=(',', ':')) + ';\n')
print(len(sprites), 'recortes;', len(rio), 'puntos del río')
