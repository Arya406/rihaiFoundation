// Jholo service worker: instant open (app shell cache), push notifications, notification clicks.
var V='jholo-v6',SHELL=['./','index.html','supabase.js','icon.svg','icon-192.png','icon-512.png','manifest.json'];
self.addEventListener('install',function(e){self.skipWaiting();e.waitUntil(caches.open(V).then(function(c){return c.addAll(SHELL)}).catch(function(){}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==V}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){var r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==location.origin)return;
  var key=r.mode==='navigate'?'index.html':r;
  var navi=r.mode==='navigate'||/index\.html$|\/$/.test(u.pathname);
  e.respondWith(caches.open(V).then(function(c){return c.match(key).then(function(hit){
    var net=fetch(r,navi?{cache:'no-store'}:undefined).then(function(res){if(res&&res.ok)c.put(key,res.clone());return res});
    if(!navi)return hit||net.catch(function(){return hit});
    /* app page: always try the newest version first (2.5s), fall back to the saved copy when offline */
    return new Promise(function(res){var done=false,t=setTimeout(function(){if(!done&&hit){done=true;res(hit)}},2500);
      net.then(function(x){if(!done){done=true;clearTimeout(t);res(x)}}).catch(function(){if(!done){done=true;clearTimeout(t);res(hit||Response.error())}})})})}))});
self.addEventListener('push',function(e){var d={};try{d=e.data.json()}catch(x){d={title:'Jholo',body:e.data?e.data.text():''}}
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(function(cs){
    var visible=cs.some(function(c){return c.visibilityState==='visible'});if(visible)return;
    var ring=/^📞/.test(d.body||'');return self.registration.showNotification(ring?('📞 '+(d.title||'Jholo')):(d.title||'Jholo'),{body:d.body||'',icon:'icon-192.png',badge:'icon-192.png',tag:ring?'ring-'+(d.tag||''):d.tag,renotify:true,vibrate:ring?[800,400,800,400,800,400,800,400,800]:[200,100,200],silent:false,requireInteraction:ring||(/^call-/.test(d.tag||'')&&/Missed/.test(d.title||'')),data:{url:new URL(d.url||'./',self.registration.scope).href}})}))});
self.addEventListener('notificationclick',function(e){e.notification.close();var url=(e.notification.data&&e.notification.data.url)||self.registration.scope;
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(function(cs){for(var i=0;i<cs.length;i++){if(cs[i].url.indexOf(self.registration.scope)===0){cs[i].focus();return cs[i].navigate(url)}}return self.clients.openWindow(url)}))});
