/**
 * i18n.js - Bilingual Arabic (RTL) & English (LTR) Copy Registry
 */

const LANG_KEY = 'moryjin_hub_lang_v1';

export const COPY = {
  ar: {
    siteName: 'بوابة موري',
    siteTag: 'Moryjin Hub · التطبيقات والروايات',
    skipToContent: 'تخطي إلى المحتوى الرئيسي',
    navHome: 'الرئيسية',
    navApps: 'التطبيقات',
    navNovels: 'الروايات',
    navVerify: 'فحص SHA-256',
    switchLang: 'English',
    switchThemeToLight: 'التبديل إلى الوضع النهاري',
    switchThemeToDark: 'التبديل إلى الوضع الليلي',

    heroEyebrow: 'الموقع الرسمي لمشاريع Moryjin',
    heroTitle: 'تطبيقات أوفلاين بلا تتبّع، ومكتبة روايات كاملة للقراءة المباشرة.',
    heroSub: 'حمّل إصدارات Moryjin الرسمية الموقّعة ببصمة SHA-256 وتحديث مباشر من GitHub Releases، أو اقرأ روايات الموري فيرس الثلاث كاملة بالعربية والإنجليزية في قارئ واحد سريع.',
    heroCtaApps: 'تصفّح التطبيقات',
    heroCtaNovels: 'اقرأ الروايات',
    heroCtaVerify: 'فحص ملف APK',

    statApps: 'تطبيقات موقّعة',
    statNovels: 'روايات ثنائية اللغة',
    statChapters: 'فصلاً (AR + EN)',
    statPrivacy: 'أوفلاين وبلا AI',

    statusLive: 'محدّث من GitHub Releases',
    statusFallback: 'النسخة المدمجة الموثّقة',
    statusPartial: 'محدّث جزئياً من GitHub',
    continueReading: 'متابعة القراءة من حيث توقفت',
    chapterLabel: 'الفصل',

    featuredAppsEyebrow: 'القسم الأول · التطبيقات',
    featuredAppsTitle: 'تطبيقات أندرويد وويندوز رسمية',
    featuredAppsDesc: 'كل تطبيق مبني بـ Kotlin وJetpack Compose وموقّع بمفتاح RSA-2048 دائم. تعمل هذه التطبيقات أوفلاين وبلا إعلانات أو ذكاء اصطناعي.',
    viewAllApps: 'عرض كل التطبيقات',

    featuredNovelsEyebrow: 'القسم الثاني · الموري فيرس',
    featuredNovelsTitle: 'الروايات الثلاث كاملة (عربي + إنجليزي)',
    featuredNovelsDesc: 'أكثر من 1.12 مليون كلمة موزّعة على 12 أركاً و196 فصلاً مزدوج اللغة. تُحمّل الفصول عند الطلب فقط حتى تبقى الصفحة خفيفة وسريعة.',
    viewAllNovels: 'دخول مكتبة الروايات',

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

    novelsPageTitle: 'مكتبة روايات الموري فيرس',
    novelsPageDesc: 'تصفّح الروايات الثلاث وافتح الأركات والفصول بالعربية أو الإنجليزية، وتعرّف على الشخصيات وقوانين الكون 27.',
    tabNovels: 'الروايات والأركات',
    tabCharacters: 'الشخصيات',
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

    footerNote: 'بوابة موري (Moryjin Hub) · تطبيقات أوفلاين موقّعة ومكتبة روايات بالعربية والإنجليزية، بلا إعلانات ولا تتبّع.',
  },
  en: {
    siteName: 'Moryjin Hub',
    siteTag: 'Official Apps & MoriVerse Library',
    skipToContent: 'Skip to main content',
    navHome: 'Home',
    navApps: 'Apps',
    navNovels: 'Novels',
    navVerify: 'SHA-256 Check',
    switchLang: 'العربية',
    switchThemeToLight: 'Switch to light mode',
    switchThemeToDark: 'Switch to dark mode',

    heroEyebrow: 'Official Moryjin Home',
    heroTitle: 'Signed offline Android apps and a complete bilingual novel library.',
    heroSub: 'Download official RSA-2048 signed Moryjin releases with live GitHub updates and local SHA-256 checks, or read all three MoriVerse novels in Arabic and English inside one fast reader.',
    heroCtaApps: 'Browse Apps',
    heroCtaNovels: 'Read Novels',
    heroCtaVerify: 'Verify an APK',

    statApps: 'Signed Apps',
    statNovels: 'Bilingual Novels',
    statChapters: 'Chapters (AR + EN)',
    statPrivacy: 'Offline & Zero-AI',

    statusLive: 'Synced with GitHub Releases',
    statusFallback: 'Verified Embedded Manifest',
    statusPartial: 'Partially Synced with GitHub',
    continueReading: 'Pick up where you left off',
    chapterLabel: 'Chapter',

    featuredAppsEyebrow: 'Section One · Apps',
    featuredAppsTitle: 'Official Signed Android & Desktop Releases',
    featuredAppsDesc: 'Native Kotlin and Jetpack Compose apps signed with permanent RSA-2048 keys, built to run offline with no ads and no AI dependencies.',
    viewAllApps: 'View All Apps',

    featuredNovelsEyebrow: 'Section Two · MoriVerse',
    featuredNovelsTitle: 'Three Complete Bilingual Novels',
    featuredNovelsDesc: 'Over 1.12 million words across 12 story arcs and 196 dual-language chapters. Each chapter loads on demand so browsing stays fast.',
    viewAllNovels: 'Open Novels & Codex',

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

    novelsPageTitle: 'MoriVerse Novel Library',
    novelsPageDesc: 'Browse all three novels, read arcs and chapters in Arabic or English, and explore the character dossiers and Universe 27 laws.',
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

    footerNote: 'Moryjin Hub · Signed offline apps and the bilingual MoriVerse archive, with no ads and no trackers.',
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
