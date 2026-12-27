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
const hi=L[0]==='hi',text=(h,e)=>hi?h:(more([e])||e),$=id=>document.getElementById(id),make=(tag,c,t)=>{const n=document.createElement(tag);n.className=c||'';if(t)n.textContent=t;return n};
const word={'Full name':8,'Mobile number':9,'State / UT':10,'District':11,'Back':13,'My case':4,'Register your case':3,'Advocate':5,'Seva Sathi':6,'Trainee':7,'Log in':18,'Register':19,'Select state':10,'Select district':11};
// Extra labels for common screens (needs native-speaker review). Keys are the English text.
const KEYS=["Install app", "Share case details or check your next hearing date.", "More services", "How it works", "Register with your mobile number and a PIN", "Share the details and documents of the matter", "Our team reviews it and connects you with an advocate", "Privacy policy", "Create a PIN", "Re-enter PIN", "Choose your state first", "Type your district", "Take a photo", "Choose from gallery", "Choose a PDF file", "Enrollment number"];
const MORE={"bn": ["অ্যাপ ইনস্টল করুন", "মামলার তথ্য পাঠান বা পরের শুনানির তারিখ দেখুন।", "অন্যান্য পরিষেবা", "কীভাবে কাজ করে", "মোবাইল নম্বর ও PIN দিয়ে রেজিস্টার করুন", "মামলার বিবরণ ও নথি পাঠান", "আমাদের দল যাচাই করে আপনাকে আইনজীবীর সঙ্গে যুক্ত করে", "গোপনীয়তা নীতি", "একটি PIN তৈরি করুন", "PIN আবার লিখুন", "আগে রাজ্য বেছে নিন", "আপনার জেলা লিখুন", "ছবি তুলুন", "গ্যালারি থেকে বেছে নিন", "PDF ফাইল বেছে নিন", "এনরোলমেন্ট নম্বর"], "mr": ["ॲप इन्स्टॉल करा", "प्रकरणाची माहिती पाठवा किंवा पुढील सुनावणीची तारीख पाहा.", "इतर सेवा", "हे कसे चालते", "मोबाईल नंबर आणि PIN ने नोंदणी करा", "प्रकरणाची माहिती व कागदपत्रे पाठवा", "आमची टीम तपासून तुम्हाला वकिलाशी जोडते", "गोपनीयता धोरण", "PIN तयार करा", "PIN पुन्हा लिहा", "आधी राज्य निवडा", "तुमचा जिल्हा लिहा", "फोटो काढा", "गॅलरीतून निवडा", "PDF फाइल निवडा", "नोंदणी क्रमांक (एनरोलमेंट)"], "gu": ["ઍપ ઇન્સ્ટોલ કરો", "કેસની વિગત મોકલો અથવા આગામી સુનાવણીની તારીખ જુઓ.", "અન્ય સેવાઓ", "કેવી રીતે કામ કરે છે", "મોબાઇલ નંબર અને PIN થી રજિસ્ટર કરો", "કેસની વિગત અને દસ્તાવેજ મોકલો", "અમારી ટીમ તપાસીને તમને વકીલ સાથે જોડે છે", "ગોપનીયતા નીતિ", "PIN બનાવો", "PIN ફરી લખો", "પહેલા રાજ્ય પસંદ કરો", "તમારો જિલ્લો લખો", "ફોટો લો", "ગૅલરીમાંથી પસંદ કરો", "PDF ફાઇલ પસંદ કરો", "એનરોલમેન્ટ નંબર"], "ta": ["செயலியை நிறுவவும்", "வழக்கு விவரங்களை அனுப்புங்கள் அல்லது அடுத்த விசாரணைத் தேதியைப் பாருங்கள்.", "பிற சேவைகள்", "இது எப்படி செயல்படுகிறது", "மொபைல் எண் மற்றும் PIN மூலம் பதிவு செய்யுங்கள்", "வழக்கின் விவரங்களையும் ஆவணங்களையும் அனுப்புங்கள்", "எங்கள் குழு சரிபார்த்து உங்களை வழக்கறிஞருடன் இணைக்கும்", "தனியுரிமைக் கொள்கை", "PIN உருவாக்கவும்", "PIN மீண்டும் உள்ளிடவும்", "முதலில் மாநிலத்தைத் தேர்ந்தெடுக்கவும்", "உங்கள் மாவட்டத்தை எழுதவும்", "புகைப்படம் எடுக்கவும்", "கேலரியிலிருந்து தேர்வு செய்யவும்", "PDF கோப்பைத் தேர்வு செய்யவும்", "பதிவு எண் (என்ரோல்மென்ட்)"], "te": ["యాప్ ఇన్‌స్టాల్ చేయండి", "కేసు వివరాలు పంపండి లేదా తదుపరి విచారణ తేదీ చూడండి.", "ఇతర సేవలు", "ఇది ఎలా పనిచేస్తుంది", "మొబైల్ నంబర్ మరియు PIN తో నమోదు చేసుకోండి", "కేసు వివరాలు, పత్రాలు పంపండి", "మా బృందం పరిశీలించి మిమ్మల్ని న్యాయవాదితో కలుపుతుంది", "గోప్యతా విధానం", "PIN సృష్టించండి", "PIN మళ్ళీ రాయండి", "ముందుగా రాష్ట్రం ఎంచుకోండి", "మీ జిల్లా రాయండి", "ఫోటో తీయండి", "గ్యాలరీ నుంచి ఎంచుకోండి", "PDF ఫైల్ ఎంచుకోండి", "ఎన్‌రోల్‌మెంట్ నంబర్"], "kn": ["ಆ್ಯಪ್ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಿ", "ಪ್ರಕರಣದ ವಿವರ ಕಳುಹಿಸಿ ಅಥವಾ ಮುಂದಿನ ವಿಚಾರಣೆಯ ದಿನಾಂಕ ನೋಡಿ.", "ಇತರ ಸೇವೆಗಳು", "ಇದು ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ", "ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ಮತ್ತು PIN ಮೂಲಕ ನೋಂದಾಯಿಸಿ", "ಪ್ರಕರಣದ ವಿವರ ಮತ್ತು ದಾಖಲೆ ಕಳುಹಿಸಿ", "ನಮ್ಮ ತಂಡ ಪರಿಶೀಲಿಸಿ ನಿಮ್ಮನ್ನು ವಕೀಲರೊಂದಿಗೆ ಸಂಪರ್ಕಿಸುತ್ತದೆ", "ಗೌಪ್ಯತಾ ನೀತಿ", "PIN ರಚಿಸಿ", "PIN ಮತ್ತೆ ಬರೆಯಿರಿ", "ಮೊದಲು ರಾಜ್ಯ ಆಯ್ಕೆಮಾಡಿ", "ನಿಮ್ಮ ಜಿಲ್ಲೆ ಬರೆಯಿರಿ", "ಫೋಟೋ ತೆಗೆಯಿರಿ", "ಗ್ಯಾಲರಿಯಿಂದ ಆಯ್ಕೆಮಾಡಿ", "PDF ಫೈಲ್ ಆಯ್ಕೆಮಾಡಿ", "ಎನ್‌ರೋಲ್‌ಮೆಂಟ್ ಸಂಖ್ಯೆ"], "ml": ["ആപ്പ് ഇൻസ്റ്റാൾ ചെയ്യുക", "കേസ് വിവരങ്ങൾ അയയ്ക്കുക അല്ലെങ്കിൽ അടുത്ത വാദം കേൾക്കുന്ന തീയതി നോക്കുക.", "മറ്റ് സേവനങ്ങൾ", "ഇത് എങ്ങനെ പ്രവർത്തിക്കുന്നു", "മൊബൈൽ നമ്പറും PIN ഉം ഉപയോഗിച്ച് രജിസ്റ്റർ ചെയ്യുക", "കേസിന്റെ വിവരങ്ങളും രേഖകളും അയയ്ക്കുക", "ഞങ്ങളുടെ ടീം പരിശോധിച്ച് നിങ്ങളെ അഭിഭാഷകനുമായി ബന്ധിപ്പിക്കുന്നു", "സ്വകാര്യതാ നയം", "PIN ഉണ്ടാക്കുക", "PIN വീണ്ടും എഴുതുക", "ആദ്യം സംസ്ഥാനം തിരഞ്ഞെടുക്കുക", "നിങ്ങളുടെ ജില്ല എഴുതുക", "ഫോട്ടോ എടുക്കുക", "ഗാലറിയിൽ നിന്ന് തിരഞ്ഞെടുക്കുക", "PDF ഫയൽ തിരഞ്ഞെടുക്കുക", "എൻറോൾമെന്റ് നമ്പർ"], "pa": ["ਐਪ ਇੰਸਟਾਲ ਕਰੋ", "ਕੇਸ ਦੀ ਜਾਣਕਾਰੀ ਭੇਜੋ ਜਾਂ ਅਗਲੀ ਸੁਣਵਾਈ ਦੀ ਤਾਰੀਖ਼ ਵੇਖੋ।", "ਹੋਰ ਸੇਵਾਵਾਂ", "ਇਹ ਕਿਵੇਂ ਕੰਮ ਕਰਦਾ ਹੈ", "ਮੋਬਾਈਲ ਨੰਬਰ ਅਤੇ PIN ਨਾਲ ਰਜਿਸਟਰ ਕਰੋ", "ਮਾਮਲੇ ਦੀ ਜਾਣਕਾਰੀ ਅਤੇ ਦਸਤਾਵੇਜ਼ ਭੇਜੋ", "ਸਾਡੀ ਟੀਮ ਜਾਂਚ ਕੇ ਤੁਹਾਨੂੰ ਵਕੀਲ ਨਾਲ ਜੋੜਦੀ ਹੈ", "ਗੋਪਨੀਯਤਾ ਨੀਤੀ", "PIN ਬਣਾਓ", "PIN ਦੁਬਾਰਾ ਲਿਖੋ", "ਪਹਿਲਾਂ ਰਾਜ ਚੁਣੋ", "ਆਪਣਾ ਜ਼ਿਲ੍ਹਾ ਲਿਖੋ", "ਫੋਟੋ ਖਿੱਚੋ", "ਗੈਲਰੀ ਵਿੱਚੋਂ ਚੁਣੋ", "PDF ਫਾਈਲ ਚੁਣੋ", "ਐਨਰੋਲਮੈਂਟ ਨੰਬਰ"], "or": ["ଆପ୍ ଇନଷ୍ଟଲ୍ କରନ୍ତୁ", "ମାମଲାର ସୂଚନା ପଠାନ୍ତୁ କିମ୍ବା ପରବର୍ତ୍ତୀ ଶୁଣାଣି ତାରିଖ ଦେଖନ୍ତୁ।", "ଅନ୍ୟ ସେବା", "ଏହା କିପରି କାମ କରେ", "ମୋବାଇଲ ନମ୍ବର ଓ PIN ସହ ପଞ୍ଜିକରଣ କରନ୍ତୁ", "ମାମଲାର ବିବରଣୀ ଓ କାଗଜପତ୍ର ପଠାନ୍ତୁ", "ଆମ ଦଳ ଯାଞ୍ଚ କରି ଆପଣଙ୍କୁ ଓକିଲଙ୍କ ସହ ଯୋଡ଼େ", "ଗୋପନୀୟତା ନୀତି", "ଏକ PIN ତିଆରି କରନ୍ତୁ", "PIN ପୁଣି ଲେଖନ୍ତୁ", "ପ୍ରଥମେ ରାଜ୍ୟ ବାଛନ୍ତୁ", "ଆପଣଙ୍କ ଜିଲ୍ଲା ଲେଖନ୍ତୁ", "ଫଟୋ ଉଠାନ୍ତୁ", "ଗ୍ୟାଲେରୀରୁ ବାଛନ୍ତୁ", "PDF ଫାଇଲ ବାଛନ୍ତୁ", "ଏନରୋଲମେଣ୍ଟ ନମ୍ବର"], "as": ["এপ ইনষ্টল কৰক", "গোচৰৰ তথ্য পঠিয়াওক বা পৰৱৰ্তী শুনানিৰ তাৰিখ চাওক।", "অন্যান্য সেৱা", "ই কেনেকৈ কাম কৰে", "মোবাইল নম্বৰ আৰু PIN ৰে পঞ্জীয়ন কৰক", "গোচৰৰ বিৱৰণ আৰু নথি পঠিয়াওক", "আমাৰ দলে পৰীক্ষা কৰি আপোনাক অধিবক্তাৰ সৈতে সংযোগ কৰে", "গোপনীয়তা নীতি", "এটা PIN বনাওক", "PIN আকৌ লিখক", "প্ৰথমে ৰাজ্য বাছনি কৰক", "আপোনাৰ জিলা লিখক", "ফটো তোলক", "গেলাৰীৰ পৰা বাছক", "PDF ফাইল বাছক", "এনৰোলমেণ্ট নম্বৰ"], "ur": ["ایپ انسٹال کریں", "مقدمے کی تفصیل بھیجیں یا اگلی پیشی کی تاریخ دیکھیں۔", "دیگر خدمات", "یہ کیسے کام کرتا ہے", "موبائل نمبر اور PIN سے رجسٹر کریں", "مقدمے کی تفصیل اور کاغذات بھیجیں", "ہماری ٹیم جانچ کر آپ کو وکیل سے جوڑتی ہے", "رازداری کی پالیسی", "PIN بنائیں", "PIN دوبارہ لکھیں", "پہلے ریاست منتخب کریں", "اپنا ضلع لکھیں", "تصویر لیں", "گیلری سے منتخب کریں", "PDF فائل منتخب کریں", "انرولمنٹ نمبر"], "ne": ["एप इन्स्टल गर्नुहोस्", "मुद्दाको जानकारी पठाउनुहोस् वा अर्को सुनुवाइको मिति हेर्नुहोस्।", "अन्य सेवा", "यसले कसरी काम गर्छ", "मोबाइल नम्बर र PIN बाट दर्ता गर्नुहोस्", "मुद्दाको विवरण र कागजात पठाउनुहोस्", "हाम्रो टोलीले जाँचेर तपाईंलाई अधिवक्तासँग जोड्छ", "गोपनीयता नीति", "PIN बनाउनुहोस्", "PIN फेरि लेख्नुहोस्", "पहिले राज्य छान्नुहोस्", "आफ्नो जिल्ला लेख्नुहोस्", "फोटो खिच्नुहोस्", "ग्यालरीबाट छान्नुहोस्", "PDF फाइल छान्नुहोस्", "इनरोलमेन्ट नम्बर"]};
const more=a=>{const m=/^([^A-Za-z0-9]*)(.*)$/.exec(a[0]||''),i=KEYS.indexOf(m[2]),v=i<0?undefined:(MORE[L[0]]||[])[i];return v&&m[1]+v};
const tr=a=>L[word[a[0]]]||more(a)||(hi?a[1]:a[0])||a[0];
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
