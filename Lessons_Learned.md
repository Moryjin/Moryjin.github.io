<div dir="rtl" align="right">

# الدروس المستفادة — بوابة موري (`Moryjin Hub`)

### 1. إزالة علامة `UTF-8 BOM` من ملفات `SHA256SUMS.txt`
- **الخطأ / الملاحظة (`Mistake`)**: عند سحب `SHA256SUMS.txt` ظهرت بادئة `\ufeff` (`UTF-8 BOM`) أمام البصمة السداسية.
- **السبب الجذري (`Root Cause`)**: كتابة الملف سابقاً بـ `PowerShell Set-Content -Encoding UTF8`.
- **البروتوكول الوقائي (`Future Prevention Protocol`)**: تنظيف `\ufeff` دائماً عند قراءة البصمات (`normalizeHexDigest` و`parseSha256Sums`) وتأكيد صيغة `^[0-9a-f]{64}$` عبر اختبارات `verifier.test.mjs`.

### 2. تثبيت أبعاد أيقونات `SVG` المدمجة وشريط التنقل على شاشات `390px`
- **الخطأ / الملاحظة (`Mistake`)**: تمددت بعض أيقونات `SVG` المدمجة داخل `.eyebrow` و`.pill` لغياب أبعاد صريحة.
- **السبب الجذري (`Root Cause`)**: عنصر `<svg>` داخل `flex` بدون `width`/`height` يأخذ المساحة الكاملة في `Chromium`.
- **البروتوكول الوقائي (`Future Prevention Protocol`)**: إضافة `class="ui-icon" width="18" height="18"` داخل `iconSvg()` وقواعد حجم صريحة في `layout.css` و`components.css` مع شبكة `grid-template-columns: repeat(3, minmax(0, 1fr))` لشريط التنقل على الموبايل.

### 3. منع احتجاز التحديثات داخل كاش `Service Worker` على `GitHub Pages`
- **الخطأ / الملاحظة (`Mistake`)**: بقاء المتصفح يعرض ملفات قديمة من كاش `Service Worker` بعد الرفع.
- **السبب الجذري (`Root Cause`)**: اعتماد `cache.addAll(APP_SHELL)` بدون `{ cache: 'reload' }` وتسجيل `sw.js` بدون `{ updateViaCache: 'none' }`.
- **البروتوكول الوقائي (`Future Prevention Protocol`)**: استخدام `new Request(url, { cache: 'reload' })` أثناء التثبيت، واعتماد `Network-First` (`cache: 'no-cache'`) مع التراجع إلى الكاش عند انقطاع الشبكة، وتسجيل `sw.js` بخيار `{ updateViaCache: 'none' }` واستدعاء `reg.update()`.

</div>
