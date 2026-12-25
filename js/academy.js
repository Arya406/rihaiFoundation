(function(){
'use strict';
var D=window.RFA,L=window.RFA_LESSONS||null,$=function(i){return document.getElementById(i)};
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function two(t,c,en,hi){var e=el(t,c);e.append(el('b','',en),el('span','',hi));return e}
var mn=document.querySelector('.rfn-menu');mn.addEventListener('click',function(){var n=$('rfnNav');n.classList.toggle('open');mn.setAttribute('aria-expanded',n.classList.contains('open'))});
/* videos */
var cat='all';
D.cats.forEach(function(c){var b=two('button','chip',c[1],c[2]);b.type='button';b.setAttribute('aria-pressed',c[0]===cat);b.onclick=function(){cat=c[0];[].forEach.call($('vc').children,function(x){x.setAttribute('aria-pressed',x===b)});draw()};$('vc').append(b)});
function norm(s){return s.toLowerCase().replace(/\u093c/g,'')}
function draw(){
 var q=norm($('vq').value.trim()).split(/\s+/).filter(Boolean),n=0;$('vl').textContent='';
 D.videos.forEach(function(v){
  if(cat!=='all'&&v.cat!==cat)return;var h=norm(v.en+' '+v.hi+' '+v.k);
  if(!q.every(function(w){return h.indexOf(w)>=0}))return;n++;
  var a=el('article','vid'),f=el('div','fr'),b=el('button','pl');b.type='button';b.setAttribute('aria-label','Play: '+v.en);
  var i=el('img');i.src='https://i.ytimg.com/vi/'+v.id+'/hqdefault.jpg';i.alt='';i.loading='lazy';
  b.append(i,el('i','fa-solid fa-play'));
  b.onclick=function(){var p=el('iframe');p.src='https://www.youtube-nocookie.com/embed/'+v.id+'?autoplay=1&rel=0&playsinline=1';p.title=v.en;p.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';p.referrerPolicy='strict-origin-when-cross-origin';f.textContent='';f.append(p)};
  f.append(b);var t=two('h3','',v.en,v.hi),r=two('a','ask','Request in my language','यह वीडियो मेरी भाषा में चाहिए');
  r.href='https://wa.me/917906996070?text='+encodeURIComponent('नमस्ते, मुझे यह वीडियो अपनी भाषा में चाहिए: '+v.hi+'\nमेरी भाषा: ');r.target='_blank';r.rel='noopener';
  a.append(f,t,r);$('vl').append(a)});
 $('vn').hidden=n>0;$('vn').textContent=n?'':'इस विषय का वीडियो अभी नहीं है। हम नए वीडियो जोड़ते जा रहे हैं।';
}
$('vq').addEventListener('input',draw);draw();
/* internship levels */
D.levels.forEach(function(x){var c=el('div','lvl');c.append(two('h3','',x[0],x[2]),el('p','en',x[1]),el('p','',x[3]));$('il').append(c)});
/* training */
var KEY='rfa-progress',P={d:0,f:0};try{P=Object.assign(P,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(P))}catch(e){}}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function list(){
 $('dl').textContent='';
 D.days.forEach(function(d,i){
  var done=i<P.d,open=L&&i<=P.d,li=el('li',done?'done':open?'open':'lock'),b=el(L?'button':'div','dy');
  if(L){b.type='button';b.disabled=!open;b.onclick=function(){show(i)}}
  b.append(el('i','n',done?'✓':String(i+1)),two('span','',d[0],d[1]));li.append(b);$('dl').append(li)});
 if(L){var ok=P.d>=16,li=el('li',P.f?'done':ok?'open':'lock'),b=el('button','dy');b.type='button';b.disabled=!ok;b.onclick=function(){quiz(null)};b.append(el('i','n',P.f?'✓':'★'),two('span','','Final test, 50 questions','अंतिम परीक्षा, 50 सवाल'));li.append(b);$('dl').append(li)}
 $('tn').textContent=L?'आपकी प्रगति अभी इसी फ़ोन में सेव होती है।':'ट्रेनिंग 1 से 5 जनवरी के बीच शुरू होगी। शुरू होते ही हर दिन का पाठ और परीक्षा यहीं खुलेंगे।';
}
function box(){var x=$('day');x.hidden=false;document.body.classList.add('study');x.textContent='';x.scrollIntoView({block:'start'});return x}
function btn(en,hi,f,c){var b=two('button','go '+(c||''),en,hi);b.type='button';b.onclick=f;return b}
function shut(){$('day').hidden=true;document.body.classList.remove('study');list();$('training').scrollIntoView()}
function show(i){
 var x=box();x.append(el('p','k','Day '+(i+1)+' · दिन '+(i+1)),two('h3','',D.days[i][0],D.days[i][1]));
 var u=el('ul');L[i].n.forEach(function(t){u.append(el('li','',t))});x.append(u);
 var r=el('div','bt');r.append(btn('Start the test','परीक्षा शुरू करें',function(){quiz(i)}),btn('All days','सभी दिन',shut,'alt'));x.append(r);
}
function quiz(i){
 var fin=i===null,Q=fin?shuffle([].concat.apply([],L.map(function(d){return d.q}))).slice(0,50):shuffle(L[i].q),need=fin?35:7,k=0,ok=0,bad=[];
 function ask(){
  var x=box(),q=Q[k];x.append(el('p','k',(k+1)+' / '+Q.length),el('h3','q',q[0]));
  var o=el('div','op');shuffle(q.slice(1)).forEach(function(t){var b=el('button','',t);b.type='button';b.onclick=function(){
   [].forEach.call(o.children,function(y){y.disabled=true;if(y.textContent===q[1])y.className='yes'});
   if(t===q[1])ok++;else{b.className='no';bad.push(q)}
   n.hidden=false;n.focus({preventScroll:true})};o.append(b)});
  var n=btn(k+1<Q.length?'Next':'See result',k+1<Q.length?'आगे':'परिणाम देखें',function(){k++;k<Q.length?ask():end()});n.hidden=true;x.append(o,n)}
 function end(){
  var x=box(),pass=ok>=need;x.append(el('p','k','Result · परिणाम'),two('h3',pass?'ps':'fl',pass?'Passed':'Please try again',pass?'आप पास हो गए':'एक बार और कोशिश कीजिए'),el('p','sc',Q.length+' में से '+ok+' सही। पास होने के लिए '+need+' चाहिए।'));
  if(pass){if(fin)P.f=1;else P.d=Math.max(P.d,i+1);save()}
  if(bad.length){x.append(el('h4','','इन्हें दोबारा पढ़ लीजिए'));var u=el('ul');bad.forEach(function(q){var l=el('li','',q[0]+' ');l.append(el('b','',q[1]));u.append(l)});x.append(u)}
  if(pass&&fin)x.append(el('p','','पूरी ट्रेनिंग पूरी हुई। ID कार्ड और प्रशस्ति पत्र टीम की जाँच के बाद ऐप में मिलेंगे।'));
  var r=el('div','bt');
  if(pass&&!fin)r.append(btn(i<15?'Next day':'Final test',i<15?'अगला दिन':'अंतिम परीक्षा',function(){i<15?show(i+1):quiz(null)}));
  if(!pass)r.append(btn('Take the test again','दोबारा परीक्षा दें',function(){quiz(i)}));
  r.append(btn('All days','सभी दिन',shut,'alt'));x.append(r);list()}
 ask();
}
list();
})();
