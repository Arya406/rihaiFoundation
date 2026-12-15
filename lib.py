"""Shared helpers for the daily poster and reel."""
import base64, json, os, re, sys, html
from playwright.sync_api import sync_playwright
HERE=os.path.dirname(os.path.abspath(__file__)); A=os.path.join(HERE,'assets')
FOLLOW='अपने ज़िले की नई अपडेट और हमारी संस्था की नई गतिविधियों के लिए हमें फ़ॉलो करें 🙏'
PHONE='7906996070'; SITE='rihaifoundation.com'
# mild palettes: bg top, bg bottom, ink, accent, soft panel
PAL={'cream':('#FBF4EA','#F1DFCB','#2B1A15','#9F4D3B','#FFFFFF'),
'sage':('#F4F6EC','#D9E3CE','#20281C','#4C6B45','#FFFFFF'),
'sky':('#F1F6F8','#D0DFE6','#17242B','#33637A','#FFFFFF'),
'rose':('#FBF1EF','#EBD3CE','#2E1719','#8F3D4A','#FFFFFF'),
'sand':('#FAF6EC','#E8DBBE','#2A2213','#83601F','#FFFFFF')}
DAYPAL=['sand','sage','sky','cream','rose','sage','cream']  # Mon..Sun
BANNED=['मुफ़्त','मुफ्त','निःशुल्क','नि:शुल्क','निशुल्क','आर्थिक सहायता','फ़ीस','फीस','शुल्क','गारंटी','free','pro bono']+[w for w in os.environ.get('EXTRA_BANNED','').split(',') if w]
def check(*texts):
    bad=[(w,t) for t in texts for w in BANNED if re.search(re.escape(w),t or '',re.I)]
    if bad: sys.exit('नियम टूटा: '+'; '.join(f'"{w}" मिला: {t[:60]}' for w,t in bad))
def words(t): return len([w for w in re.split(r'\s+',re.sub(r'[*।?!,—-]',' ',t).strip()) if w])
def uri(p):
    m={'png':'image/png','jpg':'image/jpeg','woff2':'font/woff2'}[p.rsplit('.',1)[1]]
    return f'data:{m};base64,'+base64.b64encode(open(p,'rb').read()).decode()
def fontcss():
    o=''
    for w in (400,500,600,700,800):
        for s,r in(('devanagari','U+0900-097F,U+1CD0-1CF9,U+200C-200D,U+20A8,U+20B9,U+25CC,U+A830-A839,U+A8E0-A8FF'),('latin','U+0000-00FF,U+2000-200B,U+2010-206F')):
            o+=f"@font-face{{font-family:Mukta;font-weight:{w};src:url({uri(os.path.join(HERE,'fonts',f'mukta-{s}-{w}-normal.woff2'))}) format('woff2');unicode-range:{r}}}"
    return o
def rich(t,accent):  # *word* = highlighted, | = line break
    t=html.escape(t).replace('|','<br>'); return re.sub(r'\*(.+?)\*',rf'<em style="color:{accent}">\1</em>',t)
def browser(p):
    for c in ('/usr/bin/google-chrome','/usr/bin/chromium',None):
        if c is None or os.path.exists(c): return p.chromium.launch(executable_path=c,args=['--no-sandbox'])
def fit(pg,sel,maxh,maxpx,minpx):
    """Largest font size at which the text fits its box; fails loudly if none does."""
    ok=pg.evaluate("""([s,h,a,b])=>{const e=document.querySelector(s);for(let z=a;z>=b;z-=2){e.style.fontSize=z+'px';if(e.scrollHeight<=h&&e.scrollWidth<=e.clientWidth+1)return z}return 0}""",[sel,maxh,maxpx,minpx])
    if not ok: sys.exit('संदेश बहुत लंबा है, छोटा करें: '+sel)
    return ok
