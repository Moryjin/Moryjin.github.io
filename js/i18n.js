/**
 * i18n.js - Bilingual Arabic (RTL) & English (LTR) Copy Registry
 */

const LANG_KEY = 'moryjin_hub_lang_v1';

export const COPY = {
  ar: {
    siteName: 'بوابة موري',
    siteTag: 'Moryjin Hub · التطبيقات الرسمية',
    skipToContent: 'تخطي إلى المحتوى الرئيسي',
    navHome: 'الرئيسية',
    navApps: 'التطبيقات',
    navVerify: 'فحص SHA-256',
    switchLang: 'English',
    switchThemeToLight: 'التبديل إلى الوضع النهاري',
    switchThemeToDark: 'التبديل إلى الوضع الليلي',

    heroEyebrow: 'الموقع الرسمي لمشاريع Moryjin',
    heroTitle: 'تطبيقات أوفلاين موقّعة بلا إعلانات ولا تتبّع.',
    heroSub: 'حمّل إصدارات Moryjin الرسمية لأندرويد وويندوز الموقّعة بمفاتيح RSA-2048 مع تحديث مباشر من GitHub Releases، وتحقق من أصالة أي ملف APK محلياً عبر SHA-256 ورموز QR.',
    heroCtaApps: 'تصفّح التطبيقات',
    heroCtaVerify: 'فحص ملف APK',

    statApps: 'تطبيقات موقّعة',
    statSigning: 'توقيع رقمي دائم',
    statTrackers: 'إعلانات أو تتبّع',
    statPrivacy: 'أوفلاين وبلا AI',

    statusLive: 'محدّث من GitHub Releases',
    statusFallback: 'النسخة المدمجة الموثّقة',
    statusPartial: 'محدّث جزئياً من GitHub',
    quickVerifyTitle: 'تحقق من أصالة ملف APK محلياً',
    quickVerifyDesc: 'فحص SHA-256 داخل المتصفح عبر WebCrypto دون رفع أي ملف',

    featuredAppsEyebrow: 'الإصدارات الرسمية · التطبيقات',
    featuredAppsTitle: 'تطبيقات أندرويد وويندوز رسمية',
    featuredAppsDesc: 'كل تطبيق مبني بـ Kotlin وJetpack Compose وموقّع بمفتاح RSA-2048 دائم. تعمل هذه التطبيقات أوفلاين وبلا إعلانات أو ذكاء اصطناعي.',
    viewAllApps: 'عرض كل التطبيقات',

    appsPageTitle: 'تطبيقات Moryjin الرسمية',
    appsPageDesc: 'حمّل أحدث نسخة APK مباشرة، أو امسح رمز QR من هاتفك، أو انسخ بصمة SHA-256 للتحقق من سلامة الملف.',
    filterAll: 'الكل',
    filterProductivity: 'الكتابة والملاحظات',
    filterKnowledge: 'المكتبة والمعرفة',
    filterMessaging: 'المراسلة المحلية',
    searchAppsPlaceholder: 'ابحث باسم التطبيق أو الميزة...',
    downloadApk: 'تحميل APK',
    detailsAndQr: 'التفاصيل وQR',
    officialSite: 'الموقع',
    sourceCode: 'المصدر',
    copySha: 'نسخ SHA-256',
    copiedToast: 'تم النسخ إلى الحافظة',
    qrHeading: 'تحميل سريع على هاتفك',
    qrDesc: 'وجّه كاميرا هاتفك إلى رمز QR لتحميل ملف APK الرسمي مباشرة من GitHub Releases.',
    releaseNotesLabel: 'تفاصيل آخر إصدار',
    closeDialog: 'إغلاق',
    noSearchMatches: 'لا توجد نتائج تطابق بحثك الحالي.',

    verifyPageTitle: 'فحص أصالة ملفات APK (SHA-256)',
    verifyPageDesc: 'اسحب أي ملف APK أو AAB هنا لحساب بصمته داخل متصفحك عبر WebCrypto ومطابقتها مع بصمات Moryjin الرسمية. لا يُرفع أي ملف إلى أي خادم.',
    dropzoneTitle: 'اسحب ملف APK هنا أو اضغط للاختيار',
    dropzoneHint: 'يتم الفحص محلياً على جهازك بالكامل، حتى لو تغيّر اسم الملف.',
    manualHashLabel: 'أو الصق بصمة SHA-256 يدوياً للمطابقة',
    manualHashBtn: 'تحقق من البصمة',
    verifyingNow: 'جاري حساب بصمة SHA-256 محلياً...',
    verifyMatchTitle: 'ملف رسمي وموثّق من Moryjin',
    verifyMatchDesc: 'تطابقت البصمة تماماً مع الإصدار الرسمي الموقّع لتطبيق',
    verifyFailTitle: 'تنبيه: البصمة لا تطابق أي إصدار رسمي محفوظ',
    verifyFailDesc: 'قد يكون الملف معدّلاً أو من نسخة أقدم. الأفضل تحميل النسخة الأخيرة مباشرة من صفحة التطبيقات.',
    officialHashesTitle: 'البصمات الرسمية الموثّقة',
    colApp: 'التطبيق',
    colVersion: 'الإصدار',
    colSize: 'الحجم',
    colSha: 'بصمة APK (SHA-256)',

    footerNote: 'بوابة موري (Moryjin Hub) · تطبيقات أوفلاين موقّعة بمفاتيح RSA-2048، بلا إعلانات ولا تتبّع.',
  },
  en: {
    siteName: 'Moryjin Hub',
    siteTag: 'Official Signed Offline Apps',
    skipToContent: 'Skip to main content',
    navHome: 'Home',
    navApps: 'Apps',
    navVerify: 'SHA-256 Check',
    switchLang: 'العربية',
    switchThemeToLight: 'Switch to light mode',
    switchThemeToDark: 'Switch to dark mode',

    heroEyebrow: 'Official Moryjin Home',
    heroTitle: 'Signed offline Android & desktop apps with zero trackers.',
    heroSub: 'Download official RSA-2048 signed Moryjin releases with live GitHub updates, locally generated QR codes, and in-browser SHA-256 verification.',
    heroCtaApps: 'Browse Apps',
    heroCtaVerify: 'Verify an APK',

    statApps: 'Signed Apps',
    statSigning: 'Permanent Signing',
    statTrackers: 'Ads or Trackers',
    statPrivacy: 'Offline & Zero-AI',

    statusLive: 'Synced with GitHub Releases',
    statusFallback: 'Verified Embedded Manifest',
    statusPartial: 'Partially Synced with GitHub',
    quickVerifyTitle: 'Verify an APK locally in your browser',
    quickVerifyDesc: 'Compute SHA-256 via WebCrypto with zero uploads',

    featuredAppsEyebrow: 'Official Releases · Apps',
    featuredAppsTitle: 'Official Signed Android & Desktop Releases',
    featuredAppsDesc: 'Native Kotlin and Jetpack Compose apps signed with permanent RSA-2048 keys, built to run offline with no ads and no AI dependencies.',
    viewAllApps: 'View All Apps',

    appsPageTitle: 'Official Moryjin Apps',
    appsPageDesc: 'Download the latest signed APK directly, scan the local QR code on your phone, or copy the SHA-256 checksum to verify the file.',
    filterAll: 'All',
    filterProductivity: 'Writing & Notes',
    filterKnowledge: 'Library & Knowledge',
    filterMessaging: 'Local Messaging',
    searchAppsPlaceholder: 'Search by app name or feature...',
    downloadApk: 'Download APK',
    detailsAndQr: 'Details & QR',
    officialSite: 'Website',
    sourceCode: 'Source',
    copySha: 'Copy SHA-256',
    copiedToast: 'Copied to clipboard',
    qrHeading: 'Quick Phone Download',
    qrDesc: 'Point your phone camera at this locally generated QR code to download the official APK straight from GitHub Releases.',
    releaseNotesLabel: 'Latest Release Notes',
    closeDialog: 'Close',
    noSearchMatches: 'No apps match your current filter.',

    verifyPageTitle: 'Local APK Checksum Verifier (SHA-256)',
    verifyPageDesc: 'Drop any APK or AAB file below to compute its SHA-256 checksum locally with WebCrypto and compare it against official Moryjin releases. Nothing leaves your browser.',
    dropzoneTitle: 'Drop an APK file here or click to browse',
    dropzoneHint: 'Verified 100% locally on your device, even if the file was renamed.',
    manualHashLabel: 'Or paste a SHA-256 hash manually',
    manualHashBtn: 'Check Digest',
    verifyingNow: 'Computing SHA-256 locally...',
    verifyMatchTitle: 'Authentic Official Moryjin Release',
    verifyMatchDesc: 'Exact SHA-256 match confirmed for',
    verifyFailTitle: 'Warning: Hash Does Not Match Any Official Release',
    verifyFailDesc: 'This file may have been modified or come from an older build. Download the latest release directly from the Apps section above.',
    officialHashesTitle: 'Verified Official Checksums',
    colApp: 'App',
    colVersion: 'Version',
    colSize: 'Size',
    colSha: 'APK SHA-256 Digest',

    footerNote: 'Moryjin Hub · Signed offline apps with permanent RSA-2048 keys, zero ads, and zero trackers.',
  },
};

export function getSavedLang() {
  try {
    return localStorage.getItem(LANG_KEY) === 'en' ? 'en' : 'ar';
  } catch {
    return 'ar';
  }
}

export function setSavedLang(lang) {
  const next = lang === 'en' ? 'en' : 'ar';
  try {
    localStorage.setItem(LANG_KEY, next);
  } catch {
    // Ignore storage restriction
  }
  document.documentElement.lang = next;
  document.documentElement.dir = next === 'en' ? 'ltr' : 'rtl';
  return next;
}

export function t(lang, key) {
  return COPY[lang === 'en' ? 'en' : 'ar'][key] || COPY.ar[key] || key;
}
