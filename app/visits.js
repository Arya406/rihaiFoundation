(function(){
'use strict';
const msg={ready:'मैं मिलने के लिए तैयार हूँ',wait:'कृपया थोड़ी देर रुकें',later:'बाद में मिलें',coming:'मैं रास्ते में हूँ',outside:'मैं बाहर पहुँच गया हूँ',delay:'पहुँचने में देरी होगी'};
function node(tag,parent,text,cl){
  const n=document.createElement(tag);if(cl)n.className=cl;if(text)n.textContent=text;
  parent.appendChild(n);return n;
}
function btn(parent,text,run){
  const b=node('button',parent,text,'btn ghost');b.type='button';
  b.onclick=async()=>{b.disabled=true;try{await run()}finally{b.disabled=false}};return b;
}
function link(parent,p,dir){
  const a=node('a',parent,dir?'Google Maps में रास्ता देखें':'Google Maps में जगह देखें','btn sec');
  a.href='https://www.google.com/maps/'+(dir?'dir/?api=1&destination=':'search/?api=1&query=')+encodeURIComponent(p.lat+','+p.lng);
  a.target='_blank';a.rel='noopener noreferrer';
}
function gps(ready,fail){
  if(!navigator.geolocation)return fail();
  navigator.geolocation.getCurrentPosition(p=>ready({lat:p.coords.latitude,lng:p.coords.longitude}),fail,{timeout:15000,maximumAge:0,enableHighAccuracy:true});
}
function tiles(el,center,choose){
  let z=center?16:5,point=center||{lat:23.7,lng:80.4};
  el.textContent='';
  const box=node('div',el,'','rv-map'), controls=node('div',el,'','rv-buttons');
  const credit=node('a',el,'© OpenStreetMap contributors');
  credit.href='https://www.openstreetmap.org/copyright';credit.target='_blank';credit.rel='noopener';
  const hint=node('small',el,'नक्शे पर जगह दबाएँ। बीच का निशान आपकी पिन है।');
  function draw(){
    const w=box.clientWidth,h=box.clientHeight,n=2**z,scale=n*256;
    const x=(point.lng+180)/360*scale,y=(1-Math.asinh(Math.tan(point.lat*Math.PI/180))/Math.PI)/2*scale;
    box.textContent='';
    for(let i=Math.floor((x-w/2)/256);i<=Math.floor((x+w/2)/256);i++)
      for(let j=Math.floor((y-h/2)/256);j<=Math.floor((y+h/2)/256);j++){
        if(j<0||j>=n)continue;
        const img=node('img',box);img.alt='';img.draggable=false;
        img.style.left=(i*256-x+w/2)+'px';img.style.top=(j*256-y+h/2)+'px';
        img.onerror=()=>{hint.textContent='नक्शा लोड नहीं हुआ। GPS या निर्देशांक इस्तेमाल करें।'};
        img.src='https://tile.openstreetmap.org/'+z+'/'+((i+n)%n)+'/'+j+'.png';
      }
    if(!choose)return;
    box.onclick=e=>{
      const r=box.getBoundingClientRect();
      point={lat:Math.max(-85,Math.min(85,Math.atan(Math.sinh(Math.PI*(1-2*(y+e.clientY-r.top-h/2)/scale)))*180/Math.PI)),lng:((x+e.clientX-r.left-w/2)/scale*360+360)%360-180};
      draw();
    };
  }
  btn(controls,'−',()=>{z=Math.max(3,z-1);draw()});
  btn(controls,'+',()=>{z=Math.min(19,z+1);draw()});
  if(!choose)hint.textContent='बीच का निशान सेवा साथी की अंतिम साझा जगह है।';
  if(choose)btn(controls,'यह पिन चुनें',()=>{if(z<15){hint.textContent='सही घर चुनने के लिए + से नक्शा और बड़ा करें।';return}choose(point);el.textContent=''});
  draw();
}
function picker(el){
  const root=node('div',el,'','rv');
  node('b',root,'मुलाकात की जगह · वैकल्पिक');
  node('p',root,'घर या मिलने की जगह चुनें। नक्शा खोलने पर उस क्षेत्र की जानकारी OpenStreetMap को जाती है।');
  let selection=0;
  const buttons=node('div',root,'','rv-buttons'),map=node('div',root);
  const inp=node('input',root);inp.placeholder='अक्षांश, देशांतर या Maps का ?q= लिंक';inp.autocomplete='off';inp.setAttribute('aria-label',inp.placeholder);
  const state=node('div',root);state.setAttribute('role','status');
  const label=node('label',root,'','chk'),check=node('input',label);check.type='checkbox';
  node('span',label,'मेरी सहमति है कि टीम दूरी मिलाए और नियुक्त सेवा साथी को विजिट के लिए यह जगह दिखे। पिन अधिकतम 48 घंटे रहेगा।');
  function parse(){
    const m=inp.value.trim().replace(/%2C/ig,',').match(/(?:^|[?&](?:q|query|destination)=)(-?\d+(?:\.\d+)?),\s*(-?\d+(?:\.\d+)?)(?:$|&)/);
    return m&&Math.abs(+m[1])<=85&&Math.abs(+m[2])<=180?{lat:+m[1],lng:+m[2]}:null;
  }
  function choose(p){selection++;inp.value=p.lat.toFixed(6)+', '+p.lng.toFixed(6);check.checked=false;state.textContent='पिन चुनी गई। भेजने से पहले जगह और सहमति की जाँच करें।'}
  inp.oninput=()=>{selection++;check.checked=false;state.textContent=''};
  btn(buttons,'मेरी GPS लोकेशन',()=>{
    const seq=++selection;
    state.textContent='GPS की प्रतीक्षा है…';
    gps(p=>{if(seq===selection&&root.isConnected){map.textContent='';choose(p)}},
      ()=>{if(seq===selection)state.textContent='GPS नहीं मिला। नक्शे पर जगह चुनें या निर्देशांक डालें।'});
  });
  btn(buttons,'नक्शे पर पिन',()=>{selection++;state.textContent='';tiles(map,parse(),choose)});
  btn(buttons,'हटाएँ',()=>{inp.value='';inp.oninput();map.textContent=''});
  return function(){
    if(!inp.value.trim()&&!check.checked)return null;
    if(!parse()||!check.checked){
      state.textContent='सही निर्देशांक और सहमति दें या हटाएँ दबाएँ। छोटे Maps लिंक की जगह निर्देशांक डालें।';
      state.scrollIntoView({block:'center'});return false;
    }
    return parse();
  };
}
/* In the Android and iPhone app (mobile/native.js) a native service reports the position,
   also with the screen off. In a browser it is only reported while the page is open. */
const bg=window.RFNative||null;
function watchStart(update,fail){
  if(bg)return bg.watch(update,fail).catch(()=>{fail();return null});
  return Promise.resolve(navigator.geolocation.watchPosition(update,fail,{enableHighAccuracy:true,maximumAge:0,timeout:30000}));
}
function unwatch(id){if(bg)bg.unwatch(id);else navigator.geolocation.clearWatch(id)}
function setup(call,session){
  let dispose=()=>{};
  function stop(){dispose();dispose=()=>{}}
  let checkedToken='';
  async function send(action,caseId,obj,token){
    const t=token||session.token;
    if(!t)return {ok:false,error:'auth'};
    if(checkedToken!==t&&action!=='vStop'){
      const r=await request('vReady','',{},t);
      if(!r.ok||r.version!=='rf-visits-2')return {ok:false,error:'setup'};
      checkedToken=t;
    }
    if(action!=='vStop'&&t!==session.token)return {ok:false,error:'auth'};
    return request(action,caseId,obj,t);
  }
  function request(action,caseId,obj,token){
    const op=call(Object.assign({action,caseId,token:token||session.token},obj)).then(r=>r||{ok:false}).catch(()=>({ok:false}));
    return new Promise(resolve=>{
      const timeout=setTimeout(()=>resolve({ok:false,error:'timeout'}),18000);
      op.then(r=>{clearTimeout(timeout);resolve(r)});
    });
  }
  function offer(el){
    const box=node('div',el,'','rv'),txt=node('p',box,'अपने जिले में दूरी के अनुसार सुझाव के लिए एक बार GPS दें। यह जगह एक घंटे तक रहेगी।');
    const bar=node('div',box,'','rv-buttons'),tk=session.token;let request=0;
    async function act(a,p){
      if(!box.isConnected||tk!==session.token)return;
      const r=await send(a,'',p,tk);
      txt.textContent=!r.ok?'उपलब्धता की पुष्टि नहीं हुई। दोबारा कोशिश करें।':r.available?'दूरी मिलान चालू है। समाप्ति '+new Date(r.until).toLocaleTimeString('hi-IN'):'दूरी मिलान बंद है।';
    }
    btn(bar,'1 घंटे के लिए GPS दें',()=>{
      const id=++request;
      gps(point=>{if(request===id&&!document.hidden)act('vOffer',{point,consent:true})},
        ()=>{if(request===id)txt.textContent='GPS अनुमति नहीं मिली।'});
    });
    btn(bar,'लोकेशन हटाएँ',()=>{request++;return act('vOff')});
    act('vAvailability');
  }
  function panel(el,id,family){
    stop();
    const tk=session.token,box=node('div',el,'','rv'),top=node('h2',box,'विजिट · '+id),notice=node('p',box),body=node('div',box);
    notice.setAttribute('role','status');
    let live='',generation=0,expires=null,stage='',alive=true,watch=null,timer=null,last=0,serial=0,rev='',running=false,shown='',idle=0,pointAt=0,liveMap=false,inFlight=false;
    const valid=()=>alive&&tk===session.token&&el.isConnected;
    function halt(signal){
      generation++;
      if(watch!==null)unwatch(watch);
      watch=null;running=false;last=0;
      if(signal&&rev&&live)send('vStop',id,{rev,live},tk);live='';
    }
    function hide(ev){
      if(!document.hidden&&(!ev||ev.type!=='pagehide'))return;
      if(bg&&running)return; /* the phone app keeps a started visit going in the background */
      if(running)halt(true);body.textContent='';shown='';serial++;notice.textContent='विजिट दोबारा खोलें।';
    }
    function visible(){if(document.hidden)hide();else if(valid()){inFlight=false;shown='';load('vRead')}}
    document.addEventListener('visibilitychange',visible);
    window.addEventListener('pagehide',hide);window.addEventListener('pageshow',visible);
    dispose=()=>{alive=false;clearTimeout(expires);clearInterval(timer);window.removeEventListener('pageshow',visible);document.removeEventListener('visibilitychange',visible);window.removeEventListener('pagehide',hide);halt(running);body.textContent=''};
    async function load(a,obj,poll){
      if(!valid()||document.hidden)return;
      if(poll&&inFlight)return;
      inFlight=true;
      const ticket=++serial;
      const r=await send(a,id,Object.assign({rev},obj),tk);
      if(!valid()||ticket!==serial)return;
      inFlight=false;
      if(!r.ok){
        notice.textContent=({setup:'लोकेशन सेवा से पुष्टि नहीं हुई। कृपया बाद में फिर प्रयास करें।',wrong:'कोड गलत है।',locked:'दस मिनट बाद नया कोड लें।',expired:'जगह या कोड की अवधि पूरी हुई।',closed:'मामला बंद है।',reassigned:'विजिट का आवंटन बदल गया है।'})[r.error]||'विजिट की पुष्टि नहीं हुई। दोबारा कोशिश करें।';
        if(a==='vRead'||['closed','reassigned','not_allowed','auth'].includes(r.error)){halt(running);body.textContent='';shown=''}
        return;
      }
      if(r.rev!==rev||r.stage!=='going'){halt(running);liveMap=false}
      stage=r.stage;
      rev=r.rev||'';
      const signature=JSON.stringify(r);
      if(poll&&shown===signature)return;
      shown=signature;body.textContent='';notice.textContent='';
      clearTimeout(expires);
      const until=Math.min(r.until||Infinity,r.codeUntil||Infinity,r.track?r.track.at+90000:Infinity);
      if(Number.isFinite(until))expires=setTimeout(()=>{
        if(!valid())return;
        if(r.until<=Date.now())halt(true);
        body.textContent='';shown='';notice.textContent='स्थिति जाँच रहे हैं…';load('vRead');
      },Math.max(1200,until-Date.now()+100));
      if(r.stage==='done'){node('p',body,'विजिट पूरी हुई। लोकेशन साझा करना बंद है।');return}
      if(r.stage==='none'){
        if(!family){node('p',body,'परिवार ने अभी मुलाकात की जगह साझा नहीं की है।');return}
        const pick=picker(body);
        btn(body,'जगह साझा करें',()=>{const p=pick();if(p)return load('vHome',{point:p,consent:true})});return;
      }
      if(family){
        node('p',body,r.stage==='ready'?'पिन सेव है। सेवा साथी के निकलने का इंतज़ार है।':'सेवा साथी ने विजिट शुरू कर दी है।');
        if(r.identity){
          if(r.identity.photo){const img=node('img',body);img.src=r.identity.photo;img.width=72;img.alt='सेवा साथी'}
          node('b',body,[r.identity.name,r.identity.card].filter(Boolean).join(' · '));
        }
        if(r.track){
          pointAt=r.track.at;
          node('p',body,'अंतिम स्थान अपडेट '+new Date(pointAt).toLocaleTimeString('hi-IN'));
          const display=node('div',body);
          const toggle=btn(body,liveMap?'नक्शा बंद करें':'ऐप में नक्शा दिखाएँ · OpenStreetMap',()=>{
            liveMap=!liveMap;display.textContent='';
            if(liveMap)tiles(display,r.track.point);
            toggle.textContent=liveMap?'नक्शा बंद करें':'ऐप में नक्शा दिखाएँ · OpenStreetMap';
          });
          if(liveMap)tiles(display,r.track.point);
          link(body,r.track.point,false);
        }else if(r.stage==='going')node('p',body,'अभी लाइव लोकेशन उपलब्ध नहीं है।');
        btn(body,'पिन हटाएँ / विजिट रद्द करें',()=>load('vCancel'));
        if(r.stage==='going'){
          node('p',body,'सेवा साथी को सामने देखकर ही विजिट कोड बताएँ। लॉगिन OTP कभी न बताएँ।');
          if(r.code)node('strong',body,'विजिट कोड · '+r.code+' · '+new Date(r.codeUntil).toLocaleTimeString('hi-IN')+' तक');
          else btn(body,'10 मिनट का विजिट कोड लें',()=>load('vCode'));
        }
      }else if(r.stage==='ready'){
        node('p',body,'शुरू करने पर परिवार को आपका नाम और उपलब्ध पहचान दिखेगी।');
        btn(body,'विजिट शुरू करें',()=>load('vStart'));
      }else{
        link(body,r.home,true);
        node('p',body,'Maps खोलने पर गंतव्य Google से साझा होगा। '+(bg?'विजिट के दौरान स्क्रीन बंद होने पर भी परिवार को आपका स्थान दिख सकता है।':'ऐप खुला रहने तक आप परिवार को अपनी यात्रा का स्थान दिखा सकते हैं।'));
        const track=btn(body,running?'लाइव लोकेशन बंद करें':'लाइव लोकेशन साझा करें',async()=>{
          if(running){halt(true);track.textContent='लाइव लोकेशन साझा करें';notice.textContent='GPS बंद है। पिछला स्थान 90 सेकंड तक दिख सकता है।';return}
          if(!bg&&!navigator.geolocation){notice.textContent='GPS उपलब्ध नहीं है।';return}
          if(bg&&!window.confirm('विजिट पूरी होने या आपके बंद करने तक आपकी लोकेशन इस मामले के परिवार को दिखेगी, स्क्रीन बंद होने या दूसरा ऐप खुलने पर भी। शुरू करें?'))return;
          const attempt=++generation,requestedRev=rev;
          const begin=await send('vBegin',id,{rev,consent:true},tk);
          if(!valid()||!track.isConnected||(!bg&&document.hidden)||attempt!==generation){
            if(begin.live)send('vStop',id,{rev:requestedRev,live:begin.live},tk);
            return;
          }
          if(!begin.ok||!begin.live){notice.textContent='शेयरिंग शुरू नहीं हुई। फिर कोशिश करें।';return}
          live=begin.live;running=true;track.textContent='लाइव लोकेशन बंद करें';
          const fail=()=>{halt(true);track.textContent='लाइव लोकेशन साझा करें';notice.textContent='GPS नहीं मिला।'};
          const update=async pos=>{
            if(!valid()||!running||attempt!==generation||(!bg&&document.hidden)||Date.now()-last<15000)return;
            last=Date.now();
            const reply=await send('vTrack',id,{rev,live,consent:true,point:{lat:pos.coords.latitude,lng:pos.coords.longitude}},tk);
            if(!valid()||!running||attempt!==generation)return;
            if(!reply.ok){halt(true);load('vRead');return}
            notice.textContent=reply.ok?'लोकेशन अपडेट हुई।':'अपडेट नहीं पहुँचा।';
          };
          const started=await watchStart(update,fail);
          if(!running||attempt!==generation){if(started!==null)unwatch(started);return}
          watch=started;
        });
        const code=node('input',body);code.type='text';code.inputMode='numeric';code.maxLength=6;code.placeholder='परिवार से मिला 6 अंक का विजिट कोड';code.setAttribute('aria-label',code.placeholder);
        btn(body,'विजिट पूरी करें',()=>/^\d{6}$/.test(code.value)?load('vFinish',{code:code.value}):notice.textContent='छह अंक डालें।');
      }
      if(r.stage==='going'){
        node('h3',body,'बिना निजी नंबर के संदेश');
        if(r.message)node('p',body,'सामने से संदेश · '+msg[r.message]);
        const bar=node('div',body,'','rv-buttons');
        (family?['ready','wait','later']:['coming','outside','delay']).forEach(m=>btn(bar,msg[m],async()=>{await load('vMessage',{message:m});if(valid()&&!notice.textContent)notice.textContent='संदेश भेजा।'}));
      }
    }
    btn(box,'स्थिति फिर देखें',()=>load('vRead'));
    timer=setInterval(()=>{if(!valid())return stop();if(!document.hidden&&(stage==='going'||(stage==='ready'&&++idle%3===0)))load('vRead',null,true)},20000);
    load('vRead');
  }
  function nearby(el,id,select){
    btn(el,'नज़दीकी उपलब्ध सेवा साथी देखें',async()=>{
      const r=await send('vNearby',id);out.textContent='';
      if(!r.ok||!r.items||!r.items.length){out.textContent=r.error==='no_location'?'परिवार ने पिन नहीं दी है।':r.ok?'इस समय कोई स्थान उपलब्ध नहीं है।':'दूरी नहीं मिल सकी।';return}
      r.items.forEach(v=>{
        const opt=Array.from(select.options).find(o=>o.value===v.id);
        if(opt)btn(out,opt.textContent+' · लगभग '+v.km+' किमी · '+v.load+' मामले',()=>{select.value=v.id;out.textContent='चयन हुआ। अलॉट करने के लिए नीचे पुष्टि करें।'});
      });
    });
    const out=node('div',el);
  }
  function shrink(file){
    return new Promise((done,fail)=>{
      const img=new Image(),url=URL.createObjectURL(file);
      img.onload=()=>{URL.revokeObjectURL(url);const c=document.createElement('canvas'),s=Math.min(img.width,img.height);c.width=c.height=240;c.getContext('2d').drawImage(img,(img.width-s)/2,(img.height-s)/2,s,s,0,0,240,240);done(c.toDataURL('image/jpeg',0.7))};
      img.onerror=()=>{URL.revokeObjectURL(url);fail()};img.src=url;
    });
  }
  function photo(el,update){
    const box=node('div',el,'','rv');
    node('h3',box,'पहचान पत्र के लिए अपनी फोटो');
    const txt=node('p',box,'टीम की मंज़ूरी के बाद यही फोटो पहचान पत्र पर लगेगी।');
    const inp=node('input',box);inp.type='file';inp.accept='image/*';inp.hidden=true;
    if(!window.RFPicker){txt.textContent='फोटो का विकल्प लोड नहीं हुआ। ऐप दोबारा खोलें।';return}
    RFPicker(inp,true);
    let revision=0;
    function show(r){
      if(!box.isConnected)return;
      if(!r.ok){txt.textContent='फोटो की स्थिति नहीं मिली। फिर कोशिश करें।';return}
      const approved=r.state==='approved'&&r.cardPhoto;
      txt.textContent=approved?'फोटो मंज़ूर है। नई फोटो भेजने पर दोबारा जाँच होगी।':r.state==='pending'?'फोटो जाँच के लिए भेज दी गई है।':'कार्ड के लिए अपनी फोटो चुनें और जाँच के लिए भेजें।';
      update(approved||null);
    }
    inp.onchange=async()=>{
      if(!inp.files[0]||inp.disabled)return;
      revision++;inp.disabled=true;
      try{
        const data=await shrink(inp.files[0]);
        if(data.length>30022){txt.textContent='फोटो बड़ी है। सादी पृष्ठभूमि में फिर लें।';return}
        if(!box.isConnected)return;
        txt.textContent='भेज रहे हैं…';update(null);
        const r=await send('vPhoto','',{photo:data,consent:true,cardConsent:true});
        if(!r.ok)txt.textContent='फोटो सेव नहीं हुई। फिर कोशिश करें।';else show(r);
      }catch(e){txt.textContent='फोटो नहीं भेजी जा सकी। फिर कोशिश करें।'}
      finally{inp.value='';inp.disabled=false}
    };
    send('vPhotoState','').then(r=>{if(!revision)show(r)});
  }
  function review(el){
    const box=node('div',el,'','rv'),list=node('div',box);
    function draw(r){
      list.textContent='';
      if(!r.ok){node('p',list,'सूची नहीं मिली।');return}
      if(!r.items.length)node('p',list,'जाँच के लिए कोई फ़ोटो नहीं है।');
      r.items.forEach(v=>{
        const img=node('img',list);img.src=v.photo;img.width=120;img.alt=v.name;
        node('p',list,v.name+' · '+v.id);
        btn(list,'मंज़ूर करें',async()=>draw(await send('vPhotoSet','',{userId:v.id,approve:true})));
        btn(list,'हटाएँ',async()=>draw(await send('vPhotoSet','',{userId:v.id,approve:false})));
      });
    }
    btn(box,'सेवा साथी की फ़ोटो जाँचें',async()=>draw(await send('vPhotos','')));
  }
  function account(el,out){
    const box=node('div',el,'','rv');
    btn(box,'खाता हटाने का अनुरोध',async()=>{
      if(!window.confirm('आपका खाता और निजी जानकारी हटाने का अनुरोध टीम को जाएगा और आप लॉगआउट हो जाएँगे। टीम 30 दिन के भीतर इसे पूरा करेगी। भेजें?'))return;
      const r=await send('vDelete','',{confirm:true});
      if(r.ok){window.alert('अनुरोध दर्ज हो गया।');out()}
      else window.alert('अनुरोध नहीं गया। बाद में फिर कोशिश करें या foundationrihai@gmail.com पर लिखें।');
    });
  }
  function deletions(el){
    const box=node('div',el,'','rv'),list=node('div',box);
    btn(box,'खाता हटाने के अनुरोध देखें',async()=>{
      const r=await send('vDeletions','');list.textContent='';
      if(!r.ok){node('p',list,'सूची नहीं मिली।');return}
      if(!r.items.length)node('p',list,'कोई अनुरोध नहीं है।');
      r.items.forEach(x=>node('p',list,[x.name,x.role,x.id,new Date(x.at).toLocaleDateString('hi-IN')].join(' · ')));
    });
  }
  return {stop,panel,picker,offer,nearby,send,photo,review,account,deletions};
}
window.RFVisits={setup};
})();
