// Each row covers the primary navigation and registration controls.
// Secondary text falls back to English. Hindi and English use the app dictionaries.
window.RFUI=(()=>{
const rows=`hi|हिन्दी|कानूनी सहायता|मामला दर्ज करें|मेरा मामला|अधिवक्ता|सेवा साथी|इंटर्न|पूरा नाम|मोबाइल नंबर|राज्य|ज़िला|आगे बढ़ें|वापस|होम|कॉल|हमसे जुड़ें|बोलें|लॉगिन|रजिस्टर करें
en|English|Legal support|Register a case|My case|Advocate|Volunteer|Intern|Full name|Mobile number|State|District|Continue|Back|Home|Call|Join us|Speak|Log in|Register
pa|ਪੰਜਾਬੀ|ਕਾਨੂੰਨੀ ਸਹਾਇਤਾ|ਕੇਸ ਦਰਜ ਕਰੋ|ਮੇਰਾ ਕੇਸ|ਵਕੀਲ|ਸੇਵਾ ਸਾਥੀ|ਇੰਟਰਨ|ਪੂਰਾ ਨਾਮ|ਮੋਬਾਈਲ ਨੰਬਰ|ਰਾਜ|ਜ਼ਿਲ੍ਹਾ|ਅੱਗੇ|ਵਾਪਸ|ਮੁੱਖ ਪੰਨਾ|ਕਾਲ|ਸਾਡੇ ਨਾਲ ਜੁੜੋ|ਬੋਲੋ|ਲੌਗ ਇਨ|ਰਜਿਸਟਰ ਕਰੋ
gu|ગુજરાતી|કાનૂની સહાય|કેસ નોંધાવો|મારો કેસ|વકીલ|સ્વયંસેવક|ઇન્ટર્ન|પૂરું નામ|મોબાઇલ નંબર|રાજ્ય|જિલ્લો|આગળ|પાછા|મુખ્ય પૃષ્ઠ|કૉલ|અમારી સાથે જોડાઓ|બોલો|લૉગ ઇન|નોંધણી કરો
mr|मराठी|कायदेशीर मदत|प्रकरण नोंदवा|माझे प्रकरण|वकील|स्वयंसेवक|इंटर्न|पूर्ण नाव|मोबाईल क्रमांक|राज्य|जिल्हा|पुढे जा|मागे|मुख्यपृष्ठ|कॉल|आमच्याशी जोडा|बोला|लॉग इन|नोंदणी करा
bn|বাংলা|আইনি সহায়তা|মামলা নথিভুক্ত করুন|আমার মামলা|আইনজীবী|স্বেচ্ছাসেবক|ইন্টার্ন|পুরো নাম|মোবাইল নম্বর|রাজ্য|জেলা|এগিয়ে যান|ফিরে যান|হোম|কল|আমাদের সঙ্গে যোগ দিন|বলুন|লগ ইন|নিবন্ধন করুন
ta|தமிழ்|சட்ட உதவி|வழக்கைப் பதிவு செய்யவும்|என் வழக்கு|வழக்கறிஞர்|தன்னார்வலர்|பயிற்சியாளர்|முழுப் பெயர்|கைபேசி எண்|மாநிலம்|மாவட்டம்|தொடரவும்|பின்செல்|முகப்பு|அழைப்பு|எங்களுடன் இணையுங்கள்|பேசவும்|உள்நுழைக|பதிவு செய்க
te|తెలుగు|న్యాయ సహాయం|కేసు నమోదు చేయండి|నా కేసు|న్యాయవాది|స్వచ్ఛంద సేవకుడు|ఇంటర్న్|పూర్తి పేరు|మొబైల్ నంబర్|రాష్ట్రం|జిల్లా|కొనసాగించండి|వెనుకకు|హోమ్|కాల్|మాతో చేరండి|మాట్లాడండి|లాగిన్|నమోదు
kn|ಕನ್ನಡ|ಕಾನೂನು ಸಹಾಯ|ಪ್ರಕರಣ ದಾಖಲಿಸಿ|ನನ್ನ ಪ್ರಕರಣ|ವಕೀಲ|ಸ್ವಯಂಸೇವಕ|ಇಂಟರ್ನ್|ಪೂರ್ಣ ಹೆಸರು|ಮೊಬೈಲ್ ಸಂಖ್ಯೆ|ರಾಜ್ಯ|ಜಿಲ್ಲೆ|ಮುಂದೆ|ಹಿಂದೆ|ಮುಖಪುಟ|ಕರೆ|ನಮ್ಮೊಂದಿಗೆ ಸೇರಿ|ಮಾತನಾಡಿ|ಲಾಗಿನ್|ನೋಂದಣಿ
ml|മലയാളം|നിയമ സഹായം|കേസ് രജിസ്റ്റർ ചെയ്യുക|എന്റെ കേസ്|അഭിഭാഷകൻ|സന്നദ്ധപ്രവർത്തകൻ|ഇന്റേൺ|പൂർണ്ണ പേര്|മൊബൈൽ നമ്പർ|സംസ്ഥാനം|ജില്ല|തുടരുക|പിന്നോട്ട്|ഹോം|വിളിക്കുക|ഞങ്ങളോടൊപ്പം ചേരുക|സംസാരിക്കുക|ലോഗിൻ|രജിസ്റ്റർ ചെയ്യുക
ur|اردو|قانونی مدد|مقدمہ درج کریں|میرا مقدمہ|وکیل|رضاکار|انٹرن|پورا نام|موبائل نمبر|ریاست|ضلع|آگے بڑھیں|واپس|ہوم|کال|ہمارے ساتھ جڑیں|بولیں|لاگ ان|رجسٹر کریں
or|ଓଡ଼ିଆ|ଆଇନ ସହାୟତା|ମାମଲା ପଞ୍ଜୀକରଣ କରନ୍ତୁ|ମୋ ମାମଲା|ଓକିଲ|ସ୍ୱେଚ୍ଛାସେବୀ|ଇଣ୍ଟର୍ନ|ପୂରା ନାମ|ମୋବାଇଲ ନମ୍ବର|ରାଜ୍ୟ|ଜିଲ୍ଲା|ଆଗକୁ|ପଛକୁ|ମୂଳପୃଷ୍ଠା|କଲ୍|ଆମ ସହ ଯୋଗ ଦିଅନ୍ତୁ|କୁହନ୍ତୁ|ଲଗ୍ ଇନ୍|ପଞ୍ଜୀକରଣ
as|অসমীয়া|আইনী সহায়|গোচৰ পঞ্জীয়ন কৰক|মোৰ গোচৰ|অধিবক্তা|স্বেচ্ছাসেৱক|ইণ্টাৰ্ন|সম্পূৰ্ণ নাম|মোবাইল নম্বৰ|ৰাজ্য|জিলা|আগবাঢ়ক|উভতি যাওক|মুখ্য পৃষ্ঠা|কল|আমাৰ লগত যোগ দিয়ক|কওক|লগ ইন|পঞ্জীয়ন
mai|मैथिली|कानूनी सहायता|मुकदमा दर्ज करू|हमर मुकदमा|वकील|सेवा साथी|इंटर्न|पूरा नाम|मोबाइल नम्बर|राज्य|जिला|आगाँ बढ़ू|पाछाँ|मुख्य पृष्ठ|कॉल|हमरा सभ सँ जुड़ू|बाजू|लॉग इन|पंजीकरण करू
ne|नेपाली|कानुनी सहयोग|मुद्दा दर्ता गर्नुहोस्|मेरो मुद्दा|वकिल|स्वयंसेवक|इन्टर्न|पूरा नाम|मोबाइल नम्बर|राज्य|जिल्ला|अगाडि|पछाडि|गृहपृष्ठ|कल|हामीसँग जोडिनुहोस्|बोल्नुहोस्|लग इन|दर्ता गर्नुहोस्
doi|डोगरी|कनूनी मदाद|मुकद्दमा दर्ज करो|मेरा मुकद्दमा|वकील|सेवा साथी|इंटर्न|पूरा नांऽ|मोबाइल नंबर|राज्य|जिला|अग्गें|पिच्छें|मुख्य सफा|कॉल|साढ़े कन्नै जुड़ो|बोलो|लॉग इन|पंजीकरण करो
ks|کٲشُر|قانونی مدد|مقدمہ درج کریو|میٛون مقدمہ|وکیل|رضاکار|انٹرن|پوٗرٕ ناو|موبایل نمبر|ریاست|ضلع|برونٛہہ|واپس|ہوم|کال|أسہِ سۭتۍ ملو|وَنیو|لاگ اِن|رجسٹر کریو
sa|संस्कृतम्|विधिसाहाय्यम्|वादं पञ्जीकुरुत|मम वादः|अधिवक्ता|स्वयंसेवकः|प्रशिक्षार्थी|पूर्णं नाम|दूरभाषसङ्ख्या|राज्यम्|जनपदः|अग्रे|पृष्ठतः|मुखपृष्ठम्|दूरभाषः|अस्माभिः सह युज्यध्वम्|वदतु|प्रवेशः|पञ्जीकरणम्
sd|سنڌي|قانوني مدد|ڪيس داخل ڪريو|منهنجو ڪيس|وڪيل|رضاڪار|انٽرن|پورو نالو|موبائل نمبر|رياست|ضلعو|اڳتي|واپس|مک صفحو|ڪال|اسان سان شامل ٿيو|ڳالهايو|لاگ ان|رجسٽر ڪريو
kok|कोंकणी|कायदेशीर मजत|प्रकरण नोंद करात|म्हजें प्रकरण|वकील|स्वयंसेवक|इंटर्न|पुराय नांव|मोबायल क्रमांक|राज्य|जिल्लो|फुडें|फाटीं|मुखेल पान|कॉल|आमचे वांगडा जोडात|उलयात|लॉग इन|नोंदणी करात
mni|মণিপুরী|আইনগী মতেং|কেস রেজিস্টর তৌবিয়ু|ঐগী কেস|উকিল|ভলন্টিয়র|ইন্টর্ন|মপুং ফাবা মিং|মোবাইল নম্বর|রাজ্য|জিলা|মাংদা|হল্লকপা|হোম|কল|ঐখোয়গা লোয়নবিয়ু|ঙাংবিয়ু|লগ ইন|রেজিস্টর তৌবিয়ু
brx|बड़ो|आइनारि मदद|केस रेजिस्टर खालाम|आंनि केस|उकिल|स्वयंसेवक|इन्टार्न|आबुं मुं|मबाइल नाम्बार|राइजो|जिल्ला|सिगां|उनथिं|होम|कल|जोंजों लोगो ला|बुं|लग इन|रेजिस्टर खालाम
sat|ᱥᱟᱱᱛᱟᱲᱤ|ᱟᱹᱭᱤᱱ ᱜᱚᱲᱚ|ᱠᱮᱥ ᱨᱮᱡᱤᱥᱴᱚᱨ|ᱤᱧᱟᱜ ᱠᱮᱥ|ᱩᱠᱤᱞ|ᱥᱮᱵᱟ ᱜᱟᱛᱮ|ᱤᱱᱴᱚᱨᱱ|ᱯᱩᱨᱟᱹ ᱧᱩᱛᱩᱢ|ᱢᱚᱵᱟᱭᱤᱞ ᱱᱚᱢᱵᱚᱨ|ᱨᱟᱡᱽᱭᱚ|ᱡᱤᱞᱟᱹ|ᱢᱟᱲᱟᱝ|ᱛᱟᱭᱚᱢ|ᱚᱲᱟᱜ|ᱠᱚᱞ|ᱟᱞᱮ ᱥᱟᱶ ᱡᱩᱲᱟᱹᱣ|ᱨᱚᱲ|ᱞᱚᱜ ᱤᱱ|ᱨᱮᱡᱤᱥᱴᱚᱨ`.split('\n').map(s=>s.split('|'));
let L=rows[0];try{L=rows.find(x=>x[0]===localStorage.rf_language)||L}catch{}
const hi=L[0]==='hi',text=(h,e)=>hi?h:e,$=id=>document.getElementById(id),make=(tag,c,t)=>{const n=document.createElement(tag);n.className=c||'';if(t)n.textContent=t;return n};
const word={'Full name':8,'Mobile number':9,'State / UT':10,'District':11,'Back':13,'My case':4,'Register your case':3,'Advocate':5,'Seva Sathi':6,'Trainee':7,'Log in':18,'Register':19,'Select state':10,'Select district':11};
const tr=a=>L[word[a[0]]]||(hi?a[1]:a[0])||a[0];
if(!hi&&L[0]!=='en'){
  const note=make('div','langNote','Some instructions are in English. Voice input depends on your device.');
  note.lang='en';note.dir='ltr';document.querySelector('.top').after(note);
}
document.documentElement.lang=L[0];document.documentElement.dir=['ks','ur','sd'].includes(L[0])?'rtl':'ltr';
const lang=$('rfLang');rows.forEach(r=>lang.add(new Option(r[1],r[0],false,r===L)));
lang.onchange=()=>{
 if(document.querySelector('#app form')&&!confirm(text('भाषा बदलने पर अधूरा फॉर्म खाली होगा। जारी रखें?','Changing language clears this form. Continue?'))){lang.value=L[0];return}
 try{localStorage.rf_language=lang.value;location.reload()}catch{alert('Please enable local storage.')}
};
document.querySelectorAll('#nav a').forEach((a,i)=>a.replaceChildren(a.firstElementChild,document.createTextNode([L[14],L[4],L[15],'WhatsApp'][i])));
let active;
function mic(field){
 if(!field||!['name','desc','college','person','distOther'].includes(field.id))return;
 const b=make('button','say',L[17]),status=make('small','sayStatus');b.type='button';
 b.innerHTML='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="9" y="2" width="6" height="13" rx="3"/><path d="M5 10a7 7 0 0 0 14 0M12 17v5m-4 0h8"/></svg>'+L[17];
 status.setAttribute('role','status');field.after(b,status);
 const idle=b.innerHTML;
 b.onclick=async()=>{
  if(active){active.stop();return}
  const fail=()=>{status.textContent=text('माइक उपलब्ध नहीं है। कीबोर्ड से लिखें या उसके माइक का इस्तेमाल करें।','Voice unavailable. Type or use your keyboard microphone.')};
  const native=window.Capacitor?.getPlatform?.()==='android'&&window.capacitorExports;
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!native&&!SR)return fail();
  if(!confirm(text('बोली गई बात फ़ोन की आवाज़ पहचान सेवा को भेजी जा सकती है। PIN या OTP न बोलें। आगे बढ़ें?','Speech may be processed by your phone’s speech service. Do not speak a PIN or OTP. Continue?')))return;
  const locale=L[0]+'-IN';
  const put=t=>{if(!field.isConnected||!t)return;field.value=(field.id==='desc'&&field.value?field.value+' ':'')+t.trim();field.dispatchEvent(new Event('input',{bubbles:true}));status.textContent=text('लिखी बात जाँच लें।','Check the text before continuing.')};
  const end=()=>{active=null;b.innerHTML=idle;b.disabled=false};
  status.textContent=text('सुन रहे हैं…','Listening…');
  if(native){
    b.disabled=true;active={stop(){}};
    try{put((await native.registerPlugin('RihaiSpeech').speak({locale})).text)}catch{fail()}finally{end()}return;
  }
  try{
    const r=new SR();active=r;r.lang=locale;r.interimResults=false;r.continuous=false;
    b.textContent=text('रोकें','Stop');r.onresult=e=>put(e.results[0][0].transcript);
    r.onerror=fail;r.onend=()=>{if(status.textContent.endsWith('…'))fail();end()};r.start();
  }catch{fail();end()}
 };
}
window.addEventListener('hashchange',()=>active?.abort?.());
function wizard(role,phone,district){
 const f=$('f'),items=Array.from(f.children),vol=role==='volunteer',extra=role!=='client',start=items.indexOf($('phone'))+1,sec=items.indexOf($('npin'))-1;
 if(vol)items[0].remove();
 const sections=[items.slice(vol?1:0,start),items.slice(start,start+2)];
 if(extra)sections.push(items.slice(start+2,sec));
 sections.push(items.slice(sec,items.indexOf($('err'))));
 const steps=sections.map(nodes=>{let s=make('section','regStep');f.insertBefore(s,$('err'));s.append(...nodes);return s});
 const title=make('div','stepTitle'),bar=make('div','stepBar');f.prepend(title,bar);
 const back=f.parentElement.querySelector('.back'),sb=$('sb'),next=make('button','btn pri',L[12]+'  →');
 next.type='button';next.id='rfNext';sb.before(next);let i=0;
 const num=v=>v.replace(/[٠-٩۰-۹०-९০-৯੦-੯૦-૯୦-୯௦-௯౦-౯೦-೯൦-൯]/g,ch=>String((ch.codePointAt(0)&15)-(ch.codePointAt(0)<0x900?0:6)));
 for(const id of ['phone','npin','npin2','otp']){
  const input=$(id);input.addEventListener('input',()=>{const v=num(input.value);if(v!==input.value)input.value=v},true);
 }
 for(const id of ['name','phone','npin','npin2','state','district','college','course']){
  const e=$(id);if(e?.previousElementSibling?.tagName==='LABEL')e.previousElementSibling.htmlFor=id;
 }
 $('otp').setAttribute('aria-label','OTP');$('err').setAttribute('role','alert');
 mic($('name'));mic($('college'));
 for(const id of ['npin','npin2','otp','phone'])$(id).dir='ltr';
 const check=make('input');check.type='checkbox';check.id='rfAgree';
 const consent=$('otpBox').previousElementSibling,lab=make('label','chk');lab.append(check,document.createTextNode(text('मैंने ऊपर दी गई जानकारी पढ़ी और सहमत हूँ।','I have read and agree to the statement above.')));consent.after(lab);
 const summary=make('div','rfSummary');steps[steps.length-1].prepend(summary);
 title.setAttribute('aria-live','polite');
 const names=[L[8]+' · '+L[9],L[10]+' · '+L[11],...(extra?[L[{advocate:5,volunteer:6,trainee:7}[role]]]:[]),'PIN · OTP'];
 function display(){
  steps.forEach((s,j)=>s.hidden=j!==i);
  title.textContent=(i+1)+' / '+steps.length+'   ·   '+names[i];
  bar.style.setProperty('--progress',(100*(i+1)/steps.length)+'%');
  const fin=i===steps.length-1;next.hidden=fin;sb.hidden=!fin;$('err').hidden=true;
  summary.textContent=[$('name').value.trim(),$('phone').value,district('district','distOther')].filter(Boolean).join('  ·  ');
  window.scrollTo(0,0);
 }
 function error(id,msg){const e=$(id);$('err').hidden=false;$('err').textContent=msg;e.focus();$('err').scrollIntoView({block:'nearest'});return false}
 function valid(){
  if(i===0){
   if(!$('name').value.trim())return error('name',L[8]+' *');
   if(!phone($('phone').value))return error('phone',text('भारत का सही 10 अंकों वाला मोबाइल नंबर लिखें।','Enter a valid 10-digit Indian mobile number.'));
  }
  if(i===1){
   if(!$('state').value)return error('state',L[10]+' *');
   if(!district('district','distOther'))return error($('district').value?'distOther':'district',L[11]+' *');
  }
  if(i===2&&extra){
   if(f.querySelector('[data-pending]'))return error('err',text('पहले चुनी हुई फाइल जोड़ें या हटाएँ।','Confirm or remove the selected file.'));
   if(role==='trainee'&&(!$('college').value.trim()||!$('course').value))return error(!$('college').value.trim()?'college':'course',text('कॉलेज और कोर्स भरें।','Enter college and course.'));
   if(vol){
    const a=$('volId').files[0],b=$('volId2').files[0];
    if(b&&(!a||[a,b].some(x=>x.type==='application/pdf')))return error('err',text('दोनों तरफ की फोटो या एक पूरी PDF पहले खाने में दें।','Attach two photos or one PDF in the first field.'));
    if(!$('volAg').checked||!$('volAge').checked)return error(!$('volAg').checked?'volAg':'volAge',text('आगे जाने से पहले अनुबंध और आयु की पुष्टि करें।','Confirm the agreement and age first.'));
   }
  }
  return true;
 }
 next.onclick=()=>{if(i<steps.length-1&&valid()){i++;display()}};
 back.onclick=()=>{if(sb.disabled)return;if(i){i--;display()}else if(!$('name').value&&!$('phone').value||confirm(text('फॉर्म छोड़ें? भरी जानकारी हट जाएगी।','Leave and discard this form?')))location.hash='#home'};
 f.addEventListener('submit',e=>{
  if(i<steps.length-1){e.preventDefault();e.stopImmediatePropagation();next.click();return}
  if(!check.checked||sb.disabled){e.preventDefault();e.stopImmediatePropagation();if(!check.checked)error('rfAgree',text('पहले सहमति दें।','Please confirm consent.'))}
 },true);
 display();
}
return {L,hi,tr,text,wizard,mic};
})();
