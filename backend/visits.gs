// Install with the existing authenticated backend. No public web methods here.
// The legacy reader must validate the token/device for every call.
function rvPoint_(p) {
  if(!p || !Number.isFinite(p.lat)||!Number.isFinite(p.lng)||Math.abs(p.lat)>85||Math.abs(p.lng)>180)return null;
  return {lat:+p.lat.toFixed(6),lng:+p.lng.toFixed(6)};
}
function rvKm_(a,b) {
  var rad=Math.PI/180, h=Math.pow(Math.sin((a.lat-b.lat)*rad/2),2)+
    Math.cos(a.lat*rad)*Math.cos(b.lat*rad)*Math.pow(Math.sin((a.lng-b.lng)*rad/2),2);
  return 12742*Math.asin(Math.sqrt(Math.min(1,h)));
}
// A field worker gets the family's name and matter, never a phone number (also masked inside free text).
function rvMask_(t){return String(t).replace(/(?:[0-9०-९][ .()+-]*){8,}[0-9०-९]/g,'••••')}
function rvScrub_(action,r) {
  if(!r || r.ok!==true)return {ok:false,error:r&&r.error==='auth'?'auth':'not_available'};
  if(action==='volCases')return {ok:true,cases:(r.cases||[]).map(function(c){
    var clean={};
    ['caseId','status','district','caseType','created','policeStation'].forEach(function(k){
      if(typeof c[k]!=='string'&&typeof c[k]!=='number')return;
      if(k!=='created' && k!=='caseId'&&/(?:[0-9०-९][ .()+-]*){10}/.test(String(c[k])))return;
      clean[k]=c[k];
    });
    ['clientName','description'].forEach(function(k){
      if(typeof c[k]==='string')clean[k]=rvMask_(c[k]);
    });
    return clean;
  })};
  function hide(o){
    if(!o||typeof o!=='object')return;
    Object.keys(o).forEach(function(k){
      if(/volunteer|^vol|sathi|saathi|seva|fieldworker|^visit|^(client|family)?(phone|mobile|whatsapp|contact)|^(latitude|longitude|coordinates|gps)$/i.test(k.replace(/[^a-z]/gi,'')))delete o[k];
      else hide(o[k]);
    });
  }
  hide(r);
  return r;
}
// Owner-only setup in the bound editor. No secret or sheet ID is sent to a browser.
function rvBook_(){
  var id=PropertiesService.getScriptProperties().getProperty('RF_VISIT_BOOK');
  if(!id)throw Error('Run rfPrepareVisits_ from the bound editor');
  return SpreadsheetApp.openById(id);
}
function rfPrepareVisits_(){
  var properties=PropertiesService.getScriptProperties(),prior=properties.getProperty('RF_VISIT_BOOK');
  /* Rihai App Backend is a standalone script: its data sheet is the SHEET_ID property. */
  var sheetId=properties.getProperty('SHEET_ID');
  var book=sheetId?SpreadsheetApp.openById(sheetId):SpreadsheetApp.getActiveSpreadsheet();
  if(!book)throw Error('No target spreadsheet');
  if(prior&&prior!==book.getId())throw Error('Spreadsheet mismatch');
  if(typeof rfLegacyPost_!=='function'||typeof xHandle!=='function'||typeof mHandle!=='function')throw Error('Backend incomplete');
  properties.setProperty('RF_VISIT_BOOK',book.getId());
  rvStore_();
  if(!ScriptApp.getProjectTriggers().some(function(t){return t.getHandlerFunction()==='rfBackup'}))
    ScriptApp.newTrigger('rfBackup').timeBased().everyDays(1).atHour(2).create();
  if(!ScriptApp.getProjectTriggers().some(function(t){return t.getHandlerFunction()==='rfVisitCleanup'})){
    ScriptApp.newTrigger('rfVisitCleanup').timeBased().everyMinutes(5).create();
  }
  return 'Visit store and cleanup configured';
}
// Names ending in _ are hidden from the editor's Run menu; run this one once.
/* One copy of the data sheet every night in the Drive folder "Rihai Backups"; copies older than 30 days go to the bin. */
function rfBackup(){
  var folders=DriveApp.getFoldersByName('Rihai Backups'),folder=folders.hasNext()?folders.next():DriveApp.createFolder('Rihai Backups');
  var id=PropertiesService.getScriptProperties().getProperty('SHEET_ID')||SpreadsheetApp.getActiveSpreadsheet().getId();
  DriveApp.getFileById(id).makeCopy('Rihai App Data backup '+Utilities.formatDate(new Date(),'Asia/Kolkata','yyyy-MM-dd'),folder);
  var files=folder.getFiles(),limit=Date.now()-30*86400000;
  while(files.hasNext()){var f=files.next();if(f.getName().indexOf('Rihai App Data backup ')===0&&f.getDateCreated().getTime()<limit)f.setTrashed(true)}
}
function rfSetupVisits(){return rfPrepareVisits_()}
function rvStore_(){
  var ss=rvBook_(),s=ss.getSheetByName('RFVisitV1');
  if(!s){s=ss.insertSheet('RFVisitV1');s.appendRow(['key','payload','expires']);}
  if(s.getRange(1,1,1,3).getValues()[0].join()!=='key,payload,expires')throw Error('Check RFVisitV1');
  var rows=s.getDataRange().getValues(),idx=Object.create(null),empty=[];
  for(var i=1;i<rows.length;i++)if(rows[i][0])idx[rows[i][0]]=i;else empty.push(i);
  return {
    get:function(k){var n=idx[k];return n&&rows[n][1]?JSON.parse(rows[n][1]):null},
    deletions:function(){
      var out=[];
      Object.keys(idx).forEach(function(k){
        if(k.slice(0,2)!=='d:')return;var v=JSON.parse(rows[idx[k]][1]||'null');
        if(v&&out.length<100)out.push({id:k.slice(2),name:v.name,role:v.role,at:v.at});
      });
      return out;
    },
    pending:function(){
      var out=[];
      Object.keys(idx).forEach(function(k){
        if(k.slice(0,2)!=='p:')return;var v=JSON.parse(rows[idx[k]][1]||'null');
        if(v&&!v.ok&&out.length<20)out.push({id:k.slice(2),name:v.name,photo:v.photo});
      });
      return out;
    },
    set:function(k,v){
      if(!v&&!idx[k])return;
      var n=idx[k]||empty.pop()||rows.length;idx[k]=n;
      if(!v){s.getRange(n+1,1,1,3).clearContent();delete idx[k];rows[n]=['','',0];empty.push(n);return}
      var row=[k,v?JSON.stringify(v):'',v?v.until:0];rows[n]=row;
      if(n+1>s.getMaxRows())s.insertRowsAfter(s.getMaxRows(),50);
      s.getRange(n+1,1,1,3).setValues([row]);
    },
    prune:function(now){
      for(var j=1;j<rows.length;j++){
        if(!rows[j][1]){if(rows[j][0])s.getRange(j+1,1,1,3).clearContent();continue;}
        if(+rows[j][2]<=now){s.getRange(j+1,1,1,3).clearContent();continue}
        var v=JSON.parse(rows[j][1]);
        if(rvExpire_(v,now))this.set(rows[j][0],v);
      }
    }
  };
}
function rvExpire_(v,now){
  var dirty=false;
  if(v.track&&v.track.at+90000<=now){delete v.track;dirty=true}
  if(v.pin&&v.pin.end<=now){delete v.pin;dirty=true}
  return dirty;
}
// Install a 5-minute time trigger once in the spreadsheet-bound script.
function rfVisitCleanup(){
  var lock=LockService.getScriptLock();
  if(!lock.tryLock(4000))return;
  try{rvStore_().prune(Date.now());SpreadsheetApp.flush()}finally{lock.releaseLock()}
}
function rvIdNo_(id){return 'RF/VOL/'+String(id).replace(/[^\w-]/g,'').slice(0,30)}
var RV_PHOTO_=/^data:image\/(png|jpeg|webp);base64,[a-zA-Z0-9+\/=]{100,30000}$/;
function rvRun_(b,u,read,db,now,otp){
  function no(e){return {ok:false,error:e||'not_allowed'}}
  function ok(o){return Object.assign({ok:true},o||{})}
  function key(x){return String(x||'').trim()}
  function norm(x){return key(x).toLowerCase()}
  if(!u||u.suspended===true||u.disabled===true||!key(u.id))return no('auth');
  var id=key(u.id),a=b.action,vid='s:'+id,cid=key(b.caseId),slot='c:'+cid;
  var vol=u.role==='volunteer'&&u.approved===true&&u.hasId===true, family=u.role==='client';
  var p=rvPoint_(b.point),hour=3600000,forever=now+3650*24*hour;
  if(a==='vPhoto'||a==='vPhotoState'){
    if(!vol)return no();
    if(a==='vPhoto'){
      if(b.consent!==true||!RV_PHOTO_.test(String(b.photo)))return no('bad');
      db.set('p:'+id,{cardConsent:b.cardConsent===true,photo:b.photo,name:String(u.name||'').slice(0,70),ok:false,until:forever});
    }
    var mine=db.get('p:'+id);
    return ok({state:!mine?'none':mine.ok?'approved':'pending',
      cardPhoto:mine&&mine.ok===true&&mine.cardConsent===true&&RV_PHOTO_.test(mine.photo)?mine.photo:''});
  }
  if(a==='vDelete'){
    if(b.confirm!==true)return no('bad');
    db.set('p:'+id,null);
    db.set('d:'+id,{name:String(u.name||'').slice(0,70),role:u.role,at:now,until:forever});
    return ok({requested:true});
  }
  if(a==='vDeletions'){
    if(u.admin!==true)return no();
    return ok({items:db.deletions()});
  }
  if(a==='vPhotos'||a==='vPhotoSet'){
    if(u.admin!==true)return no();
    if(a==='vPhotoSet'){
      var key_='p:'+key(b.userId),rec=db.get(key_);
      if(!rec)return no('bad');
      if(b.approve===true){rec.ok=true;db.set(key_,rec)}else db.set(key_,null);
    }
    return ok({items:db.pending()});
  }
  if(a==='vOffer'||a==='vOff'||a==='vAvailability'){
    if(!vol)return no();
    if(a==='vOffer'){
      if(!p||b.consent!==true)return no();
      db.set(vid,{point:p,until:now+hour});
    }
    if(a==='vOff')db.set(vid,null);
    var offer=db.get(vid);
    return ok({available:!!(offer&&offer.until>now),until:offer&&offer.until});
  }
  if(!cid||cid.length>128)return no('bad');
  var admin=a==='vNearby'&&u.admin===true;
  if(!vol&&!family&&!admin)return no();
  var data=read(admin?'adminData':vol?'volCases':'myCases');
  if(!data||!data.ok||!Array.isArray(data.cases))return no();
  var c=data.cases.find(function(r){return key(r.caseId)===cid});
  if(!c)return no();
  if(family&&c.clientId!=null&&key(c.clientId)!==id)return no();
  if(vol&&!admin&&c.volunteerId!=null&&key(c.volunteerId)!==id)return no();
  var v=db.get(slot);
  if(norm(c.status)==='closed'){if(v)db.set(slot,null);return no('closed')}
  if(v&&v.until<=now){db.set(slot,null);v=null}
  if(v&&rvExpire_(v,now))db.set(slot,v);
  if(admin){
    if(!v||!v.home||v.stage!=='ready'||c.volunteerId)return no('no_location');
    var load=Object.create(null);
    data.cases.forEach(function(x){if(x.volunteerId&&norm(x.status)!=='closed')load[x.volunteerId]=(load[x.volunteerId]||0)+1});
    var result=[];
    (data.volunteers||[]).forEach(function(x){
      var n=key(x.id),f=db.get('s:'+n);
      if(!n||!f||f.until<=now||x.approved===false||x.suspended||
        (x.availability&&x.availability!=='free')||!norm(c.district)||!norm(c.state)||
        norm(x.district)!==norm(c.district)||norm(x.state)!==norm(c.state)||(load[n]||0)>=5)return;
      result.push({id:n,km:Math.round(rvKm_(f.point,v.home)*10)/10,load:load[n]||0});
    });
    return ok({items:result.sort(function(x,y){return x.km-y.km||x.load-y.load}).slice(0,3)});
  }
  if(family&&v&&v.owner!==id)return no();
  if(family&&a==='vHome'&&p&&b.consent===true){
    if(v&&v.stage!=='done')return no('already_shared');
    v={owner:id,home:p,until:now+48*hour,stage:'ready',rev:Utilities.getUuid()};
    db.set(slot,v);
  }
  if(family&&a==='vCancel'){if(v&&v.rev!==b.rev)return no('expired');db.set(slot,null);return ok({stage:'none'})}
  if(!v)return a==='vRead'?ok({stage:'none'}):no('expired');
  if(vol&&v.who&&v.who!==id)return no('reassigned');
  if(a!=='vRead'&&a!=='vHome'&&b.rev!==v.rev)return no('expired');
  var dirty=false;
  if(a==='vStart'&&vol&&v.stage==='ready'){
    var pic=db.get('p:'+id);
    v.who=id;v.stage='going';
    v.identity={name:String(u.name||'').replace(/[0-9०-९]/g,'').slice(0,70),
      card:rvIdNo_(id),
      photo:pic&&pic.ok?pic.photo:''};
    v.until=Math.min(v.until,now+2*hour);dirty=true;
  }else if(a==='vBegin'&&vol&&v.stage==='going'&&b.consent===true){
    delete v.track;
    v.live=Utilities.getUuid();db.set(slot,v);return ok({live:v.live});
  }else if(a==='vTrack'&&vol&&v.stage==='going'&&p&&b.consent===true){
    if(!v.live||b.live!==v.live)return no('expired');
    v.track={point:p,at:now};dirty=true;
  }else if(a==='vStop'&&vol){
    if(!b.live||b.live!==v.live)return no('expired');
    delete v.live;delete v.track;dirty=true;
  }else if(a==='vMessage'&&v.stage==='going'){
    var list=family?['ready','wait','later']:['coming','outside','delay'];
    if(list.indexOf(b.message)<0)return no('bad');
    v[family?'fromHome':'fromVol']=b.message;dirty=true;
  }else if(a==='vCode'&&family&&v.stage==='going'){
    if((v.block||0)>now)return no('locked');
    if(!v.pin){
      v.pin={code:otp(),end:now+600000,tries:0};dirty=true;
    }
  }else if(a==='vFinish'&&vol&&v.stage==='going'){
    if(!v.pin||v.pin.end<=now)return no('expired');
    if(String(b.code)!==v.pin.code){
      if(++v.pin.tries>=5){delete v.pin;v.block=now+600000;}
      db.set(slot,v);return no('wrong');
    }
    v={owner:v.owner,who:id,stage:'done',until:now+24*hour,rev:v.rev};dirty=true;
  }else if(a!=='vRead'&&!(a==='vHome'&&family&&p&&b.consent===true))return no();
  if(dirty)db.set(slot,v);
  var out={stage:v.stage,rev:v.rev,until:v.until,message:family?v.fromVol:v.fromHome};
  if(family){out.identity=v.identity;out.track=v.track;out.code=v.pin&&v.pin.code;out.codeUntil=v.pin&&v.pin.end}
  if(vol&&v.stage==='going')out.home=v.home;
  return ok(out);
}
// Rename the previous doPost to rfLegacyPost_ exactly once. Retain its existing authentication.
function doPost(e){
  function reply(o){return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON)}
  var b;
  try{b=JSON.parse(e.postData.contents)}catch(err){return reply({ok:false,error:'bad'})}
  if(!b||typeof b.action!=='string')return reply({ok:false,error:'bad'});
  function read(action){
    var copy={action:action,token:b.token,device:b.device};
    var json=JSON.stringify(copy);
    return JSON.parse(rfLegacyPost_({postData:{contents:json,type:'text/plain',length:json.length},parameter:{},parameters:{}}).getContent());
  }
  var a=b.action, visit=/^v[A-Z]/.test(a),team=/^x[A-Z]/.test(a);
  if(!visit&&!team&&['adminAssign','volCases','myCases','caseUpdates','caseSummaries','addUpdate'].indexOf(a)<0)return rfLegacyPost_(e);
  try{
    if(!visit&&!team){
      if(a==='volCases'){
        var agent=read('me');
        if(!agent.ok||!agent.user||agent.user.role!=='volunteer'||agent.user.approved!==true||
          agent.user.hasId!==true||agent.user.suspended||agent.user.disabled)return reply({ok:false,error:'auth'});
      }
      if(a==='adminAssign'||(a==='addUpdate'&&b.type==='closed')){
        var self=read('me');
        if(!self.ok||!self.user||(a==='adminAssign'&&self.user.admin!==true))return reply({ok:false,error:'auth'});
        var result=rfLegacyPost_(e);
        if(JSON.parse(result.getContent()).ok){
          var l=LockService.getScriptLock();l.waitLock(10000);
          try{
            var d=rvStore_(),k='c:'+String(b.caseId).trim(),v=d.get(k);
            if(v&&(a==='addUpdate'||(b.volunteerId!==undefined&&v.who&&v.who!==String(b.volunteerId))))d.set(k,null);
            SpreadsheetApp.flush();
          }finally{l.releaseLock()}
        }
        return result;
      }
      if(a==='myCases'){ /* an advocate keeps the number the family agreed to share */
        var mine=read('me');
        if(mine.ok&&mine.user&&mine.user.role==='advocate')return rfLegacyPost_(e);
      }
      return reply(rvScrub_(a,JSON.parse(rfLegacyPost_(e).getContent())));
    }
    if(typeof b.token!=='string'||!b.token||typeof b.device!=='string'||!b.device)return reply({ok:false,error:'auth'});
    var who=read('me'),u=who.user;
    if(!who.ok||!u||!u.id||u.suspended===true||u.disabled===true)return reply({ok:false,error:'auth'});
    if(team)return reply(xHandle(b,u,xDb()));
    if(a==='vReady'){
      if(!PropertiesService.getScriptProperties().getProperty('RF_VISIT_BOOK'))return reply({ok:false,error:'setup'});
      return reply({ok:true,version:'rf-visits-2'});
    }
    var which=a==='vNearby'?'adminData':u.role==='volunteer'?'volCases':'myCases';
    if(a==='vNearby'&&u.admin!==true)return reply({ok:false,error:'auth'});
    var snapshot=['vOffer','vOff','vAvailability','vPhoto','vPhotoState','vPhotos','vPhotoSet','vDelete','vDeletions'].indexOf(a)<0?read(which):null;
    if(a==='vNearby'&&snapshot&&snapshot.ok){
      var statuses=xDb().rows('XStatus');
      (snapshot.volunteers||[]).forEach(function(x){
        var status=statuses.find(function(s){return String(s.userId)===String(x.id)});
        if(status&&status.availability)x.availability=status.availability;
      });
    }
    var lock=LockService.getScriptLock();lock.waitLock(6000);
    try{
      var out=rvRun_(b,u,function(name){return name===which?snapshot:null},rvStore_(),Date.now(),function(){
        return String(100000+parseInt(Utilities.getUuid().slice(0,8),16)%900000);
      });
      SpreadsheetApp.flush();return reply(out);
    }finally{lock.releaseLock()}
  }catch(err){return reply({ok:false,error:'visit_unavailable'})}
}
