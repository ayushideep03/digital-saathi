/**
 * Baseline check-up used to build a personalised learning path.
 * Part 1: "Can you do this?" self-ratings. Part 2: short knowledge checks
 * (safety and payments), which catch gaps people don't know they have.
 * Part 3: what the learner wants to learn.
 */
import type { L10n, ModuleId } from '../types/content';

const t = (en: string, hi: string, hinglish: string, ur: string, gbm: string): L10n => ({ en, hi, hinglish, ur, gbm });

export type SelfRating = 'yes' | 'help' | 'no';

export interface SelfQuestion {
  kind: 'self';
  id: string;
  module: ModuleId;
  question: L10n;
  /** Lessons this ability covers; skipped from the path if the learner can already do it. */
  lessons: string[];
}

export interface KnowledgeQuestion {
  kind: 'knowledge';
  id: string;
  module: ModuleId;
  question: L10n;
  options: L10n[];
  correctIndex: number;
  /** Lessons to add first if the answer is wrong. */
  lessons: string[];
}

export type AssessmentQuestion = SelfQuestion | KnowledgeQuestion;

export const selfOptions: Record<SelfRating, L10n> = {
  yes: t('Yes, I can do it myself', 'हाँ, मुझे खुद आता है', 'Haan, mujhe khud aata hai', 'جی ہاں، مجھے خود آتا ہے', 'हाँ, मि थैं अफ्वी आंदु'),
  help: t('Only with someone\'s help', 'सिर्फ़ किसी की मदद से', 'Sirf kisi ki madad se', 'صرف کسی کی مدد سے', 'सिर्फ़ कै की मदद से'),
  no: t('Not yet', 'अभी नहीं', 'Abhi nahi', 'ابھی نہیں', 'अभी नी'),
};

export const assessmentQuestions: AssessmentQuestion[] = [
  { kind: 'self', id: 's-contact', module: 'smartphone', question: t('Can you save a new phone number in your contacts?', 'क्या आप नया फ़ोन नंबर अपने कॉन्टैक्ट्स में सेव कर सकते हैं?', 'Kya aap naya phone number apne contacts mein save kar sakte hain?', 'کیا آپ نیا فون نمبر اپنے کانٹیکٹس میں محفوظ کر سکتے ہیں؟', 'क्य तुम नयु फ़ोन नंबर अपणा कॉन्टैक्ट्स मा सेव करि सकदां?'), lessons: ['m1-save-contacts', 'm1-home-screen', 'm1-calls'] },
  { kind: 'self', id: 's-textsize', module: 'smartphone', question: t('Can you make the writing on your phone bigger, or connect to Wi-Fi?', 'क्या आप अपने फ़ोन के अक्षर बड़े कर सकते हैं, या वाई-फ़ाई से जुड़ सकते हैं?', 'Kya aap apne phone ke akshar bade kar sakte hain, ya Wi-Fi se jud sakte hain?', 'کیا آپ اپنے فون کی لکھائی بڑی کر سکتے ہیں، یا وائی فائی سے جڑ سکتے ہیں؟', 'क्य तुम अपणा फ़ोन का अक्षर बड़ा करि सकदां, या वाई-फ़ाई से जुड़ि सकदां?'), lessons: ['m1-text-size', 'm1-wifi', 'm1-camera', 'm1-install-apps'] },
  { kind: 'self', id: 's-whatsapp', module: 'whatsapp', question: t('Can you send a message, photo or voice note on WhatsApp?', 'क्या आप वॉट्सऐप पर मैसेज, फ़ोटो या वॉइस नोट भेज सकते हैं?', 'Kya aap WhatsApp par message, photo ya voice note bhej sakte hain?', 'کیا آپ واٹس ایپ پر میسج، فوٹو یا وائس نوٹ بھیج سکتے ہیں؟', 'क्य तुम वॉट्सऐप मा मैसेज, फ़ोटो या वॉइस नोट भेजि सकदां?'), lessons: ['m2-messages', 'm2-share-photos', 'm2-voice-notes', 'm2-share-documents'] },
  { kind: 'self', id: 's-videocall', module: 'whatsapp', question: t('Can you make a video call to family?', 'क्या आप परिवार वालों को वीडियो कॉल कर सकते हैं?', 'Kya aap parivaar walon ko video call kar sakte hain?', 'کیا آپ گھر والوں کو ویڈیو کال کر سکتے ہیں؟', 'क्य तुम परिवार वळों थैं वीडियो कॉल करि सकदां?'), lessons: ['m2-video-calls', 'm2-privacy', 'm2-block-contacts'] },
  { kind: 'self', id: 's-upi', module: 'payments', question: t('Can you pay someone using a UPI app such as Google Pay, PhonePe, Paytm or BHIM?', 'क्या आप Google Pay, PhonePe, Paytm या BHIM जैसे यूपीआई ऐप से किसी को पेमेंट कर सकते हैं?', 'Kya aap Google Pay, PhonePe, Paytm ya BHIM jaise UPI app se kisi ko payment kar sakte hain?', 'کیا آپ Google Pay، PhonePe، Paytm یا BHIM جیسی یو پی آئی ایپ سے کسی کو ادائیگی کر سکتے ہیں؟', 'क्य तुम Google Pay, PhonePe, Paytm या BHIM जना यूपीआई ऐप से कै थैं पेमेंट करि सकदां?'), lessons: ['m3-upi-basics', 'm3-qr-codes', 'm3-verify-recipient', 'm3-payment-status'] },
  { kind: 'self', id: 's-forms', module: 'government', question: t('Can you fill in an online form or open DigiLocker on your own?', 'क्या आप खुद ऑनलाइन फ़ॉर्म भर सकते हैं या DigiLocker खोल सकते हैं?', 'Kya aap khud online form bhar sakte hain ya DigiLocker khol sakte hain?', 'کیا آپ خود آن لائن فارم بھر سکتے ہیں یا DigiLocker کھول سکتے ہیں؟', 'क्य तुम अफ्वी ऑनलाइन फ़ॉर्म भरि सकदां या DigiLocker खोलि सकदां?'), lessons: ['m4-online-forms', 'm4-digilocker', 'm4-umang', 'm4-official-websites', 'm4-pension-welfare'] },
  { kind: 'self', id: 's-maps', module: 'everyday', question: t('Can you use Google Maps or book a ticket online?', 'क्या आप Google Maps इस्तेमाल कर सकते हैं या ऑनलाइन टिकट बुक कर सकते हैं?', 'Kya aap Google Maps use kar sakte hain ya online ticket book kar sakte hain?', 'کیا آپ Google Maps استعمال کر سکتے ہیں یا آن لائن ٹکٹ بک کر سکتے ہیں؟', 'क्य तुम Google Maps चलै सकदां या ऑनलाइन टिकट बुक करि सकदां?'), lessons: ['m6-google-maps', 'm6-booking-tickets', 'm6-searching', 'm6-nearby-services', 'm6-official-platforms'] },
  {
    kind: 'knowledge', id: 'k-receive', module: 'payments',
    question: t('To RECEIVE money on UPI, do you need to enter your UPI PIN?', 'यूपीआई पर पैसे पाने के लिए क्या आपको अपना यूपीआई पिन डालना पड़ता है?', 'UPI par paise PAANE ke liye kya aapko apna UPI PIN daalna padta hai?', 'یو پی آئی پر پیسے وصول کرنے کے لیے کیا آپ کو اپنا یو پی آئی پن ڈالنا پڑتا ہے؟', 'यूपीआई मा पैसा लीण कु क्य तुम थैं अपणु यूपीआई पिन डाळण पड़दु?'),
    options: [t('Yes, always', 'हाँ, हमेशा', 'Haan, hamesha', 'جی ہاں، ہمیشہ', 'हाँ, सदनि'), t('No, never — the PIN is only for sending money', 'नहीं, कभी नहीं — पिन सिर्फ़ पैसे भेजने के लिए होता है', 'Nahi, kabhi nahi — PIN sirf paise bhejne ke liye hota hai', 'نہیں، کبھی نہیں — پن صرف پیسے بھیجنے کے لیے ہوتا ہے', 'ना, कभी नी — पिन सिर्फ़ पैसा भेजण कु होंदु'), t('Only for big amounts', 'सिर्फ़ बड़ी रकम के लिए', 'Sirf badi rakam ke liye', 'صرف بڑی رقم کے لیے', 'सिर्फ़ बड़ी रकम कु')],
    correctIndex: 1, lessons: ['m3-payment-requests', 'm3-suspicious-requests'],
  },
  {
    kind: 'knowledge', id: 'k-otp', module: 'safety',
    question: t('Someone calls saying they are from your bank and asks for the OTP to stop your account being blocked. What should you do?', 'कोई फ़ोन करके कहता है कि वह आपके बैंक से है, और आपका खाता बंद होने से बचाने के लिए ओटीपी माँगता है। आपको क्या करना चाहिए?', 'Koi phone karke kehta hai ki woh aapke bank se hai, aur aapka account band hone se bachane ke liye OTP maangta hai. Aapko kya karna chahiye?', 'کوئی فون کر کے کہتا ہے کہ وہ آپ کے بینک سے ہے، اور آپ کا کھاتہ بند ہونے سے بچانے کے لیے او ٹی پی مانگتا ہے۔ آپ کو کیا کرنا چاہیے؟', 'क्वी फ़ोन करिक बोल्द कि वु तुमरा बैंक से च, अर तुमरु खाता बंद होण से बचाण कु ओटीपी मांगदु। तुम थैं क्य करण चैंद?'),
    options: [t('Tell them the OTP quickly', 'जल्दी से ओटीपी बता दें', 'Jaldi se OTP bata dijiye', 'جلدی سے او ٹی پی بتا دیں', 'जल्दी से ओटीपी बतै द्या'), t('Hang up, and call the bank yourself on the number on your card or passbook', 'फ़ोन काट दें, और कार्ड या पासबुक पर लिखे नंबर पर खुद बैंक को फ़ोन करें', 'Phone kaat dijiye, aur card ya passbook par likhe number par khud bank ko phone kijiye', 'فون کاٹ دیں، اور کارڈ یا پاس بک پر لکھے نمبر پر خود بینک کو فون کریں', 'फ़ोन काटि द्या, अर कार्ड या पासबुक मा लिख्यां नंबर पर अफ्वी बैंक थैं फ़ोन करा'), t('Ask them to call back later', 'उनसे बाद में फ़ोन करने को कहें', 'Unse baad mein phone karne ko kahiye', 'ان سے بعد میں فون کرنے کو کہیں', 'ऊं थैं बोला कि बाद मा फ़ोन करा')],
    correctIndex: 1, lessons: ['m5-otp-pin', 'm5-fake-calls'],
  },
  {
    kind: 'knowledge', id: 'k-website', module: 'safety',
    question: t('Which website address is most likely the real government website?', 'इनमें से कौन-सा वेबसाइट पता असली सरकारी वेबसाइट होने की सबसे ज़्यादा संभावना है?', 'Inmein se kaun sa website address asli sarkari website lagta hai?', 'ان میں سے کون سا ویب سائٹ پتہ اصلی سرکاری ویب سائٹ لگتا ہے؟', 'यूं मा से कु वेबसाइट पता असली सरकारी वेबसाइट लगदु?'),
    options: [t('digilocker-update.com', 'digilocker-update.com', 'digilocker-update.com', 'digilocker-update.com', 'digilocker-update.com'), t('www.digilocker.gov.in', 'www.digilocker.gov.in', 'www.digilocker.gov.in', 'www.digilocker.gov.in', 'www.digilocker.gov.in'), t('digi-locker.online', 'digi-locker.online', 'digi-locker.online', 'digi-locker.online', 'digi-locker.online')],
    correctIndex: 1, lessons: ['m5-suspicious-links', 'm5-phishing', 'm4-official-websites'],
  },
  {
    kind: 'knowledge', id: 'k-arrest', module: 'safety',
    question: t('A "police officer" on a video call says you are under "digital arrest" and must pay a fine. What is true?', 'वीडियो कॉल पर एक "पुलिस अफ़सर" कहता है कि आप "डिजिटल अरेस्ट" में हैं और आपको जुर्माना भरना होगा। सच क्या है?', 'Video call par ek "police officer" kehta hai ki aap "digital arrest" mein hain aur aapko jurmaana bharna hoga. Sach kya hai?', 'ویڈیو کال پر ایک "پولیس افسر" کہتا ہے کہ آپ "ڈیجیٹل اریسٹ" میں ہیں اور آپ کو جرمانہ بھرنا ہوگا۔ سچ کیا ہے؟', 'वीडियो कॉल मा एक "पुलिस अफ़सर" बोल्द कि तुम "डिजिटल अरेस्ट" मा छां अर तुम थैं जुर्माना भरण पड़लु। सच क्य च?'),
    options: [t('Real police sometimes arrest people on video calls', 'असली पुलिस कभी-कभी वीडियो कॉल पर लोगों को गिरफ़्तार करती है', 'Asli police kabhi-kabhi video call par logon ko giraftaar karti hai', 'اصلی پولیس کبھی کبھی ویڈیو کال پر لوگوں کو گرفتار کرتی ہے', 'असली पुलिस कभी-कभी वीडियो कॉल मा लोखुं थैं गिरफ़्तार करदी'), t('Paying quickly will keep me safe', 'जल्दी पैसे देने से मेरी सुरक्षा होगी', 'Jaldi paise dene se meri suraksha hogi', 'جلدی پیسے دینے سے میری حفاظت ہوگی', 'जल्दी पैसा दीण से मेरी सुरक्षा ह्वेलि'), t('It is a scam — police never arrest anyone on a video call', 'यह धोखाधड़ी है — पुलिस कभी किसी को वीडियो कॉल पर गिरफ़्तार नहीं करती', 'Yeh scam hai — police kabhi kisi ko video call par giraftaar nahi karti', 'یہ دھوکا ہے — پولیس کبھی کسی کو ویڈیو کال پر گرفتار نہیں کرتی', 'यू धोखा च — पुलिस कभी कै थैं वीडियो कॉल मा गिरफ़्तार नी करदी')],
    correctIndex: 2, lessons: ['m5-fake-calls', 'm5-privacy'],
  },
];

/** Topics the learner can choose to focus on. */
export const goalOptions: { id: ModuleId; label: L10n }[] = [
  { id: 'smartphone', label: t('Using my phone better', 'अपना फ़ोन बेहतर चलाना', 'Apna phone behtar chalana', 'اپنا فون بہتر چلانا', 'अपणु फ़ोन अर बढ़िया चलाण') },
  { id: 'whatsapp', label: t('WhatsApp and video calls', 'वॉट्सऐप और वीडियो कॉल', 'WhatsApp aur video call', 'واٹس ایپ اور ویڈیو کال', 'वॉट्सऐप अर वीडियो कॉल') },
  { id: 'payments', label: t('Paying with UPI safely', 'यूपीआई से सुरक्षित पेमेंट', 'UPI se safe payment', 'یو پی آئی سے محفوظ ادائیگی', 'यूपीआई से सुरक्षित पेमेंट') },
  { id: 'government', label: t('Government services and forms', 'सरकारी सेवाएँ और फ़ॉर्म', 'Sarkari sevaayein aur form', 'سرکاری خدمات اور فارم', 'सरकारी सेवा अर फ़ॉर्म') },
  { id: 'safety', label: t('Staying safe from fraud', 'धोखाधड़ी से बचाव', 'Fraud se bachaav', 'دھوکا دہی سے بچاؤ', 'धोखाधड़ी से बचाव') },
  { id: 'everyday', label: t('Maps, tickets and daily tasks', 'मैप, टिकट और रोज़ के काम', 'Maps, ticket aur roz ke kaam', 'نقشہ، ٹکٹ اور روزمرہ کے کام', 'मैप, टिकट अर रोज का काम') },
];
