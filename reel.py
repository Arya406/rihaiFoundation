"""python3 reel.py day.json out.mp4  -> 1080x1920 silent-character reel with music"""
from lib import *
import cv2, numpy as np, subprocess, tempfile
d=json.load(open(sys.argv[1],encoding='utf8')); r=d['reel']; L=r['lines']; check(r.get('kicker',''),*L)
if not 4<=len(L)<=5: sys.exit('रील में 4 या 5 लाइनें रखें')
W,HT,FPS=1080,1920,30; STEP=2.8; T0=.6; END=4.4; TOTAL=T0+STEP*len(L)+END; N=round(TOTAL*FPS)
t,b,ink,ac,pn=PAL[d.get('palette','cream')]
tmp=tempfile.mkdtemp(); css=fontcss()+'*{box-sizing:border-box;margin:0}em{font-style:normal}body{width:1080px;height:1920px;font-family:Mukta,"Noto Color Emoji",sans-serif;position:relative;overflow:hidden}'
with sync_playwright() as pw:
    br=browser(pw); pg=br.new_page(viewport={'width':W,'height':HT})
    def shot(h,name,fitsel=None):
        pg.set_content(f'<meta charset=utf8><style>{css}</style><body>{h}'); pg.evaluate('document.fonts.ready'); pg.wait_for_timeout(150)
        if fitsel: fit(pg,*fitsel)
        f=f'{tmp}/{name}.png'; pg.screenshot(path=f,omit_background=True); return cv2.imread(f,-1)
    bg=shot(f'<div style="position:absolute;inset:0;background:linear-gradient(175deg,{t},{b})"></div><div style="position:absolute;left:-210px;top:520px;width:1500px;height:1500px;background:radial-gradient(closest-side,{pn},{pn}00)"></div>','bg')[...,:3]
    top=shot(f'<div style="position:absolute;left:64px;top:215px;display:flex;align-items:center;gap:22px;color:{ink}"><img src="{uri(A+"/logo.png")}" style="width:118px;height:118px;border-radius:50%"><div><b style="font-size:42px;font-weight:800;line-height:1.1;display:block">रिहाई फाउंडेशन</b><span style="font-size:27px;font-weight:600;color:{ac}">{html.escape(r.get("kicker",""))}</span></div></div><div style="position:absolute;right:64px;top:246px;font-size:29px;font-weight:600;line-height:1.3;color:{ink};background:{pn};border:2px solid {ac};border-radius:12px;padding:8px 18px 6px">AI से बना किरदार</div>','top')
    lines=[shot(f'<div class=l style="position:absolute;left:64px;width:952px;top:366px;min-height:0;font-weight:800;line-height:1.24;color:{ink};text-wrap:balance">{rich(x,ac)}</div>',f'l{i}',('.l',300,100,58)) for i,x in enumerate(L)]
    end=shot(f'''<div style="position:absolute;inset:0;background:linear-gradient(175deg,{t},{b});text-align:center;color:{ink};padding:270px 80px 0">
<img src="{uri(A+'/logo.png')}" style="width:330px;height:330px;border-radius:50%;box-shadow:0 18px 44px #0004"><div style="font-size:76px;font-weight:800;line-height:1.2;margin-top:26px">रिहाई फाउंडेशन</div>
<div style="font-size:72px;font-weight:800;color:{ac};line-height:1.2">{PHONE}</div><div style="font-size:42px;font-weight:700">{SITE}</div>
<img src="{uri(A+'/qr-reel.png')}" style="width:360px;height:360px;border-radius:26px;margin-top:30px"><div style="font-size:41px;font-weight:700;line-height:1.4;margin-top:26px;text-wrap:balance">{FOLLOW}</div></div>''','end')[...,:3]
    br.close()
def pre(im): a=im[...,3:].astype(np.float32)/255; return im[...,:3],a
def over(dst,rgb,a,k=1.0,dy=0,box=None):
    """Blend only inside the layer's own box."""
    x0,y0,x1,y1=box; Y0=y0+dy
    s=rgb[y0:y1,x0:x1]; al=a[y0:y1,x0:x1]*k; R=dst[Y0:Y0+(y1-y0),x0:x1]
    R[:]=cv2.add(cv2.multiply(s.astype(np.float32),cv2.merge([al]*3)),cv2.multiply(R.astype(np.float32),cv2.merge([1-al]*3))).round().astype(np.uint8)
def bbox(a): ys,xs=np.where(a[...,0]>0); return xs.min(),ys.min(),xs.max()+1,ys.max()+1
TOP=pre(top); TB=bbox(TOP[1]); LN=[(lambda q:(*q,bbox(q[1])))(pre(x)) for x in lines]
base=bg.copy(); over(base,*TOP,box=TB)
# --- character: scaled once, then moved very slightly (breathing, sway, blink)
ck=int(d.get('character',1)); C=cv2.imread(f'{A}/character-{ck}.png',-1)
EYES={1:[(607,630),(743,629)],2:[(604,687),(745,686)],3:[(598,601),(739,601)]}[ck]; HEADTOP={1:385,2:420,3:348}[ck]
def blink(img,c):
    """Pull the upper-lid skin down over the eye by fraction c."""
    o=img.copy()
    for ex,ey in EYES:
        hw,up,lo=50,15,14; x0,x1,y0,y1=ex-hw,ex+hw,ey-44,ey+26
        xx,yy=np.meshgrid(np.arange(x0,x1,dtype=np.float32),np.arange(y0,y1,dtype=np.float32))
        q=np.clip(1-((xx-ex)/hw)**2,0,1); lid=ey-up*q; low=ey+lo*q; brow=ey-30.0; e=lid+c*(low-lid)
        src=np.where(yy<=brow,yy,np.where(yy<=e,brow+(yy-brow)*(lid-brow)/np.maximum(e-brow,1),yy))
        o[y0:y1,x0:x1]=cv2.remap(img,xx,src.astype(np.float32),cv2.INTER_LINEAR)
    return o
S=.60; FR={c:cv2.resize(blink(C,c) if c else C,None,fx=S,fy=S,interpolation=cv2.INTER_AREA) for c in (0,.5,1)}
FR={k:np.dstack([cv2.multiply(v[...,:3],cv2.merge([v[...,3]]*3),scale=1/255),v[...,3]]) for k,v in FR.items()}
ch,cw=FR[0].shape[:2]; headpx=HEADTOP*S; Y_HEAD=HT-(ch-headpx)  # feet edge sits on the frame bottom
BL=[2.1,5.2,8.9,12.3,15.6]
def frame_char(dst,t):
    c=0
    for q in BL:
        u=t-q
        if 0<=u<.2: c=1 if .06<=u<.14 else .5
    br_=np.sin(2*np.pi*t/4.2); z=.985+.045*t/TOTAL+.0035*br_; sx=5*np.sin(2*np.pi*t/9.5); rot=.22*np.sin(2*np.pi*t/9.5+.5)
    M=cv2.getRotationMatrix2D((cw/2,ch),rot,z); M[0,2]+=(W-cw)/2+sx; M[1,2]+=HT-ch+3-1.6*br_+2
    w=cv2.warpAffine(FR[c],M,(W,HT),flags=cv2.INTER_LINEAR)[560:]
    R=dst[560:]; inv=cv2.merge([255-w[...,3]]*3); R[:]=cv2.add(w[...,:3],cv2.multiply(R,inv,scale=1/255))
def ease(x): x=min(max(x,0),1); return 1-(1-x)**3
out=sys.argv[2]; mus=f"{A}/{d.get('music','music-1-ummeed')}.mp3"
ff=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s',f'{W}x{HT}','-r',str(FPS),'-i','-','-i',mus,'-t',f'{TOTAL:.3f}','-af',f'afade=t=out:st={TOTAL-1.8:.2f}:d=1.8,loudnorm=I=-15:TP=-1.5:LRA=9','-c:v','libx264','-preset','medium','-crf','21','-maxrate','1500k','-bufsize','3000k','-pix_fmt','yuv420p','-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709','-c:a','aac','-b:a','128k','-ar','44100','-movflags','+faststart',out],stdin=subprocess.PIPE)
TE=T0+STEP*len(L)
for n in range(N):
    t=n/FPS
    if t>=TE+.5: f=end
    else:
        f=base.copy(); frame_char(f,t)
        i=int((t-T0)//STEP)
        if 0<=i<len(L):
            u=t-T0-i*STEP; k=ease(u/.45)*(1-ease((u-STEP+.25)/.25))
            if k>.01: over(f,LN[i][0],LN[i][1],k,int(round(26*(1-ease(u/.45)))),LN[i][2])
        if t>TE: f=cv2.addWeighted(end,ease((t-TE)/.5),f,1-ease((t-TE)/.5),0)
    ff.stdin.write(f.tobytes())
ff.stdin.close(); assert ff.wait()==0
print('रील बनी:',out,f'{TOTAL:.1f} सेकंड',os.path.getsize(out)//1024,'KB')
