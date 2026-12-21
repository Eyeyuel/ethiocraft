import type { TranslationDictionary } from './en';

export const am: TranslationDictionary = {
  brand: {
    name: 'ኢትዮክራፍት',
    subtitle: 'ማረጋገጫ እና ገበያ',
    partner: 'ETTE • ካማ ትራክ',
  },
  demoBanner: {
    label: 'የሙከራ / ፕሮቶታይፕ መዝገብ',
    note: 'ባክኤንድ የሌለው የማሳያ ስሪት — እውነተኛ ክፍያ ወይም መለያ የለም።',
  },
  nav: {
    home: 'መነሻ',
    catalog: 'ምርቶች',
    verify: 'አረጋግጥ',
    qrCards: 'QR ካርዶች',
    cart: 'ዘንቢል',
  },
  theme: {
    light: 'ብሩህ',
    dark: 'ጨለማ',
    system: 'ስርዓት',
    toggleAria: 'ገጽታ ቀይር',
  },
  lang: {
    label: 'ቋንቋ',
    english: 'English',
    amharic: 'አማርኛ',
  },
  setup: {
    badge: 'መሰረቱ ዝግጁ ነው',
    title: 'የፕሮጀክቱ ዝግጅት ተጠናቋል።',
    description:
      'Vite፣ React፣ TypeScript፣ Tailwind CSS v4፣ የMotion አኒሜሽን፣ Radix UI፣ QR መሳሪያዎች፣ SHA-256 ማረጋገጫ፣ ብሩህ/ጨለማ ገጽታ እና አማርኛ/እንግሊዝኛ ፊደላት በሙሉ ተዘጋጅተዋል።',
    sampleCheckLabel: 'የናሙና ማረጋገጫ ሞክር',
    browseCatalog: 'የምርቶች ገጽ ክፈት',
    testToast: 'ማሳወቂያ ሞክር',
    toastMessage: 'የኢትዮክራፍት መሰረታዊ ማዋቀር ዝግጁ ነው።',
    routesHeading: 'የተዘጋጁ ገጾች',
    manifestHeading: 'የናሙና መዝገብ መረጃ',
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
    pilotTitle: 'የፓይለት ፍኖተ ካርታ',
    pilotNote:
      'ይህ የሙከራ ስሪት በስታቲክ JSON እና SHA-256 ማረጋገጫ ይሰራል። በሚቀጥለው ምዕራፍ የETTE API/ERP ትስስር፣ የHSM ዲጂታል ፊርማ፣ የQR መደጋገም ማንቂያ እና የኤስክሮው ክፍያ ይጨመራሉ።',
  },
};
