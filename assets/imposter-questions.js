// Built-in Imposter bank. Rows use question | first situation | second situation.
const clonyImposterQuestions = {
  "مهمونی و مناسبت / Parties and occasions": [
    "چند نفر دعوت می‌کنی؟ / How many people would you invite? | تولد / Birthday party | عروسی / Wedding",
    "چند ساعت می‌مونی؟ / How many hours would you stay? | مهمونی فامیلی / Family get-together | دورهمی با رفقا / Hangout with friends",
    "چقدر برای هدیه خرج می‌کنی؟ / How much would you spend on a gift? | تولد دوستت / Friend’s birthday | خانه‌نو دوستت / Friend’s housewarming",
    "چه آهنگی می‌ذاری؟ / What song would you put on? | جشن فارغ‌التحصیلی / Graduation party | مهمونی خونهٔ دوستت / House party",
    "چقدر طول می‌کشه آماده شی؟ / How long would it take you to get ready? | شام با دوستات / Dinner with friends | جشن عقد / Engagement party",
    "با چی از مهمون پذیرایی می‌کنی؟ / What would you serve your guests? | مهمون سرزده / Unexpected visitors | مهمونی تولد / Birthday guests",
    "چند تا عکس می‌گیری؟ / How many photos would you take? | سفر یه‌روزه / Day trip | عروسی دوستت / Friend’s wedding",
    "وقت برگشت چی با خودت میاری؟ / What would you bring back? | سفر تفریحی / Vacation | مهمونی شام / Dinner party",
    "چه بازی‌ای پیشنهاد می‌دی؟ / What game would you suggest? | شب یلدا با فامیل / Family holiday gathering | شب بازی با دوستات / Game night with friends",
    "با چه چیزی می‌شه جمع رو خندوند؟ / What would make the group laugh? | دورهمی همکارها / Work get-together | جمع دوستای قدیمی / Old friends’ reunion"
  ],
  "سفر و بیرون‌گردی / Travel and outings": [
    "چقدر زودتر می‌رسی؟ / How early would you arrive? | فرودگاه / Airport | ایستگاه قطار / Train station",
    "چه خوراکی با خودت می‌بری؟ / What snack would you bring? | سینما / Cinema | سفر جاده‌ای / Road trip",
    "بدترین چیزی که می‌تونی جا بذاری چیه؟ / What’s the worst thing to forget? | پیک‌نیک / Picnic | کمپ شبانه / Overnight camping",
    "اول از چی عکس می‌گیری؟ / What would you photograph first? | کویر / Desert | کنار دریا / Seaside",
    "دوست داری کجا بشینی؟ / Where would you sit? | اتوبوس بین‌شهری / Intercity bus | هواپیما / Airplane",
    "چی می‌تونه کل برنامه رو خراب کنه؟ / What could ruin the whole plan? | سفر ساحلی / Beach trip | کوه‌پیمایی / Hike",
    "اول چی رو چک می‌کنی؟ / What would you check first? | اتاق هتل / Hotel room | خونهٔ اجاره‌ای سفر / Vacation rental",
    "اگه یه ساعت وقت اضافه داشته باشی چی کار می‌کنی؟ / What would you do with a spare hour? | فرودگاه / Airport | مرکز خرید / Shopping mall",
    "برای صبحونه چی می‌خوری؟ / What would you eat for breakfast? | صبحونهٔ هتل / Hotel breakfast | صبحونه توی کمپ / Camp breakfast",
    "چه لباسی حتماً با خودت می‌بری؟ / What piece of clothing would you definitely pack? | سفر شمال / Trip to a rainy coast | سفر زمستونی / Winter trip",
    "اول چه چیزی رو سرچ می‌کنی؟ / What would you look up first? | سفر به یه شهر جدید / Visiting a new city | اسباب‌کشی به یه محلهٔ جدید / Moving to a new neighborhood",
    "بهترین جاش برای عکس کجاست؟ / Where’s the best spot for a photo? | باغ / Garden | ساحل / Beach"
  ],
  "خوراکی و خرید / Food and shopping": [
    "چقدر انعام می‌دی؟ / How much would you tip? | رستوران / Restaurant | آرایشگاه / Hair salon",
    "اول چی سفارش می‌دی؟ / What would you order first? | کافه / Café | آبمیوه‌فروشی / Juice bar",
    "اگه فقط یه چیز برداری، چی برمی‌داری؟ / If you could pick just one thing, what would it be? | قنادی / Pastry shop | بستنی‌فروشی / Ice cream shop",
    "چقدر منتظر می‌مونی؟ / How long would you wait? | صف نونوایی / Bakery queue | صف یه رستوران معروف / Line at a popular restaurant",
    "اول چی می‌خری؟ / What would you buy first? | سوپرمارکت / Supermarket | بازار محلی / Street market",
    "چه غذایی می‌بری؟ / What food would you bring? | پیک‌نیک / Picnic | مهمونی که هرکی یه غذا میاره / Potluck",
    "چه رنگی انتخاب می‌کنی؟ / What color would you choose? | کیف سفر / Travel bag | کفش ورزشی / Sneakers",
    "چی رو به دوستت پیشنهاد می‌دی امتحان کنه؟ / What would you tell a friend to try? | فودکورت / Food court | جشنوارهٔ غذا / Food festival",
    "آخرش چی می‌خوری؟ / What would you eat at the end? | شام بیرون / Dinner out | مهمونی خونه / Dinner at someone’s home",
    "چقدر حاضری خرج کنی؟ / How much would you pay? | بلیط سینما / Movie ticket | بلیط کنسرت / Concert ticket",
    "چه چیزی رو برای فردا کنار می‌ذاری؟ / What would you save for tomorrow? | مهمونی با شام / Dinner party | پختن غذای موردعلاقه‌ت / Cooking your favorite meal"
  ],
  "روزمره و سرگرمی / Everyday life and fun": [
    "چی می‌پوشی؟ / What would you wear? | قرار اول / First date | مصاحبهٔ کاری / Job interview",
    "اول کجاش می‌ری؟ / Where would you head first? | شهربازی / Amusement park | پارک آبی / Water park",
    "با کی می‌ری؟ / Who would you go with? | کنسرت / Concert | مسابقهٔ فوتبال / Football match",
    "چی باعث می‌شه وسطش بخندی؟ / What would make you laugh in the middle of it? | عکس دسته‌جمعی / Group photo | جلسهٔ آنلاین / Online meeting",
    "اول به کی زنگ می‌زنی؟ / Who would you call first? | جا گذاشتن کلید / Locked out | پنچر شدن ماشین / Flat tire",
    "اگه گوشیت شارژ نداشته باشه، حوصله‌ت رو با چی سر می‌بری؟ / What would you do to pass the time with a dead phone? | مطب دکتر / Doctor’s waiting room | آرایشگاه / Hair salon",
    "چه بهونه‌ای برای دیر رسیدن میاری؟ / What excuse would you give for being late? | کلاس / Class | قرار با دوستت / Meeting a friend",
    "از چه چیزی زود خسته می‌شی؟ / What would you get tired of first? | موزه / Museum | نمایشگاه کتاب / Book fair",
    "چه صدایی بیشتر می‌شنوی؟ / What sound would you hear the most? | بازار شلوغ / Busy market | شهربازی / Amusement park"
  ]
};
