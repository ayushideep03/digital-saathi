/**
 * Every word shown on the pretend phone in "Learn by Doing", in all five
 * languages. Exercise instructions refer to these labels as {key}, so the
 * words in an instruction always match the buttons on the screen.
 */
import type { L10n, Lang } from '../types/content';

const t = (en: string, hi: string, hinglish: string, ur: string, gbm: string): L10n => ({ en, hi, hinglish, ur, gbm });

export const PT = {
  /* Home screen apps */
  appPhone: t('Phone', 'फ़ोन', 'Phone', 'فون', 'फोन'),
  appContacts: t('Contacts', 'संपर्क', 'Contacts', 'رابطے', 'संपर्क'),
  appWhatsapp: t('WhatsApp', 'व्हाट्सऐप', 'WhatsApp', 'واٹس ایپ', 'व्हाट्सऐप'),
  appCamera: t('Camera', 'कैमरा', 'Camera', 'کیمرا', 'कैमरा'),
  appSettings: t('Settings', 'सेटिंग्स', 'Settings', 'سیٹنگز', 'सेटिंग्स'),
  appStore: t('Play Store', 'प्ले स्टोर', 'Play Store', 'پلے اسٹور', 'प्ले स्टोर'),
  appUpi: t('UPI Pay', 'यूपीआई पे', 'UPI Pay', 'یو پی آئی پے', 'यूपीआई पे'),
  appGallery: t('Gallery', 'गैलरी', 'Gallery', 'گیلری', 'गैलरी'),

  /* Common */
  next: t('Next', 'आगे', 'Aage', 'آگے', 'अगनै'),
  done: t('Done', 'हो गया', 'Ho gaya', 'ہو گیا', 'ह्वे ग्ये'),
  finish: t('Finish', 'पूरा करें', 'Poora kijiye', 'مکمل کریں', 'पूरु करा'),
  close: t('Close', 'बंद करें', 'Band kijiye', 'بند کریں', 'बंद करा'),
  save: t('Save', 'सेव करें', 'Save kijiye', 'محفوظ کریں', 'सेव करा'),
  open: t('Open', 'खोलें', 'Kholiye', 'کھولیں', 'खोला'),
  ok: t('OK', 'ठीक है', 'Theek hai', 'ٹھیک ہے', 'ठीक च'),
  confirm: t('Confirm', 'पक्का करें', 'Pakka kijiye', 'تصدیق کریں', 'पक्कु करा'),
  delete: t('Delete', 'मिटाएँ', 'Mitaiye', 'مٹائیں', 'मिटावा'),
  practice: t('practice', 'अभ्यास', 'practice', 'مشق', 'अभ्यास'),
  now: t('now', 'अभी', 'abhi', 'ابھی', 'अबि'),

  /* UPI: pay a shop */
  shop: t('Sharma General Store', 'शर्मा जनरल स्टोर', 'Sharma General Store', 'شرما جنرل اسٹور', 'शर्मा जनरल स्टोर'),
  milkDairy: t('Milk Dairy', 'दूध डेयरी', 'Doodh Dairy', 'دودھ ڈیری', 'दूध डेरी'),
  scanQr: t('Scan QR', 'क्यूआर स्कैन करें', 'QR scan kijiye', 'کیو آر اسکین کریں', 'क्यूआर स्कैन करा'),
  payContact: t('Pay contact', 'संपर्क को पैसे भेजें', 'Contact ko paise bhejiye', 'رابطے کو پیسے بھیجیں', 'संपर्क थैं पैसा भेजा'),
  checkBalance: t('Check balance', 'बैलेंस देखें', 'Balance dekhiye', 'بیلنس دیکھیں', 'बैलेंस देखा'),
  recent: t('Recent', 'हाल के', 'Haal ke', 'حالیہ', 'हाल का'),
  payTitle: t('Pay', 'भुगतान', 'Payment', 'ادائیگی', 'भुगतान'),
  payingTo: t('Paying to', 'इन्हें पैसे जा रहे हैं', 'Inhe paise ja rahe hain', 'انہیں پیسے جا رہے ہیں', 'यूं थैं पैसा जाणा छन'),
  verified: t('Verified merchant', 'जाँचा हुआ दुकानदार', 'Verified dukaandaar', 'تصدیق شدہ دکاندار', 'जांच्यूं दुकानदार'),
  nameOk: t('Name is correct', 'नाम सही है', 'Naam sahi hai', 'نام صحیح ہے', 'नौं सही च'),
  nameWrong: t('Name looks wrong', 'नाम गलत लग रहा है', 'Naam galat lag raha hai', 'نام غلط لگ رہا ہے', 'नौं गलत लगणु च'),
  enterAmount: t('Enter amount', 'रकम लिखें', 'Amount likhiye', 'رقم لکھیں', 'रकम लिखा'),
  proceed: t('Proceed', 'आगे बढ़ें', 'Aage badhiye', 'آگے بڑھیں', 'अगनै बढ़ा'),
  enterPin: t('ENTER UPI PIN', 'यूपीआई पिन डालें', 'UPI PIN daaliye', 'یو پی آئی پن ڈالیں', 'यूपीआई पिन डाला'),
  practicePin: t('PRACTICE PIN: 1 2 3 4 — never your real PIN', 'अभ्यास पिन: 1 2 3 4 — कभी भी अपना असली पिन नहीं', 'Practice PIN: 1 2 3 4 — kabhi apna asli PIN nahi', 'مشق کا پن: 1 2 3 4 — کبھی اپنا اصلی پن نہیں', 'अभ्यास पिन: 1 2 3 4 — कभी अपणु असली पिन नी'),
  digitsEntered: t('{n} of 4 digits entered', '4 में से {n} अंक डाले गए', '4 mein se {n} ank daale gaye', '4 میں سے {n} ہندسے ڈالے گئے', '4 मा बटि {n} अंक डलीं'),
  paid: t('₹{amount} paid', '₹{amount} का भुगतान हो गया', '₹{amount} ka payment ho gaya', '₹{amount} کی ادائیگی ہو گئی', '₹{amount} कु भुगतान ह्वे ग्ये'),
  toShop: t('to {name}', '{name} को', '{name} ko', '{name} کو', '{name} थैं'),
  upiRef: t('UPI Ref', 'यूपीआई रेफ़', 'UPI Ref', 'یو پی آئی ریف', 'यूपीआई रेफ'),

  /* UPI: fake receive request */
  lucky: t('Lucky Rewards', 'लकी रिवॉर्ड्स', 'Lucky Rewards', 'لکی ریوارڈز', 'लकी रिवॉर्ड्स'),
  requestFrom: t('Payment request from {name}: ₹2,000', '{name} की ओर से पैसे की माँग: ₹2,000', '{name} ki taraf se paise ki maang: ₹2,000', '{name} کی طرف سے پیسوں کی مانگ: ₹2,000', '{name} की तरफ बटि पैसा की मांग: ₹2,000'),
  paymentRequest: t('Payment request', 'पैसे की माँग', 'Paise ki maang', 'پیسوں کی مانگ', 'पैसा की मांग'),
  isRequesting: t('{name} (unknown) is asking for', '{name} (अनजान) माँग रहा है', '{name} (anjaan) maang raha hai', '{name} (انجان) مانگ رہا ہے', '{name} (अणजाण) मांगणु च'),
  requestMsg: t('“Congratulations! Enter your UPI PIN to RECEIVE ₹2,000 cashback.”', '“बधाई हो! ₹2,000 कैशबैक पाने के लिए अपना यूपीआई पिन डालें।”', '“Badhai ho! ₹2,000 cashback paane ke liye apna UPI PIN daaliye.”', '“مبارک ہو! ₹2,000 کیش بیک پانے کے لیے اپنا یو پی آئی پن ڈالیں۔”', '“बधै हो! ₹2,000 कैशबैक पाण खुणि अपणु यूपीआई पिन डाला।”'),
  payBtn: t('Pay', 'पैसे भेजें', 'Paise bhejiye', 'پیسے بھیجیں', 'पैसा भेजा'),
  decline: t('Decline', 'मना करें', 'Mana kijiye', 'منع کریں', 'मना करा'),
  declined: t('Request declined', 'माँग ठुकरा दी गई', 'Maang thukra di gayi', 'مانگ رد کر دی گئی', 'मांग ठुकरै दे'),
  noMoney: t('No money was sent.', 'कोई पैसा नहीं गया।', 'Koi paisa nahi gaya.', 'کوئی پیسہ نہیں گیا۔', 'क्वी पैसा नी ग्ये।'),
  blockReport: t('Block & report', 'ब्लॉक करें और शिकायत करें', 'Block aur shikayat kijiye', 'بلاک اور شکایت کریں', 'ब्लॉक अर सिकैत करा'),
  blocked: t('Blocked and reported', 'ब्लॉक और शिकायत हो गई', 'Block aur shikayat ho gayi', 'بلاک اور شکایت ہو گئی', 'ब्लॉक अर सिकैत ह्वे ग्ये'),

  /* Save a contact */
  anita: t('Anita (Daughter)', 'अनीता (बेटी)', 'Anita (Beti)', 'انیتا (بیٹی)', 'अनीता (नौनी)'),
  clinic: t('Doctor Clinic', 'डॉक्टर क्लिनिक', 'Doctor Clinic', 'ڈاکٹر کلینک', 'डॉक्टर क्लिनिक'),
  createContact: t('Create contact', 'नया संपर्क बनाएँ', 'Naya contact banaiye', 'نیا رابطہ بنائیں', 'नयु संपर्क बणावा'),
  name: t('Name', 'नाम', 'Naam', 'نام', 'नौं'),
  phone: t('Phone', 'फ़ोन नंबर', 'Phone number', 'فون نمبر', 'फोन नंबर'),
  ramesh: t('Ramesh', 'रमेश', 'Ramesh', 'رمیش', 'रमेश'),
  saved: t('Saved', 'सेव हो गया', 'Save ho gaya', 'محفوظ ہو گیا', 'सेव ह्वे ग्ये'),

  /* WhatsApp */
  familyGroup: t('Family Group', 'परिवार ग्रुप', 'Parivaar Group', 'خاندان گروپ', 'परिवार ग्रुप'),
  rohit: t('Rohit (grandson)', 'रोहित (पोता)', 'Rohit (pota)', 'روہت (پوتا)', 'रोहित (नाती)'),
  tapToOpen: t('Tap to open chat', 'चैट खोलने के लिए टैप करें', 'Chat kholne ke liye tap kijiye', 'چیٹ کھولنے کے لیے ٹیپ کریں', 'चैट खोलण खुणि टैप करा'),
  howAreYou: t('Hello, how are you?', 'नमस्ते, आप कैसे हैं?', 'Namaste, aap kaise hain?', 'آداب، آپ کیسے ہیں؟', 'सेवा, तुम कन छा?'),
  namasteBeta: t('Namaste beta', 'नमस्ते बेटा', 'Namaste beta', 'آداب بیٹا', 'सेवा बेटा'),
  message: t('Message', 'संदेश', 'Message', 'پیغام', 'संदेस'),
  send: t('Send', 'भेजें', 'Bhejiye', 'بھیجیں', 'भेजा'),
  read: t('Read', 'पढ़ लिया गया', 'Padh liya gaya', 'پڑھ لیا گیا', 'पढ़ि याल'),

  /* Install an app */
  searchApps: t('Search apps & games', 'ऐप और गेम खोजें', 'Apps aur games khojiye', 'ایپس اور گیمز تلاش کریں', 'ऐप अर गेम खुज्या'),
  search: t('Search', 'खोजें', 'Khojiye', 'تلاش کریں', 'खुज्या'),
  suggested: t('Suggested for you', 'आपके लिए सुझाव', 'Aapke liye sujhaav', 'آپ کے لیے تجاویز', 'तुमरा खुणि सुझाव'),
  resultsFor: t('Results for “{q}”', '“{q}” के नतीजे', '“{q}” ke nateeje', '“{q}” کے نتائج', '“{q}” का नतीजा'),
  fakeApp: t('Digi Locker Pro – Docs Free', 'डिजी लॉकर प्रो – मुफ़्त दस्तावेज़', 'Digi Locker Pro – Docs Free', 'ڈیجی لاکر پرو – مفت دستاویزات', 'डिजी लॉकर प्रो – मुफत कागज'),
  fakeBy: t('FastApps Studio', 'फ़ास्टऐप्स स्टूडियो', 'FastApps Studio', 'فاسٹ ایپس اسٹوڈیو', 'फास्टऐप्स स्टूडियो'),
  officialApp: t('DigiLocker', 'डिजीलॉकर (DigiLocker)', 'DigiLocker', 'ڈیجی لاکر (DigiLocker)', 'डिजीलॉकर (DigiLocker)'),
  officialBy: t('National e-Governance Division', 'राष्ट्रीय ई-गवर्नेंस विभाग', 'National e-Governance Division', 'قومی ای گورننس ڈویژن', 'राष्ट्रीय ई-गवर्नेंस विभाग'),
  downloads: t('{n} downloads', '{n} डाउनलोड', '{n} downloads', '{n} ڈاؤن لوڈ', '{n} डाउनलोड'),
  install: t('Install', 'इंस्टॉल करें', 'Install kijiye', 'انسٹال کریں', 'इंस्टॉल करा'),
  installed: t('Installed', 'इंस्टॉल हो गया', 'Install ho gaya', 'انسٹال ہو گیا', 'इंस्टॉल ह्वे ग्ये'),
  digilocker: t('DigiLocker', 'डिजीलॉकर', 'DigiLocker', 'ڈیجی لاکر', 'डिजीलॉकर'),

  /* Font size */
  wifi: t('Wi-Fi', 'वाई-फ़ाई', 'Wi-Fi', 'وائی فائی', 'वाई-फाई'),
  sound: t('Sound', 'आवाज़', 'Awaaz', 'آواز', 'आवाज'),
  display: t('Display', 'डिस्प्ले', 'Display', 'ڈسپلے', 'डिस्प्ले'),
  battery: t('Battery', 'बैटरी', 'Battery', 'بیٹری', 'बैटरी'),
  brightness: t('Brightness', 'रोशनी', 'Roshni', 'روشنی', 'उजाळु'),
  fontSize: t('Font size', 'अक्षरों का आकार', 'Akshar ka size', 'حروف کا سائز', 'आखरूं कु आकार'),
  darkMode: t('Dark mode', 'डार्क मोड', 'Dark mode', 'ڈارک موڈ', 'डार्क मोड'),
  sampleText: t('Sample text: Namaste! This is how messages will look.', 'नमूना: नमस्ते! संदेश ऐसे दिखेंगे।', 'Namoona: Namaste! Message aise dikhenge.', 'نمونہ: آداب! پیغام ایسے دکھیں گے۔', 'नमूना: सेवा! संदेस इन दिखला।'),
  smaller: t('Smaller text', 'छोटे अक्षर', 'Chhote akshar', 'چھوٹے حروف', 'छ्वटा आखर'),
  bigger: t('Bigger text', 'बड़े अक्षर', 'Bade akshar', 'بڑے حروف', 'बड़ा आखर'),

  /* Online form */
  formTitle: t('Senior Citizen Help Desk – Registration', 'वरिष्ठ नागरिक सहायता केंद्र – पंजीकरण', 'Senior Citizen Help Desk – Registration', 'بزرگ شہری مدد مرکز – رجسٹریشن', 'बुजुर्ग नागरिक मदद केंद्र – पंजीकरण'),
  practiceForm: t('Practice form · not a real government website', 'अभ्यास फ़ॉर्म · यह असली सरकारी वेबसाइट नहीं है', 'Practice form · yeh asli sarkari website nahi hai', 'مشق کا فارم · یہ اصلی سرکاری ویب سائٹ نہیں ہے', 'अभ्यास फॉर्म · यु असली सरकारी वेबसाइट नी च'),
  fullName: t('Full name', 'पूरा नाम', 'Poora naam', 'پورا نام', 'पूरु नौं'),
  mobile: t('Mobile number', 'मोबाइल नंबर', 'Mobile number', 'موبائل نمبر', 'मोबाइल नंबर'),
  district: t('District', 'ज़िला', 'Zila', 'ضلع', 'जिला'),
  selectDistrict: t('Select district', 'ज़िला चुनें', 'Zila chuniye', 'ضلع چنیں', 'जिला छांटा'),
  dehradun: t('Dehradun', 'देहरादून', 'Dehradun', 'دہرادون', 'देहरादून'),
  haridwar: t('Haridwar', 'हरिद्वार', 'Haridwar', 'ہریدوار', 'हरिद्वार'),
  nainital: t('Nainital', 'नैनीताल', 'Nainital', 'نینی تال', 'नैनीताल'),
  pauri: t('Pauri Garhwal', 'पौड़ी गढ़वाल', 'Pauri Garhwal', 'پوڑی گڑھوال', 'पौड़ी गढ़वाल'),
  tehri: t('Tehri Garhwal', 'टिहरी गढ़वाल', 'Tehri Garhwal', 'ٹہری گڑھوال', 'टिहरी गढ़वाल'),
  confirmDetails: t('I confirm the details above are correct.', 'ऊपर दी गई जानकारी सही है।', 'Upar di gayi jaankari sahi hai.', 'اوپر دی گئی معلومات صحیح ہیں۔', 'ऐंच द्यीं जाणकारी सही च।'),
  submit: t('Submit', 'जमा करें', 'Jama kijiye', 'جمع کریں', 'जमा करा'),
  submitted: t('Application submitted', 'आवेदन जमा हो गया', 'Aavedan jama ho gaya', 'درخواست جمع ہو گئی', 'आवेदन जमा ह्वे ग्ये'),
  ackNo: t('Acknowledgement no.', 'पावती संख्या', 'Acknowledgement no.', 'رسید نمبر', 'पावती नंबर'),
  saveReceipt: t('Save receipt', 'रसीद सेव करें', 'Raseed save kijiye', 'رسید محفوظ کریں', 'रसीद सेव करा'),
} satisfies Record<string, L10n>;

export type PTKey = keyof typeof PT;

/** One practice label in `lang`, with {placeholders} filled in. */
export function pt(key: PTKey, lang: Lang, vars: Record<string, string | number> = {}): string {
  return PT[key][lang].replace(/\{(\w+)\}/g, (m, k: string) => (k in vars ? String(vars[k]) : m));
}

/** Replaces {key} in an instruction with that label in `lang`, so instructions match the screen. */
export function fillLabels(text: string, lang: Lang): string {
  return text.replace(/\{(\w+)\}/g, (m, k: string) => (k in PT ? PT[k as PTKey][lang] : m));
}
