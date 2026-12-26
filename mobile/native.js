/* Loaded only inside the Android and iPhone app. */
(function(){
'use strict';
const cap=window.Capacitor,core=window.capacitorExports;
if(!cap||!cap.isNativePlatform()||!core)return;
const geo=core.registerPlugin('BackgroundGeolocation');
const notes=core.registerPlugin('LocalNotifications');
const files=core.registerPlugin('Filesystem');
const share=core.registerPlugin('Share');

window.RFNative={
  async watch(update,fail){
    // Android 13 and later only shows the "location is on" notice after this permission.
    try{await notes.requestPermissions()}catch(e){}
    return geo.addWatcher({
      backgroundTitle:'रिहाई: विजिट चालू है',
      backgroundMessage:'आपकी लोकेशन इस मामले के परिवार को दिख रही है।',
      requestPermissions:true,stale:false,distanceFilter:0
    },(p,err)=>{
      if(err){
        if(err.code==='NOT_AUTHORIZED'&&window.confirm('लोकेशन की अनुमति बंद है। सेटिंग खोलें?'))geo.openSettings();
        fail();return;
      }
      update({coords:{latitude:p.latitude,longitude:p.longitude}});
    });
  },
  unwatch(id){geo.removeWatcher({id}).catch(()=>{})}
};

// A WebView cannot download or open a blob/data file by itself: save a copy and offer the share sheet.
async function hand(href,name){
  const blob=await (await window.fetch(href)).blob();
  const data=await new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(String(r.result).split(',')[1]);r.onerror=no;r.readAsDataURL(blob)});
  const ext=(blob.type.split('/')[1]||'bin').replace('jpeg','jpg');
  const file=String(name||'rihai.'+ext).replace(/[^\w.\-\u0900-\u097F]+/g,'_');
  const saved=await files.writeFile({path:file,data,directory:'CACHE'});
  await share.share({files:[saved.uri]});
}
const own=a=>/^(blob|data):/.test(a.href||'');
const run=a=>hand(a.href,a.getAttribute('download')).catch(()=>window.alert('फ़ाइल नहीं खुली।'));
document.addEventListener('click',e=>{
  const a=e.target.closest&&e.target.closest('a');
  if(a&&own(a)){e.preventDefault();run(a)}
},true);
const click=HTMLAnchorElement.prototype.click;
HTMLAnchorElement.prototype.click=function(){if(own(this))run(this);else click.call(this)};
})();
