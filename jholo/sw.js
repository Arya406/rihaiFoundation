// Jholo service worker: installable app, push notifications, notification clicks.
self.addEventListener('install',function(e){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',function(){});
self.addEventListener('push',function(e){var d={};try{d=e.data.json()}catch(x){d={title:'Jholo',body:e.data?e.data.text():''}}
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(function(cs){
    var visible=cs.some(function(c){return c.visibilityState==='visible'});if(visible)return;
    return self.registration.showNotification(d.title||'Jholo',{body:d.body||'',icon:'icon-192.png',badge:'icon-192.png',tag:d.tag,renotify:true,vibrate:[200,100,200],requireInteraction:/^call-/.test(d.tag||'')&&/Missed/.test(d.title||''),data:{url:new URL(d.url||'./',self.registration.scope).href}})}))});
self.addEventListener('notificationclick',function(e){e.notification.close();var url=(e.notification.data&&e.notification.data.url)||self.registration.scope;
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(function(cs){for(var i=0;i<cs.length;i++){if(cs[i].url.indexOf(self.registration.scope)===0){cs[i].focus();return cs[i].navigate(url)}}return self.clients.openWindow(url)}))});
