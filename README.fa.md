<p align="center">
  <img src="assets/icon-192.png" width="88" alt="آیکن Clony">
</p>

<h1 align="center">Clony</h1>
<p align="center" dir="rtl"><strong>هفت بازی دورهمی، روی یک صفحه که دست‌به‌دست می‌چرخد.</strong></p>
<p align="center"><a href="README.md">English</a></p>

![منوی Clony روی کامپیوتر در تم روشن](previews/desktop-light.png)

<div dir="rtl">

<h2>بازی‌ها</h2>

<ul>
<li><strong>SPY</strong> — هر بازیکن نقش خودش را خصوصی می‌بیند و جمع دنبال جاسوس می‌گردد.</li>
<li><strong>Odd One Out</strong> — هرکس طبق کارت خودش بلند جواب می‌دهد. بعد سؤال گروه را ببینید و حدس بزنید کارت چه کسی متفاوت بود.</li>
<li><strong>UNO+</strong> — کارت مشکی بکش و چالش تازهٔ دور را رو کن.</li>
<li><strong>پانتومیم</strong> — کلمه را اجرا کن و پیش از پایان زمان برای گروهت امتیاز بگیر.</li>
<li><strong>۵ ثانیه</strong> — سؤال را بخوان، شروع را بزن و پیش از پایان زمان پاسخ بده.</li>
<li><strong>گردونهٔ شانس</strong> — اسم‌ها را وارد کن تا گردونه یک نفر را انتخاب کند.</li>
<li><strong>RollBit</strong> — تاس بریز، سکه بنداز یا سنگ کاغذ قیچی بازی کن.</li>
</ul>

</div>

<p align="center">
  <img src="previews/mobile-dark.png" width="30%" alt="منوی بازی‌ها در تم تیره">
  <img src="previews/mobile-settings.png" width="30%" alt="انتخاب تم و اندازهٔ متن">
  <img src="previews/mobile-rollbit.png" width="30%" alt="صفحهٔ تاس RollBit">
</p>

<div dir="rtl">

<p>زبان فارسی یا انگلیسی، تم روشن یا تیره و اندازهٔ نوشته از تنظیمات قابل تغییر است. برای چیدمان گوشی، تبلت و کامپیوتر از یک نسخهٔ مشترک استفاده می‌شود. در تنظیمات بازی ۵ ثانیه، زمان حالت عادی و ویژه جداگانه تنظیم می‌شود. در تنظیمات UNO+ هم می‌توان فونت و اندازهٔ متن کارت را انتخاب کرد.</p>

<p>با دکمهٔ چرخ‌دنده در Odd One Out می‌تونی لینک Rentry یا فایل TXT و JSON وارد کنی. در <a href="odd-one-out-questions.txt">بانک نمونهٔ قابل ویرایش</a>، زیر هر عنوان دسته، هر خط یک «سؤال | موقعیت اول | موقعیت دوم» است.</p>

<h2>نصب روی دستگاه</h2>

<ul>
<li><strong>اندروید</strong> — آدرس HTTPS را در Chrome باز کن. دکمهٔ نصب Clony یا گزینهٔ <bdi>Install app</bdi> یا <bdi>Add to Home screen</bdi> را بزن.</li>
<li><strong>آیفون و آیپد</strong> — در Safari، از منوی صفحه یا <bdi>Share</bdi> گزینهٔ <bdi>Add to Home Screen</bdi> را بزن. اگر <bdi>Open as Web App</bdi> نمایش داده شد، آن را فعال کن و <bdi>Add</bdi> را بزن. <a href="https://support.apple.com/en-ie/guide/iphone/iphea86e5236/27/ios/27">راهنمای اپل</a></li>
<li><strong>کامپیوتر</strong> — در مرورگر پشتیبان، مثل Chrome یا Edge، از دکمهٔ نصب Clony یا گزینهٔ نصب مرورگر استفاده کن.</li>
</ul>

<p>پس از ذخیره شدن فایل‌ها در اولین اجرای آنلاین، بازی‌های داخلی آفلاین هم باز می‌شوند. <a href="Clony-4-Offline.html">فایل HTML مستقل</a> را هم می‌توان دانلود و در مرورگر یا نمایشگر HTML سازگار اجرا کرد. دریافت بانک از Rentry به اینترنت و دسترسی سرویس خارجی وابسته است. ورود TXT و JSON به صورت محلی انجام می‌شود.</p>

<h2>انتشار روی GitHub Pages</h2>

<ol>
<li>محتویات این پوشه را با ساختار فعلی در ریشهٔ مخزن بگذار. فایل مخفی <code>.nojekyll</code> را هم اضافه کن.</li>
<li>در <bdi>Settings → Pages</bdi> گزینهٔ <bdi>Deploy from a branch</bdi>، شاخهٔ فایل‌ها و پوشهٔ <bdi>/(root)</bdi> را انتخاب کن.</li>
<li>بعد از آماده شدن انتشار، آدرس HTTPS نمایش‌داده‌شده در Pages را باز کن. <a href="https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site">راهنمای GitHub Pages</a></li>
</ol>

<h2>اجرای محلی</h2>
<p>در پوشهٔ پروژه <code dir="ltr">python -m http.server 8000</code> را اجرا کن و <a href="http://localhost:8000">localhost:8000</a> را باز کن. پس از ویرایش فایل‌های وب، <code dir="ltr">python tools/build_offline.py</code> نسخهٔ مستقل را دوباره می‌سازد.</p>

<h2>آزمون‌های خودکار</h2>
<p>برای اجرای آزمون‌ها در پوشهٔ پروژه <code dir="ltr">node --test tests/*.test.cjs</code> را با Node.js نسخهٔ ۱۸ یا جدیدتر اجرا کن. این آزمون‌ها قواعد بازی و انتخاب بازی را بررسی می‌کنند و جای بررسی ظاهری در مرورگر و موبایل را نمی‌گیرند.</p>

<p>مجوزهای <a href="licenses/Vazirmatn-OFL.txt">Vazirmatn</a>، <a href="licenses/React-MIT.txt">React</a> و <a href="licenses/Lucide-ISC.txt">Lucide</a> در پوشهٔ پروژه قرار دارند.</p>

</div>
