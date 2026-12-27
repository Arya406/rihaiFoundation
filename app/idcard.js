/* Rihai Foundation volunteer ID card.
   The card is drawn on a canvas (638 x 1011 px = 54 x 85.6 mm at 300 DPI) from the member's own record.
   It unlocks only when the backend sends user.card with done:true (photo ID checked + training completed).
   Expected shape: user.card = {done:true, idNo:'RF/VOL/0001', issued:'01-01-2027', validTill:'31-12-2027',
                                aadhaar4:'1234', blood:'A+', photo:'https://… or data:…'} */
(function(){
'use strict';
var DIR='/app/idcard/',W=638,H=1011;
var C={cream:'#F3EAD3',navy:'#1F2E63',gold:'#C9A24A'};
var SOC=[['instagram','Instagram','https://instagram.com/rihaifoundation'],['youtube','YouTube','https://youtube.com/@rihaifoundation'],['facebook','Facebook','https://www.facebook.com/profile.php?id=61597019344131'],['whatsapp','WhatsApp Channel','https://whatsapp.com/channel/0029Vb81bpr5fM5TDHw5VA43'],['x','X','https://x.com/RihaiFoundation'],['linkedin','LinkedIn','https://www.linkedin.com/company/rihaifoundation/'],['telegram','Telegram','https://t.me/rihaifoundation'],['threads','Threads','https://www.threads.com/@rihaifoundation']];
var FONTS=[['RFMukta','700','mukta-devanagari-700-normal'],['RFMukta','800','mukta-devanagari-800-normal'],['RFMont','500','montserrat-latin-500-normal'],['RFMont','700','montserrat-latin-700-normal'],['RFMont','800','montserrat-latin-800-normal'],['RFSerif','700','noto-serif-latin-700-normal']];
var ready=null,IMG={};
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function B(en,hi){return esc(en)+'<span class="hi">'+esc(hi)+'</span>'}
function img(src,cors){return new Promise(function(res){var i=new Image();if(cors)i.crossOrigin='anonymous';i.onload=function(){res(i)};i.onerror=function(){res(null)};i.src=src})}
function load(){if(ready)return ready;
  var fs=FONTS.map(function(f){try{var ff=new FontFace(f[0],'url('+DIR+f[2]+'.woff2)',{weight:f[1]});document.fonts.add(ff);return ff.load().catch(function(){})}catch(e){return Promise.resolve()}});
  var is=['logo'].concat(SOC.map(function(s){return s[0]})).map(function(n){return img(DIR+n+'.png').then(function(i){IMG[n]=i})});
  ready=Promise.all(fs.concat(is));return ready}
function rr(x,X,Y,w,h,r){x.beginPath();x.moveTo(X+r,Y);x.arcTo(X+w,Y,X+w,Y+h,r);x.arcTo(X+w,Y+h,X,Y+h,r);x.arcTo(X,Y+h,X,Y,r);x.arcTo(X,Y,X+w,Y,r);x.closePath()}
function txt(x,s,cx,y,font,color,ls){x.font=font;x.fillStyle=color||C.navy;x.textAlign='center';x.textBaseline='alphabetic';try{x.letterSpacing=(ls||0)+'px'}catch(e){}x.fillText(s,cx,y);try{x.letterSpacing='0px'}catch(e){}}
function fit(x,s,font,size,max){var z=size;do{x.font=font.replace('%',z);if(x.measureText(s).width<=max)break;z-=1}while(z>14);return font.replace('%',z)}
function base(){var c=document.createElement('canvas');c.width=W;c.height=H;var x=c.getContext('2d');
  x.fillStyle='#fff';x.fillRect(0,0,W,H);rr(x,0,0,W,H,28);x.fillStyle=C.cream;x.fill();
  rr(x,244,22,150,22,11);x.fillStyle='#fff';x.fill();x.lineWidth=2;x.strokeStyle='#d8cfb8';x.stroke();
  x.font='700 19.5px RFMont';var a='www.rihaifoundation.com',b='+91 7906996070',wa=x.measureText(a).width,wb=x.measureText(b).width,g=26,st=(W-(wa+g+wb))/2;
  x.textAlign='left';x.textBaseline='alphabetic';x.fillStyle=C.navy;x.fillText(a,st,H-28);x.fillText(b,st+wa+g,H-28);x.fillStyle=C.gold;x.fillText('|',st+wa+g/2-3,H-28);
  return {c:c,x:x}}
function mark(x){x.save();x.translate(W/2,H/2);x.rotate(-0.5);x.globalAlpha=.16;x.fillStyle='#C8202A';x.font='800 120px RFMont';x.textAlign='center';x.fillText('SAMPLE',0,0);x.font='800 90px RFMukta';x.fillText('नमूना',0,110);x.restore()}
function cover(x,im,X,Y,w,h,r){x.save();rr(x,X,Y,w,h,r);x.clip();var s=Math.max(w/im.width,h/im.height),dw=im.width*s,dh=im.height*s;x.drawImage(im,X+(w-dw)/2,Y+(h-dh)/2,dw,dh);x.restore()}
function front(d,photo){var o=base(),x=o.x,cx=W/2;
  if(IMG.logo)x.drawImage(IMG.logo,cx-115,62,230,230);
  txt(x,'रिहाई फाउंडेशन',cx,358,'800 66px RFMukta');
  x.fillStyle=C.gold;x.fillRect(cx-215,380,430,2);
  txt(x,'RIHAI FOUNDATION',cx,420,'700 34px RFSerif',C.navy,2);
  txt(x,'BUILDING TRUST  |  CREATING VALUE  |  ENRICHING LIVES',cx,446,'500 13.5px RFMont',C.navy,1.2);
  var px=cx-103,py=474;rr(x,px,py,206,240,14);x.fillStyle='#dfe3ea';x.fill();
  if(photo)cover(x,photo,px,py,206,240,14);
  else{x.save();rr(x,px,py,206,240,14);x.clip();x.fillStyle='#aab2c0';x.beginPath();x.arc(cx,py+78,40,0,7);x.fill();x.beginPath();x.arc(cx,py+212,80,Math.PI,0);x.rect(cx-80,py+212,160,60);x.fill();x.restore()}
  rr(x,px,py,206,240,14);x.lineWidth=3;x.strokeStyle=C.gold;x.stroke();
  var nm=String(d.name||'').toUpperCase();txt(x,nm,cx,770,fit(x,nm,'800 %px RFMont, RFMukta',40,570));
  x.font='800 31px RFMont';var r1='SAMAJ SEVI ',w1=x.measureText(r1).width;x.font='700 33px RFMukta';var r2='(समाज सेवी)',w2=x.measureText(r2).width,s0=cx-(w1+w2)/2;
  x.textAlign='left';x.fillStyle=C.navy;x.font='800 31px RFMont';x.fillText(r1,s0,814);x.font='700 33px RFMukta';x.fillText(r2,s0+w1,814);
  txt(x,'ID Number: '+(d.idNo||''),cx,860,'500 25px RFMont');
  txt(x,'Blood Group: '+(d.blood||'—'),cx,896,'500 25px RFMont');
  if(d.sample)mark(x);return o.c}
function back(d){var o=base(),x=o.x,cx=W/2;
  if(IMG.logo)x.drawImage(IMG.logo,cx-60,58,120,120);
  txt(x,'रिहाई फाउंडेशन',cx,222,'800 40px RFMukta');
  txt(x,'RIHAI FOUNDATION',cx,250,'700 21px RFSerif',C.navy,1.5);
  var q=264;rr(x,cx-110,q,220,220,10);x.lineWidth=3;x.strokeStyle=C.gold;x.stroke();
  try{var qr=window.qrcode(0,'M');qr.addData(d.url);qr.make();var n=qr.getModuleCount(),cell=Math.floor(200/n),off=(220-cell*n)/2;x.fillStyle=C.navy;for(var r=0;r<n;r++)for(var k=0;k<n;k++)if(qr.isDark(r,k))x.fillRect(cx-110+off+k*cell,q+off+r*cell,cell,cell)}catch(e){}
  txt(x,'सत्यापन के लिए स्कैन करें · Scan to verify',cx,508,'700 16px RFMukta, RFMont');
  var rows=[['ID Number',d.idNo],['District',d.district],['State',d.state],['Date of Issue',d.issued],['Valid Till',d.validTill],d.aadhaar4?['Aadhaar','XXXX XXXX '+d.aadhaar4+' ✓']:['Photo ID','Verified ✓']],y=546;
  rows.forEach(function(rw){x.textAlign='left';x.fillStyle=C.navy;x.font='700 21px RFMont';x.fillText(rw[0],144,y);x.font=fit(x,String(rw[1]||''),'500 %px RFMont, RFMukta',21,300);x.fillText(String(rw[1]||''),304,y);y+=31});
  var disc=['This identity card is issued by Rihai Foundation solely for identification of its registered','volunteer. It is not a government identity card and does not confer any governmental,','police or legal authority.'];y=742;disc.forEach(function(l){txt(x,l,cx,y,'500 12px RFMont');y+=16});
  txt(x,'रिहाई फाउंडेशन',cx,808,'800 19px RFMukta');
  var hh=46,gap=15,ws=SOC.map(function(s){var i=IMG[s[0]];return i?i.width*hh/i.height:hh}),tot=ws.reduce(function(a,b){return a+b},0)+gap*(SOC.length-1),sx=(W-tot)/2;
  SOC.forEach(function(s,i){var im=IMG[s[0]];if(im)x.drawImage(im,sx,824,ws[i],hh);sx+=ws[i]+gap});
  txt(x,'@rihaifoundation',cx,890,'700 14px RFMont');
  if(d.sample)mark(x);return o.c}
function data(u,sample){var k=u.card||{},id=sample?'RF/VOL/0000':k.idNo;
  return {sample:!!sample,name:sample?'Holder Name':u.name,district:u.district,state:u.state,idNo:id,blood:sample?'A+':k.blood,issued:sample?'01-01-2027':k.issued,validTill:sample?'31-12-2027':k.validTill,aadhaar4:sample?'1234':k.aadhaar4,
    url:'https://www.rihaifoundation.com/app#id/'+encodeURIComponent(String(id||'').replace(/\//g,'-'))}}
function show(el,u,sample){el.innerHTML='<p class="mut">…</p>';
  load().then(function(){return sample||!(u.card&&u.card.photo)?null:img(u.card.photo,true)}).then(function(ph){if(!sample&&!ph){el.textContent='मंज़ूर फोटो नहीं खुली। फिर कोशिश करें।';return}var d=data(u,sample),f=front(d,ph),b=back(d);
    var st='width:100%;max-width:300px;border-radius:14px;box-shadow:0 6px 18px rgba(0,0,0,.18);display:block;margin:10px auto';
    var fu,bu;try{fu=f.toDataURL('image/png');bu=b.toDataURL('image/png')}catch(e){if(!sample){el.textContent='कार्ड नहीं बन सका। फिर कोशिश करें।';return}ph=null;f=front(d,null);fu=f.toDataURL('image/png');bu=b.toDataURL('image/png')}
    el.innerHTML='<img alt="ID card front" style="'+st+'" src="'+fu+'"><img alt="ID card back" style="'+st+'" src="'+bu+'">'+
      (sample?'<p class="mut" style="text-align:center;font-size:13px">'+B('This is only a sample.','यह सिर्फ़ नमूना है।')+'</p>':
      '<a class="btn pri" download="Rihai-ID-Card-Front.png" href="'+fu+'">⬇ '+B('Download front','आगे का हिस्सा डाउनलोड करें')+'</a><a class="btn pri" download="Rihai-ID-Card-Back.png" href="'+bu+'">⬇ '+B('Download back','पीछे का हिस्सा डाउनलोड करें')+'</a>')})}
function box(u){if(!u||u.role!=='volunteer')return '';var k=u.card||{},ok=k.done===true&&!!k.idNo&&!!k.photo;
  var step=function(done,en,hi){return '<div style="display:flex;gap:8px;align-items:flex-start;margin:6px 0"><span>'+(done?'✅':'⬜')+'</span><span>'+B(en,hi)+'</span></div>'};
  return '<div class="card" id="rfCard" style="border:2px solid '+(ok?'#9DBB6B':'#C9A24A')+'"><div class="lbl">🪪 '+B('My ID Card','मेरा पहचान पत्र')+'</div>'+
    (k.done&&k.idNo&&!k.photo?'<p>कार्ड डाउनलोड करने के लिए आपकी मंज़ूर सेल्फी ज़रूरी है।</p><div id="rfCardView"></div>':ok?'<p style="margin:0 0 6px">✅ '+B('Your Rihai Foundation ID card is ready.','आपका रिहाई फाउंडेशन पहचान पत्र तैयार है।')+'</p><div id="rfCardView"></div>':
    '<p style="margin:0 0 8px">'+B('You get your Rihai Foundation ID card here in the app after these steps:','ये काम पूरे होने पर आपका रिहाई फाउंडेशन पहचान पत्र यहीं ऐप में मिलेगा:')+'</p>'+
    step(!!u.hasId,'Upload your photo ID (Aadhaar or Driving licence)','अपना फ़ोटो पहचान पत्र (आधार या ड्राइविंग लाइसेंस) अपलोड करें')+
    step(u.approved===true&&!!u.hasId,'The team checks your ID and approves you','टीम आपका ID देखकर स्वीकृति देगी')+
    step(!!k.photo,'Get your portrait approved','पहचान पत्र के लिए अपनी सेल्फी मंज़ूर कराएँ')+
    step(false,'Complete the online training — starts 1 January 2027. One short video a day on our YouTube channel; answer that day\'s questions the same day.','ऑनलाइन ट्रेनिंग पूरी करें — 1 जनवरी 2027 से शुरू। हमारे YouTube चैनल पर रोज़ एक छोटा वीडियो; उसी दिन उसके सवालों के जवाब दें।')+
    '<div class="okbox" style="margin-top:10px">'+B('Those who complete the training directly get the benefit of the services the foundation provides in future.','ट्रेनिंग पूरी करने वालों को संस्था की तरफ से आगे मिलने वाली सेवाओं का लाभ सीधे मिलेगा।')+'</div>'+
    '<a class="btn pri" style="background:#C4302B;box-shadow:none" target="_blank" rel="noopener" href="https://www.youtube.com/@RihaiFoundation?sub_confirmation=1">▶ '+B('Subscribe on YouTube for the training','ट्रेनिंग के लिए YouTube पर सब्सक्राइब करें')+'</a>'+
    '<button class="btn ghost" type="button" id="rfCardSample">'+B('See a sample card','कार्ड का नमूना देखें')+'</button><div id="rfCardView"></div>')+'</div>'}
function wire(u){var v=document.getElementById('rfCardView');if(!v)return;var k=(u&&u.card)||{};
  if(k.done===true&&k.idNo&&k.photo)return show(v,u,false);
  var b=document.getElementById('rfCardSample');if(b)b.onclick=function(){b.hidden=true;show(v,u,true)}}
/* Public page opened by the QR code on the card: confirms the card number with the backend and lists every official handle. */
function verify(app,id,call){id=String(id||'').replace(/[^A-Za-z0-9-]/g,'').toUpperCase();var shown=id.replace(/-/g,'/');
  app.innerHTML='<main style="padding-top:16px"><div class="card" style="text-align:center"><img src="'+DIR+'logo.png" alt="" style="width:96px;height:96px"><h2 style="margin:8px 0 2px">Rihai Foundation<span class="hi">रिहाई फाउंडेशन</span></h2>'+
    '<div class="lbl">'+B('Volunteer ID card','स्वयंसेवक पहचान पत्र')+'</div><p style="font-size:20px;font-weight:600;margin:6px 0">'+esc(shown)+'</p><div id="rfV" class="okbox">'+B('Checking…','जाँच हो रही है…')+'</div></div>'+
    '<div class="card"><div class="lbl">'+B('Follow Rihai Foundation','रिहाई फाउंडेशन को फ़ॉलो करें')+'</div>'+SOC.map(function(s){return '<a class="btn ghost" style="justify-content:flex-start;gap:12px" target="_blank" rel="noopener" href="'+s[2]+'"><img src="'+DIR+s[0]+'.png" alt="" style="height:26px;width:auto"> '+esc(s[1])+'</a>'}).join('')+
    '<a class="btn pri" href="https://www.rihaifoundation.com/app">'+B('Open the Rihai Foundation app','रिहाई फाउंडेशन ऐप खोलें')+'</a></div></main>';
  var el=document.getElementById('rfV'),fb=function(){el.innerHTML=B('To confirm this card, call or WhatsApp Rihai Foundation on +91 7906996070 with the ID number above.','इस कार्ड की पुष्टि के लिए ऊपर लिखा ID नंबर बताकर रिहाई फाउंडेशन को +91 7906996070 पर कॉल या WhatsApp करें।')};
  call({action:'cardVerify',id:shown}).then(function(r){if(!r||!r.ok||!r.card)return fb();var c=r.card;
    el.innerHTML=(c.valid?'✅ '+B('This is a valid Rihai Foundation volunteer card.','यह रिहाई फाउंडेशन का मान्य स्वयंसेवक कार्ड है।'):'⚠️ '+B('This card is not valid at present.','यह कार्ड अभी मान्य नहीं है।'))+
      '<p style="margin:8px 0 0"><b>'+esc(c.name||'')+'</b><br>'+esc([c.district,c.state].filter(Boolean).join(', '))+(c.validTill?'<br>'+esc('Valid till '+c.validTill):'')+'</p>'}).catch(fb)}
window.RFCard={box:box,wire:wire,verify:verify,_front:front,_back:back,_load:load,_data:data};
})();
