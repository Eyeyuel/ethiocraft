import type { TranslationDictionary } from './en';

export const am: TranslationDictionary = {
  brand: {
    name: 'ኢትዮክራፍት',
    subtitle: 'ማረጋገጫ እና ገበያ',
    partner: 'ታላሚ አጋር: ETTE (ካማ ትራክ)',
    version: 'v1.0 MVP',
  },
  demoBanner: {
    label: 'የሙከራ / ፕሮቶታይፕ መዝገብ',
    note: 'ስታቲክ SHA-256 ማረጋገጫ እና የሙከራ ዘንቢል (እውነተኛ ክፍያ የለም)',
    shortNote: 'እውነተኛ ክፍያ የለም',
  },
  nav: {
    home: 'መነሻ',
    catalog: 'ምርቶች',
    verify: 'አረጋግጥ',
    qrCards: 'QR ካርዶች',
    cart: 'ዘንቢል',
    openBagAria: 'ዘንቢል ክፈት',
  },
  theme: {
    light: 'ብሩህ',
    dark: 'ጨለማ',
    system: 'ስርዓት',
    toggleAria: 'ገጽታ ቀይር',
  },
  lang: {
    label: 'ቋንቋ በእንግሊዝኛ እና አማርኛ መካከል ቀይር',
    toggleDesktop: 'አማ / EN',
    toggleMobile: 'EN',
  },
  hero: {
    badge: 'የETTE ጥራት እና መነሻ ዴስክ • ካማ ትራክ',
    badgeShort: 'የETTE ጥራት እና መነሻ ዴስክ',
    title: 'እውነተኛ የኢትዮጵያ የእጅ ስራዎች፣ በክሪፕቶግራፊ የተረጋገጡ።',
    description:
      'ከተለያዩ የኢትዮጵያ ህብረት ስራ ማህበራት የተዘጋጁ ሸማ፣ ጥቁር ሸክላ እና የብር ጥልፍ ስራዎችን ያስሱ—እያንዳንዱ ከዲጂታል የእውነተኛነት ፓስፖርት ጋር።',
    descriptionShort:
      'የህብረት ስራ ማህበራት ምርቶችን ያስሱ እና የQR ኮድ በመቃኘት የእያንዳንዱን ምርት ፓስፖርት ያረጋግጡ።',
    ctaScan: 'የምርት QR ቃኝ',
    ctaBrowse: 'ምርቶችን አስስ',
    lookupLabel: 'ፈጣን የምስክር ወረቀት ፍለጋ',
    lookupPlaceholder: 'ኮድ ያስገቡ (ለምሳሌ CERT-ETTE-0001)',
    lookupButton: 'ኮድ አረጋግጥ',
    lookupInvalid: 'ከ4–32 ፊደላት፣ ቁጥሮች ወይም ሰረዝ ያስገቡ።',
    imageAlt:
      'ኢትዮጵያዊ ሸማኔ በባህላዊ እንጨት መሸመኛ ላይ በእጅ የተፈተለ ጥጥ እና ሰማያዊ ጥበብ ሲሸምን',
    digestLabel: 'SHA-256 ዳይጀስት',
    verifiedBadge: 'የተረጋገጠ',
  },
  howItWorks: {
    title: 'ማረጋገጫው እንዴት ይሰራል',
    subtitle: 'በስታቲክ የETTE ሙከራ መዝገብ ላይ የተመሰረተ ፈጣን ማረጋገጫ።',
    pattern: '/verify/[code]?sig=<12-char-sha256>',
    step1Title: 'QR ይቃኙ ወይም ኮድ ያስገቡ',
    step1Body:
      'የስልክዎን ካሜራ ይጠቀሙ፣ የQR ምስል ይጫኑ ወይም ካሜራ ከሌለ የታተመውን ኮድ በእጅ ያስገቡ።',
    step2Title: 'የSHA-256 ትክክለኛነት ፍተሻ',
    step2Body:
      'Web Crypto የምርቱን መረጃ ከስታቲክ መዝገቡ ጋር በማነጻጸር የተቀየረ ወይም ያልታወቀ ኮድን ይለያል።',
    step3Title: 'የእውነተኛነት ፓስፖርት',
    step3Body:
      'የሙከራ ትዕዛዝ ከማስገባትዎ በፊት የምርቱን መነሻ ክልል፣ የባለሙያ ማህበር ታሪክ፣ ባች ኮድ እና የተሰጠበትን ቀን ይመልከቱ።',
  },
  featured: {
    title: 'ተመራጭ የእጅ ስራዎች',
    subtitle: 'ከተረጋገጡ የኢትዮጵያ የእጅ ስራ ማህበራት የተመረጡ ስራዎች።',
    exploreAll: 'ሁሉንም ምርቶች ይመልከቱ',
    viewAllShort: 'ሁሉንም',
    addToBag: 'ወደ ዘንቢል ጨምር',
    addedToast: 'ወደ ሙከራ ዘንቢል ተጨምሯል',
    outOfStock: 'አልቋል',
    verifiedBadge: 'የተረጋገጠ',
  },
  routes: {
    home: 'መነሻ እና ተመራጭ የእጅ ስራዎች',
    catalog: 'የምርት ዝርዝር፣ ፍለጋ እና ማጣሪያ',
    productDetail: 'የምርት ዝርዝር፣ የባለሙያ ታሪክ እና ማረጋገጫ',
    cart: 'ዘንቢል እና የሙከራ ትዕዛዝ',
    verify: 'QR ስካን፣ ምስል መስቀያ እና በእጅ ኮድ ማስገቢያ',
    passport: 'ዲጂታል የእውነተኛነት ፓስፖርት',
    qrCards: 'ሊታተሙ የሚችሉ የሙከራ QR ካርዶች',
    notFound: 'ገጹ አልተገኘም',
  },
  verifyStatus: {
    verified: 'እውነተኛነቱ ተረጋግጧል',
    verified_no_sig: 'ተገኝቷል (በእጅ ፍለጋ)',
    mismatch: 'ፊርማው አይዛመድም / ተቀይሯል',
    unknown: 'ያልታወቀ የምስክር ወረቀት ኮድ',
    invalid_format: 'ትክክለኛ ያልሆነ የኮድ ቅርጸት',
  },
  footer: {
    pilotTitle: 'የፓይለት ፍኖተ ካርታ:',
    pilotNote:
      'በሚቀጥለው ምዕራፍ የETTE API እና ERP ትስስር፣ የHSM ዲጂታል ፊርማ፣ የQR መደጋገም ክትትል፣ NFC/QR ማህተም እና የኤስክሮው ክፍያ ይጨመራሉ።',
    pilotNoteShort:
      'የETTE API ትስስር፣ HSM ፊርማ፣ የስካን ክትትል እና ኤስክሮው ክፍያ።',
    registryNote: 'ባክኤንድ የሌለው ስታቲክ መዝገብ • ለሙከራ ብቻ',
  },
};
