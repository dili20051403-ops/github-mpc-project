import numpy as np
from PIL import Image, ImageFilter
im=np.asarray(Image.open('ch.png').convert('RGB')).astype(float)
R,G,B=im[...,0],im[...,1],im[...,2]
m=np.minimum(R,B)-G
a=np.clip(1-(m-25)/170,0,1)
A=a[...,None]; bgc=np.array([255.,0,255.])
c=np.where(A>.03,(im-(1-A)*bgc)/np.maximum(A,.03),0).clip(0,255)
ex=np.clip(np.minimum(c[...,0],c[...,2])-c[...,1]-12,0,None); c[...,0]-=ex; c[...,2]-=ex
out=np.dstack([c,a*255]).clip(0,255).astype('uint8')
cols=(a>.5).sum(0)>0; xs=[];s=None
for x,v in enumerate(cols):
    if v and s is None:s=x
    if not v and s is not None:
        if x-s>40:xs.append((s,x))
        s=None
if s is not None: xs.append((s,len(cols)))
print(xs)
for i,(x0,x1) in enumerate(xs):
    sub=out[:,max(0,x0-4):x1+4]; ys=np.where((sub[...,3]>128).any(1))[0]; sub=sub[max(0,ys[0]-4):ys[-1]+5]
    p=Image.fromarray(sub); p=p.resize((p.width*5//2,p.height*5//2),Image.LANCZOS)
    al=p.getchannel('A'); q=p.convert('RGB').filter(ImageFilter.UnsharpMask(2,90,2)); q.putalpha(al); q.save(f'c{i}.png'); print(i,sub.shape,q.size)
b=Image.open('bg.png').convert('RGB'); b.resize((2560,1440),Image.LANCZOS).filter(ImageFilter.UnsharpMask(2,80,2)).save('bg2.png')
