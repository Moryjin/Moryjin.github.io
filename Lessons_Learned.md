<div dir="rtl" align="right">

# الدروس المستفادة — بَوَّابَة موري (`Moryjin Hub`)

### 1. إزالة علامة `UTF-8 BOM` من ملفات `SHA256SUMS.txt`
- **الخطأ / الملاحظة (`Mistake`)**: عند سحب `SHA256SUMS.txt` من إصدار `Moriyumi v5.2.0` ظهرت بادئة `\ufeff` (`UTF-8 BOM`) أمام البصمة السداسية.
- **السبب الجذري (`Root Cause`)**: كتابة الملف سابقاً بـ `PowerShell Set-Content -Encoding UTF8` (التي تضيف BOM في PowerShell 5.1).
- **البروتوكول الوقائي (`Future Prevention Protocol`)**: تنظيف `\ufeff` دائماً عند قراءة البصمات (`normalizeHexDigest` و `parseSha256Sums`) وتأكيد صيغة `^[0-9a-f]{64}$` عبر اختبارات `verifier.test.mjs` و `catalog.test.mjs`.

### 2. تثبيت أبعاد أيقونات `SVG` المدمجة وشريط التنقل على شاشات `390px`
- **الخطأ / الملاحظة (`Mistake`)**: في الفحص البصري الأول للمتصفح، تمددت بعض أيقونات `SVG` المدمجة داخل `.eyebrow` و `.pill` و `.chapter-link` لأنها لم تحمل `width`/`height` صريحة، وتجاوز العنصر الرابع في `<nav>` عرض `390px`.
- **السبب الجذري (`Root Cause`)**: عنصر `<svg>` داخل `flex` بدون أبعاد صريحة يأخذ المساحة الكاملة في `Chromium` عندما لا يوجد قيد `width`/`height` على الأب أو الـ `svg`.
- **البروتوكول الوقائي (`Future Prevention Protocol`)**: إضافة `class="ui-icon" width="18" height="18"` داخل `iconSvg()` وقواعد حجم صريحة في `layout.css` و `components.css` مع شبكة `grid-template-columns: repeat(4, minmax(0, 1fr))` لشريط التنقل على الموبايل.

### 3. منع احتجاز التحديثات داخل كاش `Service Worker` على `GitHub Pages`
- **الخطأ / الملاحظة (`Mistake`)**: بعد رفع إصلاحات الأيقونات والغلاف الجديد (`valley.svg`) وترقية `CACHE_NAME` إلى `moryjin-hub-v3`، بقي المتصفح يعرض النسخة القديمة (`valley.jpg` و `components.css` القديم) من الكاش.
- **السبب الجذري (`Root Cause`)**: اعتماد `cache.addAll(APP_SHELL)` بدون `{ cache: 'reload' }` مع استراتيجية `Cache-First` وتسجيل `sw.js` بدون `{ updateViaCache: 'none' }`، مما جعل الـ `Service Worker` الجديد يسحب الملفات القديمة مباشرة من كاش `HTTP` (`max-age=600` على `GitHub Pages`).
- **البروتوكول الوقائي (`Future Prevention Protocol`)**: استخدام `new Request(url, { cache: 'reload' })` أثناء التثبيت، واعتماد `Network-First` (`cache: 'no-cache'`) مع التراجع إلى الكاش عند انقطاع الشبكة، وتسجيل الـ `Service Worker` بخيار `{ updateViaCache: 'none' }` واستدعاء `reg.update()`.

</div>
