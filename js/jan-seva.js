/* RIHAI JAN SEVA. Everything runs in the visitor's browser: no network request, no storage, no analytics.
   The page's Content-Security-Policy (connect-src 'none') enforces this. */
(function(){
'use strict';
var R=window.RJS,$=function(i){return document.getElementById(i);};
var IX={hi:0,en:1,gu:2},ui='hi',doc='hi',spk='hi',cur=null,vals={},blocks=null,typed='';
var BLANK='____________________';
// code: [English, Hindi, own name, speech code, pattern for "text in another script"]
var LG={hi:['Hindi','हिन्दी','हिन्दी','hi-IN','D'],en:['English','अंग्रेज़ी','','en-IN','E'],as:['Assamese','असमिया','অসমীয়া','as-IN','B'],bn:['Bengali','बंगाली','বাংলা','bn-IN','B'],brx:['Bodo','बोडो','बर\'','brx-IN','D'],doi:['Dogri','डोगरी','डोगरी','doi-IN','D'],gu:['Gujarati','गुजराती','ગુજરાતી','gu-IN','G'],kn:['Kannada','कन्नड़','ಕನ್ನಡ','kn-IN','K'],ks:['Kashmiri','कश्मीरी','کٲشُر','ks-IN','A'],kok:['Konkani','कोंकणी','कोंकणी','kok-IN','D'],mai:['Maithili','मैथिली','मैथिली','mai-IN','D'],ml:['Malayalam','मलयालम','മലയാളം','ml-IN','M'],mni:['Manipuri','मणिपुरी','ꯃꯤꯇꯩ ꯂꯣꯟ','mni-IN','Y'],mr:['Marathi','मराठी','मराठी','mr-IN','D'],ne:['Nepali','नेपाली','नेपाली','ne-NP','D'],or:['Odia','ओड़िया','ଓଡ଼ିଆ','or-IN','O'],pa:['Punjabi','पंजाबी','ਪੰਜਾਬੀ','pa-Guru-IN','P'],sa:['Sanskrit','संस्कृत','संस्कृतम्','sa-IN','D'],sat:['Santali','संताली','ᱥᱟᱱᱛᱟᱲᱤ','sat-IN','S'],sd:['Sindhi','सिंधी','سنڌي','sd-IN','A'],ta:['Tamil','तमिल','தமிழ்','ta-IN','T'],te:['Telugu','तेलुगु','తెలుగు','te-IN','L'],ur:['Urdu','उर्दू','اردو','ur-IN','A']};
var SC={D:/[\u0904-\u0939]/,E:/[A-Za-z]{3,}/,B:/[\u0985-\u09b9]/,G:/[\u0a85-\u0ab9]/,K:/[\u0c85-\u0cb9]/,A:/[\u0620-\u06d3]/,M:/[\u0d05-\u0d39]/,Y:/[\uabc0-\uabe2]/,O:/[\u0b05-\u0b39]/,P:/[\u0a05-\u0a39]/,S:/[\u1c50-\u1c7f]/,T:/[\u0b85-\u0bb9]/,L:/[\u0c05-\u0c39]/};
var RTL={ur:1,ks:1,sd:1},TL=window.RJSL=window.RJSL||{};
function need(l){ // fetch one language's phrase file from this same site, only when chosen
 if(l in IX||TL[l])return Promise.resolve();
 return new Promise(function(ok,no){var s=document.createElement('script');s.src='js/jan-seva-lang/'+l+'.js?v=1';s.onload=ok;s.onerror=no;document.head.appendChild(s);});}
var U={
 step1:['अपना राज्य और भाषा चुनें','Choose your state and language','તમારું રાજ્ય અને ભાષા પસંદ કરો'],
 state:['राज्य / केंद्रशासित प्रदेश','State / Union Territory','રાજ્ય / કેન્દ્રશાસિત પ્રદેશ'],
 pick:['चुनें','Select','પસંદ કરો'],
 scr:['आप किस भाषा में बोलेंगे या लिखेंगे','Language you will speak or type in','બોલવાની અને સ્ક્રીનની ભાષા'],
 dl:['आवेदन किस भाषा में चाहिए','Language of the application','અરજી કઈ ભાષામાં જોઈએ'],
 step2:['आपको क्या काम है?','What do you need?','તમારે શું કામ છે?'],
 speak:['बोलकर आवेदन बनाएं','Speak your application','બોલીને અરજી બનાવો'],
 write:['लिखकर आवेदन बनाएं','Write your application','લખીને અરજી બનાવો'],
 ph:['जैसे: पिताजी के नाम वाला बिजली कनेक्शन अपने नाम करवाना है','Example: I want to transfer my father\'s electricity connection to my name','જેમ કે: પિતાજીના નામનું વીજ કનેક્શન મારા નામે કરાવવું છે'],
 find:['सही आवेदन खोजें','Find the right application','સાચી અરજી શોધો'],
 found:['क्या यही आवेदन चाहिए?','Is this the application you need?','શું આ જ અરજી જોઈએ છે?'],
 none:['इससे मिलता तैयार आवेदन नहीं मिला। नीचे सूची से चुनें या अपना आवेदन बनाएं।','No ready application matched. Choose from the list below or make your own.','આને મળતી તૈયાર અરજી મળી નથી. નીચેની યાદીમાંથી પસંદ કરો અથવા પોતાની અરજી બનાવો.'],
 list:['या सूची से चुनें','Or choose from the list','અથવા યાદીમાંથી પસંદ કરો'],
 other:['अन्य आवेदन बनाएं','Make any other application','અન્ય અરજી બનાવો'],
 step3:['अपनी जानकारी भरें','Fill in your details','તમારી વિગતો ભરો'],
 req:['* वाली जानकारी ज़रूरी है। जो पता न हो उसे ख़ाली छोड़ दें, वहाँ हाथ से लिखने की जगह बन जाएगी।','Details marked * are needed. Leave blank what you do not know; a space for writing by hand will be kept.','* વાળી વિગતો જરૂરી છે. જે ખબર ન હોય તે ખાલી રાખો, ત્યાં હાથે લખવાની જગ્યા રહેશે.'],
 dist:['ज़िला','District','જિલ્લો'],
 enc:['साथ में कौन से काग़ज़ लगाएँगे? (जो लगाएँ वही चुनें)','Papers you will attach (tick only what you attach)','સાથે કયા કાગળો જોડશો? (જે જોડો તે જ પસંદ કરો)'],
 make:['आवेदन तैयार करें','Prepare my application','અરજી તૈયાર કરો'],
 back:['पीछे जाएँ','Go back','પાછા જાઓ'],
 miss:['ये ज़रूरी जानकारी अभी ख़ाली है:','These needed details are still blank:','આ જરૂરી વિગતો હજુ ખાલી છે:'],
 anyway:['ख़ाली जगह के साथ आगे बढ़ें','Continue with blank spaces','ખાલી જગ્યા સાથે આગળ વધો'],
 step4:['आपका आवेदन','Your application','તમારી અરજી'],
 edit:['पढ़कर जाँच लें। काग़ज़ पर कहीं भी छूकर सीधे बदल सकते हैं।','Read and check it. Tap anywhere on the paper to change it.','વાંચીને ચકાસો. કાગળ પર ગમે ત્યાં અડીને સીધું બદલી શકો છો.'],
 pdf:['PDF डाउनलोड करें','Download PDF','PDF ડાઉનલોડ કરો'],
 wa:['WhatsApp पर भेजें','Share on WhatsApp','WhatsApp પર મોકલો'],
 print:['प्रिंट करें','Print','પ્રિન્ટ કરો'],copy:['कॉपी करें','Copy text','કૉપી કરો'],
 word:['Word फ़ाइल','Word file','Word ફાઇલ'],change:['जानकारी बदलें','Change details','વિગતો બદલો'],
 fresh:['सब मिटाकर नया आवेदन','Clear all and start again','બધું ભૂંસીને નવી અરજી'],
 ok_pdf:['PDF डाउनलोड हो गई।','PDF downloaded.','PDF ડાઉનલોડ થઈ ગઈ.'],
 ok_copy:['आवेदन कॉपी हो गया।','Application copied.','અરજી કૉપી થઈ ગઈ.'],
 ok_word:['Word फ़ाइल डाउनलोड हो गई।','Word file downloaded.','Word ફાઇલ ડાઉનલોડ થઈ ગઈ.'],
 wa_man:['PDF डाउनलोड हो गई। अब WhatsApp में चैट खोलकर इसे अटैच करें।','PDF downloaded. Now open a chat in WhatsApp and attach it.','PDF ડાઉનલોડ થઈ ગઈ. હવે WhatsApp માં ચેટ ખોલીને તેને જોડો.'],
 fail:['यह नहीं हो पाया। प्रिंट वाला बटन दबाकर "Save as PDF" चुनें।','That did not work. Use Print and choose "Save as PDF".','આ થઈ શક્યું નહીં. પ્રિન્ટ બટન દબાવીને "Save as PDF" પસંદ કરો.'],
 general:['यह सामान्य प्रारूप है, सरकार का जारी किया हुआ फ़ॉर्म नहीं। जमा करने से पहले संबंधित कार्यालय या पोर्टल पर देख लें:','This is a general format, not a form issued by the government. Before submitting, check with the office or portal:','આ સામાન્ય નમૂનો છે, સરકારે બહાર પાડેલું ફોર્મ નથી. જમા કરતાં પહેલાં સંબંધિત કચેરી અથવા પોર્ટલ પર જોઈ લો:'],
 next:['इसे छापें, दस्तख़त करें, चुने हुए काग़ज़ लगाएँ और कार्यालय में देकर अपनी प्रति पर प्राप्ति की मुहर लें। यह पेज आवेदन अपने आप कहीं जमा नहीं करता।','Print it, sign it, attach the papers you ticked, submit it at the office and get a receipt stamp on your copy. This page does not submit it anywhere for you.','તેને છાપો, સહી કરો, પસંદ કરેલા કાગળો જોડો અને કચેરીમાં આપીને તમારી નકલ પર મળ્યાની મહોર લો. આ પેજ અરજી પોતાની જાતે ક્યાંય જમા કરતું નથી.'],
 sup:['यह सेवा रिहाई फाउंडेशन चलाता है। चाहें तो','This service is run by Rihai Foundation. If you wish, you can','આ સેવા રિહાઈ ફાઉન્ડેશન ચલાવે છે. ઇચ્છો તો'],
 sup2:['सहयोग कर सकते हैं','support it','સહયોગ કરી શકો છો'],
 own:['नीचे की जानकारी आवेदन की भाषा में ही बोलें या लिखें। माइक इसी भाषा में सुनेगा।','Speak or type the details below in the language of the application. The mic listens in this language.',''],
 lgnote:['इस भाषा का अनुवाद अभी भाषा के जानकार से जाँचा जाना बाकी है। जमा करने से पहले इस भाषा को अच्छी तरह जानने वाले से एक बार पढ़वा लें।','The wording in this language is yet to be checked by a language expert. Before submitting, have it read once by someone who knows the language well.',''],
 nolang:['इस भाषा में बोलकर लिखने की सुविधा आपके ब्राउज़र में नहीं है। अपने फ़ोन के कीबोर्ड के माइक से बोलें या लिख दें।','Your browser cannot listen in this language. Use the mic on your phone keyboard, or type.',''],
 lderr:['भाषा लोड नहीं हुई। इंटरनेट देखकर फिर कोशिश करें।','The language did not load. Check your internet and try again.',''],
 listen:['सुन रहे हैं… बोलिए','Listening… please speak','સાંભળી રહ્યા છીએ… બોલો'],
 novoice:['इस ब्राउज़र में बोलने की सुविधा नहीं है। अपने फ़ोन के कीबोर्ड का माइक दबाकर बोलें या लिख दें।','This browser does not support speaking. Use the mic on your phone keyboard, or type.','આ બ્રાઉઝરમાં બોલવાની સુવિધા નથી. તમારા ફોનના કીબોર્ડનું માઇક દબાવીને બોલો અથવા લખો.'],
 nomic:['आवाज़ नहीं मिल पाई। माइक की अनुमति देखें और फिर बोलें, या लिख दें।','No voice was received. Check microphone permission and try again, or type.','અવાજ મળ્યો નહીં. માઇકની પરવાનગી તપાસીને ફરી બોલો, અથવા લખો.'],
 photo:['लिखे हुए काग़ज़ की फ़ोटो डालें','Upload a photo of a written note',''],
 p_t:['काग़ज़ पर लिखिए, फ़ोटो डालिए','Write on paper, add a photo',''],
 p_tip:['काग़ज़ पर साफ़ और बड़े अक्षरों में, हर बात अलग लाइन में लिखिए या किसी से लिखवाइए, जैसे:','On paper, write clearly in large letters, each thing on its own line, like this:',''],
 p_cam:['फ़ोटो खींचें','Take a photo',''],p_gal:['फ़ोन से फ़ोटो चुनें','Choose from phone',''],
 p_priv:['फ़ोटो आपके फ़ोन में ही पढ़ी जाती है, कहीं भेजी नहीं जाती।','The photo is read on your own device and is not sent anywhere.',''],
 p_load:['फ़ोटो खुल रही है…','Opening the photo…',''],p_read:['फ़ोटो पढ़ी जा रही है…','Reading the photo…',''],
 p_bad:['यह फ़ोटो नहीं खुली। दूसरी फ़ोटो डालिए।','This photo did not open. Please try another one.',''],
 p_check:['फ़ोटो में यह पढ़ा गया। ग़लती हो तो यहीं ठीक कर लीजिए।','This was read from the photo. Correct any mistakes here.',''],
 p_weak:['लिखाई साफ़ नहीं पढ़ी गई। दोबारा फ़ोटो खींचिए, नीचे ठीक कर दीजिए, या फ़ोटो हमारी टीम को भेज दीजिए। आगे बढ़ने पर भी फ़ोटो सामने रहेगी।','The writing could not be read clearly. Retake the photo, correct it below, or send the photo to our team. If you go on, the photo stays in view.',''],
 p_again:['दूसरी फ़ोटो','Another photo',''],p_ok:['सही है, आगे','Correct, next',''],p_team:['फ़ोटो टीम को WhatsApp करें','WhatsApp the photo to our team',''],p_show:['आपकी फ़ोटो देखें','See your photo',''],
 c_s:['आपकी आवाज़ को लिखने का काम आपका ब्राउज़र करेगा। इसमें आवाज़ गूगल या ऐपल जैसी कंपनी की सेवा को जा सकती है। आधार नंबर, बैंक खाता नंबर, पासवर्ड या ओटीपी बोलकर न दें। शुरू करने के लिए पीला बटन दबाइए।','Your browser will turn your voice into text. The audio may go to the service of a company such as Google or Apple. Do not speak Aadhaar numbers, bank account numbers, passwords or OTPs. Press the yellow button to start.',''],
 noread:['इस भाषा में पढ़कर सुनाने की आवाज़ आपके फ़ोन में नहीं है।','Your phone has no voice for reading this language aloud.',''],hear:['सुनें / रोकें','Listen / stop',''],hear2:['सवाल फिर सुनें','Hear the question again',''],gok:['सही है, आगे','Correct, next',''],gagain:['फिर से बोलें','Speak again',''],gskip:['छोड़ें','Skip',''],gquit:['बंद करें','Close',''],
 sp_sub:['बोलने में पढ़ना-लिखना ज़रूरी नहीं। पेज सवाल पूछेगा, आप बोलकर जवाब दीजिए।','No reading or writing needed. The page asks, you answer by speaking.',''],
 c_t:['बोलने से पहले','Before you speak','બોલતાં પહેલાં'],
 c_b:['आपकी आवाज़ को लिखावट में बदलने का काम आपका ब्राउज़र करता है। इसके लिए ब्राउज़र आवाज़ अपनी कंपनी (जैसे Google या Apple) की सेवा को भेज सकता है। रिहाई फाउंडेशन को आपकी आवाज़ नहीं मिलती। सवाल और आवेदन पढ़कर सुनाने का काम भी ब्राउज़र करता है। आधार नंबर, बैंक खाता नंबर, पासवर्ड या OTP बोलकर न दें।','Your browser turns your voice into text. To do this it may send the audio to its own company\'s service (such as Google or Apple). Rihai Foundation does not receive your voice. Reading questions and the application aloud is also done by the browser. Do not speak Aadhaar numbers, bank account numbers, passwords or OTPs.','તમારા અવાજને લખાણમાં બદલવાનું કામ તમારું બ્રાઉઝર કરે છે. આ માટે બ્રાઉઝર અવાજ પોતાની કંપની (જેમ કે Google અથવા Apple)ની સેવાને મોકલી શકે છે. રિહાઈ ફાઉન્ડેશનને તમારો અવાજ મળતો નથી. આધાર નંબર, બૅંક ખાતા નંબર, પાસવર્ડ કે OTP બોલીને ન આપો.'],
 yes:['ठीक है, बोलना शुरू करें','I agree, start speaking','બરાબર, બોલવાનું શરૂ કરો'],
 no:['नहीं, मैं लिखूँगा/लिखूँगी','No, I will type','ના, હું લખીશ'],
 mix:['आपकी लिखी बात वैसी ही जाएगी जैसी आपने लिखी है, उसका अनुवाद नहीं होता। चाहें तो वह हिस्सा आवेदन की भाषा में लिखें।','What you typed goes in as you typed it; it is not translated. You may rewrite that part in the language of the application.','તમે લખેલી વાત જેમ છે તેમ જ જશે, તેનું ભાષાંતર થતું નથી. ઇચ્છો તો તે ભાગ અરજીની ભાષામાં લખો.'],
 needst:['पहले अपना राज्य चुनें।','Please select your state first.','પહેલાં તમારું રાજ્ય પસંદ કરો.'],
 empty:['पहले ऊपर अपनी बात बोलें या लिखें।','Please speak or write your need above first.','પહેલાં ઉપર તમારી વાત બોલો અથવા લખો.']
};
var W={ // words inside the document
 to:['सेवा में,','To,','પ્રતિ,'],sub:['विषय: ','Subject: ','વિષય: '],sir:['महोदय / महोदया,','Respected Sir / Madam,','માનનીય સાહેબ / મેડમ,'],
 intro:['सविनय निवेदन है कि मैं {name}, {rel} श्री {father}, निवासी {address} हूँ।','With due respect, I, {name}, {rel} {father}, resident of {address}, submit the following.','સવિનય જણાવવાનું કે હું {name} ({relw}: {father}), રહેવાસી {address} છું.'],
 thanks:['धन्यवाद।','Thank you.','આભાર.'],enc:['संलग्न काग़ज़:','Papers attached:','સાથે જોડેલા કાગળો:'],
 sign:['आवेदक के हस्ताक्षर: ','Signature of applicant: ','અરજદારની સહી: '],nm:['नाम: ','Name: ','નામ: '],mob:['मोबाइल: ','Mobile: ','મોબાઇલ: '],
 dt:['दिनांक: ','Date: ','તારીખ: '],pl:['स्थान: ','Place: ','સ્થળ: '],relblank:['पुत्र/पुत्री/पत्नी','S/o, D/o, W/o','પુત્ર/પુત્રી/પત્ની']
};
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e;}
function u(k){return U[k][IX[ui]];}
function two(a){ // English on top, local language below
 var f=document.createDocumentFragment();f.appendChild(el('span','en',a[1]));if(ui!=='en'){var h=el('span','lo',a[IX[ui]]);h.lang=ui;f.appendChild(h);}return f;}
function put(e,a){e.textContent='';e.appendChild(two(a));}
function say(k,where){var m=$(where||'msg');m.textContent=k?(U[k]?u(k):k):'';m.hidden=!k;}
function stateT(){var i=$('state').value;return i===''?null:R.ST[+i];}
function show(id){['s1','ph','g','s3','s4'].forEach(function(x){$(x).hidden=(x!==id);});document.body.classList.toggle('gm',id==='g'||id==='ph');document.body.classList.toggle('wk',id!=='s1');var y=$(id).getBoundingClientRect().top+window.scrollY-document.querySelector('.rfn-top').offsetHeight-20;window.scrollTo({top:Math.max(0,y)});}

/* ---------- screen text ---------- */
function paint(){
 document.querySelectorAll('[data-u]').forEach(function(e){put(e,U[e.dataset.u]);});
 document.querySelectorAll('[data-p]').forEach(function(e){e.textContent=u(e.dataset.p);e.lang=ui;});
 $('need').placeholder=u('ph');
 var s=$('state'),v=s.value;s.textContent='';var o=el('option','',U.pick[1]+(ui==='en'?'':' · '+u('pick')));o.value='';s.appendChild(o);
 R.ST.forEach(function(t,i){var p=el('option','',t[1]+(ui==='en'?'':' · '+t[IX[ui]]));p.value=i;s.appendChild(p);});s.value=v;
 var L=$('cats');L.textContent='';
 Object.keys(R.CAT).forEach(function(c){var g=el('div','cat'),h=el('h3');h.appendChild(two(R.CAT[c]));g.appendChild(h);var w=el('div','chips');
  R.T.forEach(function(t){if(t.c===c)w.appendChild(chip(t));});g.appendChild(w);L.appendChild(g);});
}
function chip(t){var b=el('button','chip');b.type='button';b.dataset.id=t.id;b.appendChild(two(t.n));b.onclick=function(){open(t.id);};return b;}

/* ---------- understanding free text ---------- */
function norm(s){return s.toLowerCase().normalize('NFD').replace(/[\u093c\u0abc]/g,'').normalize('NFC').replace(/[^\p{L}\p{M}\p{N}]+/gu,' ').trim();}
function hit(tok,k){return tok.some(function(w){return w===k||(k.length>(/^[a-z]/.test(k)?4:2)&&w.indexOf(k)===0);});}
function stem(w){return w.length>6?w.slice(0,w.length-2):w;}
function match(text){
 var tok=norm(text).split(' '),out=[];
 R.T.forEach(function(t){var sc=0;(t.k||'').split(' ').forEach(function(k){if(!k)return;var p=k.split('~').map(norm);if(p.every(function(x){return hit(tok,x);}))sc+=p.length>1?3+p.length:2;});if(sc)out.push([sc,t]);});
 var P=TL[spk];if(P&&!out.length){ // compare with the application names of that language; common words count less
  var ids=R.T.filter(function(t){return P[t.id];}),df={},ws=ids.map(function(t){return norm(P[t.id]).split(' ').map(stem).filter(function(w,i,a){return w.length>1&&a.indexOf(w)===i;});});
  ws.forEach(function(a){a.forEach(function(w){df[w]=(df[w]||0)+1;});});var tk=tok.map(stem);
  ws.forEach(function(a,i){var sc=0;a.forEach(function(w){if(df[w]<11&&tk.some(function(x){return x===w||(x.length>3&&w.length>3&&(x.indexOf(w)===0||w.indexOf(x)===0));}))sc+=1/df[w];});if(sc)out.push([sc,ids[i]]);});}
 out.sort(function(a,b){return b[0]-a[0];});return out.slice(0,4).map(function(x){return x[1];});
}
function find(){need(spk).then(find2,find2);}
function find2(){
 var x=$('need').value.trim();if(!x){say('empty','msg1');$('need').focus();return;}say('', 'msg1');typed=x;
 var m=match(x),b=$('hits');b.textContent='';b.hidden=false;
 b.appendChild(el('p','hint',m.length?u('found'):u('none')));
 var w=el('div','chips big');m.forEach(function(t){w.appendChild(chip(t));});
 var o=chip(R.T[R.T.length-1]);w.appendChild(o);b.appendChild(w);b.scrollIntoView({block:'nearest'});
}
function prefill(t){ // only what the person actually said; shown for confirmation in the form
 if(!typed)return;var n=norm(typed),ks=keys(t);
 if(ks.indexOf('detail')>=0&&!vals.detail)vals.detail=typed;
 var mb=typed.replace(/[\s-]/g,'').match(/(?:^|\D)([6-9]\d{9})(?!\d)/);if(mb&&!vals.mobile)vals.mobile=mb[1];
 if(ks.indexOf('oldrel')>=0&&!vals.oldrel){[[/पिता|father|papa|પિતા/,['पिता','father','પિતા']],[/माता|मां |माँ|mother|માતા/,['माता','mother','માતા']],[/पति|husband|પતિ/,['पति','husband','પતિ']],[/दादा|grandfather|દાદા/,['दादा','grandfather','દાદા']]].some(function(r){if(r[0].test(n)){if(doc in IX)vals.oldrel=r[1][IX[doc]];return true;}});}
}

/* ---------- form ---------- */
function keys(t){return t.f.split(' ').map(function(k){return k.replace('*','');});}
function open(id){
 if(!stateT()){say('needst','msg1');$('state').focus();$('state').scrollIntoView({block:'center'});return;}
 say('','msg1');cur=R.T.filter(function(t){return t.id===id;})[0];prefill(cur);form();show('s3');$('formTitle').focus({preventScroll:true});
}
function field(k,req,type,lab,opts){
 var w=el('div','f'+(type==='area'?' wide':'')),l=el('label'),i,id='f_'+k;l.htmlFor=id;l.appendChild(two([lab[0]+(req?' *':''),lab[1]+(req?' *':''),lab[2]+(req?' *':'')]));w.appendChild(l);
 if(type==='select'){i=el('select');var o=el('option','',u('pick'));o.value='';i.appendChild(o);opts.forEach(function(x,n){var p=el('option','',x[IX[ui]]);p.value=n;i.appendChild(p);});}
 else if(type==='area'){i=el('textarea');i.rows=3;}
 else{i=el('input');i.type=type==='date'?'date':type==='tel'?'tel':'text';if(type==='num'||type==='tel')i.inputMode='numeric';}
 i.id=id;i.name='x'+Math.random().toString(36).slice(2,8);i.autocomplete='off';if(i.tagName!=='SELECT')i.maxLength=type==='area'?4000:200;
 i.value=vals[k]==null?'':vals[k];i.oninput=i.onchange=function(){vals[k]=i.value;};
 var row=el('div','in');row.appendChild(i);
 if((type==='text'||type==='area')&&SR&&k!=='acno')row.appendChild(mic(i));
 w.appendChild(row);return w;
}
function form(){
 var t=cur,b=$('fields');b.textContent='';put($('formTitle'),t.n);
 var sel=$('dlang2');sel.value=doc;
 notes($('formNote'),t,false);
 if(!vals.today)vals.today=new Date().getFullYear()+'-'+('0'+(new Date().getMonth()+1)).slice(-2)+'-'+('0'+new Date().getDate()).slice(-2);
 t.f.split(' ').forEach(function(k){var q=/\*$/.test(k);k=k.replace('*','');if(k==='rel'&&!(doc in IX))return;var d=R.F[k];b.appendChild(field(k,q,d[0],d.slice(1,4),d[4]));});
 var ds=field('district',true,'text',U.dist);b.appendChild(ds);
 var dl=$('dists');dl.textContent='';var st=stateT();((window.RF_DISTRICTS||{})[st[1]]||[]).forEach(function(n){var o=el('option');o.value=n;dl.appendChild(o);});
 if(doc==='en')$('f_district').setAttribute('list','dists');
 b.appendChild(field('today',false,'date',['आवेदन की तारीख','Date on the application','અરજીની તારીખ']));
 var e=$('encs');e.textContent='';var list=(t.d||'').split(' ').filter(Boolean);$('encBox').hidden=!list.length;vals.enc=vals.enc||{};
 list.forEach(function(k){var l=el('label','ck'),c=el('input');c.type='checkbox';c.checked=!!vals.enc[k];c.onchange=function(){vals.enc[k]=c.checked;};l.appendChild(c);var s=el('span');s.appendChild(two(R.D[k]));l.appendChild(s);e.appendChild(l);});
 $('miss').hidden=true;
}
function notes(box,t,full){
 box.textContent='';if(t.r==='A')box.classList.add('amber');else box.classList.remove('amber');
 if(t.nt)box.appendChild(el('p','',R.N[t.nt][IX[ui]]));
 if(full){if(!(doc in IX)){box.appendChild(el('p','',u('lgnote')));box.classList.add('amber');}var p=el('p','',u('general')+' '),s=R.S[t.s],a=el('a','',s[0]);a.href=s[1];a.target='_blank';a.rel='noopener noreferrer';p.appendChild(a);box.appendChild(p);box.appendChild(el('p','',u('next')));}
 box.hidden=!box.childNodes.length;
}
function go(force){
 var t=cur,m=[];if(!(doc in IX)&&!TL[doc]){need(doc).then(function(){go(force);},function(){say('lderr','msg3');});return;}t.f.split(' ').forEach(function(k){if(/\*$/.test(k)){k=k.replace('*','');if(!String(vals[k]==null?'':vals[k]).trim())m.push(R.F[k][IX[ui]+1]);}});
 if(!String(vals.district||'').trim())m.push(u('dist'));
 if(m.length&&!force){var b=$('miss');b.hidden=false;$('missList').textContent=u('miss')+' '+m.join(', ');b.scrollIntoView({block:'center'});return;}
 blocks=build();paper();notes($('docNote'),t,true);mixNote();say('');show('s4');
}

/* ---------- document ---------- */
var MULTI={detail:1,members:1,change:1,request:1,info:1,facts:1};
function dmy(s){var m=/^(\d{4})-(\d\d)-(\d\d)$/.exec(s||'');return m?m[3]+'/'+m[2]+'/'+m[1]:'';}
function val(k){
 var L=IX[doc],num=/#$/.test(k);k=k.replace(/[!#]$/,'');var d=R.F[k],v=vals[k];
 if(k==='relw')return vals.rel===''||vals.rel==null?['पिता/पति','Father/Husband','પિતા/પતિ'][L]:(+vals.rel===2?['पति','Husband','પતિ'][L]:['पिता','Father','પિતા'][L]);
 if(k==='rel'&&(v===''||v==null))return W.relblank[L];
 if(k==='today')return dmy(v);
 if(d&&d[0]==='date')return dmy(v);
 if(d&&d[0]==='select')return v===''||v==null?'':d[4][+v][L];
 v=String(v==null?'':v).trim();if(!v)return '';
 if(!MULTI[k])return v.replace(/\s*\n\s*/g,', ').replace(/,\s*,/g,',').replace(/[।.]+$/,'');
 var ls=v.split(/\n+/).map(function(x){return x.trim();}).filter(Boolean);
 if(num||(k==='info'&&ls.length>1))ls=ls.map(function(x,i){return /^\d+[.)]/.test(x)?x:(i+1)+'. '+x;});
 return ls.join('\n');
}
function fill(s){
 s=s.replace(/\[\[([\s\S]*?)\]\]/g,function(_,x){var ok=true;(x.match(/\{[^}]+\}/g)||[]).forEach(function(m){if(!val(m.slice(1,-1)))ok=false;});return ok?x:'';});
 return s.replace(/\{([^}]+)\}/g,function(_,k){return val(k)||BLANK;});
}
function lines(tpl,out){ // prefixes are read from the template, never from what the person typed
 tpl.replace(/\[\[([\s\S]*?)\]\]/g,function(m){return m.replace(/\n/g,'\u0001');}).split('\n').forEach(function(l){
  var c='',p=l.charAt(0);if(p==='^'){c='c b';l=l.slice(1);}else if(p==='*'){c='b';l=l.slice(1);}else if(p==='>'){c='r';l=l.slice(1);}else if(p==='~'){c='k';l=l.slice(1);}
  fill(l.replace(/\u0001/g,'\n')).split('\n').forEach(function(x){if(x.trim())out.push({t:x.trim(),c:c});});});
}
/* For the other Indian languages the application is a clear letter with "label: value" lines, so grammar stays correct whatever is typed. */
var AU={'old-age-pension':'a_sw','widow-pension':'a_sw','disability-pension':'a_sw','ration-card-new':'a_food','ration-card-correction':'a_food','scholarship':'a_pr','income-certificate':'a_teh','residence-certificate':'a_teh','dm-complaint':'a_dm','sdm-application':'a_sdm','police-complaint':'a_sho','sp-application':'a_sp','rti-application':'a_pio','municipal-complaint':'a_mun','road-cleaning-complaint':'a_mun','bank-account-close':'a_bank','bank-branch-transfer':'a_bank','school-application':'a_pr','birth-certificate':'a_reg','death-certificate':'a_reg'};
var LB={iplace:'place',days:'since',deadrel:'oldrel',syear:'period',whychange:'reason',fault:'detail',lladdr:'address',tnaddr:'address',newagency:'place',nocfor:'purpose'},OP={use:'use',whychange:'why',fault:'flt',what:'wh',mode:'md'};
function build2(){
 var t=cur,P=TL[doc],o=[],i=+$('state').value,sn=(P.states||(LG[doc][4]==='D'?R.ST.map(function(x){return x[0];}):R.ST.map(function(x){return x[1];})))[i];
 function v(k){return OP[k]?(vals[k]===''||vals[k]==null?'':P[OP[k]+vals[k]]):val(k);}
 function row(k){var x=v(k),l=P[LB[k]||k]||'';if(!x&&!new RegExp('(^| )'+k+'\\*').test(t.f))return;if(MULTI[k]&&x){o.push({t:l+':',c:'b'});x.split('\n').forEach(function(y){o.push({t:y,c:'n'});});}else o.push({t:l+': '+(x||BLANK),c:'n'});}
 function sg(l){o.push({t:l+' - '+P.sign+': '+BLANK,c:'k'});}
 var D=(vals.district||'').trim()||BLANK;
 if(t.w){
  o.push({t:P[t.id]+(t.r==='A'&&t.id!=='landlord-noc'?' ('+P.draft+')':''),c:'c b'});o.push({t:P.dt+': '+val('today'),c:''});o.push({t:P.pl+': '+D+', '+sn,c:'n'});
  if(t.id==='affidavit'){['name','father','age','address'].forEach(row);o.push({t:P.oath,c:'b'});(val('facts#')||BLANK).split('\n').forEach(function(x){o.push({t:x,c:''});});o.push({t:P['true'],c:''});sg(P.name+': '+(val('name')||BLANK));return o;}
  keys(t).forEach(row);
  if(t.id==='rent-agreement'){['c1','c2','c3','c4'].forEach(function(k,n){o.push({t:(n+1)+'. '+P[k],c:''});});sg(P.landlord);sg(P.tenant);sg(P.witness+' 1');sg(P.witness+' 2');}
  else{o.push({t:t.id==='landlord-noc'?P.noc:P.rec,c:''});sg(P.landlord);}
  return o;
 }
 var own=/subject/.test(t.f),au=AU[t.id]||(t.c==='power'?'a_el':t.c==='gas'?'a_gas':'a_wat'),ap={'rti-application':'office','police-complaint':'station','bank-account-close':'bank','bank-branch-transfer':'bank','school-application':'school'}[t.id]||(t.c==='gas'?'agency':'');
 o.push({t:P.to,c:'n'});o.push({t:t.id==='general-application'?(val('toany')||BLANK):P[au],c:'n'});if(ap)o.push({t:val(ap)||BLANK,c:'n'});o.push({t:D+', '+sn,c:'n'});
 o.push({t:P.sub+': '+(own?(val('subject')||BLANK):P[t.id]),c:'b'});o.push({t:P.sir,c:''});o.push({t:P.submit,c:''});
 var me=['name','father','husband','age','address','mobile'],ks=keys(t);me.forEach(function(k){if(ks.indexOf(k)>=0)row(k);});
 var rest=ks.filter(function(k){return me.indexOf(k)<0&&['rel','subject','toany',ap].indexOf(k)<0;});
 if(rest.length){o.push({t:P.matter,c:''});rest.forEach(row);}
 o.push({t:P.ask,c:''});o.push({t:P['true'],c:''});o.push({t:P.thanks,c:''});
 o.push({t:P.dt+': '+val('today'),c:'k'});o.push({t:P.pl+': '+D,c:'k n'});o.push({t:P.sign+': '+BLANK,c:'k'});o.push({t:P.name+': '+(val('name')||BLANK),c:'k n'});
 var e=(t.d||'').split(' ').filter(function(k){return k&&vals.enc&&vals.enc[k];});
 if(e.length){o.push({t:P.enc+':',c:'b s'});e.forEach(function(k,n){o.push({t:(n+1)+'. '+P['e_'+k],c:'n'});});}
 return o;
}
function build(){
 if(!(doc in IX))return build2();
 var t=cur,L=IX[doc],o=[],st=stateT();
 if(t.w){lines(t.t[L],o);return o;}
 o.push({t:W.to[L],c:'n'});fill(t.to[L]).split('\n').forEach(function(x){o.push({t:x,c:'n'});});o.push({t:(vals.district||BLANK).trim()+', '+st[L],c:'n'});
 o.push({t:W.sub[L]+fill(t.b[L]),c:'b'});o.push({t:W.sir[L],c:''});
 if(!t.own)lines(W.intro[L],o);
 lines(t.t[L],o);o.push({t:W.thanks[L],c:''});
 var e=(t.d||'').split(' ').filter(function(k){return k&&vals.enc&&vals.enc[k];});
 o.push({t:W.dt[L]+val('today'),c:'k'});o.push({t:W.pl[L]+((vals.district||'').trim()||BLANK),c:'k n'});
 o.push({t:W.sign[L]+BLANK,c:'k'});o.push({t:W.nm[L]+(val('name')||BLANK),c:'k n'});if(val('mobile'))o.push({t:W.mob[L]+val('mobile'),c:'k n'});
 if(e.length){o.push({t:W.enc[L],c:'b s'});e.forEach(function(k,i){o.push({t:(i+1)+'. '+R.D[k][L],c:'n'});});}
 return o;
}
function paper(){var p=$('paper');p.textContent='';p.lang=doc;p.dir=RTL[doc]?'rtl':'ltr';blocks.forEach(function(b){p.appendChild(el('p',b.c,b.t));});}
function read(){ // what is on the paper now, with the person's own edits
 var o=[];Array.prototype.forEach.call($('paper').childNodes,function(n){var c=n.nodeType===1?n.className:'',x=(n.nodeType===1?n.innerText:n.textContent)||'';x.replace(/\u00a0/g,' ').split('\n').forEach(function(l){o.push({t:l.replace(/\s+$/,''),c:c});});});
 while(o.length&&!o[o.length-1].t)o.pop();return o;
}
function mixNote(){
 var s='';Object.keys(vals).forEach(function(k){if(typeof vals[k]==='string')s+=vals[k]+' ';});
 var own=LG[doc][4],bad=Object.keys(SC).some(function(k){return k!==own&&SC[k].test(s);});
 say(bad?'mix':'','mix');
}

/* ---------- PDF: the browser itself shapes the text, so matras and joint letters stay correct ---------- */
var PW=1654,PH=2339,MX=190,MY=170,FS=36,LH=60,BL=42;
function wrap(x,text,max){
 var out=[],line='';text.split(/\s+/).forEach(function(w){
  var tr=line?line+' '+w:w;if(x.measureText(tr).width<=max){line=tr;return;}
  if(line)out.push(line);line='';
  if(x.measureText(w).width<=max){line=w;return;}
  var g=window.Intl&&Intl.Segmenter?Array.from(new Intl.Segmenter(doc).segment(w),function(q){return q.segment;}):Array.from(w);
  g.forEach(function(ch){if(x.measureText(line+ch).width>max){out.push(line);line='';}line+=ch;});});
 out.push(line);return out;
}
function font(b){return (b?'700 ':'400 ')+FS+'px '+(doc==='sd'?'RJSnaskh,':RTL[doc]?'RJSnast,':'')+'RJSdoc';}
async function pages(bl){
 var all=bl.map(function(b){return b.t;}).join(' ')+' 0123456789/';
 await Promise.all([document.fonts.load(font(0),all),document.fonts.load(font(1),all)]);
 var rt=!!RTL[doc];LH=doc==='sd'?70:rt?92:60;BL=doc==='sd'?46:rt?58:42;
 var c=[],x,y,cv;function np(){cv=document.createElement('canvas');cv.width=PW;cv.height=PH;x=cv.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,PW,PH);x.fillStyle='#000';x.textBaseline='alphabetic';x.direction=rt?'rtl':'ltr';x.textAlign='left';c.push([cv,x]);y=MY;}
 np();var bot=PH-MY,max=PW-2*MX;
 function lay(b){x.font=font(/\bb\b/.test(b.c));var ls=b.t?wrap(x,b.t,max):[''];return ls;}
 function gap(b){return /\bn\b/.test(b.c)?0:/\bk\b/.test(b.c)?26:/\bs\b/.test(b.c)?30:16;}
 bl.forEach(function(b,i){
  var ls=lay(b);
  if(/\bk\b/.test(b.c)&&!(i&&/\bk\b/.test(bl[i-1].c))){var h=0;for(var j=i;j<bl.length&&/\bk\b/.test(bl[j].c);j++)h+=lay(bl[j]).length*LH+gap(bl[j]);if(y+h>bot&&h<bot-MY)np();ls=lay(b);}
  if(/\bb\b/.test(b.c)&&y+LH*2.5>bot)np();
  y+=y>MY?gap(b):0;
  ls.forEach(function(l){if(y+LH>bot)np();x.font=font(/\bb\b/.test(b.c));var w=x.measureText(l).width;x.fillText(l,/\bc\b/.test(b.c)?(PW-w)/2:(/\br\b/.test(b.c)!==rt)?PW-MX-w:MX,y+BL);y+=LH;});
 });
 if(c.length>1)c.forEach(function(p,i){p[1].font='400 26px RJSdoc';p[1].direction='ltr';var s=(i+1)+' / '+c.length;p[1].fillText(s,(PW-p[1].measureText(s).width)/2,PH-80);});
 return c.map(function(p){return p[0];});
}
async function pdf(){
 var cs=await pages(read()),enc=new TextEncoder(),parts=[],len=0,off=[];
 function w(d){if(typeof d==='string')d=enc.encode(d);parts.push(d);len+=d.length;}
 function ob(n,s){off[n]=len;w(n+' 0 obj\n'+s+'\nendobj\n');}
 w('%PDF-1.4\n');w(new Uint8Array([37,226,227,207,211,10]));
 var n=cs.length,kids=[];for(var i=0;i<n;i++)kids.push((4+i*3)+' 0 R');
 ob(1,'<</Type/Catalog/Pages 2 0 R>>');ob(2,'<</Type/Pages/Count '+n+'/Kids['+kids.join(' ')+']>>');ob(3,'<</Title(Application)>>');
 for(i=0;i<n;i++){var b=await new Promise(function(r){cs[i].toBlob(r,'image/jpeg',0.86);}),im=new Uint8Array(await b.arrayBuffer()),k=4+i*3,s='q 595.28 0 0 841.89 0 0 cm /I Do Q';
  ob(k,'<</Type/Page/Parent 2 0 R/MediaBox[0 0 595.28 841.89]/Resources<</XObject<</I '+(k+1)+' 0 R>>>>/Contents '+(k+2)+' 0 R>>');
  off[k+1]=len;w((k+1)+' 0 obj\n<</Type/XObject/Subtype/Image/Width '+PW+'/Height '+PH+'/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length '+im.length+'>>\nstream\n');w(im);w('\nendstream\nendobj\n');
  ob(k+2,'<</Length '+s.length+'>>\nstream\n'+s+'\nendstream');}
 var x=len,m=4+n*3;w('xref\n0 '+m+'\n0000000000 65535 f \n');for(i=1;i<m;i++)w(('000000000'+off[i]).slice(-10)+' 00000 n \n');
 w('trailer\n<</Size '+m+'/Root 1 0 R/Info 3 0 R>>\nstartxref\n'+x+'\n%%EOF');
 return new Blob(parts,{type:'application/pdf'});
}
function fname(x){return 'rihai-jan-seva-'+cur.id+'.'+x;}
function save(b,n){var a=el('a');a.href=URL.createObjectURL(b);a.download=n;document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(a.href);},60000);}
function busy(b,f){b.disabled=true;say('');Promise.resolve().then(f).catch(function(e){if(!e||e.name!=='AbortError')say('fail');}).then(function(){b.disabled=false;});}
function plain(){return read().map(function(b){return b.t;}).join('\n');}
async function copy(t){try{await navigator.clipboard.writeText(t);}catch(e){var a=el('textarea');a.value=t;document.body.appendChild(a);a.select();var ok=document.execCommand('copy');a.remove();if(!ok)throw e;}}
function esc(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
function word(){
 var rt=RTL[doc]?' dir="rtl"':'',h='<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word"><head><meta charset="utf-8"><title>Application</title><style>@page{size:A4;margin:2cm 2.3cm}body{font-family:"Nirmala UI","Noto Sans",Mangal,Arial;font-size:12pt;line-height:1.5}p{margin:6pt 0}.c{text-align:center}.r{text-align:right}.b{font-weight:bold}.k{margin:12pt 0 0}.n{margin:0}</style></head><body'+rt+'>'+read().map(function(b){return '<p'+rt+' class="'+b.c+'">'+(esc(b.t)||'&nbsp;')+'</p>';}).join('')+'</body></html>';
 save(new Blob(['\ufeff',h],{type:'application/msword'}),fname('doc'));say('ok_word');
}
function print(){var h=$('printArea');h.textContent='';h.lang=doc;h.dir=RTL[doc]?'rtl':'ltr';read().forEach(function(b){h.appendChild(el('p',b.c,b.t||'\u00a0'));});document.fonts.ready.then(function(){window.print();});}
async function wa(){
 var b=await pdf(),f=new File([b],fname('pdf'),{type:'application/pdf'});
 if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f]});return;}catch(e){if(e.name==='AbortError')return;}}
 save(b,fname('pdf'));say('wa_man');
}

/* ---------- voice ---------- */
var SR=window.SpeechRecognition||window.webkitSpeechRecognition,agreed=false,rec=null,pend=null;
function mic(i){var b=el('button','mic');b.type='button';b.setAttribute('aria-label',U.speak[1]+' · '+u('speak'));b.innerHTML='<i class="fa-solid fa-microphone" aria-hidden="true"></i>';b.onclick=function(){talk(i,b,'msg3');};return b;}
function talk(i,b,m){
 if(!SR){say('novoice',m);i.focus();return;}
 if(rec){rec.stop();return;}
 if(!agreed){pend=[i,b,m];$('consent').showModal();return;}
 var base=i.value.trim(),r=rec=new SR(),got=false,err=false;r.lang=LG[i.id==='need'?spk:doc][3];r.interimResults=true;r.maxAlternatives=1;
 r.onstart=function(){b.classList.add('on');say('listen',m);};
 r.onresult=function(e){var s='';for(var q=0;q<e.results.length;q++)s+=e.results[q][0].transcript;got=!!s;i.value=(base?base+' ':'')+s;i.dispatchEvent(new Event('input'));};
 r.onerror=function(e){err=e.error;};
 r.onend=function(){rec=null;b.classList.remove('on');say(got?'':err==='language-not-supported'?'nolang':'nomic',m);if(got&&i.id==='need')find();};
 try{r.start();}catch(e){rec=null;say('nomic',m);}
}


/* ---------- guided voice mode: the page asks one question at a time, aloud, and writes down the spoken answer ---------- */
var GP={"bn": ["আপনার কী কাজ, বলুন", "আপনি কি এই আবেদনটি চান", "আপনার রাজ্যের নাম বলুন", "আপনার জেলার নাম বলুন", "আপনার আবেদন তৈরি হয়েছে"], "as": ["আপোনাক কি কামৰ বাবে আবেদন লাগে, কওক", "আপোনাক এই আবেদনখন লাগে নেকি", "আপোনাৰ ৰাজ্যৰ নাম কওক", "আপোনাৰ জিলাৰ নাম কওক", "আপোনাৰ আবেদন সাজু হৈছে"], "mr": ["तुमचे काय काम आहे ते सांगा", "तुम्हाला हाच अर्ज हवा आहे का", "तुमच्या राज्याचे नाव सांगा", "तुमच्या जिल्ह्याचे नाव सांगा", "तुमचा अर्ज तयार आहे"], "ne": ["तपाईंलाई के काम छ, भन्नुहोस्", "के तपाईंलाई यही निवेदन चाहिएको हो", "आफ्नो राज्यको नाम भन्नुहोस्", "आफ्नो जिल्लाको नाम भन्नुहोस्", "तपाईंको निवेदन तयार भयो"], "pa": ["ਤੁਹਾਨੂੰ ਕੀ ਕੰਮ ਹੈ, ਦੱਸੋ", "ਕੀ ਤੁਹਾਨੂੰ ਇਹੀ ਅਰਜ਼ੀ ਚਾਹੀਦੀ ਹੈ", "ਆਪਣੇ ਰਾਜ ਦਾ ਨਾਮ ਦੱਸੋ", "ਆਪਣੇ ਜ਼ਿਲ੍ਹੇ ਦਾ ਨਾਮ ਦੱਸੋ", "ਤੁਹਾਡੀ ਅਰਜ਼ੀ ਤਿਆਰ ਹੈ"], "or": ["ଆପଣଙ୍କର କ'ଣ କାମ ଅଛି, କୁହନ୍ତୁ", "ଆପଣଙ୍କୁ ଏହି ଆବେଦନ ଦରକାର କି", "ଆପଣଙ୍କ ରାଜ୍ୟର ନାମ କୁହନ୍ତୁ", "ଆପଣଙ୍କ ଜିଲ୍ଲାର ନାମ କୁହନ୍ତୁ", "ଆପଣଙ୍କ ଆବେଦନ ପ୍ରସ୍ତୁତ ହୋଇଗଲା"], "ta": ["உங்களுக்கு என்ன வேண்டும், சொல்லுங்கள்", "இந்த விண்ணப்பம்தான் வேண்டுமா", "உங்கள் மாநிலத்தின் பெயரைச் சொல்லுங்கள்", "உங்கள் மாவட்டத்தின் பெயரைச் சொல்லுங்கள்", "உங்கள் விண்ணப்பம் தயார்"], "te": ["మీకు ఏ పని కావాలో చెప్పండి", "మీకు ఈ దరఖాస్తే కావాలా", "మీ రాష్ట్రం పేరు చెప్పండి", "మీ జిల్లా పేరు చెప్పండి", "మీ దరఖాస్తు సిద్ధంగా ఉంది"], "kn": ["ನಿಮಗೆ ಏನು ಬೇಕು ಹೇಳಿ", "ನಿಮಗೆ ಇದೇ ಅರ್ಜಿ ಬೇಕೇ", "ನಿಮ್ಮ ರಾಜ್ಯದ ಹೆಸರು ಹೇಳಿ", "ನಿಮ್ಮ ಜಿಲ್ಲೆಯ ಹೆಸರು ಹೇಳಿ", "ನಿಮ್ಮ ಅರ್ಜಿ ಸಿದ್ಧವಾಗಿದೆ"], "ml": ["നിങ്ങൾക്ക് എന്താണ് വേണ്ടതെന്ന് പറയൂ", "ഈ അപേക്ഷയാണോ വേണ്ടത്", "നിങ്ങളുടെ സംസ്ഥാനത്തിന്റെ പേര് പറയൂ", "നിങ്ങളുടെ ജില്ലയുടെ പേര് പറയൂ", "നിങ്ങളുടെ അപേക്ഷ തയ്യാറായി"], "ur": ["آپ کو کیا کام ہے، بتائیے", "کیا آپ کو یہی درخواست چاہیے", "اپنی ریاست کا نام بتائیے", "اپنے ضلع کا نام بتائیے", "آپ کی درخواست تیار ہے"], "mai": ["अहाँकेँ की काज अछि, कहू", "की अहाँकेँ यैह आवेदन चाही", "अपन राज्यक नाम कहू", "अपन जिलाक नाम कहू", "अहाँक आवेदन तैयार अछि"], "kok": ["तुमकां कितें काम आसा तें सांगात", "तुमकां होच अर्ज जाय काय", "तुमच्या राज्याचें नांव सांगात", "तुमच्या जिल्ल्याचें नांव सांगात", "तुमचो अर्ज तयार जाला"], "sa": ["भवतः किं कार्यम् अस्ति, वदतु", "किम् इदमेव आवेदनम् आवश्यकम्", "स्वराज्यस्य नाम वदतु", "स्वजनपदस्य नाम वदतु", "भवतः आवेदनं सिद्धम्"], "sd": ["توهان کي ڪهڙو ڪم آهي، ٻڌايو", "ڇا توهان کي هيءَ درخواست گهرجي", "پنهنجي رياست جو نالو ٻڌايو", "پنهنجي ضلعي جو نالو ٻڌايو", "توهان جي درخواست تيار آهي"], "doi": ["तुसेंगी केह् कम्म ऐ, दस्सो", "के तुसेंगी इ'यै अर्जी चाहिदी ऐ", "अपने राज दा नां दस्सो", "अपने जिले दा नां दस्सो", "तुंदी अर्जी त्यार ऐ"]};
var GQ={need:['आपको क्या काम है? बोलकर बताइए','What do you need? Please say it','તમારે શું કામ છે? બોલીને જણાવો'],pick:['क्या आपको यही आवेदन चाहिए?','Is this the application you need?','શું તમારે આ જ અરજી જોઈએ છે?'],
 state:['आप किस राज्य से हैं?','Which state are you from?','તમે કયા રાજ્યના છો?'],district:['आपका ज़िला कौन सा है?','Which is your district?','તમારો જિલ્લો કયો છે?'],
 name:['आपका पूरा नाम क्या है?','What is your full name?','તમારું પૂરું નામ શું છે?'],father:['आपके पिता या पति का नाम क्या है?','What is your father\'s or husband\'s name?','તમારા પિતા અથવા પતિનું નામ શું છે?'],
 address:['आपका पूरा पता क्या है?','What is your full address?','તમારું પૂરું સરનામું શું છે?'],mobile:['आपका मोबाइल नंबर क्या है?','What is your mobile number?','તમારો મોબાઇલ નંબર શું છે?'],
 age:['आपकी उम्र कितने साल है?','How old are you?','તમારી ઉંમર કેટલા વર્ષ છે?'],income:['आपके परिवार की साल भर की कमाई कितनी है?','What is your family\'s yearly income?','તમારા કુટુંબની વાર્ષિક આવક કેટલી છે?'],
 detail:['पूरी बात बताइए, क्या हुआ?','Please tell the full details','આખી વાત જણાવો, શું થયું?'],request:['आप अधिकारी से क्या चाहते हैं?','What do you want the officer to do?','તમે અધિકારી પાસે શું ઇચ્છો છો?'],
 toany:['किस अधिकारी या दफ़्तर को लिखना है?','Which officer or office is it for?','કયા અધિકારી અથવા કચેરીને લખવાનું છે?'],subject:['एक लाइन में बताइए, किस बारे में है?','In one line, what is it about?','એક લીટીમાં જણાવો, શેના વિશે છે?'],
 enc:['कौन से काग़ज़ साथ लगाएँगे? उन पर छूइए','Which papers will you attach? Tap them','કયા કાગળો જોડશો? તેના પર અડો']};
var GU={ok:['सही है तो पीला बटन दबाइए','If this is correct, press the yellow button'],listen:['सुन रहे हैं… बोलिए','Listening… please speak'],tap:['माइक दबाकर बोलिए','Tap the mic and speak'],more:['और बोलना हो तो माइक फिर दबाइए','Tap the mic again to add more'],
 ten:['मोबाइल नंबर 10 अंकों का होना चाहिए। फिर से बोलिए।','The mobile number must have 10 digits. Please say it again.'],date:['तारीख़ समझ नहीं आई। नीचे छूकर चुनिए।','The date was not clear. Please pick it below.'],
 st:['राज्य समझ नहीं आया। फिर से बोलिए या नीचे से चुनिए।','The state was not clear. Say it again or pick it below.'],opt:['नीचे से एक चुनिए','Choose one below'],nohear:['आवाज़ नहीं आई। माइक दबाकर फिर से बोलिए।','No voice was heard. Tap the mic and speak again.']};
var gs=[],gi=0,gtok=0,DG=[0x966,0x9e6,0xa66,0xae6,0xb66,0xbe6,0xc66,0xce6,0xd66,0x660,0x6f0,0x1c50,0xabf0],AND=/Android/i.test(navigator.userAgent);
function digits(s){return s.replace(/\p{Nd}/gu,function(c){var n=c.codePointAt(0);for(var i=0;i<DG.length;i++)if(n>=DG[i]&&n<DG[i]+10)return String(n-DG[i]);return c;});}
function voice(l){if(!window.speechSynthesis)return null;var p=LG[l][3].slice(0,l==='kok'||l==='mai'||l==='doi'||l==='brx'||l==='mni'||l==='sat'?3:2).toLowerCase(),v=speechSynthesis.getVoices().filter(function(x){var a=x.lang.toLowerCase().replace('_','-').split('-')[0];return a===p;});
 v.sort(function(a,b){return (b.localService?1:0)-(a.localService?1:0)+((/in$/i.test(b.lang)?.5:0)-(/in$/i.test(a.lang)?.5:0));});return v[0]||null;}
function hush(){if(window.speechSynthesis)speechSynthesis.cancel();}
function utter(t,l){return new Promise(function(ok){var v=voice(l);if(!v||!t){ok(false);return;}var x=new SpeechSynthesisUtterance(t.replace(/[()\/_]+/g,' ')),done=false;x.voice=v;x.lang=v.lang.replace('_','-');x.rate=.92;
 function e(){if(!done){done=true;ok(true);}}x.onend=e;x.onerror=e;setTimeout(e,2500+t.length*130);speechSynthesis.speak(x);});}
function gq(k){if(GQ[k])return GQ[k];var d=R.F[k];return [d[1]+' बताइए','Please tell: '+d[2],d[3]+' જણાવો'];}
function spoken(k){ // [text, language]; Hindi is used where the phone has no voice for the chosen language
 if(spk in IX){return [gq(k)[IX[spk]],spk];}
 if(voice(spk)&&TL[spk]&&GP[spk]){var i=['need','pick','state','district'].indexOf(k),P=TL[spk];if(i>=0)return [GP[spk][i],spk];var x=P[(typeof LB!=='undefined'&&LB[k])||k];if(x)return [x+'?',spk];}
 return [gq(k)[0],'hi'];}
function gsay(a){$('gMsg').textContent='';if(a)$('gMsg').appendChild(two([a[0],a[1],a[0]]));}
function gstart(){$('gPicBox').hidden=true;$('gPic').textContent='';pic=null;need(spk).catch(function(){}).then(function(){setDoc(spk);picked=false;vals={};typed='';cur=null;blocks=null;gs=['need'];gi=0;show('g');gask();});}
function gopt(b){$('gOpts').appendChild(b);}
function bigbtn(a,c,f){var b=el('button','go '+c);b.type='button';b.appendChild(two(a));b.onclick=f;return b;}
function gtype(k){return k==='need'?'area':k==='pick'||k==='enc'||k==='state'?k:k==='district'?'text':R.F[k][0];}
function gask(){
 window.scrollTo({top:0});
 var k=gs[gi],t=gtype(k),me=++gtok;if(rec)rec.abort();hush();
 $('gNo').textContent=cur&&gs.length>3?(gi+1)+' / '+gs.length:'';put($('gQ'),gq(k));$('gOpts').textContent='';gsay(null);
 var a=$('gAns'),d=$('gDate'),mult=t==='area';if(pic)$('gPicBox').open=t==='tel'||t==='num'||t==='date'||!(k==='need'?typed:vals[k]);
 a.hidden=!(t==='text'||t==='area'||t==='num'||t==='tel');d.hidden=t!=='date';a.rows=mult?3:1;a.value=k==='need'?typed:(vals[k]||'');d.value=vals[k]||'';
 $('gMic').hidden=t==='enc'||t==='pick'||k==='acno';$('gBack').hidden=gi===0;$('gSkip').hidden=k==='need'||k==='pick'||k==='state';$('gOk').hidden=t==='pick';$('gAgain').hidden=t==='pick'||t==='enc';
 if(k==='pick'){var m=match(typed).slice(0,2),gen=R.T[R.T.length-1];if(!m.length)m=[gen];else if(m.indexOf(gen)<0)m.push(gen);m.forEach(function(x,i){gopt(bigbtn(x.n,i?'alt':'gold',function(){gpick(x);}));});}
 if(t==='state'){var s=el('select');s.id='gState';s.setAttribute('aria-label','State / राज्य');Array.prototype.forEach.call($('state').options,function(o){s.appendChild(o.cloneNode(true));});s.value=$('state').value;s.onchange=function(){$('state').value=s.value;};gopt(s);}
 if(t==='select')R.F[k][4].forEach(function(o,i){gopt(bigbtn(o,String(vals[k])===String(i)?'gold':'alt',function(){vals[k]=String(i);gnext();}));});
 if(k==='enc'){vals.enc=vals.enc||{};cur.d.split(' ').forEach(function(e){var b=bigbtn(R.D[e],vals.enc[e]?'gold':'alt',function(){vals.enc[e]=!vals.enc[e];b.className='go '+(vals.enc[e]?'gold':'alt');b.setAttribute('aria-pressed',!!vals.enc[e]);});gopt(b);});}
 var s2=spoken(k),line=s2[0];
 if(k==='pick'){var f=match(typed)[0]||R.T[R.T.length-1];line=((s2[1] in IX)?f.n[IX[s2[1]]]:(TL[spk][f.id]||''))+'. '+line;}
 utter(line,s2[1]).then(function(){if(me!==gtok)return;var has=k==='need'?typed:vals[k];if(!$('gMic').hidden&&!has)glisten();else if(!$('gMic').hidden){if(has&&!mult){gsay(GU.ok);utter(String(has),spk);}else gsay(mult?GU.more:GU.tap);}});
}
function glisten(){
 var k=gs[gi],t=gtype(k),me=gtok,a=$('gAns'),b=$('gMic');hush();
 if(!SR){gsay([U.novoice[0],U.novoice[1]]);a.focus();return;}
 if(rec){rec.stop();return;}
 var add=t==='area'&&a.value.trim(),r=rec=new SR(),got='',err='';r.lang=LG[spk][3];r.interimResults=true;r.maxAlternatives=1;r.continuous=t==='area'&&!AND;
 r.onstart=function(){b.classList.add('on');gsay(GU.listen);};
 r.onresult=function(e){if(me!==gtok)return;got='';for(var q=0;q<e.results.length;q++)got+=(got?' ':'')+e.results[q][0].transcript.trim();if(!a.hidden){a.value=(add?add+' ':'')+got;gkeep();}else gsay([got,got]);};
 r.onerror=function(e){err=e.error;};
 r.onend=function(){rec=null;b.classList.remove('on');if(me!==gtok)return;
  if(!got){gsay(err==='language-not-supported'?[U.nolang[0],U.nolang[1]]:GU.nohear);return;}
  gheard(k,t,got);};
 try{r.start();}catch(e){rec=null;gsay(GU.tap);}
}
function gkeep(){var k=gs[gi],v=$('gAns').value;if(k==='need')typed=v;else vals[k]=v;}
function fdate(s){ // understands 5/12/2025 and "5 December 2025" with month names of the chosen language
 s=digits(s);var m=/(\d{1,2})\s*[\/.\-]\s*(\d{1,2})\s*[\/.\-]\s*(\d{4})/.exec(s),y,mo,d;
 if(m){d=+m[1];mo=+m[2];y=+m[3];}else{var yy=/(19|20)\d\d/.exec(s),dd=/(?:^|\D)(\d{1,2})(?!\d)/.exec(s);if(!yy||!dd)return '';y=+yy[0];d=+dd[1];var n=norm(s);
  [spk,'hi','en'].some(function(l){for(var i=0;i<12;i++){var w='';try{w=norm(new Intl.DateTimeFormat(l,{month:'long'}).format(new Date(2024,i,15)));}catch(e){}if(w&&!/\d/.test(w)&&(n.indexOf(w)>=0||(w.length>4&&n.indexOf(w.slice(0,4))>=0))){mo=i+1;return true;}}});}
 if(!mo||mo>12||d<1||d>31)return '';var x=new Date(y,mo-1,d);return x.getMonth()===mo-1?y+'-'+('0'+mo).slice(-2)+'-'+('0'+d).slice(-2):'';
}
function fstate(s){var n=' '+norm(s)+' ',al={'यूपी':25,'up':25,'u p':25,'एमपी':12,'mp':12,'m p':12,'uttaranchal':26,'orissa':18,'उड़ीसा':18,'bengal':27,'बंगाल':27,'pondicherry':35,'kashmir':32,'कश्मीर':32,'तमिल नाडु':22,'tamilnadu':22},best=-1,len=0;
 R.ST.forEach(function(t,i){var c=t.slice();if(TL[spk]&&TL[spk].states)c.push(TL[spk].states[i]);c.forEach(function(w){w=norm(w);if(n.indexOf(w)>=0&&w.length>len){best=i;len=w.length;}});});
 if(best<0)Object.keys(al).some(function(w){if(n.indexOf(' '+norm(w)+' ')>=0){best=al[w];return true;}});return best;}
var told=0;
function gheard(k,t,got){
 var a=$('gAns'),me=gtok;if(t!=='state')gsay(GU.ok);
 if(t==='tel'){var x=digits(a.value).replace(/\D/g,'');if(x.length>10)x=x.replace(/^(91|0)/,'');a.value=x;gkeep();if(!/^[6-9]\d{9}$/.test(x)){gsay(GU.ten);utter(GU.ten[spk==='en'?1:0],spk==='en'?'en':'hi');return;}}
 else if(t==='num'){var n=digits(got).replace(/(\d)[ ,](?=\d)/g,'$1').match(/\d+/);if(n){a.value=n[0];gkeep();}}
 else if(t==='date'){var f=fdate(got);if(!f){gsay(GU.date);utter(GU.date[spk==='en'?1:0],spk==='en'?'en':'hi');return;}$('gDate').value=f;vals[k]=f;}
 else if(t==='state'){var i=fstate(got);if(i<0){gsay(GU.st);utter(GU.st[spk==='en'?1:0],spk==='en'?'en':'hi');return;}$('state').value=i;$('gState').value=i;gsay([R.ST[i][0],R.ST[i][1]]);}
 else if(t==='select'){var tk=norm(got).split(' '),bi=-1,bs=0;R.F[k][4].forEach(function(o,i){var w=[o[0],o[1],o[2]];var c=TL[spk]&&OP[k]&&TL[spk][OP[k]+i];if(c)w.push(c);var sc=0;norm(w.join(' ')).split(' ').forEach(function(y){if(y.length>2&&tk.indexOf(y)>=0)sc++;});if(sc>bs){bs=sc;bi=i;}});
  if(bi<0){gsay(GU.opt);return;}vals[k]=String(bi);Array.prototype.forEach.call($('gOpts').children,function(b,i){b.className='go '+(i===bi?'gold':'alt');});}
 else if(t==='area')gsay(GU.more);
 $('gOk').focus({preventScroll:true});
 var back=a.hidden?'':a.value;Promise.resolve(back&&t!=='area'?utter(t==='tel'?back.split('').join(' '):back,spk):0).then(function(){if(me===gtok&&!rec&&told<2){told++;utter(GU.ok[spk==='en'?1:0],spk==='en'?'en':'hi');}});
}
function gpick(t){cur=t;prefill(t);var f=['need','pick','state','district'];t.f.split(' ').forEach(function(x){var k=x.replace('*','');if(k==='rel'){if(doc in IX)f.push(k);}else if(/\*$/.test(x)||k==='mobile')f.push(k);});if(t.d)f.push('enc');
 vals.today=new Date().getFullYear()+'-'+('0'+(new Date().getMonth()+1)).slice(-2)+'-'+('0'+new Date().getDate()).slice(-2);gs=f;gi=2;gask();}
function gnext(){
 var k=gs[gi];if(rec)rec.abort();
 if(k==='need'){typed=$('gAns').value.trim();if(!typed){gsay(GU.tap);return;}gs=['need','pick'];}
 if(k==='state'&&$('state').value===''){gsay(GU.st);return;}
 if(k==='mobile'&&vals.mobile&&!/^[6-9]\d{9}$/.test(digits(vals.mobile).replace(/\D/g,''))){gsay(GU.ten);return;}
 if(gi<gs.length-1){gi++;gask();return;}
 gtok++;hush();go(true);var ok=!(spk in IX)&&voice(spk)&&GP[spk];utter(ok?GP[spk][4]:['आपका आवेदन तैयार है। सुनने के लिए सुनें वाला बटन दबाइए।','Your application is ready. Press Listen to hear it.','તમારી અરજી તૈયાર છે.'][spk in IX?IX[spk]:0],ok?spk:(spk in IX?spk:'hi'));
}
function readout(){ // reads the finished application aloud, line by line
 if(window.speechSynthesis&&speechSynthesis.speaking){gtok++;hush();return;}
 if(!voice(doc)){say('noread');return;}
 var me=++gtok,l=read().map(function(b){return b.t;}).filter(Boolean),i=0;say('');(function n(){if(me!==gtok||i>=l.length)return;utter(l[i++].replace(/_{3,}/g,' '),doc).then(n);})();
}

/* ---------- photo of a written note: read on this device with the open-source Tesseract engine (files served from this site) ---------- */
var OL={hi:'hin',en:'eng',gu:'guj',mr:'mar',ne:'nep',bn:'ben',as:'asm',pa:'pan',or:'ori',ta:'tam',te:'tel',kn:'kan',ml:'mal',ur:'urd',ks:'urd',sd:'snd',sa:'san',mai:'hin',doi:'hin',kok:'mar',brx:'hin'},pjob=0,pic=null;
function pmsg(k){$('pMsg').textContent='';if(k)$('pMsg').appendChild(two(U[k]||k));}
function popen(){pjob++;need(spk).catch(function(){});setDoc(spk);picked=false;pic=null;$('pView').textContent='';$('pText').value='';$('pDone').hidden=true;$('pPick').hidden=false;pmsg(null);show('ph');}
function clean(cv){ // evens out shadows so that ink stands out
 var w=cv.width,h=cv.height,x=cv.getContext('2d',{willReadFrequently:true}),b=document.createElement('canvas'),bw=Math.max(8,Math.round(w/24)),bh=Math.max(8,Math.round(h/24));b.width=bw;b.height=bh;var bx=b.getContext('2d');bx.imageSmoothingQuality='high';bx.drawImage(cv,0,0,bw,bh);
 var o=document.createElement('canvas');o.width=w;o.height=h;var ox=o.getContext('2d',{willReadFrequently:true});ox.filter='blur(12px)';ox.imageSmoothingQuality='high';ox.drawImage(b,0,0,w,h);
 var a=x.getImageData(0,0,w,h),g=ox.getImageData(0,0,w,h),d=a.data,q=g.data;for(var i=0;i<d.length;i+=4){var l=.3*d[i]+.59*d[i+1]+.11*d[i+2],m=.3*q[i]+.59*q[i+1]+.11*q[i+2],v=l/(m||1);v=(v-.5)/.42;v=v<0?0:v>1?255:v*255;d[i]=d[i+1]=d[i+2]=v;}
 ox.filter='none';ox.putImageData(a,0,0);return o;}
function lib(){return window.Tesseract?Promise.resolve():new Promise(function(ok,no){var e=document.createElement('script');e.src='js/ocr/tesseract.min.js';e.onload=ok;e.onerror=no;document.head.appendChild(e);});}
async function pread(file){
 var me=++pjob,w=null;$('pPick').hidden=true;$('pDone').hidden=true;pmsg('p_load');
 try{
  var im=await createImageBitmap(file,{imageOrientation:'from-image'}),k=Math.min(1,2000/Math.max(im.width,im.height));
  var cv=document.createElement('canvas');cv.width=Math.round(im.width*k);cv.height=Math.round(im.height*k);cv.getContext('2d').drawImage(im,0,0,cv.width,cv.height);im.close();
  if(me!==pjob)return;pic=cv;$('pView').textContent='';$('pView').appendChild(cv);
 }catch(e){if(me===pjob){pmsg('p_bad');$('pPick').hidden=false;}return;}
 var text='',conf=0;
 if(OL[spk]){try{
  await lib();var base=new URL('js/ocr/',document.baseURI).href;
  w=await Tesseract.createWorker(OL[spk],1,{workerPath:base+'worker.min.js',corePath:base,langPath:base+'lang',workerBlobURL:false,logger:function(m){if(me===pjob&&m.status==='recognizing text'){var p=Math.round(m.progress*100);pmsg([U.p_read[0]+' '+p+'%',U.p_read[1]+' '+p+'%']);}}});
  var out=await w.recognize(clean(cv));text=(out.data.text||'').split('\n').map(function(l){return l.trim();}).filter(function(l){return (l.match(/[\p{L}\p{N}]/gu)||[]).length>1;}).join('\n');conf=out.data.confidence||0;
 }catch(e){text='';console.warn('photo reader',e);}finally{if(w)w.terminate().catch(function(){});}}
 if(me!==pjob)return;$('pDone').hidden=false;$('pText').value=text;
 pmsg(!text||conf<45?'p_weak':'p_check');if(!text)$('pText').rows=3;$('pDone').scrollIntoView({block:'nearest'});
}
// "Name: ..." style lines go straight to the matching question; every answer is still shown for confirmation
var PK={name:'नाम|मेरा नाम|आवेदक का नाम|name|my name',father:'पिता|पिता का नाम|पति|पति का नाम|पिता/पति|पिता / पति|पिता या पति|father|husband|father/husband|father\'s name|husband\'s name',address:'पता|पूरा पता|address',district:'ज़िला|जिला|district',mobile:'मोबाइल|मोबाइल नंबर|फ़ोन|फोन|mobile|phone|mobile number',age:'उम्र|आयु|age',income:'आय|सालाना आय|income',consumer:'उपभोक्ता संख्या|उपभोक्ता नंबर|कनेक्शन नंबर|consumer number',need:'काम|विषय|क्या चाहिए|work|need|subject',state:'राज्य|state'};
function near(w,map){ // tolerates one misread letter in a label
 w=norm(w);if(map[w])return map[w];if(w.length<4)return null;var best=null;Object.keys(map).some(function(q){if(Math.abs(q.length-w.length)>1||q.length<4)return false;var p=[],i,j;for(j=0;j<=q.length;j++)p[j]=j;for(i=1;i<=w.length;i++){var d=p[0];p[0]=i;for(j=1;j<=q.length;j++){var t=p[j];p[j]=Math.min(p[j]+1,p[j-1]+1,d+(w[i-1]===q[j-1]?0:1));d=t;}}if(p[q.length]<=1){best=map[q];return true;}return false;});return best;}
function sort1(text){
 var P=TL[spk]||{},map={},res={},rest=[];Object.keys(PK).forEach(function(k){PK[k].split('|').concat(P[k]?[P[k]]:[]).forEach(function(w){map[norm(w)]=k;});});if(P.sub)map[norm(P.sub)]='need';if(P.pl)map[norm(P.pl)]=map[norm(P.pl)]||'district';
 if(spk==='gu')[['name','નામ'],['father','પિતા'],['father','પિતાનું નામ'],['address','સરનામું'],['district','જિલ્લો'],['mobile','મોબાઇલ'],['age','ઉંમર'],['need','કામ'],['state','રાજ્ય']].forEach(function(z){map[norm(z[1])]=z[0];});
 text.split('\n').forEach(function(l){var m=/^(.{2,40}?)\s*(?:[:;：=?!]|ः(?=\s))\s*[-–]?\s*(.+)$/.exec(l)||/^(.{2,30}?)\s+[-–]\s+(.+)$/.exec(l),k=m&&near(m[1],map);if(!m&&/\p{Nd}{4}/u.test(l)&&near(l.replace(/[\p{Nd}\s\p{P}\p{S}].*$/u,''),map))return;if(k&&!res[k])res[k]=m[2].trim();else rest.push(l);});
 return [res,rest.join('\n')];}
function pgo(){
 var t=$('pText').value.trim(),a=sort1(t);pjob++;vals={};cur=null;blocks=null;typed=a[0].need?(a[0].need+(a[1]?'\n'+a[1]:'')):(a[1]||'');
 Object.keys(a[0]).forEach(function(k){var v=a[0][k];if(k==='need')return;if(k==='state'){var i=fstate(v);if(i>=0)$('state').value=i;return;}if(/^(mobile|age|income|consumer)$/.test(k))return; /* digits read from a photo can be silently wrong, so numbers are always asked */ vals[k]=v;});
 if(pic){$('gPic').textContent='';$('gPic').appendChild(pic);$('gPicBox').hidden=false;}
 gs=typed?['need','pick']:['need'];gi=0;show('g');gask();
}

/* ---------- wiring ---------- */
function langs(e,v){Object.keys(LG).forEach(function(k){var g=LG[k],o=el('option','',g[0]+' · '+g[1]+(g[2]&&g[2]!==g[1]?' · '+g[2]:''));o.value=k;e.appendChild(o);});e.value=v;}
var picked=false;
function setDoc(v){doc=v;$('dlang').value=v;$('dlang2').value=v;need(v).catch(function(){});}
document.addEventListener('DOMContentLoaded',function(){
 var mn=document.querySelector('.rfn-menu');mn.addEventListener('click',function(){var n=$('rfnNav');n.classList.toggle('open');mn.setAttribute('aria-expanded',n.classList.contains('open'));});
 langs($('slang'),'hi');langs($('dlang'),'hi');langs($('dlang2'),'hi');
 $('slang').onchange=function(){spk=this.value;need(spk).catch(function(){});if(!picked)setDoc(spk);};
 $('dlang').onchange=function(){picked=true;setDoc(this.value);};$('dlang2').onchange=function(){picked=true;setDoc(this.value);form();};
 $('state').onchange=function(){say('','msg1');};
 $('bSpeak').onclick=function(){if(agreed){gstart();return;}pend=null;$('consent').showModal();utter(U.c_s[spk==='en'?1:0],spk==='en'?'en':'hi');};
 $('bWrite').onclick=function(){$('byHand').hidden=false;$('byHand').scrollIntoView({block:'start'});};
 $('needMic').onclick=function(){talk($('need'),this,'msg1');};
 $('bPhoto').onclick=popen;$('pCam').onchange=$('pGal').onchange=function(){var f=this.files[0];this.value='';if(f)pread(f);};$('pBtnCam').onclick=function(){$('pCam').click();};$('pBtnGal').onclick=function(){$('pGal').click();};
 $('pAgain').onclick=popen;$('pOk').onclick=pgo;$('pQuit').onclick=function(){pjob++;pic=null;$('pView').textContent='';show('s1');};
 $('gMic').onclick=glisten;$('gOk').onclick=gnext;$('gSkip').onclick=function(){var k=gs[gi];vals[k]=k==='enc'?{}:'';$('gAns').value='';gnext();};$('gAgain').onclick=function(){var k=gs[gi];$('gAns').value='';$('gDate').value='';if(k==='need')typed='';else if(k!=='state')vals[k]='';if(rec)rec.abort();setTimeout(glisten,250);};
 $('gBack').onclick=function(){if(gi>0){gi--;gask();}};$('gHear').onclick=function(){gtok++;if(rec)rec.abort();var x=spoken(gs[gi]);hush();utter(x[0],x[1]);};$('gQuit').onclick=function(){gtok++;if(rec)rec.abort();hush();show('s1');};
 $('gAns').oninput=gkeep;$('gDate').onchange=function(){vals[gs[gi]]=this.value;};$('bHear').onclick=readout;
 if(window.speechSynthesis){speechSynthesis.getVoices();window.addEventListener('pagehide',hush);}
 $('bFind').onclick=find;$('need').addEventListener('keydown',function(e){if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();find();}});
 $('bOther').onclick=function(){typed=$('need').value.trim();open('general-application');};
 $('form').addEventListener('submit',function(e){e.preventDefault();go(false);});$('bAny').onclick=function(){go(true);};$('bBack').onclick=function(){show('s1');};
 $('bPdf').onclick=function(){busy(this,async function(){save(await pdf(),fname('pdf'));say('ok_pdf');});};
 $('bWa').onclick=function(){busy(this,wa);};$('bPrint').onclick=print;$('bWord').onclick=function(){busy(this,word);};
 $('bCopy').onclick=function(){busy(this,async function(){await copy(plain());say('ok_copy');});};
 $('bChange').onclick=function(){form();show('s3');};
 $('bNew').onclick=function(){told=0;pjob++;pic=null;$('gPic').textContent='';$('gPicBox').hidden=true;$('pView').textContent='';$('pText').value='';gtok++;hush();$('gAns').value='';$('gDate').value='';vals={};typed='';blocks=null;cur=null;$('need').value='';$('paper').textContent='';$('printArea').textContent='';$('fields').textContent='';$('hits').hidden=true;show('s1');};
 $('paper').addEventListener('paste',function(e){e.preventDefault();document.execCommand('insertText',false,(e.clipboardData||window.clipboardData).getData('text/plain'));});
 $('cYes').onclick=function(){agreed=true;hush();$('consent').close();if(pend)talk.apply(null,pend);else gstart();};$('cNo').onclick=function(){hush();$('consent').close();if(pend)pend[0].focus();else $('bWrite').onclick();};
 paint();$('tool').hidden=false;
});
})();
