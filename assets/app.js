const $=id=>document.getElementById(id);
function safeStorageGet(key){try{return localStorage.getItem(key)}catch(e){return null}}
function safeStorageSet(key,value){try{localStorage.setItem(key,value);return true}catch(e){return false}}
const DEFAULT_URL='https://rentry.co/spyspy2';
const sample=`[عمومی]
آبشار
کتابخانه
فضانورد
آتشفشان
فرودگاه
رستوران
آسانسور
کارناوال
کارخانه
آزمایشگاه
ایستگاه قطار
پارک آبی
هتل
سیرک
باغ‌وحش
آکواریوم
شهربازی
پل معلق
تونل
فانوس دریایی
رصدخانه
غار
جزیره
بیابان
جنگل
کوهستان
یخچال طبیعی
چشمه آب گرم
بازارچه
نمایشگاه
سالن کنسرت
استخر
سینما
تئاتر
مزرعه
گلخانه
کشتی تفریحی
زیردریایی
ایستگاه فضایی
پناهگاه

[شغل]
پزشک
معلم
آتش‌نشان
معمار
آشپز
خلبان
دندان‌پزشک
پرستار
داروساز
دامپزشک
مهندس
برنامه‌نویس
طراح گرافیک
عکاس
بازیگر
کارگردان
خواننده
نوازنده
نقاش
مجسمه‌ساز
نویسنده
روزنامه‌نگار
وکیل
قاضی
پلیس
کارآگاه
کارمند بانک
حسابدار
کشاورز
باغبان
راننده تاکسی
راننده اتوبوس
مهماندار هواپیما
ملوان
سرباز
فضانورد
دانشمند
باستان‌شناس
مترجم
مکانیک
لوله‌کش
برق‌کار
نجار
جواهرساز
آرایشگر
خیاط
نانوا
قصاب
ماهیگیر
مربی ورزشی
داور فوتبال

[فیلم]
تایتانیک
ماتریکس
شهر اشباح
شوالیه تاریکی
پدرخوانده
باشگاه مشت‌زنی
میان‌ستاره‌ای
تلقین
انگل
اوپنهایمر
تلماسه
پارک ژوراسیک
شیرشاه
داستان اسباب‌بازی
شرک
یخ‌زده
انتقام‌جویان
مرد عنکبوتی
هری پاتر
جنگ ستارگان
ارباب حلقه‌ها
دزدان دریایی کارائیب
جان‌سخت
راکی
آرواره‌ها
بازگشت به آینده
ترمیناتور
بیگانه
گلادیاتور
نجات سرباز رایان
فارست گامپ
رستگاری در شاوشنک
درخشش
روانی
لالالند
مکس دیوانه
شهر خدا
زندگی زیباست
هفت
ممنتو
جزیره شاتر
ویپلش
کوکو
بالا
درون و بیرون
راتاتویی
در جستجوی نمو
پاندای کونگ‌فوکار
کورالاین
هتل ترانسیلوانیا

[حیوان]
شیر
ببر
پنگوئن
اختاپوس
کانگورو
فیل
زرافه
دلفین
کوسه
نهنگ
تمساح
کروکودیل
مار
لاک‌پشت
آفتاب‌پرست
مارمولک
قورباغه
سمندر
عقاب
جغد
شاهین
طاووس
فلامینگو
طوطی
کبوتر
کلاغ
قو
اردک
غاز
مرغ
خروس
شتر
اسب
الاغ
گورخر
کرگدن
اسب آبی
گوزن
آهو
روباه
گرگ
کفتار
خرس قطبی
پاندا
گوریل
میمون
شامپانزه
اورانگوتان
کوالا
تنبل
جوجه‌تیغی
خارپشت
سنجاب
موش
خرگوش
همستر
گربه
سگ
گاو
گوسفند
بز
خوک
خفاش
عنکبوت
عقرب
زنبور
پروانه
سوسک
ملخ
سنجاقک
کفشدوزک
عروس دریایی
ستاره دریایی
خرچنگ
لابستر
اسب دریایی
ماهی بادکنکی
ماهی مرکب

[خوراکی]
پیتزا
قرمه‌سبزی
بستنی
انار
کباب کوبیده
جوجه‌کباب
آبگوشت
قیمه
فسنجان
زرشک‌پلو
باقالی‌پلو
ته‌چین
میرزاقاسمی
کشک بادمجان
آش رشته
عدس‌پلو
لوبیاپلو
ماکارونی
فلافل
سمبوسه
همبرگر
هات‌داگ
ساندویچ
سیب‌زمینی سرخ‌کرده
سوپ
سالاد سزار
سوشی
رامن
پاستا
لازانیا
تاکو
بوریتو
ناچو
پنکیک
وافل
دونات
کروسان
کیک شکلاتی
چیزکیک
تیرامیسو
باقلوا
زولبیا
بامیه
شله‌زرد
فرنی
فالوده
شیر برنج
کلوچه
نان سنگک
نان بربری
نان لواش
پنیر
ماست
دوغ
کشک
ترشی
زیتون
خیارشور
ذرت مکزیکی
پاپ‌کورن
چیپس
پفک
شکلات
آبنبات
ژله
پاستیل
توت‌فرنگی
هندوانه
طالبی
خربزه
آناناس
انبه
موز
نارگیل
آووکادو

[مکان]
برج میلاد
موزه
کویر
فرودگاه
برج آزادی
تخت جمشید
میدان نقش جهان
بازار بزرگ تهران
سی‌وسه‌پل
ارگ بم
کاخ گلستان
دریاچه ارومیه
جزیره کیش
جزیره قشم
جنگل‌های شمال
کوه دماوند
دریای خزر
خلیج فارس
پارک ملت
پارک لاله
ترمینال اتوبوس
ایستگاه مترو
بیمارستان
مدرسه
دانشگاه
بانک
داروخانه
سوپرمارکت
نانوایی
مسجد
کلیسا
کنیسه
هتل
مهمان‌خانه
رستوران
کافه
ساحل
بندر
اسکله
کشتی‌سازی
استادیوم
زمین فوتبال
پیست اسکی
پیست اتومبیل‌رانی
باغ گیاه‌شناسی
باغ‌وحش
آکواریوم
کتابخانه ملی
سالن همایش
سفارت
کاخ
قلعه
معبد
اهرام مصر
برج ایفل
دیوار چین
مجسمه آزادی
کولوسئوم
تاج محل
کوه اورست
گرند کنیون
آبشار نیاگارا
جنگل آمازون

[ورزشی]
فوتبال
بسکتبال
شنا
تنیس
اسکی
والیبال
هندبال
فوتسال
کشتی
بوکس
کاراته
تکواندو
جودو
کونگ‌فو
شمشیربازی
تیراندازی با کمان
وزنه‌برداری
دوومیدانی
ماراتن
دوچرخه‌سواری
کوهنوردی
صخره‌نوردی
موج‌سواری
اسکیت
اسکیت‌بورد
ژیمناستیک
شیرجه
قایقرانی
قایق‌رانی بادبانی
گلف
بیسبال
راگبی
کریکت
بدمینتون
پینگ‌پنگ
اسکواش
بولینگ
بیلیارد
دارت
شطرنج
پاورلیفتینگ
بدنسازی
یوگا
پیلاتس
سوارکاری
اسکیت روی یخ
هاکی روی یخ
هاکی روی چمن
اتومبیل‌رانی
فرمول یک
رالی

[بازی]
The Last of Us
Red Dead Redemption
Minecraft
Bloodborne
Grand Theft Auto V
God of War
God of War Ragnarök
The Witcher 3
Elden Ring
Dark Souls
Sekiro
Ghost of Tsushima
Horizon Zero Dawn
Horizon Forbidden West
Uncharted
Uncharted 4
The Legend of Zelda
Super Mario
Mario Kart
Fortnite
PUBG
Apex Legends
Call of Duty
Counter-Strike 2
Valorant
Overwatch
League of Legends
Dota 2
FIFA
EA Sports FC
eFootball
Rocket League
Fall Guys
Among Us
Roblox
The Sims
Animal Crossing
Stardew Valley
Terraria
Hollow Knight
Celeste
Cuphead
Hades
Dead Cells
Resident Evil
Silent Hill
Outlast
Amnesia
Five Nights at Freddy’s
Metal Gear Solid
Cyberpunk 2077
Baldur’s Gate 3
Final Fantasy VII
Kingdom Hearts
Mortal Kombat
Tekken
Street Fighter
Gran Turismo
Need for Speed
Forza Horizon
Assassin’s Creed
Far Cry
Watch Dogs
Batman: Arkham Knight
Spider-Man
Marvel’s Spider-Man 2
Ghostrunner
It Takes Two
Portal 2
Half-Life
Left 4 Dead

[اشیا و فناوری]
آینه
یخچال
ماشین لباسشویی
مبل
شمع
توستر
ساعت مچی
ساعت شنی
چتر
کوله‌پشتی
مسواک
بالش
عینک
ریموت تلویزیون
ماهی‌تابه
جارو
بطری آب
چراغ‌قوه
شارژر گوشی
پنکه سقفی
خودکار
پاک‌کن
قاشق
چنگال
چاقو
قیچی
کلید
قفل
زنگ در
صندوق پستی
نردبان
طناب
چمدان
چرخ خیاطی
دوربین
میکروفون
بلندگو
هدفون
لپ‌تاپ
تبلت
گوشی هوشمند
ساعت هوشمند
پهپاد
ماهواره
چاپگر سه‌بعدی
هدست واقعیت مجازی
پنل خورشیدی
مودم
روتر
تلسکوپ
میکروسکوپ
قطب‌نما
دماسنج
فشارسنج
استتوسکوپ
ماشین‌حساب
پرینتر
فلش مموری
هارد اکسترنال

[موسیقی]
گیتار
پیانو
ویولن
ویولا
ویولنسل
درامز
تنبک
دف
تار
سه‌تار
سنتور
عود
نی
قانون
کمانچه
ساز دهنی
آکاردئون
ساکسوفون
ترومپت
فلوت
کلارینت
ترومبون
ارگ
گروه کر
ارکستر
اپرا
جاز
راک
پاپ
رپ
هیپ‌هاپ
موسیقی کلاسیک
موسیقی سنتی
بلوز
متال
رگی
فلامنکو
دی‌جی
کنسرت
آلبوم موسیقی
موزیک ویدئو

[کشورها و شهرها]
ایران
ژاپن
چین
فرانسه
ایتالیا
آلمان
اسپانیا
پرتغال
هلند
بلژیک
سوئیس
اتریش
نروژ
سوئد
فنلاند
دانمارک
ایسلند
یونان
ترکیه
مصر
مراکش
آفریقای جنوبی
کنیا
تانزانیا
نیجریه
هند
پاکستان
بنگلادش
تایلند
ویتنام
اندونزی
مالزی
سنگاپور
استرالیا
نیوزیلند
کانادا
آمریکا
مکزیک
برزیل
آرژانتین
شیلی
پرو
کوبا
جامائیکا
امارات
عربستان
قطر
عمان
تهران
اصفهان
شیراز
تبریز
مشهد
رشت
یزد
کاشان
پاریس
لندن
رم
توکیو
سئول
نیویورک
لس‌آنجلس
دبی
استانبول
بارسلونا
آمستردام

[طبیعت و آب‌وهوا]
رعدوبرق
رنگین‌کمان
گردباد
زلزله
سیل
خشکسالی
طوفان
برف‌کوچ
تگرگ
مه
شبنم
یخبندان
کسوف
خسوف
شفق قطبی
آتشفشان
چشمه آب گرم
آبفشان
غار یخی
یخچال طبیعی
تپه شنی
دریاچه
تالاب
باتلاق
رودخانه
رود
دلتا
آب‌سنگ مرجانی
صخره
دره
فلات
جنگل بارانی
ساوانا
توندرا
بیابان نمک
واحه
آبشار

[سرگرمی و فعالیت]
کاراته
آشپزی
شیرینی‌پزی
باغبانی
ماهیگیری
عکاسی
نقاشی
سفالگری
خیاطی
بافتنی
کمپینگ
پیک‌نیک
کوهنوردی
سفر جاده‌ای
کارائوکه
رقص
شطرنج
بازی رومیزی
بازی کارتی
معما
اتاق فرار
شکار گنج
قایق‌سواری
اسکیت
جمع‌آوری تمبر
جمع‌آوری سکه
نجاری
مدل‌سازی
تماشای پرنده‌ها

[شخصیت‌ها و فانتزی]
هری پاتر
شرلوک هولمز
بتمن
سوپرمن
مرد عنکبوتی
جوکر
آیرون‌من
ثور
کاپیتان آمریکا
هالک
واندر وومن
دارث ویدر
یودا
گندالف
فرودو
شرک
السا
میکی‌ماوس
باب اسفنجی
پاتریک
تام و جری
دراکولا
فرانکنشتاین
زامبی
خون‌آشام
گرگینه
اژدها
پری دریایی
جادوگر
شوالیه
دزد دریایی
کارآگاه
نینجا
سامورایی
ربات
فضایی`;
let secretRulesFa=[
'هر بار که کلمه «من» را می‌گویی، برای دو ثانیه بایست.',
'هر بار کسی اسمت را صدا زد، موهایت را مرتب کن.',
'قبل از برداشتن گوشی یا لیوان، یک بار به میز ضربه بزن.',
'هر وقت کسی خندید، تو هم خیلی کوتاه سرت را تکان بده.',
'هنگام حرف زدن، هر چند دقیقه یک بار به ساعتت نگاه کن.',
'هر بار نوبت صحبتت شد، اول گلویت را صاف کن.',
'وقتی کسی سؤال پرسید، قبل از جواب دادن شانه بالا بینداز.',
'هر وقت اسم یک رنگ گفته شد، دستت را برای لحظه‌ای روی شانه‌ات بگذار.',
'هر بار کسی گفت «خب»، یک بار انگشتت را به چانه‌ات بزن.',
'وقتی کسی از جایش بلند شد، تو هم صاف بنشین.',
'هر بار کسی کلمه «نه» را گفت، لبخند کوتاهی بزن.',
'در هر نوبت صحبت، یک بار از عبارت «جالبه» استفاده کن.',
'هر بار کسی به گوشی نگاه کرد، تو هم به اطراف نگاه کن.',
'وقتی کسی نوشیدنی‌اش را برداشت، دست‌هایت را به هم قفل کن.',
'هر بار کسی اسم یک نفر را گفت، سرت را به نشانه تأیید تکان بده.',
'هر وقت کسی خمیازه کشید، یک بار بینی‌ات را لمس کن.',
'در طول بازی، هر چند دقیقه یک بار حالت نشستن خودت را عوض کن.',
'هر بار کسی گفت «من»، یک لحظه از جایت بلند شو و دوباره بنشین.',
'وقتی کسی سؤال بله/خیر پرسید، قبل از جواب یک مکث کوتاه کن.',
'هر بار صدای خنده شنیدی، آستینت را مرتب کن.',
'وقتی کسی به چیزی اشاره کرد، برای یک لحظه به همان سمت نگاه کن.',
'هر بار کسی گفت «واقعاً»، یک بار ابروهایت را بالا ببر.',
'هنگام شروع صحبت، دست‌هایت را برای لحظه‌ای روی زانوهایت بگذار.',
'هر بار کسی گوشی را به نفر بعد داد، یک بار کف دستت را به هم بزن.',
'وقتی کسی اسم یک خوراکی را گفت، لبخند بزن و سرت را تکان بده.',
'هر بار کسی گفت «بازی»، یک بار به میز یا زمین ضربه بزن.',
'وقتی کسی از تو چیزی پرسید، قبل از جواب یک بار به اطراف نگاه کن.',
'هر بار کسی حرفش را با «خب» شروع کرد، صاف بنشین.',
'هر بار کسی دستش را روی صورتش گذاشت، تو هم برای لحظه‌ای چانه‌ات را لمس کن.',
'وقتی کسی گفت «نمی‌دونم»، شانه‌هایت را بالا بینداز.'
];
let secretRulesEn=[
'Whenever you say “I”, stand up briefly for two seconds.',
'Whenever someone says your name, adjust your hair.',
'Tap the table once before picking up your phone or a glass.',
'Whenever someone laughs, give a small nod.',
'Glance at your watch every few minutes while talking.',
'Clear your throat once whenever it is your turn to speak.',
'Before answering a question, briefly shrug your shoulders.',
'Whenever someone names a color, briefly touch your shoulder.',
'Whenever someone says “okay”, tap your chin once.',
'When someone stands up, sit up straight.',
'Whenever someone says “no”, give a quick smile.',
'Use the phrase “interesting” once during each turn.',
'Whenever someone looks at the phone, glance around.',
'When someone picks up a drink, clasp your hands together.',
'Whenever someone says a player’s name, nod once.',
'Whenever someone yawns, briefly touch your nose.',
'Change your sitting position every few minutes.',
'Whenever you say “I”, briefly stand up and sit back down.',
'Pause briefly before answering a yes-or-no question.',
'Whenever you hear laughter, adjust your sleeve.',
'When someone points at something, glance in that direction.',
'Whenever someone says “really”, raise your eyebrows once.',
'At the start of speaking, briefly place your hands on your knees.',
'Whenever the phone is passed, clap your hands once.',
'When someone names a food, smile and nod.',
'Whenever someone says “game”, tap the table or floor once.',
'Before answering a question, glance around briefly.',
'Whenever someone starts with “well”, sit up straight.',
'Whenever someone touches their face, briefly touch your chin.',
'Whenever someone says “I don’t know”, shrug your shoulders.'
];
const translations={
setupEyebrow:'GAME CONFIGURATION',title:'Who is the Spy?',intro:'Pass the phone around. Each player privately checks their role, hides the card, and passes the phone on.',
playersLabel:'Number of players',secretRuleToggle:'Secret behavior rule',secretRuleHint:'A separate behavior rule is shown to regular players, not added to the word categories.',playerNamesLabel:'Player names (optional; one name per line)',namesHint:'If names are entered, player count is set automatically.',timerLabel:'Game timer (optional)',timerOff:'No time limit',timerRemaining:'Time remaining',spyModeLabel:'Number of spies',random:'Random (hidden)',fixed:'Fixed number',spyCountLabel:'Spy count',categoryLabel:'Word category',allCategories:'All categories',start:'Start game',nextWord:'Next word',
privateDeal:'PRIVATE ROLE DISTRIBUTION',faceDown:'SECRET CARD',tapReveal:'Tap the button to reveal',reveal:'Reveal card',seen:'Seen — next player',passPhone:'After viewing your role, hide the card and pass the phone.',
distributionDone:'DISTRIBUTION COMPLETE',readyTitle:'Everyone has seen their role.',readyText:'Put the phone aside and start playing. Watch out for the spy!',newGame:'New game',
wordAdmin:'WORD BANK MANAGEMENT',wordBankTitle:'Manage word bank',wordBankIntro:'Load your private SPY word bank from Rentry, or import text and files directly.',
rentryUrlLabel:'Rentry URL',readRentry:'Read Rentry',refresh:'Refresh',pasteTab:'Paste text',fileTab:'Import file',jsonTab:'Export JSON',pasteLabel:'Paste categorized text here',preview:'Preview',apply:'Apply word bank',chooseFile:'Choose TXT or JSON',importFile:'Import file',jsonHelp:'Export the current word bank as JSON.',exportJson:'Export JSON',resetBank:'Restore sample bank',
spyRole:'YOU ARE THE SPY',spyHint:'You do not know the secret word.',yourWord:'THE SECRET WORD',category:'CATEGORY',player:'PLAYER',of:'OF',bankReady:'Word bank ready',loading:'Loading Rentry…',loaded:'Word bank loaded successfully.',loadFail:'Could not read Rentry. Try importing text or a file.',empty:'No words found. Check your category format.',previewTitle:'Import preview',applied:'Word bank saved on this device.',noWords:'There are no words in this category.',badPlayers:'Enter between 3 and 20 players.',badSpies:'Spy count must be at least 1 and lower than player count.',randomChosen:'A new secret word has been selected.',confirmReplace:'Replace the current word bank with this content?',fileError:'Unsupported or invalid file.',needWords:'Load or import a word bank before starting.',nextConfirm:'Changing the word now restarts distribution from player 1.',resetConfirm:'Restore the sample word bank?',randomCount:'Random spy count selected and kept secret.',dealAgain:'Restart distribution',categoryCount:'words',imported:'Imported'
};
let parsedSecretRules=null;
let lang='fa', bank=parseBank(sample), previewBank=null, game=null, revealed=false, pendingWord=null;
const faDigits=n=>String(n).replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[+d]);
function tr(key){return lang==='en'?(translations[key]||key):(faOriginal[key]||key)}
function setStatus(message,type=''){const el=$('bankStatus');el.textContent=message;el.className='status '+type}
function parseBank(text){
 const out={};let cat='عمومی';let sawHeading=false;let rules=[];
 for(let raw of String(text||'').replace(/\r/g,'').split('\n')){
  const line=raw.trim();if(!line)continue;
  const m=line.match(/^\[\s*(.+?)\s*\]$/);
  if(m){
   cat=m[1].trim();sawHeading=true;
   if(/^(قوانین مخفی|قانون مخفی|قوانین رفتاری|secret rules?|hidden rules?|behavior rules?)$/i.test(cat)){
    cat='__SECRET_RULES__';continue;
   }
   if(cat!=='__SECRET_RULES__'&&!out[cat])out[cat]=[];
   continue;
  }
  const cleaned=line.replace(/^[-•]\s*/,'').trim();if(!cleaned)continue;
  if(cat==='__SECRET_RULES__'){
   if(!rules.some(x=>x.toLocaleLowerCase()===cleaned.toLocaleLowerCase()))rules.push(cleaned);
  }else{
   if(!out[cat])out[cat]=[];
   if(!out[cat].some(x=>x.toLocaleLowerCase()===cleaned.toLocaleLowerCase()))out[cat].push(cleaned);
  }
 }
 parsedSecretRules=rules.length?rules:null;
 return out;
}
function applyImportedSecretRules(rules){
 if(!Array.isArray(rules))return false;
 const clean=[];const seen={};
 for(let i=0;i<rules.length;i++){
  const value=String(rules[i]===null?'':rules[i]).trim();
  const key=value.toLocaleLowerCase();
  if(value&&!seen[key]){clean.push(value);seen[key]=true;}
 }
 if(!clean.length)return false;
 secretRulesFa=clean.slice();
 // User-provided rules are preserved verbatim in either interface language.
 secretRulesEn=clean.slice();
 return true;
}
function normalizeImported(value){
 if(typeof value==='string')return parseBank(value);
 if(value&&typeof value==='object'){
  const source=value.categories||value.words||value;
  const out={};
  for(const [k,v] of Object.entries(source)){
   if(['secretRules','hiddenRules','format','version'].includes(k))continue;
   if(Array.isArray(v))out[k]=[...new Set(v.map(x=>String(x).trim()).filter(Boolean))];
   else if(typeof v==='string')out[k]=parseBank(v)[k]||[];
  }
  return out;
 }
 throw new Error('Invalid format');
}
function totalWords(b){return Object.values(b).reduce((n,a)=>n+a.length,0)}
let validateBankImport=()=>true;
function saveBank(){safeStorageSet('spyspy2_word_bank_v2',JSON.stringify(bank));safeStorageSet('spyspy2_secret_rules_v1',JSON.stringify(secretRulesFa));safeStorageSet('spyspy2_rentry_url',$('rentryUrl').value.trim())}
function renderBank(){
 const cats=Object.entries(bank).filter(([,v])=>v.length);
 const select=$('category'),old=select.value;
 select.innerHTML=`<option value="__all__">${tr('allCategories')}</option>`+cats.map(([k])=>`<option value="${escapeHtml(k)}">${escapeHtml(k)}</option>`).join('');
 if(cats.some(([k])=>k===old))select.value=old;
 $('categoryCounts').innerHTML=cats.map(([k,v])=>`<div class="category-chip"><span>${escapeHtml(k)}</span><b>${v.length} ${tr('categoryCount')}</b></div>`).join('');
 $('bankStatus').textContent=`${tr('bankReady')} · ${cats.length} ${lang==='en'?'categories':'دسته'} · ${totalWords(bank)} ${lang==='en'?'words':'کلمه'}`;
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function preview(b){
 previewBank=b;$('previewBox').classList.remove('hidden');
 const entries=Object.entries(b).filter(([,v])=>v.length);
 const ruleCount=parsedSecretRules?parsedSecretRules.length:0;
 $('previewBox').innerHTML=`<h3>${tr('previewTitle')} · ${totalWords(b)} ${lang==='en'?'words':'کلمه'}</h3>`+entries.map(([k,v])=>`<div class="preview-row"><strong>${escapeHtml(k)}</strong><span>${v.length}</span></div>`).join('')+(ruleCount?`<div class="preview-row secret-preview"><strong>${lang==='en'?'Separate secret behavior rules':'قوانین رفتاری مستقل از کلمات'}</strong><span>${ruleCount}</span></div>`:'');
}
async function fetchRentry(){
 const url=$('rentryUrl').value.trim();
 const m=url.match(/^https?:\/\/(?:www\.)?rentry\.co\/([A-Za-z0-9_-]+)\/?$/i);
 if(!m){setStatus(lang==='en'?'Enter a valid Rentry URL.':'آدرس معتبر Rentry وارد کنید.','error');return}
 const slug=m[1],button=$('readRentryBtn'),oldLabel=button.textContent;
 const bankBeforeRead=bank;
 if(button.disabled)return;
 const isCurrentRead=()=>bank===bankBeforeRead&&!$('adminView').classList.contains('hidden')&&$('rentryUrl').value.trim()===url;
 button.disabled=true;button.textContent=lang==='en'?'Reading…':'در حال خواندن…';
 setStatus(lang==='en'?'Connecting to Rentry…':'در حال اتصال به Rentry…');
 let content='',lastError='';
 const attempts=[];
 // First try the public page directly.
 attempts.push(async()=>{
  const response=await timedRentryFetch('https://rentry.co/'+encodeURIComponent(slug),{cache:'no-store'});
  if(!response.ok)throw new Error('Rentry HTTP '+response.status);
  return extractRentryFromHtml(await response.text());
 });
 // Cross-origin readers allow a locally opened HTML file to attempt a public Rentry read.
 attempts.push(async()=>{
  const response=await timedRentryFetch('https://r.jina.ai/http://rentry.co/'+encodeURIComponent(slug),{cache:'no-store'});
  if(!response.ok)throw new Error('Jina Reader HTTP '+response.status);
  return normalizeRentryText(await response.text());
 });
 attempts.push(async()=>{
  const response=await timedRentryFetch('https://api.allorigins.win/raw?url='+encodeURIComponent('https://rentry.co/'+slug),{cache:'no-store'});
  if(!response.ok)throw new Error('AllOrigins HTTP '+response.status);
  const text=await response.text();
  return /<html|<article|<div/i.test(text)?extractRentryFromHtml(text):normalizeRentryText(text);
 });
 attempts.push(async()=>{
  const response=await timedRentryFetch('https://corsproxy.io/?url='+encodeURIComponent('https://rentry.co/'+slug),{cache:'no-store'});
  if(!response.ok)throw new Error('CORS proxy HTTP '+response.status);
  const text=await response.text();
  return /<html|<article|<div/i.test(text)?extractRentryFromHtml(text):normalizeRentryText(text);
 });
 for(let i=0;i<attempts.length;i++){
  if(!isCurrentRead())break;
  try{
   const result=await attempts[i]();
   if(!isCurrentRead())break;
   if(result&&result.trim()&&totalWords(parseBank(result))){content=result;break;}
   lastError='The response did not contain recognized categorized words';
  }catch(error){lastError=error&&error.message?error.message:String(error);}
 }
 button.disabled=false;button.textContent=oldLabel;
 if(!isCurrentRead())return;
 if(!content.trim()){
  setStatus((lang==='en'
   ?'Rentry could not be read. Check the internet connection or try again; TXT/JSON import remains available. '
   :'خواندن Rentry ناموفق بود. اتصال اینترنت را بررسی کن یا دوباره تلاش کن؛ ورود TXT/JSON همچنان در دسترس است. ')
   +'('+lastError+')','error');
  return;
 }
 const parsed=parseBank(content);
 const importedRules=parsedSecretRules;
 if(!totalWords(parsed)&&!importedRules){
  setStatus(lang==='en'?'The page was reached, but no words or secret rules were recognized.':'صفحه دریافت شد، اما کلمه یا قانون مخفی قابل تشخیصی پیدا نشد.','error');return;
 }
 if(!validateBankImport(parsed))return;
 preview(parsed);
 const count=totalWords(parsed),ruleCount=importedRules?importedRules.length:0;
 if(!confirm(lang==='en'
  ?`Found ${count} words in ${Object.keys(parsed).length} categories and ${ruleCount} secret rules. Replace the current bank?`
  :`${count} کلمه در ${Object.keys(parsed).length} دسته و ${ruleCount} قانون مخفی پیدا شد. اطلاعات فعلی جایگزین شود؟`))return;
 bank=parsed;if(importedRules)applyImportedSecretRules(importedRules);saveBank();renderBank();
 setStatus(lang==='en'
  ?`Successfully imported ${count} words and ${ruleCount} secret rules from Rentry.`
  :`${count} کلمه و ${ruleCount} قانون مخفی با موفقیت از Rentry دریافت و ذخیره شد.`,'success');
}
function normalizeRentryText(text){
 return String(text||'').replace(/^\uFEFF/,'').replace(/\r/g,'')
  .replace(/^Title:.*\n/gmi,'').replace(/^URL Source:.*\n/gmi,'').replace(/^Markdown Content:\s*\n/gmi,'')
  .replace(/^Markdown Content:\s*/gmi,'').trim();
}
function extractRentryFromHtml(html){
 const doc=new DOMParser().parseFromString(html,'text/html');
 // Prefer the actual rendered entry container and avoid page navigation / metadata.
 const selectors=['#entry','.entry-content','.markdown-body','.markdown','#content','main article','article'];
 for(const selector of selectors){
  const node=doc.querySelector(selector);
  if(node){
   const text=(node.innerText||node.textContent||'').replace(/\u00a0/g,' ').trim();
   if(text && (text.includes('[')||text.split(/\r?\n/).length>2))return text;
  }
 }
 // Fallback: remove non-content elements, then isolate the visible text before Rentry controls.
 doc.querySelectorAll('script,style,noscript,nav,header,footer,button,form,svg').forEach(n=>n.remove());
 let text=(doc.body?.innerText||doc.body?.textContent||'').replace(/\u00a0/g,' ').trim();
 const markers=['Warning','You are about to visit a link','Pub:','Edit:','Views:'];
 for(const marker of markers){
  const at=text.indexOf(marker);
  if(at>0)text=text.slice(0,at).trim();
 }
 // Rentry page text is rendered before the footer. Remove common action labels.
 text=text.split(/\r?\n/).filter(line=>!['Raw','PDF','PNG','WebP','JPG','Export','Edit','Cancel'].includes(line.trim())).join('\n').trim();
 const lines=text.split(/\r?\n/);
 const firstCategory=lines.findIndex(line=>/^\s*\[[^\]]+\]\s*$/.test(line));
 if(firstCategory>=0)text=lines.slice(firstCategory).join('\n').trim();
 return text;
}
function chooseWord(){
 const category=$('category').value;
 const pool=category==='__all__'?Object.entries(bank).flatMap(([c,words])=>words.map(word=>({category:c,word}))):(bank[category]||[]).map(word=>({category,word}));
 if(!pool.length){setStatus(tr('noWords'),'error');return null}
 return pool[Math.floor(Math.random()*pool.length)];
}
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function getPlayerNames(){
 return $('playerNames').value.split(/\r?\n/).map(x=>x.trim()).filter(Boolean);
}
function startGame(){
 const names=shuffle(getPlayerNames());
 const n=names.length?names.length:Number($('players').value);
 if(!Number.isInteger(n)||n<3||n>20){setStatus(tr('badPlayers'),'error');return}
 if(!totalWords(bank)){setStatus(tr('needWords'),'error');return}
 let spies;
 if($('spyMode').value==='fixed'){spies=Number($('spyCount').value);if(!Number.isInteger(spies)||spies<1||spies>=n){setStatus(tr('badSpies'),'error');return}}
 else spies=1+Math.floor(Math.random()*Math.min(5,Math.max(1,Math.floor(n/3))));
 const selected=pendingWord||chooseWord();if(!selected)return;pendingWord=null;
 const roles=Array(n).fill(false);shuffle(Array.from({length:n},(_,i)=>i)).slice(0,spies).forEach(i=>roles[i]=true);
 const ruleIndex=Math.floor(Math.random()*secretRulesFa.length);
 const secretRule=$('secretRuleEnabled').checked?{fa:secretRulesFa[ruleIndex],en:secretRulesEn[ruleIndex]}:null;
 game={n,spies,selected,roles,index:0,names:names.length?names:null,timerMinutes:Number($('gameTimer').value)||0,secretRule};
 showView('dealView');renderPlayer();
}
function showView(id){
 ['setupView','dealView','doneView','adminView'].forEach(x=>$(x).classList.toggle('hidden',x!==id));
 $('adminAccessBtn').classList.toggle('hidden',id!=='setupView');
}
function renderPlayer(){
 revealed=false;$('secretCard').classList.remove('flipped');$('revealedFace').classList.remove('spy');
 $('secretText').textContent='';$('secretSub').textContent='';$('secretRuleText').textContent='';$('secretRuleText').classList.add('hidden');
 $('progressText').textContent=game.names?`${game.index+1} ${tr('of')} ${game.n}`:`${tr('player')} ${game.index+1} ${tr('of')} ${game.n}`;
 $('progressBar').style.width=((game.index+1)/game.n*100)+'%';
 $('playerLabel').textContent=game.names?game.names[game.index]:`${tr('player')} ${game.index+1}`;
 const handoff=$('passPhone');
 if(game.names){
  handoff.textContent=lang==='en'?`Pass the phone to ${game.names[game.index]}`:`گوشی را به ${game.names[game.index]} بدهید`;
 }else{
  handoff.textContent=tr('passPhone');
 }
 $('revealBtn').disabled=false;$('seenBtn').disabled=true;
}
$('revealBtn').onclick=()=>{
 if(!game||revealed)return;revealed=true;
 const isSpy=game.roles[game.index];$('revealedFace').classList.toggle('spy',isSpy);
 $('secretText').textContent=isSpy?tr('spyRole'):game.selected.word;
 $('secretSub').textContent=isSpy?'':`${tr('category')}: ${game.selected.category}`;
 $('secretRuleText').textContent=(!isSpy&&game.secretRule)?`${lang==='en'?'SECRET RULE':'قانون مخفی'}: ${game.secretRule[lang]}`:'';
 $('secretRuleText').classList.toggle('hidden',isSpy||!game.secretRule);
 $('secretCard').classList.add('flipped');$('revealBtn').disabled=true;$('seenBtn').disabled=false;
};
$('seenBtn').onclick=()=>{
 if(!game||!revealed)return;
 // Clear the secret immediately before moving to the next player.
 $('secretCard').classList.remove('flipped');$('secretText').textContent='';$('secretSub').textContent='';$('secretRuleText').textContent='';$('secretRuleText').classList.add('hidden');$('secretRuleText').textContent='';$('secretRuleText').classList.add('hidden');
 game.index++;
 if(game.index>=game.n){
 const finishedGame=game;lastSpyGame=game;game=null;showView('doneView');startGameTimer(finishedGame.timerMinutes);return
}
 setTimeout(renderPlayer,180);
};
let timerInterval=null;
function stopGameTimer(){
 if(timerInterval){clearInterval(timerInterval);timerInterval=null}
}
function startGameTimer(minutes){
 stopGameTimer();
 const panel=$('gameTimerPanel'),display=$('timerDisplay');
 if(!minutes){panel.classList.add('hidden');return}
 panel.classList.remove('hidden');
 let remaining=minutes*60;
 const tick=()=>{
  const m=Math.floor(remaining/60),s=remaining%60;
  display.textContent=`${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
  if(remaining<=0){stopGameTimer();display.textContent=lang==='en'?'TIME IS UP':'زمان تمام شد';return}
  remaining--;
 };
 tick();timerInterval=setInterval(tick,1000);
}
$('category').onchange=()=>{pendingWord=null};
$('playerNames').addEventListener('input',()=>{
 const names=getPlayerNames();
 if(names.length)$('players').value=names.length;
});

$('startBtn').onclick=startGame;
function changeSecretWord(){
 const w=chooseWord();if(!w)return;
 if(game&&!confirm(tr('nextConfirm')))return;
 pendingWord=w;
 if(game){
  game.selected=w;game.index=0;
  game.roles=Array(game.n).fill(false);
  shuffle(Array.from({length:game.n},(_,i)=>i)).slice(0,game.spies).forEach(i=>game.roles[i]=true);
  pendingWord=null;showView('dealView');renderPlayer();
 }
 setStatus(tr('randomChosen'),'success');
}
$('dealNextWordBtn').onclick=changeSecretWord;
$('newGameBtn').onclick=()=>{stopGameTimer();game=null;showView('setupView')};

$('adminAccessBtn').onclick=()=>{showView('adminView');renderBank()};
$('backToGameBtn').onclick=()=>{stopGameTimer();showView('setupView')};
$('spyMode').onchange=()=>$('spyCountField').classList.toggle('hidden',$('spyMode').value!=='fixed');
$('readRentryBtn').onclick=fetchRentry;$('refreshBtn').onclick=fetchRentry;
document.querySelectorAll('[data-tab]').forEach(btn=>btn.onclick=()=>{
 document.querySelectorAll('[data-tab]').forEach(b=>b.classList.toggle('active',b===btn));
 ['paste','file','json'].forEach(k=>$(`${k}Panel`).classList.toggle('hidden',k!==btn.dataset.tab));
});
$('previewPasteBtn').onclick=()=>{const b=parseBank($('pasteText').value);if(!totalWords(b)){setStatus(tr('empty'),'error');return}if(validateBankImport(b))preview(b)};
$('applyPasteBtn').onclick=()=>{const b=parseBank($('pasteText').value);if(!totalWords(b)&&!parsedSecretRules){setStatus(tr('empty'),'error');return}if(!validateBankImport(b)||!confirm(tr('confirmReplace')))return;bank=b;if(parsedSecretRules)applyImportedSecretRules(parsedSecretRules);saveBank();renderBank();preview(b);setStatus(tr('applied'),'success')};
$('importFileBtn').onclick=()=>{
 const file=$('fileInput').files && $('fileInput').files[0];if(!file){setStatus(tr('fileError'),'error');return}
 const bankBeforeRead=bank;
 const reader=new FileReader();
 reader.onload=()=>{
  if(bank!==bankBeforeRead||$('adminView').classList.contains('hidden'))return;
  try{
   const raw=String(reader.result||'');let b,importedRules=null;
   if(file.name.toLowerCase().endsWith('.json')){
    parsedSecretRules=null;
    const data=JSON.parse(raw);b=normalizeImported(data);
    importedRules=data.secretRules||data.hiddenRules||null;parsedSecretRules=Array.isArray(importedRules)?importedRules:null;
   }else b=parseBank(raw);
   if(!totalWords(b)&&!parsedSecretRules&&!importedRules)throw new Error('empty');
   if(!validateBankImport(b))return;
   preview(b);if(!confirm(tr('confirmReplace')))return;
   bank=b;if(importedRules)applyImportedSecretRules(importedRules);else if(parsedSecretRules)applyImportedSecretRules(parsedSecretRules);
   saveBank();renderBank();setStatus(tr('applied'),'success');
  }catch(e){setStatus(tr('fileError'),'error')}
 };
 reader.onerror=()=>setStatus(tr('fileError'),'error');
 reader.readAsText(file,'UTF-8');
};
$('exportBtn').onclick=()=>{
 const blob=new Blob([JSON.stringify({format:'spy-word-bank',version:2,categories:bank,secretRules:secretRulesFa},null,2)],{type:'application/json'});
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='spy-word-bank.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1500);
};
$('resetBankBtn').onclick=()=>{if(!confirm(tr('resetConfirm')))return;bank=parseBank(sample);saveBank();renderBank();setStatus(tr('applied'),'success')};
function applyLanguage(){
 document.documentElement.lang=lang;document.documentElement.dir=lang==='en'?'ltr':'rtl';$('langBtn').textContent=lang==='en'?'FA':'EN';
 document.querySelectorAll('[data-i18n]').forEach(el=>{const k=el.dataset.i18n;if(lang==='en')el.textContent=translations[k]||k;else el.textContent=faOriginal[k]||el.textContent});
 $('adminAccessBtn').title=lang==='en'?'Private admin':'مدیریت خصوصی';




 $('backToGameBtn').textContent=lang==='en'?'Back to game':'بازگشت به بازی';




 renderBank();
}
const faOriginal={
 setupEyebrow:'GAME CONFIGURATION',title:'چه کسی جاسوس است؟',intro:'گوشی را بین بازیکنان بچرخانید. هر نفر فقط نقش خودش را ببیند و سپس کارت را مخفی کند.',
 playersLabel:'تعداد بازیکنان',secretRuleToggle:'قوانین مخفی',secretRuleHint:'یک قانون رفتاری جدا از کلمه اصلی به بازیکنان عادی داده می‌شود؛ جاسوس آن را نمی‌بیند.',playerNamesLabel:'نام بازیکنان (اختیاری؛ هر نام در یک خط)',namesHint:'با وارد کردن نام‌ها، تعداد بازیکنان خودکار تعیین می‌شود.',timerLabel:'زمان بازی (اختیاری)',timerOff:'بدون محدودیت زمانی',timerRemaining:'زمان باقی‌مانده',spyModeLabel:'تعداد جاسوس‌ها',random:'تصادفی و مخفی',fixed:'تعداد مشخص',spyCountLabel:'تعداد جاسوس',categoryLabel:'دسته کلمات',allCategories:'همه دسته‌ها',start:'شروع بازی',nextWord:'کلمه بعدی',
 privateDeal:'PRIVATE ROLE DISTRIBUTION',faceDown:'کارت محرمانه',tapReveal:'برای مشاهده، دکمه را بزن',reveal:'مشاهده کارت',seen:'دیدم، نفر بعد',passPhone:'پس از دیدن نقش، گوشی را به نفر بعد بدهید.',
 distributionDone:'DISTRIBUTION COMPLETE',readyTitle:'همه نقش خود را دیدند.',readyText:'حالا گوشی را کنار بگذارید و بازی را شروع کنید. مراقب جاسوس باشید!',newGame:'بازی جدید',
 wordAdmin:'WORD BANK MANAGEMENT',wordBankTitle:'مدیریت بانک کلمات',wordBankIntro:'بانک اختصاصی SPY از Rentry دریافت می‌شود. می‌توانید متن یا فایل را نیز مستقیماً وارد کنید.',
 rentryUrlLabel:'لینک Rentry',readRentry:'خواندن Rentry',refresh:'تازه‌سازی',pasteTab:'چسباندن متن',fileTab:'ورود فایل',jsonTab:'خروجی JSON',pasteLabel:'متن دسته‌بندی‌شده را اینجا قرار بده',preview:'پیش‌نمایش',apply:'اعمال بانک',chooseFile:'انتخاب TXT یا JSON',importFile:'وارد کردن فایل',jsonHelp:'بانک فعلی را به‌صورت JSON دریافت کنید.',exportJson:'خروجی JSON',resetBank:'بازگشت به بانک نمونه',
 privateDeal:"تقسیم محرمانه نقش‌ها",
 distributionDone:"پایان تقسیم نقش‌ها",
 wordAdmin:"مدیریت بانک کلمات",
 bankReady:"بانک کلمات آماده است",
 loading:"در حال دریافت Rentry…",
 loaded:"بانک کلمات با موفقیت دریافت شد.",
 loadFail:"خواندن Rentry ممکن نشد. متن یا فایل را وارد کنید.",
 empty:"کلمه‌ای پیدا نشد. قالب دسته‌بندی را بررسی کنید.",
 previewTitle:"پیش‌نمایش ورود",
 applied:"بانک کلمات روی این دستگاه ذخیره شد.",
 noWords:"در این دسته کلمه‌ای وجود ندارد.",
 badPlayers:"تعداد بازیکنان باید بین ۳ تا ۲۰ باشد.",
 badSpies:"تعداد جاسوس باید حداقل ۱ و کمتر از تعداد بازیکنان باشد.",
 randomChosen:"کلمه محرمانه جدید انتخاب شد.",
 confirmReplace:"بانک کلمات فعلی با این محتوا جایگزین شود؟",
 fileError:"فایل نامعتبر یا پشتیبانی‌نشده است.",
 needWords:"پیش از شروع، بانک کلمات را دریافت یا وارد کنید.",
 nextConfirm:"تغییر کلمه، تقسیم نقش‌ها را از بازیکن اول آغاز می‌کند.",
 resetConfirm:"بانک نمونه جایگزین بانک فعلی شود؟",
 randomCount:"تعداد جاسوس‌ها به‌صورت تصادفی و مخفی انتخاب شد.",
 dealAgain:"شروع دوباره تقسیم نقش‌ها",
 categoryCount:"کلمه",
 imported:"وارد شده",
 spyRole:"شما جاسوس هستید",
 spyHint:"شما کلمه محرمانه را نمی‌دانید.",
 yourWord:"کلمه محرمانه",
 category:"دسته",
 player:"بازیکن",
 of:"از"
};
$('langBtn').onclick=()=>{lang=lang==='fa'?'en':'fa';applyLanguage()};
try{const saved=JSON.parse(safeStorageGet('spyspy2_word_bank_v2')||'null');if(saved&&totalWords(saved))bank=saved;const savedRules=JSON.parse(safeStorageGet('spyspy2_secret_rules_v1')||'null');if(Array.isArray(savedRules)&&savedRules.length)applyImportedSecretRules(savedRules);const url=safeStorageGet('spyspy2_rentry_url');if(url)$('rentryUrl').value=url}catch(e){}
renderBank();
if('serviceWorker'in navigator && location.protocol.startsWith('http'))navigator.serviceWorker.register('./sw.js').catch(()=>{});

async function timedRentryFetch(url,options={}){const c=new AbortController();const t=setTimeout(()=>c.abort(),10000);try{return await fetch(url,{...options,signal:c.signal})}finally{clearTimeout(t)}}
