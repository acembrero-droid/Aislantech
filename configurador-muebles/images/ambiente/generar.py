import numpy as np, os
from PIL import Image
out=os.path.dirname(os.path.abspath(__file__)); os.makedirs(out,exist_ok=True)
rng=np.random.default_rng(7)
def ruido(h,w,fy,fx,seed):              # ruido de valor periódico, fy×fx celdas
    r=np.random.default_rng(seed); g=r.random((fy,fx)).astype(np.float32)
    y=np.arange(h)/h*fy; x=np.arange(w)/w*fx; yi=y.astype(int); xi=x.astype(int); a=(y-yi); b=(x-xi); a=a*a*(3-2*a); b=b*b*(3-2*b)
    A=a[:,None]; B=b[None,:]; g0=g[yi%fy]; g1=g[(yi+1)%fy]
    return ((g0[:,xi%fx]*(1-B)+g0[:,(xi+1)%fx]*B)*(1-A)+(g1[:,xi%fx]*(1-B)+g1[:,(xi+1)%fx]*B)*A).astype(np.float32)
def madera(h,w,seed,anillos=9,ond=1.6):  # veta vertical, repetible
    x=np.arange(w,dtype=np.float32)[None,:]/w
    warp=(ruido(h,w,2,3,seed)-.5)*ond+(ruido(h,w,5,7,seed+1)-.5)*.45+(ruido(h,w,14,20,seed+2)-.5)*.08
    fase=(x*anillos+warp*2.2); f=fase-np.floor(fase); anillo=np.where(f<.78,(f/.78)**1.8,1-(f-.78)/.22)       # madera temprana suave, tardía brusca
    fibra=ruido(h,w,14,w//5,seed+3)*.6+ruido(h,w,40,w//2,seed+4)*.4
    poro=ruido(h,w,46,w//3,seed+5); poro=np.clip((poro-.80)/.2,0,1)*(.35+.65*anillo)
    manchas=ruido(h,w,3,4,seed+6)
    return np.clip(.62-.26*anillo-.20*(fibra-.5)-.38*poro+.16*(manchas-.5),0,1)
def g(a,n,q=88): Image.fromarray((np.clip(a,0,1)*255).astype(np.uint8)).save(f'{out}/{n}',quality=q,optimize=True,progressive=True)
def mel(seed):
    h,w=2048,1024; x=np.arange(w,dtype=np.float32)[None,:]/w
    d=(ruido(h,w,1,2,seed)-.5)*.10+(ruido(h,w,2,5,seed+1)-.5)*.035+(ruido(h,w,9,24,seed+2)-.5)*.006       # deriva muy suave
    f=(x+d)%1; esp=np.random.default_rng(seed+3); n=74; an=np.sort(esp.random(n)); im=np.zeros((h,w),np.float32)
    for c in an:
        a=esp.random()**2*.9+.12; b=.0016+esp.random()**2*.010; q=((f-c+.5)%1)-.5; im-=a*np.where(q<0,np.exp(q/b*.5),np.exp(-q/b*2.2))*(.55+.9*ruido(h,w,3,2,int(c*1e6)))
    fib=ruido(h,w,10,w//3,seed+5)*.5+ruido(h,w,26,w//2,seed+6)*.5; por=np.clip((ruido(h,w,54,w//3,seed+7)-.80)/.2,0,1)
    return im*.75+(fib-.5)*1.25-por*.7+(ruido(h,w,2,6,seed+8)-.5)*.9
v=mel(500); v=(v-v.mean())/v.std()*.115+.5; g(v,'veta.jpg',86)
# parquet de lamas: 2,4 × 2,4 m; lamas de 18 cm × ~1,2 m, a lo largo en vertical
N=2048; n=13; suelo=np.zeros((N,N,3),np.float32); junta=np.ones((N,N),np.float32); big=[madera(2048,512,100+i*10,anillos=4,ond=1.2) for i in range(5)]
bx=np.linspace(0,N,n+1).astype(int); claro=np.array([.80,.655,.485]); osc=np.array([.47,.33,.205])
for i in range(n):
    off=int(rng.random()*N); L=N//2
    for k in range(2):
        t=big[rng.integers(5)]; w=bx[i+1]-bx[i]; x0=rng.integers(0,512-w); y0=rng.integers(0,2048-L); p=t[y0:y0+L,x0:x0+w]
        if rng.random()<.5: p=p[:,::-1]
        tono=.90+.2*rng.random(); cal=(rng.random()-.5)*.05
        q=np.clip((p-.12)/.62,0,1)[...,None]; c=(osc+(claro-osc)*q)*tono*np.array([1+cal,1,1-cal])
        ys=(np.arange(L)+off+k*L)%N; suelo[ys,bx[i]:bx[i+1]]=c
        junta[ys[0:2],bx[i]:bx[i+1]]=.45
    junta[:,bx[i]:bx[i]+2]=.45
suelo*=junta[...,None]; g(suelo,'suelo-madera.jpg',84)
def normal(h,f,n):
    dx=(np.roll(h,-1,1)-np.roll(h,1,1))*f; dy=(np.roll(h,-1,0)-np.roll(h,1,0))*f; z=np.ones_like(h); l=np.sqrt(dx*dx+dy*dy+1); g(np.stack([-dx/l*.5+.5,dy/l*.5+.5,z/l*.5+.5],-1),n,90)
normal(junta*1.0+suelo.mean(-1)*.25,1.1,'suelo-madera-normal.jpg')
# microcemento
c=sum((ruido(1024,1024,f,f,300+f)-.5)*a for f,a in((3,.10),(7,.07),(17,.05),(60,.03),(250,.03)))+.62; g(np.stack([c*1.0,c*.985,c*.955],-1),'suelo-cemento.jpg',82)
# tejido (alfombra, cojines): trama
y,x=np.mgrid[0:1024,0:1024]; tr=(np.sin(x*2*np.pi/8)*np.sin(y*2*np.pi/8+np.pi*((x//8)%2)))*.5+.5; t=.63+.12*(tr-.5)+(ruido(1024,1024,256,40,41)-.5)*.07+(ruido(1024,1024,40,256,42)-.5)*.07+(ruido(1024,1024,5,5,43)-.5)*.03; g(t,'tejido.jpg',80)
normal(tr*.6+ruido(1024,1024,256,256,44)*.5,1.2,'tejido-normal.jpg')
# lámina del cuadro: composición abstracta propia
H,W=1200,900; im=np.ones((H,W,3))*np.array([.93,.90,.84]); Y,X=np.mgrid[0:H,0:W]; no=(ruido(H,W,40,30,60)-.5)*8
for cx,cy,rx,ry,co in((430,360,210,210,(.80,.47,.30)),(520,760,300,190,(.30,.37,.33)),(300,840,190,250,(.86,.73,.55))):
    m=((X-cx+no)/rx)**2+((Y-cy+no)/ry)**2<1; im[m]=im[m]*.12+np.array(co)*.88
im+=((ruido(H,W,300,225,61)-.5)*.05)[...,None]; g(im,'lamina.jpg',86)
