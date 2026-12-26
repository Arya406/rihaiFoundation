/* "My work" screen: availability, district messages, expenses, camps, complaints, team and posts.
   It appears only when the backend answers xProfile, so it is harmless before the backend is updated. */
(function(root){
var AV={free:'खाली हूँ',busy:'व्यस्त हूँ',leave:'छुट्टी पर'},PO={'':'सेवा साथी',supervisor:'सुपरवाइज़र',district:'ज़िला प्रभारी',zone:'ज़ोन प्रभारी',state:'राज्य प्रभारी'};
var ST={pending:'बाकी',approved:'मंज़ूर',rejected:'नामंज़ूर',open:'खुली',closed:'जवाब मिल गया'};
var ERR={number:'संदेश में मोबाइल या आधार जैसा नंबर न लिखें',bad:'जानकारी पूरी और सही भरें',not_allowed:'इसकी अनुमति नहीं है'};
function render(el,call,token,esc){
  function api(a,o){o=o||{};o.action=a;o.token=token;return call(o)}
  function $(s){return el.querySelector(s)}
  function all(s,f){[].forEach.call(el.querySelectorAll(s),f)}
  var me;
  function fail(r){var e=$('#werr');e.textContent=ERR[r&&r.error]||'नहीं हो पाया, दोबारा कोशिश करें';e.hidden=false;e.scrollIntoView({block:'center'})}
  function act(a,o){return api(a,o).then(function(r){if(!r.ok)return fail(r);open(tab)}).catch(function(){fail()})}
  var tab='msg';
  function frame(){
    var tabs=[['msg','संदेश'],['exp','ख़र्च'],['camp','कैंप'],['gr','शिकायत']];if(me.admin||me.post)tabs.push(['team','टीम']);
    el.innerHTML='<div class="card"><h2>मेरा काम</h2><p class="mut">पद: '+(me.admin?'एडमिन':PO[me.post]||me.post)+'</p><label>आप अभी</label><select id="wav">'+Object.keys(AV).map(function(k){return '<option value="'+k+'"'+(k===me.availability?' selected':'')+'>'+AV[k]+'</option>'}).join('')+'</select><div class="tabs">'+tabs.map(function(t){return '<button type="button" data-t="'+t[0]+'">'+t[1]+'</button>'}).join('')+'</div></div><div class="err" id="werr" hidden></div><div id="wb"></div>';
    $('#wav').onchange=function(){me.availability=this.value;api('xAvail',{status:this.value}).then(function(r){if(!r.ok)fail(r)})};
    all('[data-t]',function(b){b.onclick=function(){open(b.getAttribute('data-t'))}});open(tab)}
  function box(h){$('#wb').innerHTML='<div class="card">'+h+'</div>'}
  function none(a){return a.length?'':'<p class="mut">अभी कुछ नहीं</p>'}
  function v(s){return $(s).value.trim()}
  function open(t){tab=t;$('#werr').hidden=true;all('[data-t]',function(b){b.className=b.getAttribute('data-t')===t?'on':''});
    var list={msg:'xMsgs',exp:'xExpenses',camp:'xCamps',gr:'xGrievances',team:'xTeam'}[t];
    api(list).then(function(r){if(tab!==t)return;if(!r.ok)return fail(r);
      if(t==='msg'){box('<textarea id="wt" maxlength="500" placeholder="अपने ज़िले की टीम को संदेश"></textarea><button type="button" class="btn pri" id="wgo">भेजें</button>'+r.msgs.map(function(m){return '<div class="case"><b>'+esc(m.name)+'</b> <small class="mut">'+esc(m.district)+' • '+esc(m.created.slice(0,10))+'</small><p>'+esc(m.text)+'</p></div>'}).join('')+none(r.msgs));$('#wgo').onclick=function(){act('xSend',{text:v('#wt')})}}
      if(t==='exp'){box('<label>तारीख़</label><input type="date" id="wd"><label>रकम (₹)</label><input type="number" id="wa" min="1"><label>किस काम में (आना-जाना, खाना)</label><input id="wp" maxlength="200"><button type="button" class="btn pri" id="wgo">ख़र्च भेजें</button>'+r.items.map(function(x){return '<div class="case"><b>₹'+x.amount+'</b> • '+esc(x.purpose)+'<p class="mut">'+esc(x.name)+' • '+esc(x.date)+' • '+ST[x.status]+'</p>'+(x.canDecide?'<button type="button" class="btn sec" data-ok="'+esc(x.id)+'">मंज़ूर</button><button type="button" class="btn ghost" data-no="'+esc(x.id)+'">नामंज़ूर</button>':'')+'</div>'}).join('')+none(r.items));
        $('#wgo').onclick=function(){act('xExpenseAdd',{date:v('#wd'),amount:v('#wa'),purpose:v('#wp')})};
        all('[data-ok]',function(b){b.onclick=function(){act('xExpenseDecide',{id:b.getAttribute('data-ok'),status:'approved'})}});all('[data-no]',function(b){b.onclick=function(){act('xExpenseDecide',{id:b.getAttribute('data-no'),status:'rejected'})}})}
      if(t==='camp'){var can=me.admin||(me.post&&me.post!=='supervisor');box((can?'<label>तारीख़</label><input type="date" id="wd"><label>जगह</label><input id="wp" maxlength="120"><label>टिप्पणी</label><input id="wn" maxlength="300"><button type="button" class="btn pri" id="wgo">कैंप जोड़ें</button>':'')+r.items.map(function(x){return '<div class="case"><b>'+esc(x.date)+'</b> • '+esc(x.place)+'<p class="mut">'+esc(x.district)+(x.note?' • '+esc(x.note):'')+'</p></div>'}).join('')+none(r.items));
        if(can)$('#wgo').onclick=function(){act('xCampAdd',{date:v('#wd'),place:v('#wp'),note:v('#wn')})}}
      if(t==='gr'){box('<p class="mut">शिकायत सिर्फ़ आप और एडमिन देख सकते हैं।</p><textarea id="wt" maxlength="1000"></textarea><button type="button" class="btn pri" id="wgo">शिकायत भेजें</button>'+r.items.map(function(x){return '<div class="case"><p>'+esc(x.text)+'</p><p class="mut">'+esc(x.name)+' • '+ST[x.status]+(x.reply?' — '+esc(x.reply):'')+'</p>'+(x.canReply?'<input data-r="'+esc(x.id)+'" placeholder="जवाब"><button type="button" class="btn sec" data-rs="'+esc(x.id)+'">जवाब भेजें</button>':'')+'</div>'}).join('')+none(r.items));
        $('#wgo').onclick=function(){act('xGrievanceAdd',{text:v('#wt')})};all('[data-rs]',function(b){b.onclick=function(){act('xGrievanceReply',{id:b.getAttribute('data-rs'),reply:v('[data-r="'+b.getAttribute('data-rs')+'"]')})}})}
      if(t==='team'){box(r.team.map(function(m){return '<div class="case"><b>'+esc(m.name)+'</b> <small class="mut">'+esc(m.district)+'</small><p>'+AV[m.availability]+' • प्रशिक्षण '+m.done+'/20'+(m.total?' • परीक्षा '+esc(m.score)+'/'+esc(m.total):'')+'</p>'+(me.admin?'<select data-po="'+esc(m.userId)+'">'+Object.keys(PO).map(function(k){return '<option value="'+k+'"'+(k===m.post?' selected':'')+'>'+PO[k]+'</option>'}).join('')+'</select><input data-ar="'+esc(m.userId)+'" placeholder="ज़ोन के ज़िले, कॉमा से (सिर्फ़ ज़ोन प्रभारी)">':'<small class="mut">'+PO[m.post]+'</small>')+'</div>'}).join('')+none(r.team));
        all('[data-po]',function(s){s.onchange=function(){var id=s.getAttribute('data-po');act('xSetPost',{userId:id,post:s.value,area:v('[data-ar="'+id+'"]')})}})}
    }).catch(function(){fail()})}
  return api('xProfile').then(function(r){if(!r.ok)return false;me=r;frame();return true})}
var api={render:render};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.RFWork=api;
})(typeof window!=='undefined'?window:this);
