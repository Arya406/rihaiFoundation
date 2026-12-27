// Only the existing form handler submits files. Camera previews stay in memory.
(function(){
'use strict';
  const T=a=>window.RFUI?RFUI.tr(a):a[1];
function el(parent,tag,text){
  const n=document.createElement(tag);
  if(text)n.textContent=text;
  parent.appendChild(n);return n;
}
function button(p,t,fn){
  const b=el(p,'button',t);b.type='button';b.className='btn ghost';
  b.style.cssText='margin:5px 0;min-height:44px;width:100%;white-space:normal';
  b.onclick=fn;return b;
}
function camera(front,accept,fallback){
  const dialog=el(document.body,'dialog');
  dialog.style.cssText='width:min(94vw,470px);padding:14px;border:0;border-radius:16px;max-height:92dvh;overflow:auto';
  const msg=el(dialog,'p',front?'चेहरा बीच में रखें':'पूरा दस्तावेज़ फ़्रेम में रखें');
  const v=el(dialog,'video');v.autoplay=true;v.muted=true;v.playsInline=true;
  v.style.cssText='width:100%;max-height:55dvh;object-fit:contain;background:#111';
  if(front)v.style.transform='scaleX(-1)';
  let stream,closed=false;
  function stop(){if(stream)stream.getTracks().forEach(t=>t.stop());v.srcObject=null}
  function onHide(){if(document.hidden)close()}
  function close(){
    closed=true;stop();dialog.remove();
    window.removeEventListener('hashchange',close);window.removeEventListener('pagehide',close);
    document.removeEventListener('visibilitychange',onHide);
  }
  window.addEventListener('hashchange',close);window.addEventListener('pagehide',close);
  document.addEventListener('visibilitychange',onHide);
  dialog.oncancel=close;
  const snap=button(dialog,'फोटो खींचें',()=>{
    if(!v.videoWidth)return;
    snap.disabled=true;
    const c=document.createElement('canvas'),scale=Math.min(1,2048/Math.max(v.videoWidth,v.videoHeight));
    c.width=Math.round(v.videoWidth*scale);c.height=Math.round(v.videoHeight*scale);
    c.getContext('2d').drawImage(v,0,0,c.width,c.height);stop();
    c.toBlob(blob=>{
      if(closed)return;
      close();
      if(blob)accept([new File([blob],'photo-'+Date.now()+'.jpg',{type:'image/jpeg'})]);
      else alert('फोटो नहीं बनी। दोबारा कोशिश करें।');
    },'image/jpeg',.91);
  });
  snap.disabled=true;v.onloadeddata=()=>{snap.disabled=false};
  button(dialog,'रद्द करें',close);
  function alternative(){
    stop();v.hidden=snap.hidden=true;
    msg.textContent=T(['Camera did not open. Check camera permission or choose a photo from the gallery.','कैमरा नहीं खुला। कैमरे की अनुमति जाँचें या गैलरी से फोटो चुनें।']);
    button(dialog,'फोन का कैमरा खोलें',()=>{close();fallback.click()});
  }
  if(!dialog.showModal||!navigator.mediaDevices?.getUserMedia){close();fallback.click();return}
  dialog.showModal();
  navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:{ideal:front?'user':'environment'},width:{ideal:1920},height:{ideal:1440}}})
    .then(s=>{stream=s;if(closed){stop();return}v.srcObject=s;return v.play()})
    .catch(()=>{if(!closed)alternative()});
}
function picker(f,front=false){
  if(f.dataset.ready)return;
  f.dataset.ready='1';
  const shell=f.id==='idF'?f.parentElement:f;
  shell.hidden=true;shell.style.display='none';
  const box=document.createElement('div');box.className='rf-pick';
  shell.after(box);
  const multi=f.multiple,identity=['idcard','idF'].includes(f.id);
  const actions=el(box,'div'),list=el(box,'div'),err=el(box,'div');
  err.setAttribute('role','alert');err.style.color='#9b230f';
  let pending=[],urls=[];
  function redraw(){
    urls.forEach(URL.revokeObjectURL.bind(URL));urls=[];list.replaceChildren();
    pending.forEach((file,i)=>{
      const row=el(list,'div');row.style.overflowWrap='anywhere';
      if(file.type.startsWith('image/')){
        const im=el(row,'img');im.alt='चुनी हुई फोटो';
        im.style.cssText='display:block;max-width:100%;max-height:210px;margin:auto';
        const u=URL.createObjectURL(file);urls.push(u);im.src=u;
      }else el(row,'span',file.name);
      button(row,'हटाएँ',()=>{pending.splice(i,1);redraw()});
    });
    box.toggleAttribute('data-pending',pending.length>0);
    if(!pending.length)return;
    button(list,front?'सेल्फी जाँच के लिए भेजें':f.id==='idF'?'दस्तावेज़ अपलोड करें':'इसे जोड़ें',()=>{
      if(f.disabled){err.textContent='पहले एक दस्तावेज़ हटाएँ।';return}
      if(front&&!consent.checked){err.textContent='पहले फोटो के इस्तेमाल की सहमति दें।';return}
      const dt=new DataTransfer();pending.forEach(x=>dt.items.add(x));f.files=dt.files;
      pending=[];redraw();err.textContent='';
      f.dispatchEvent(new Event('change',{bubbles:true}));
      if(!front&&f.id!=='idF'&&f.files.length)refresh();
    });
  }
  const saved=el(box,'div');
  function refresh(){
    saved.replaceChildren();
    if(!f.files.length)return;
    el(saved,'small','जोड़ा गया — '+Array.from(f.files,x=>x.name).join(', ')).style.overflowWrap='anywhere';
    button(saved,'चयन हटाएँ',()=>{f.value='';refresh();f.dispatchEvent(new Event('change'))});
  }
  function add(files){
    if(!files.length)return;
    err.textContent='';
    if(f.disabled){err.textContent='अधिकतम पाँच दस्तावेज़ जोड़ सकते हैं।';return}
    const all=multi?pending.concat(files):files.slice(0,1);
    const pdf=all.some(x=>x.type==='application/pdf');
    if(all.some(x=>!/^image\/(jpeg|png|webp|heic|heif|avif)$/i.test(x.type)&&x.type!=='application/pdf')||(front&&pdf)){
      err.textContent=front?'कृपया चेहरे की फोटो चुनें।':'फोटो या PDF चुनें।';return;
    }
    if(all.some(x=>!x.size||x.size>(x.type==='application/pdf'?5:20)*1024*1024)){
      err.textContent='खाली या बड़ी फाइल है। PDF अधिकतम 5 MB और फोटो 20 MB रखें।';return;
    }
    if(identity&&pdf&&all.length>1){err.textContent='दोनों तरफ की फोटो या एक पूरी PDF चुनें।';return}
    const count=(f.id==='docs'?document.querySelector('#fl'):f.parentNode.querySelector('.ufl'))?.querySelectorAll('.fchip').length||0;
    if(all.length>(identity?2:5-count)){err.textContent=identity?'अधिकतम दो फोटो चुनें।':'कुल पाँच फाइलें जोड़ सकते हैं।';return}
    pending=all;redraw();
  }
  function input(type,capture){
    const i=el(actions,'input');i.type='file';i.hidden=true;i.style.display='none';i.accept=type;
    if(capture)i.setAttribute('capture',capture);
    else i.multiple=multi;
    i.onchange=()=>{const files=Array.from(i.files);i.value='';add(files)};
    return i;
  }
  const fallback=input('image/*',front?'user':'environment'),gallery=input('image/*');
  button(actions,front?T(['🤳 Take a selfie','🤳 फ्रंट कैमरे से सेल्फी लें']):T(['📷 Take a photo','📷 बैक कैमरे से फोटो खींचें']),()=>camera(front,add,fallback));
  button(actions,T(['Choose from gallery','गैलरी से फोटो चुनें']),()=>gallery.click());
  let consent;
  if(!front){
    const pdf=input('application/pdf');
    button(actions,T(['Choose a PDF file','PDF फाइल चुनें']),()=>pdf.click());
  }else{
    const label=el(actions,'label');consent=el(label,'input');consent.type='checkbox';
    label.append(' मैं अपनी मंज़ूर फोटो रिहाई पहचान पत्र और मुलाकात के दौरान परिवार को पहचान दिखाने के लिए इस्तेमाल करने की सहमति देता/देती हूँ।');
  }
  const clean=new MutationObserver(()=>{if(!box.isConnected){pending=[];redraw();clean.disconnect()}});
  clean.observe(document.body,{subtree:true,childList:true});
}
function scan(root){
  root.querySelectorAll('#idcard,#volId,#volId2,#idF,#docs,input.ufilein').forEach(f=>picker(f));
}
new MutationObserver(()=>scan(document)).observe(document.body,{subtree:true,childList:true});
document.addEventListener('submit',e=>{
  const pending=e.target.querySelector('.rf-pick[data-pending]');
  if(!pending)return;
  e.preventDefault();e.stopImmediatePropagation();
  pending.querySelector('[role=alert]').textContent='पहले चुनी हुई फाइल जोड़ें या हटाएँ।';
  pending.scrollIntoView({block:'center'});
},true);
window.RFPicker=picker;
})();
