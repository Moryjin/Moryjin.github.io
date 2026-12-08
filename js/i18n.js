/**
 * i18n.js — Bilingual Arabic (RTL) & English (LTR) Copy Registry
 * Written to be specific, falsifiable, human, and free of inflated clichés.
 */

const LANG_KEY = 'moryjin_hub_lang_v1';

export const COPY = {
  ar: {
    siteName: 'بَوَّابَة موري',
    siteTag: 'Moryjin Hub · متجر التطبيقات والموري فيرس',
    skipToContent: 'تخطي إلى المحتوى الرئيسي',
    navHome: 'الرئيسية',
    navApps: 'التطبيقات',
    navNovels: 'الروايات',
    navVerify: 'فحص SHA-256',
    switchLang: 'English',
    switchThemeToLight: 'التبديل إلى الوضع النهاري',
    switchThemeToDark: 'التبديل إلى الوضع الليلي',

    heroEyebrow: 'بوابة Moryjin الرسمية · 2 في 1',
    heroTitle: 'تطبيقات أندرويد موقّعة بلا تتبّع، ومكتبة روايات كاملة للقراءة الفورية.',
    heroSub: 'جميع تطبيقات Moryjin الأربعة بملفات APK رسمية موثّقة ببصمة SHA-256 وتحديث حي من GitHub Releases، إلى جانب روايات الموري فيرس الثلاث كاملةً بالعربية والإنجليزية داخل قارئ واحد سريع.',
    heroCtaApps: 'تصفّح التطبيقات الأربعة',
    heroCtaNovels: 'اقرأ الروايات الآن',
    heroCtaVerify: 'افحص ملف APK',

    statApps: 'تطبيقات موقّعة',
    statNovels: 'روايات ثنائية اللغة',
    statChapters: 'فصلاً (AR + EN)',
    statPrivacy: 'أوفلاين وبلا AI',

    statusLive: 'متزامن مع GitHub Releases',
    statusFallback: 'النسخة الموثّقة المدمجة',
    statusPartial: 'مزامنة جزئية مع GitHub',
    continueReading: 'متابعة القراءة من حيث توقفت',
    chapterLabel: 'الفصل',

    featuredAppsEyebrow: 'الجناح الأول · متجر Moryjin',
    featuredAppsTitle: 'تطبيقات أندرويد رسمية وموقّعة',
    featuredAppsDesc: 'كل تطبيق مبني بـ Kotlin و Jetpack Compose، موقّع بمفتاح RSA-2048 دائم، يعمل أوفلاين بالكامل، وخالٍ من الذكاء الاصطناعي والإعلانات.',
    viewAllApps: 'كل التطبيقات والمقارنة',

    featuredNovelsEyebrow: 'الجناح الثاني · عالم الموري فيرس',
    featuredNovelsTitle: 'الروايات الثلاث الكاملة (عربي + إنجليزي)',
    featuredNovelsDesc: 'أكثر من 1.15 مليون كلمة عبر 12 أركاً و 207 فصول مزدوجة اللغة — تُحمّل كل صفحة عند الطلب فقط لتبقى البوابة خفيفة وفورية.',
    viewAllNovels: 'دخول مكتبة الروايات والشخصيات',

    appsPageTitle: 'متجر تطبيقات Moryjin الرسمي',
    appsPageDesc: 'حمّل أحدث نسخة APK مباشرة، امسح رمز QR من هاتفك، أو انسخ بصمة SHA-256 للتحقق من سلامة الملف.',
    filterAll: 'الكل',
    filterProductivity: 'الإنتاجية والملاحظات',
    filterKnowledge: 'المكتبة والمعرفة',
    filterMessaging: 'المراسلة المحلية',
    searchAppsPlaceholder: 'ابحث باسم التطبيق أو الميزة...',
    downloadApk: 'تحميل APK',
    detailsAndQr: 'التفاصيل و QR',
    officialSite: 'الموقع',
    sourceCode: 'المصدر',
    copySha: 'نسخ SHA-256',
    copiedToast: 'تم النسخ إلى الحافظة',
    qrHeading: 'مسح فوري على هاتفك',
    qrDesc: 'وجّه كاميرا هاتفك لرمز QR لتحميل ملف APK الرسمي مباشرة من GitHub Releases.',
    releaseNotesLabel: 'سجل التغييرات وآخر إصدار',
    closeDialog: 'إغلاق',
    noSearchMatches: 'لا توجد نتائج مطابقة لعبارة البحث الحالية.',

    verifyPageTitle: 'مختبر التحقق من أصالة ملفات APK (SHA-256)',
    verifyPageDesc: 'اسحب أي ملف APK أو AAB هنا لحساب بصمته محلياً داخل متصفحك عبر WebCrypto ومطابقتها مع بصمات Moryjin الرسمية — لا يُرفع أي بايت إلى أي سيرفر.',
    dropzoneTitle: 'اسحب ملف APK هنا أو اضغط للاختيار',
    dropzoneHint: 'يتم التحقق محلياً 100% داخل جهازك حتى لو تغيّر اسم الملف.',
    manualHashLabel: 'أو الصق بصمة SHA-256 يدوياً للمطابقة',
    manualHashBtn: 'تحقق من البصمة',
    verifyingNow: 'جاري حساب بصمة SHA-256 محلياً...',
    verifyMatchTitle: 'ملف أصلي وموثّق من Moryjin',
    verifyMatchDesc: 'تطابقت البصمة تماماً مع الإصدار الرسمي الموقّع لـ',
    verifyFailTitle: 'تحذير: البصمة لا تطابق أي إصدار رسمي محفوظ',
    verifyFailDesc: 'قد يكون الملف معدّلاً أو لإصدار أقدم. يُنصح بالتحميل مباشرة من صفحة التطبيقات أعلاه.',
    officialHashesTitle: 'جدول البصمات الرسمية الموثّقة',
    colApp: 'التطبيق',
    colVersion: 'الإصدار',
    colSize: 'الحجم',
    colSha: 'بصمة APK (SHA-256)',

    novelsPageTitle: 'عالم الموري فيرس — المكتبة الكاملة',
    novelsPageDesc: 'تصفّح الروايات الثلاث، افتح الأركات والفصول بالعربية أو الإنجليزية، واستكشف سجل الشخصيات وقوانين الكون 27.',
    tabNovels: 'الروايات والأركات',
    tabCharacters: 'دليل الشخصيات',
    tabLore: 'قوانين الكون 27',
    readCh1: 'ابدأ من الفصل 1',
    browseChapters: 'فهرس الفصول',
    arcsCount: 'أركات',
    chaptersCount: 'فصلاً',
    wordsCount: 'كلمة',
    physicalCost: 'الثمن الجسدي:',

    readerBack: 'العودة للروايات',
    readerPrev: 'الفصل السابق',
    readerNext: 'الفصل التالي',
    readerLangToggle: 'قراءة بالإنجليزية (EN)',
    readerSurfaceAuto: 'تلقائي',
    readerSurfacePaper: 'ورقي دافئ',
    readerSurfaceNight: 'ليلي',
    readerMinutes: 'دقائق قراءة',
    readerLoading: 'جاري تحميل الفصل...',
    readerError: 'تعذّر تحميل الفصل. تحقّق من الاتصال وأعد المحاولة.',

    footerNote: 'بَوَّابَة موري (Moryjin Hub) · تطبيقات موقّعة أوفلاين ومكتبة روايات ثنائية اللغة · بلا إعلانات ولا تتبّع.',
  },
  en: {
    siteName: 'Moryjin Hub',
    siteTag: 'Official App Store & MoriVerse Library',
    skipToContent: 'Skip to main content',
    navHome: 'Home',
    navApps: 'Apps',
    navNovels: 'Novels',
    navVerify: 'SHA-256 Lab',
    switchLang: 'العربية',
    switchThemeToLight: 'Switch to light mode',
    switchThemeToDark: 'Switch to dark mode',

    heroEyebrow: 'Official Moryjin Portal · 2-in-1',
    heroTitle: 'Signed offline Android apps and a complete bilingual novel archive.',
    heroSub: 'Download all four RSA-2048 signed Moryjin Android releases with live GitHub sync and local SHA-256 verification, or read all three MoriVerse novels in Arabic and English inside one fast reader.',
    heroCtaApps: 'Browse All 4 Apps',
    heroCtaNovels: 'Read Novels Now',
    heroCtaVerify: 'Verify an APK',

    statApps: 'Signed Apps',
    statNovels: 'Bilingual Novels',
    statChapters: 'Chapters (AR + EN)',
    statPrivacy: 'Offline & Zero-AI',

    statusLive: 'Synced with GitHub Releases',
    statusFallback: 'Verified Embedded Manifest',
    statusPartial: 'Partially Synced with GitHub',
    continueReading: 'Resume where you left off',
    chapterLabel: 'Chapter',

    featuredAppsEyebrow: 'Wing One · Moryjin App Store',
    featuredAppsTitle: 'Official Signed Android Releases',
    featuredAppsDesc: 'Native Kotlin & Jetpack Compose apps with permanent RSA-2048 signing, offline-first storage, zero AI dependencies, and zero ads.',
    viewAllApps: 'All Apps & Details',

    featuredNovelsEyebrow: 'Wing Two · MoriVerse Archive',
    featuredNovelsTitle: 'Three Complete Bilingual Novels',
    featuredNovelsDesc: 'Over 1.15 million words across 12 story arcs and 207 dual-language chapters—lazy-loaded chapter by chapter so navigation stays instant.',
    viewAllNovels: 'Explore Novels & Codex',

    appsPageTitle: 'Official Moryjin App Store',
    appsPageDesc: 'Download the latest signed APK directly, scan the local QR code on your phone, or verify the SHA-256 digest.',
    filterAll: 'All',
    filterProductivity: 'Notes & Focus',
    filterKnowledge: 'Library & Knowledge',
    filterMessaging: 'Local Messaging',
    searchAppsPlaceholder: 'Filter by app name or capability...',
    downloadApk: 'Download APK',
    detailsAndQr: 'Details & QR',
    officialSite: 'Website',
    sourceCode: 'Source',
    copySha: 'Copy SHA-256',
    copiedToast: 'Copied to clipboard',
    qrHeading: 'Instant Phone Download',
    qrDesc: 'Point your phone camera at this locally generated QR code to fetch the official APK from GitHub Releases.',
    releaseNotesLabel: 'Latest Release Metadata',
    closeDialog: 'Close',
    noSearchMatches: 'No apps match your current filter.',

    verifyPageTitle: 'Client-Side APK Authenticity Lab (SHA-256)',
    verifyPageDesc: 'Drop any APK or AAB file below to compute its SHA-256 digest locally using WebCrypto and match it against official Moryjin releases—zero bytes ever leave your device.',
    dropzoneTitle: 'Drop an APK file here or click to browse',
    dropzoneHint: '100% local verification even if the APK file was renamed.',
    manualHashLabel: 'Or paste a SHA-256 hash manually',
    manualHashBtn: 'Check Digest',
    verifyingNow: 'Computing SHA-256 locally...',
    verifyMatchTitle: 'Authentic Official Moryjin Release',
    verifyMatchDesc: 'Exact SHA-256 match confirmed for',
    verifyFailTitle: 'Warning: Hash Does Not Match Any Official Release',
    verifyFailDesc: 'This file may be modified or from an older build. Download directly from the Apps wing above.',
    officialHashesTitle: 'Verified Official Checksums',
    colApp: 'App',
    colVersion: 'Version',
    colSize: 'Size',
    colSha: 'APK SHA-256 Digest',

    novelsPageTitle: 'MoriVerse — Complete Literary Archive',
    novelsPageDesc: 'Browse all three novels, open arcs and chapters in Arabic or English, and read canonical character dossiers and Universe 27 laws.',
    tabNovels: 'Novels & Arcs',
    tabCharacters: 'Characters',
    tabLore: 'Universe 27 Laws',
    readCh1: 'Start Chapter 1',
    browseChapters: 'Chapter Index',
    arcsCount: 'Arcs',
    chaptersCount: 'Chapters',
    wordsCount: 'Words',
    physicalCost: 'Physical Cost:',

    readerBack: 'Back to Novels',
    readerPrev: 'Previous Chapter',
    readerNext: 'Next Chapter',
    readerLangToggle: 'Read in Arabic (AR)',
    readerSurfaceAuto: 'Auto',
    readerSurfacePaper: 'Warm Paper',
    readerSurfaceNight: 'Night',
    readerMinutes: 'min read',
    readerLoading: 'Loading chapter...',
    readerError: 'Could not load chapter. Please check your connection and try again.',

    footerNote: 'Moryjin Hub · Official Offline Android Apps & Bilingual MoriVerse Archive · Zero Ads, Zero Trackers.',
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
