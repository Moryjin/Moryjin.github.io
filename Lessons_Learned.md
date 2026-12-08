<div dir="rtl" align="right">

# الدروس المستفادة — بَوَّابَة موري (`Moryjin Hub`)

### 1. إزالة علامة `UTF-8 BOM` من ملفات `SHA256SUMS.txt`
- **الخطأ / الملاحظة (`Mistake`)**: عند سحب `SHA256SUMS.txt` من إصدار `Moriyumi v5.2.0` ظهرت بادئة `\ufeff` (`UTF-8 BOM`) أمام البصمة السداسية.
- **السبب الجذري (`Root Cause`)**: كتابة الملف سابقاً بـ `PowerShell Set-Content -Encoding UTF8` (التي تضيف BOM في PowerShell 5.1).
- **البروتوكول الوقائي (`Future Prevention Protocol`)**: تنظيف `\ufeff` دائماً عند قراءة البصمات (`normalizeHexDigest` و `parseSha256Sums`) وتأكيد صيغة `^[0-9a-f]{64}$` عبر اختبارات `verifier.test.mjs` و `catalog.test.mjs`.

</div>
