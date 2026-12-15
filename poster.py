"""python3 poster.py day.json out.png  -> 1080x1350 poster"""
from lib import *
d=json.load(open(sys.argv[1],encoding='utf8')); p=d['poster']; check(p['kicker'],p['headline'],p.get('note',''))
if words(p['headline'])>=20: sys.exit('मुख्य संदेश 20 शब्द से कम रखें')
t,b,ink,ac,pn=PAL[d.get('palette','cream')]
H=f'''<meta charset=utf8><style>{fontcss()}*{{box-sizing:border-box;margin:0}}em{{font-style:normal}}
body{{width:1080px;height:1350px;font-family:Mukta,"Noto Color Emoji",sans-serif;color:{ink};background:linear-gradient(170deg,{t},{b});position:relative;overflow:hidden}}
.sun{{position:absolute;left:50%;top:560px;width:1500px;height:1500px;transform:translate(-50%,-50%);background:radial-gradient(closest-side,{pn}cc,{pn}00 70%)}}
header{{position:absolute;left:64px;right:64px;top:52px;display:flex;align-items:center;gap:28px}}
header img{{width:168px;height:168px;border-radius:50%;box-shadow:0 12px 30px #0003}}
.n b{{display:block;font-size:54px;line-height:1.15;font-weight:800}}.n span{{font-size:29px;font-weight:500;color:{ac}}}
.k{{position:absolute;left:64px;top:276px;font-size:34px;font-weight:700;color:#fff;background:{ac};padding:9px 30px 7px;border-radius:14px}}
.box{{position:absolute;left:64px;right:64px;top:368px;height:548px;display:flex;flex-direction:column;justify-content:center}}
.h{{font-weight:800;line-height:1.24;text-wrap:balance}}
.s{{font-size:36px;font-weight:500;line-height:1.42;margin-top:22px;text-wrap:pretty}}
footer{{position:absolute;left:0;right:0;bottom:0}}
.c{{margin:0 64px;background:{pn};border-radius:28px;display:flex;align-items:center;gap:34px;padding:24px 30px;box-shadow:0 14px 40px #0000001c}}
.c img{{width:214px;height:214px;flex:none}}.c .t{{flex:1}}.c small{{display:block;font-size:29px;font-weight:600;line-height:1.35}}
.ph{{font-size:74px;font-weight:800;line-height:1.08;color:{ac};letter-spacing:.5px}}.w{{font-size:40px;font-weight:700;line-height:1.25}}
.f{{margin-top:28px;background:{ink};color:#fff;text-align:center;font-size:31px;font-weight:600;line-height:1.4;padding:19px 70px 20px;text-wrap:balance}}
</style><body><div class=sun></div><header><img src="{uri(A+'/logo.png')}"><div class=n><b>रिहाई फाउंडेशन</b><span>पंजीकृत न्यास</span></div></header>
<div class=k>{html.escape(p['kicker'])}</div>
<div class=box><div class=h>{rich(p['headline'],ac)}</div>{f'<div class=s>{rich(p["note"],ac)}</div>' if p.get('note') else ''}</div>
<footer><div class=c><div class=t><small>कोर्ट केस में साथ और मार्गदर्शन</small><div class=ph>{PHONE}</div><div class=w>{SITE}</div></div><div style="text-align:center"><img src="{uri(A+'/qr-poster.png')}"></div></div>
<div class=f>{FOLLOW}</div></footer>'''
with sync_playwright() as pw:
    br=browser(pw); pg=br.new_page(viewport={'width':1080,'height':1350}); pg.set_content(H); pg.evaluate('document.fonts.ready'); pg.wait_for_timeout(300)
    z=fit(pg,'.h',400 if p.get('note') else 540,112,56); pg.screenshot(path=sys.argv[2]); br.close()
print('पोस्टर बना:',sys.argv[2],'अक्षर',z,'px')
