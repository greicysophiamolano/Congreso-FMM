import json, numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage
S=3.6; OUT=1.8  # px por unidad de preview: original / salida
src=Image.open('img-000.jpg').convert('RGB'); A=np.array(src).astype(int)
base=A.copy()
sprites={}
def cut(name, box, tol=38, inpaint=True, mirror=None):
    x1,y1,x2,y2=[int(round(v*S)) for v in box]
    reg=A[y1:y2,x1:x2]
    border=np.concatenate([reg[0],reg[-1],reg[:,0],reg[:,-1]])
    bg=np.median(border,axis=0)
    near=np.sqrt(((reg-bg)**2).sum(-1))<tol
    lab,n=ndimage.label(near)
    edge=set(np.unique(np.concatenate([lab[0],lab[-1],lab[:,0],lab[:,-1]])))-{0}
    bgmask=np.isin(lab,list(edge))
    fg=~bgmask
    fg=ndimage.binary_closing(fg,iterations=1)
    alpha=(fg*255).astype(np.uint8)
    alpha=np.array(Image.fromarray(alpha).filter(__import__('PIL.ImageFilter',fromlist=['x']).GaussianBlur(0.6)))
    rgba=np.dstack([reg.astype(np.uint8),alpha])
    im=Image.fromarray(rgba,'RGBA')
    w=round((x2-x1)/S*OUT); h=round((y2-y1)/S*OUT)
    im.resize((w,h),Image.LANCZOS).save(f'/home/claude/congreso-fmm/assets/sprites/{name}.png',optimize=True)
    if inpaint:
        dil=ndimage.binary_dilation(fg,iterations=4)
        sub=base[y1:y2,x1:x2]
        if mirror is not None:
            mx1=int(round((2*mirror-box[2])*S)); patch=A[y1:y2,mx1:mx1+(x2-x1)][:, ::-1]
            sub[dil]=patch[dil]
        else: sub[dil]=bg.astype(int)
    sprites[name]=dict(x=x1/S,y=y1/S,w=(x2-x1)/S,h=(y2-y1)/S)
    return bg

# Personas
x1,y1,x2,y2=12,722,988,809; n=18; w=(x2-x1)/n
for i in range(n): cut(f'persona{i}',[x1+i*w-1.5,y1,x1+(i+1)*w+1.5,y2])
# Pista
cut('carro',[568.5,504,595.5,521],tol=30,mirror=621.1)
cut('bici',[648.5,618.5,677.5,633],tol=30,mirror=621.1)
# Balón (y redibujar el círculo central)
bgc=cut('balon',[341.8,541.6,354,554.2],tol=30)
d=Image.fromarray(base.astype(np.uint8)); dr=ImageDraw.Draw(d)
cx,cy,r=(266*S+258),(478*S+320),62
# recortar el redibujo al área del balón
patch=d.crop((int(341*S),int(541*S),int(355*S),int(555*S)))
tmp=Image.new('RGB',d.size); tmp.paste(d); dr2=ImageDraw.Draw(tmp)
dr2.ellipse([cx-r,cy-r,cx+r,cy+r],outline=(255,255,255),width=6)
box=(int(341*S),int(541*S),int(355*S),int(555*S)); d.paste(tmp.crop(box),box)
base=np.array(d).astype(int)
# Naturaleza
cut('pajaro',[61,133,77.5,138.5],tol=35)
# Teatro: actor
cut('actor',[443,537,458,560.6],tol=30)
# Corazón (solo crece: no hace falta borrar el original)
cut('corazon',[665,137,684.5,153.5],tol=35,inpaint=False)

Image.fromarray(base.astype(np.uint8)).save('base-full.png')
b=Image.fromarray(base.astype(np.uint8))
b.resize((2400,2560),Image.LANCZOS).save('/home/claude/congreso-fmm/assets/mapa.jpg',quality=82,optimize=True,progressive=True)
b.resize((1200,1280),Image.LANCZOS).save('/home/claude/congreso-fmm/assets/mapa-1200.jpg',quality=80,optimize=True,progressive=True)
json.dump({k:{kk:round(vv,2) for kk,vv in v.items()} for k,v in sprites.items()},open('sprites.json','w'))
print(len(sprites))
