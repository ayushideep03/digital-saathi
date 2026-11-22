/**
 * "Learn by Doing" practice exercises on a pretend phone screen.
 * Everything is simulated: no real payments, accounts, PINs or OTPs are ever used.
 * Each step names the action the learner must perform on the pretend screen.
 */
import type { IllustrationKey, L10n } from '../types/content';

const t = (en: string, hi: string, hinglish: string, ur: string, gbm: string): L10n => ({ en, hi, hinglish, ur, gbm });

export interface PracticeStep {
  /** Action id the pretend screen reports when the learner does the right thing. */
  expect: string;
  instruction: L10n;
  /** Shown when the learner does something else at this step. */
  wrongHint?: L10n;
}

export interface PracticeSim {
  id: 'upi-pay' | 'upi-receive' | 'add-contact' | 'whatsapp-message' | 'install-app' | 'font-size' | 'online-form';
  title: L10n;
  desc: L10n;
  icon: IllustrationKey;
  /** Lesson this exercise belongs to; finishing it marks that lesson as practised. */
  lessonId: string;
  /** Safety message shown before starting (payments). */
  safety?: L10n;
  steps: PracticeStep[];
  done: L10n;
}

export const practiceSims: PracticeSim[] = [
  {
    id: 'upi-pay',
    title: t('Pay a shop with UPI', 'यूपीआई से दुकान पर पेमेंट करें', 'UPI se dukaan par payment kijiye', 'یو پی آئی سے دکان پر ادائیگی کریں', 'यूपीआई से दुकान मा पेमेंट करा'),
    desc: t('Scan a QR code, check the name, enter the amount and finish the payment.', 'क्यूआर कोड स्कैन करें, नाम जाँचें, रकम लिखें और पेमेंट पूरा करें।', 'QR code scan kijiye, naam check kijiye, amount likhiye aur payment poora kijiye.', 'کیو آر کوڈ اسکین کریں، نام چیک کریں، رقم لکھیں اور ادائیگی مکمل کریں۔', 'क्यूआर कोड स्कैन करा, नौं देखा, रकम लिखा अर पेमेंट पूरु करा।'),
    icon: 'qr',
    lessonId: 'm3-upi-basics',
    safety: t('This is only practice. No real money moves. Use the practice PIN 1234 shown on screen. Never type your real UPI PIN in any practice or game.', 'यह सिर्फ़ अभ्यास है। कोई असली पैसा नहीं जाएगा। स्क्रीन पर दिखाया गया अभ्यास पिन 1234 इस्तेमाल करें। किसी भी अभ्यास या गेम में अपना असली यूपीआई पिन कभी न लिखें।', 'Yeh sirf practice hai. Koi asli paisa nahi jaayega. Screen par dikhaya gaya practice PIN 1234 use kijiye. Kisi bhi practice ya game mein apna asli UPI PIN kabhi mat likhiye.', 'یہ صرف مشق ہے۔ کوئی اصلی پیسہ نہیں جائے گا۔ اسکرین پر دکھایا گیا مشق والا پن 1234 استعمال کریں۔ کسی بھی مشق یا گیم میں اپنا اصلی یو پی آئی پن کبھی نہ لکھیں۔', 'यू सिर्फ़ अभ्यास च। क्वी असली पैसा नी जालु। स्क्रीन मा दिख्यूं अभ्यास पिन 1234 लगावा। कै भी अभ्यास या गेम मा अपणु असली यूपीआई पिन कभी नी लिखा।'),
    steps: [
      { expect: 'open-app', instruction: t('Open the UPI app. Tap the "UPI Pay" icon on the home screen.', 'यूपीआई ऐप खोलें। होम स्क्रीन पर "UPI Pay" आइकन पर टैप करें।', 'UPI app kholiye. Home screen par "UPI Pay" icon par tap kijiye.', 'یو پی آئی ایپ کھولیں۔ ہوم اسکرین پر "UPI Pay" آئیکن پر ٹیپ کریں۔', 'यूपीआई ऐप खोला। होम स्क्रीन मा "UPI Pay" आइकन पर टैप करा।') },
      { expect: 'scan', instruction: t('Tap "Scan QR" and point the camera at the shop\'s QR code.', '"Scan QR" पर टैप करें और कैमरा दुकान के क्यूआर कोड की तरफ़ करें।', '"Scan QR" par tap kijiye aur camera dukaan ke QR code ki taraf kijiye.', '"Scan QR" پر ٹیپ کریں اور کیمرا دکان کے کیو آر کوڈ کی طرف کریں۔', '"Scan QR" पर टैप करा अर कैमरा दुकान का क्यूआर कोड की तरफ़ करा।') },
      {
        expect: 'name-ok',
        instruction: t('Check the name on the screen. It must be the shop you are paying: Sharma General Store. If it matches, tap "Name is correct".', 'स्क्रीन पर नाम जाँचें। यह उसी दुकान का होना चाहिए जिसे आप पैसे दे रहे हैं: Sharma General Store। नाम मिल जाए तो "Name is correct" पर टैप करें।', 'Screen par naam check kijiye. Yeh usi dukaan ka hona chahiye jise aap paise de rahe hain: Sharma General Store. Naam mil jaaye to "Name is correct" par tap kijiye.', 'اسکرین پر نام چیک کریں۔ یہ اسی دکان کا ہونا چاہیے جسے آپ پیسے دے رہے ہیں: Sharma General Store۔ نام مل جائے تو "Name is correct" پر ٹیپ کریں۔', 'स्क्रीन मा नौं देखा। यू वी दुकान कु होण चैंद जैं थैं तुम पैसा दीणा छां: Sharma General Store। नौं मिलदु च त "Name is correct" पर टैप करा।'),
        wrongHint: t('The name matches the shop, so it is safe to continue. If a name ever looks wrong, stop and do not pay.', 'नाम दुकान से मिलता है, इसलिए आगे बढ़ना सुरक्षित है। अगर कभी नाम गलत लगे, तो रुक जाएँ और पेमेंट न करें।', 'Naam dukaan se milta hai, isliye aage badhna safe hai. Agar kabhi naam galat lage, to ruk jaaiye aur payment mat kijiye.', 'نام دکان سے ملتا ہے، اس لیے آگے بڑھنا محفوظ ہے۔ اگر کبھی نام غلط لگے تو رک جائیں اور ادائیگی نہ کریں۔', 'नौं दुकान से मिलदु च, इलै अगनै बढ़ण सुरक्षित च। अगर कभी नौं गलत लगु, त रुकि जा अर पेमेंट नी करा।'),
      },
      {
        expect: 'amount',
        instruction: t('Type the amount 50 using the number keys, then tap "Proceed".', 'नंबर बटनों से रकम 50 लिखें, फिर "Proceed" पर टैप करें।', 'Number keys se amount 50 likhiye, phir "Proceed" par tap kijiye.', 'نمبر والے بٹنوں سے رقم 50 لکھیں، پھر "Proceed" پر ٹیپ کریں۔', 'नंबर बटनों से रकम 50 लिखा, फिर "Proceed" पर टैप करा।'),
        wrongHint: t('Please type exactly 50 before tapping "Proceed".', 'कृपया "Proceed" पर टैप करने से पहले ठीक 50 लिखें।', 'Kripya "Proceed" par tap karne se pehle theek 50 likhiye.', 'براہ کرم "Proceed" پر ٹیپ کرنے سے پہلے ٹھیک 50 لکھیں۔', '"Proceed" पर टैप करण से पैलि ठीक 50 लिखा।'),
      },
      {
        expect: 'pin',
        instruction: t('Type the PRACTICE PIN 1 2 3 4 and tap the tick. In real life, type your PIN only when you are sending money, and never tell it to anyone.', 'अभ्यास वाला पिन 1 2 3 4 लिखें और टिक पर टैप करें। असल ज़िंदगी में पिन सिर्फ़ पैसे भेजते समय लिखें, और इसे कभी किसी को न बताएँ।', 'PRACTICE PIN 1 2 3 4 likhiye aur tick par tap kijiye. Asli zindagi mein PIN sirf paise bhejte samay likhiye, aur ise kabhi kisi ko mat bataiye.', 'مشق والا پن 1 2 3 4 لکھیں اور ٹک پر ٹیپ کریں۔ اصل زندگی میں پن صرف پیسے بھیجتے وقت لکھیں، اور اسے کبھی کسی کو نہ بتائیں۔', 'अभ्यास वळु पिन 1 2 3 4 लिखा अर टिक पर टैप करा। असली जिंदगी मा पिन सिर्फ़ पैसा भेजद दौं लिखा, अर कै थैं कभी नी बतावा।'),
        wrongHint: t('For practice, type 1 2 3 4 and then tap the tick.', 'अभ्यास के लिए 1 2 3 4 लिखें और फिर टिक पर टैप करें।', 'Practice ke liye 1 2 3 4 likhiye aur phir tick par tap kijiye.', 'مشق کے لیے 1 2 3 4 لکھیں اور پھر ٹک پر ٹیپ کریں۔', 'अभ्यास का वास्ता 1 2 3 4 लिखा अर फिर टिक पर टैप करा।'),
      },
      { expect: 'done', instruction: t('Payment done! Check the name and amount on the receipt, then tap "Done".', 'पेमेंट हो गया! रसीद पर नाम और रकम जाँचें, फिर "Done" पर टैप करें।', 'Payment ho gaya! Receipt par naam aur amount check kijiye, phir "Done" par tap kijiye.', 'ادائیگی ہو گئی! رسید پر نام اور رقم چیک کریں، پھر "Done" پر ٹیپ کریں۔', 'पेमेंट ह्वेगे! रसीद मा नौं अर रकम देखा, फिर "Done" पर टैप करा।') },
    ],
    done: t('You paid a shop safely: you checked the name before paying and entered the PIN only to send money.', 'आपने दुकान पर सुरक्षित पेमेंट किया: पैसे देने से पहले नाम जाँचा और पिन सिर्फ़ पैसे भेजने के लिए डाला।', 'Aapne dukaan par safely payment kiya: paise dene se pehle naam check kiya aur PIN sirf paise bhejne ke liye daala.', 'آپ نے دکان پر محفوظ طریقے سے ادائیگی کی: پیسے دینے سے پہلے نام چیک کیا اور پن صرف پیسے بھیجنے کے لیے ڈالا۔', 'तुमुन दुकान मा सुरक्षित पेमेंट कै: पैसा दीण से पैलि नौं देखी अर पिन सिर्फ़ पैसा भेजण कु डाळी।'),
  },
  {
    id: 'upi-receive',
    title: t('Receiving money and spotting a fake request', 'पैसे पाना और नकली रिक्वेस्ट पहचानना', 'Paise paana aur nakli request pehchaanna', 'پیسے وصول کرنا اور جعلی درخواست پہچاننا', 'पैसा लीण अर नकली रिक्वेस्ट पछ्याणण'),
    desc: t('Learn why you never need a PIN or QR scan to receive money.', 'जानिए कि पैसे पाने के लिए कभी पिन या क्यूआर स्कैन की ज़रूरत क्यों नहीं होती।', 'Jaaniye ki paise paane ke liye kabhi PIN ya QR scan ki zaroorat kyon nahi hoti.', 'جانیے کہ پیسے وصول کرنے کے لیے کبھی پن یا کیو آر اسکین کی ضرورت کیوں نہیں ہوتی۔', 'जाणा कि पैसा लीण कु कभी पिन या क्यूआर स्कैन की जरूरत किलै नी होंदी।'),
    icon: 'payment-request',
    lessonId: 'm3-suspicious-requests',
    safety: t('This is only practice. No real money moves and no real PIN is used.', 'यह सिर्फ़ अभ्यास है। कोई असली पैसा नहीं जाता और कोई असली पिन इस्तेमाल नहीं होता।', 'Yeh sirf practice hai. Koi asli paisa nahi jaata aur koi asli PIN use nahi hota.', 'یہ صرف مشق ہے۔ کوئی اصلی پیسہ نہیں جاتا اور کوئی اصلی پن استعمال نہیں ہوتا۔', 'यू सिर्फ़ अभ्यास च। क्वी असली पैसा नी जांदु अर क्वी असली पिन नी लगदु।'),
    steps: [
      { expect: 'open-request', instruction: t('A new notification has arrived. Tap it to see what it says.', 'एक नई सूचना आई है। उस पर टैप करके देखें कि उसमें क्या लिखा है।', 'Ek nayi notification aayi hai. Us par tap karke dekhiye ki usmein kya likha hai.', 'ایک نیا نوٹیفکیشن آیا ہے۔ اس پر ٹیپ کر کے دیکھیں کہ اس میں کیا لکھا ہے۔', 'एक नयु नोटिफ़िकेशन ऐ च। वे पर टैप करिक देखा कि वे मा क्य लिख्यूं च।') },
      {
        expect: 'decline',
        instruction: t('It says you will GET ₹2,000 cashback if you enter your PIN. This is a trick: a PIN is only for sending money. Tap "Decline".', 'इसमें लिखा है कि पिन डालने पर आपको ₹2,000 कैशबैक मिलेगा। यह धोखा है: पिन सिर्फ़ पैसे भेजने के लिए होता है। "Decline" पर टैप करें।', 'Ismein likha hai ki PIN daalne par aapko ₹2,000 cashback MILEGA. Yeh dhokha hai: PIN sirf paise bhejne ke liye hota hai. "Decline" par tap kijiye.', 'اس میں لکھا ہے کہ پن ڈالنے پر آپ کو ₹2,000 کیش بیک ملے گا۔ یہ دھوکا ہے: پن صرف پیسے بھیجنے کے لیے ہوتا ہے۔ "Decline" پر ٹیپ کریں۔', 'ये मा लिख्यूं च कि पिन डाळण पर तुम थैं ₹2,000 कैशबैक मिललु। यू धोखा च: पिन सिर्फ़ पैसा भेजण कु होंदु। "Decline" पर टैप करा।'),
        wrongHint: t('Stop! Tapping "Pay" and entering your PIN would SEND ₹2,000 to a stranger. Tap "Decline" instead.', 'रुकिए! "Pay" पर टैप करके पिन डालने से ₹2,000 किसी अनजान व्यक्ति को चले जाएँगे। इसकी जगह "Decline" पर टैप करें।', 'Rukiye! "Pay" par tap karke PIN daalne se ₹2,000 kisi anjaan ko CHALE JAAYENGE. Iski jagah "Decline" par tap kijiye.', 'رکیے! "Pay" پر ٹیپ کر کے پن ڈالنے سے ₹2,000 کسی اجنبی کو چلے جائیں گے۔ اس کی جگہ "Decline" پر ٹیپ کریں۔', 'रुका! "Pay" पर टैप करिक पिन डाळण से ₹2,000 कै अनजान मनखि मा चलि जाला। ये की जगा "Decline" पर टैप करा।'),
      },
      { expect: 'block', instruction: t('Now tap "Block & report" so this person cannot send you requests again.', 'अब "Block & report" पर टैप करें, ताकि यह व्यक्ति आपको फिर से रिक्वेस्ट न भेज सके।', 'Ab "Block & report" par tap kijiye, taaki yeh vyakti aapko phir se request na bhej sake.', 'اب "Block & report" پر ٹیپ کریں، تاکہ یہ شخص آپ کو دوبارہ درخواست نہ بھیج سکے۔', 'अब "Block & report" पर टैप करा, ताकि यू मनखि तुम थैं फिर रिक्वेस्ट नी भेजि सकु।') },
      { expect: 'done', instruction: t('Well done! Tap "Finish".', 'शाबाश! "Finish" पर टैप करें।', 'Shaabaash! "Finish" par tap kijiye.', 'شاباش! "Finish" پر ٹیپ کریں۔', 'भौत बढ़िया! "Finish" पर टैप करा।') },
    ],
    done: t('Remember: money comes into your account without any PIN, OTP or QR scan. If someone asks for your PIN to "receive" money, it is a scam.', 'याद रखें: पैसा आपके खाते में बिना किसी पिन, ओटीपी या क्यूआर स्कैन के आता है। अगर कोई पैसे "पाने" के लिए आपका पिन माँगे, तो यह धोखाधड़ी है।', 'Yaad rakhiye: paisa aapke khaate mein bina kisi PIN, OTP ya QR scan ke aata hai. Agar koi paise "paane" ke liye aapka PIN maange, to yeh scam hai.', 'یاد رکھیں: پیسہ آپ کے کھاتے میں بغیر کسی پن، او ٹی پی یا کیو آر اسکین کے آتا ہے۔ اگر کوئی پیسے "وصول کرنے" کے لیے آپ کا پن مانگے تو یہ دھوکا ہے۔', 'याद रखा: पैसा तुमरा खाता मा बिना पिन, ओटीपी या क्यूआर स्कैन का आंदु। अगर क्वी पैसा "लीण" कु तुमरु पिन मांगु, त यू धोखा च।'),
  },
  {
    id: 'add-contact',
    title: t('Save a new contact', 'नया कॉन्टैक्ट सेव करें', 'Naya contact save kijiye', 'نیا کانٹیکٹ محفوظ کریں', 'नयु कॉन्टैक्ट सेव करा'),
    desc: t('Add a name and phone number to your contacts.', 'अपने कॉन्टैक्ट्स में नाम और फ़ोन नंबर जोड़ें।', 'Apne contacts mein naam aur phone number jodiye.', 'اپنے کانٹیکٹس میں نام اور فون نمبر شامل کریں۔', 'अपणा कॉन्टैक्ट्स मा नौं अर फ़ोन नंबर जोड़ा।'),
    icon: 'contacts',
    lessonId: 'm1-save-contacts',
    steps: [
      { expect: 'open-app', instruction: t('Open the "Contacts" app on the home screen.', 'होम स्क्रीन पर "Contacts" ऐप खोलें।', 'Home screen par "Contacts" app kholiye.', 'ہوم اسکرین پر "Contacts" ایپ کھولیں۔', 'होम स्क्रीन मा "Contacts" ऐप खोला।') },
      { expect: 'create', instruction: t('Tap the round "+" button to create a new contact.', 'नया कॉन्टैक्ट बनाने के लिए गोल "+" बटन पर टैप करें।', 'Naya contact banane ke liye gol "+" button par tap kijiye.', 'نیا کانٹیکٹ بنانے کے لیے گول "+" بٹن پر ٹیپ کریں۔', 'नयु कॉन्टैक्ट बणाण कु गोल "+" बटन पर टैप करा।') },
      {
        expect: 'name',
        instruction: t('Tap the "Name" box and type the practice name: Ramesh. Then tap "Next".', '"Name" वाले खाने पर टैप करें और अभ्यास का नाम लिखें: Ramesh। फिर "Next" पर टैप करें।', '"Name" box par tap kijiye aur practice naam likhiye: Ramesh. Phir "Next" par tap kijiye.', '"Name" والے خانے پر ٹیپ کریں اور مشق کا نام لکھیں: Ramesh۔ پھر "Next" پر ٹیپ کریں۔', '"Name" वळा खाना पर टैप करा अर अभ्यास कु नौं लिखा: Ramesh। फिर "Next" पर टैप करा।'),
        wrongHint: t('Type a name of at least 2 letters, then tap "Next".', 'कम से कम 2 अक्षरों का नाम लिखें, फिर "Next" पर टैप करें।', 'Kam se kam 2 akshar ka naam likhiye, phir "Next" par tap kijiye.', 'کم از کم 2 حروف کا نام لکھیں، پھر "Next" پر ٹیپ کریں۔', 'कम से कम 2 अक्षरों कु नौं लिखा, फिर "Next" पर टैप करा।'),
      },
      {
        expect: 'phone',
        instruction: t('Type the practice number 98765 43210 in the "Phone" box, then tap "Next".', '"Phone" वाले खाने में अभ्यास नंबर 98765 43210 लिखें, फिर "Next" पर टैप करें।', '"Phone" box mein practice number 98765 43210 likhiye, phir "Next" par tap kijiye.', '"Phone" والے خانے میں مشق کا نمبر 98765 43210 لکھیں، پھر "Next" پر ٹیپ کریں۔', '"Phone" वळा खाना मा अभ्यास नंबर 98765 43210 लिखा, फिर "Next" पर टैप करा।'),
        wrongHint: t('A mobile number has 10 digits. Please type all 10 digits.', 'मोबाइल नंबर में 10 अंक होते हैं। कृपया पूरे 10 अंक लिखें।', 'Mobile number mein 10 ank hote hain. Kripya poore 10 ank likhiye.', 'موبائل نمبر میں 10 ہندسے ہوتے ہیں۔ براہ کرم پورے 10 ہندسے لکھیں۔', 'मोबाइल नंबर मा 10 अंक होंदन। पूरा 10 अंक लिखा।'),
      },
      { expect: 'save', instruction: t('Tap "Save".', '"Save" पर टैप करें।', '"Save" par tap kijiye.', '"Save" پر ٹیپ کریں۔', '"Save" पर टैप करा।') },
      { expect: 'done', instruction: t('The contact is saved. Tap "Finish".', 'कॉन्टैक्ट सेव हो गया। "Finish" पर टैप करें।', 'Contact save ho gaya. "Finish" par tap kijiye.', 'کانٹیکٹ محفوظ ہو گیا۔ "Finish" پر ٹیپ کریں۔', 'कॉन्टैक्ट सेव ह्वेगे। "Finish" पर टैप करा।') },
    ],
    done: t('You saved a contact. Next time, you can find Ramesh by typing his name in Contacts.', 'आपने एक कॉन्टैक्ट सेव किया। अगली बार आप Contacts में नाम लिखकर Ramesh को ढूँढ सकते हैं।', 'Aapne ek contact save kiya. Agli baar aap Contacts mein naam likhkar Ramesh ko dhoondh sakte hain.', 'آپ نے ایک کانٹیکٹ محفوظ کیا۔ اگلی بار آپ Contacts میں نام لکھ کر Ramesh کو ڈھونڈ سکتے ہیں۔', 'तुमुन एक कॉन्टैक्ट सेव कै। अगली बार तुम Contacts मा नौं लेखिक Ramesh थैं खोजि सकदां।'),
  },
  {
    id: 'whatsapp-message',
    title: t('Send a WhatsApp message', 'वॉट्सऐप मैसेज भेजें', 'WhatsApp message bhejiye', 'واٹس ایپ میسج بھیجیں', 'वॉट्सऐप मैसेज भेजा'),
    desc: t('Open a chat, type a message and send it.', 'चैट खोलें, मैसेज लिखें और भेजें।', 'Chat kholiye, message likhiye aur bhejiye.', 'چیٹ کھولیں، میسج لکھیں اور بھیجیں۔', 'चैट खोला, मैसेज लिखा अर भेजा।'),
    icon: 'chat',
    lessonId: 'm2-messages',
    steps: [
      { expect: 'open-app', instruction: t('Open WhatsApp. Tap the green chat icon on the home screen.', 'वॉट्सऐप खोलें। होम स्क्रीन पर हरे चैट आइकन पर टैप करें।', 'WhatsApp kholiye. Home screen par hare chat icon par tap kijiye.', 'واٹس ایپ کھولیں۔ ہوم اسکرین پر ہرے چیٹ آئیکن پر ٹیپ کریں۔', 'वॉट्सऐप खोला। होम स्क्रीन मा हरा चैट आइकन पर टैप करा।') },
      { expect: 'open-chat', instruction: t('Tap the chat with "Rohit (grandson)".', '"Rohit (grandson)" वाली चैट पर टैप करें।', '"Rohit (grandson)" wali chat par tap kijiye.', '"Rohit (grandson)" والی چیٹ پر ٹیپ کریں۔', '"Rohit (grandson)" वळी चैट पर टैप करा।') },
      {
        expect: 'send',
        instruction: t('Tap the message box at the bottom, type a short message such as "Namaste beta", then tap the green send arrow.', 'नीचे मैसेज वाले खाने पर टैप करें, कोई छोटा मैसेज लिखें, जैसे "Namaste beta", फिर हरे भेजने वाले तीर पर टैप करें।', 'Neeche message box par tap kijiye, chhota sa message likhiye jaise "Namaste beta", phir hare send arrow par tap kijiye.', 'نیچے میسج والے خانے پر ٹیپ کریں، کوئی چھوٹا میسج لکھیں، جیسے "Namaste beta"، پھر ہرے بھیجنے والے تیر پر ٹیپ کریں۔', 'तौळ मैसेज वळा खाना पर टैप करा, क्वी छोटु मैसेज लिखा, जनु "Namaste beta", फिर हरा भेजण वळा तीर पर टैप करा।'),
        wrongHint: t('First type a message in the box, then tap the green arrow.', 'पहले खाने में मैसेज लिखें, फिर हरे तीर पर टैप करें।', 'Pehle box mein message likhiye, phir hare arrow par tap kijiye.', 'پہلے خانے میں میسج لکھیں، پھر ہرے تیر پر ٹیپ کریں۔', 'पैलि खाना मा मैसेज लिखा, फिर हरा तीर पर टैप करा।'),
      },
      { expect: 'done', instruction: t('Sent! One grey tick means sent, two grey ticks mean delivered, two blue ticks mean read. Tap "Finish".', 'भेज दिया! एक स्लेटी टिक का मतलब भेजा गया, दो स्लेटी टिक का मतलब पहुँच गया, दो नीले टिक का मतलब पढ़ लिया गया। "Finish" पर टैप करें।', 'Bhej diya! Ek grey tick ka matlab bheja gaya, do grey tick ka matlab pahunch gaya, do neele tick ka matlab padh liya gaya. "Finish" par tap kijiye.', 'بھیج دیا! ایک سرمئی ٹک کا مطلب بھیجا گیا، دو سرمئی ٹک کا مطلب پہنچ گیا، دو نیلے ٹک کا مطلب پڑھ لیا گیا۔ "Finish" پر ٹیپ کریں۔', 'भेजि दे! एक स्लेटी टिक कु मतलब भेजे गे, द्वी स्लेटी टिक कु मतलब पौंछि गे, द्वी नीला टिक कु मतलब पढ़े गे। "Finish" पर टैप करा।') },
    ],
    done: t('You sent a WhatsApp message. You can send messages to anyone saved in your contacts.', 'आपने वॉट्सऐप मैसेज भेजा। आप अपने कॉन्टैक्ट्स में सेव किसी को भी मैसेज भेज सकते हैं।', 'Aapne WhatsApp message bheja. Aap apne contacts mein save kisi ko bhi message bhej sakte hain.', 'آپ نے واٹس ایپ میسج بھیجا۔ آپ اپنے کانٹیکٹس میں محفوظ کسی کو بھی میسج بھیج سکتے ہیں۔', 'तुमुन वॉट्सऐप मैसेज भेजी। तुम अपणा कॉन्टैक्ट्स मा सेव कै थैं भी मैसेज भेजि सकदां।'),
  },
  {
    id: 'install-app',
    title: t('Download an app safely', 'ऐप सुरक्षित तरीके से डाउनलोड करें', 'App safely download kijiye', 'ایپ محفوظ طریقے سے ڈاؤن لوڈ کریں', 'ऐप सुरक्षित तरीका से डाउनलोड करा'),
    desc: t('Find an app in the Play Store and choose the official one.', 'Play Store में ऐप ढूँढें और असली (आधिकारिक) ऐप चुनें।', 'Play Store mein app dhoondhiye aur official app chuniye.', 'Play Store میں ایپ ڈھونڈیں اور سرکاری (اصلی) ایپ چنیں۔', 'Play Store मा ऐप खोजा अर असली (आधिकारिक) ऐप चुना।'),
    icon: 'app-store',
    lessonId: 'm1-install-apps',
    steps: [
      { expect: 'open-store', instruction: t('Open the "Play Store" (the coloured triangle icon).', '"Play Store" खोलें (रंगीन तिकोना आइकन)।', '"Play Store" kholiye (rangeen tikona icon).', '"Play Store" کھولیں (رنگین تکون والا آئیکن)۔', '"Play Store" खोला (रंगीलु तिकोनु आइकन)।') },
      {
        expect: 'search',
        instruction: t('Tap the search bar, type DigiLocker and tap the search button.', 'सर्च बार पर टैप करें, DigiLocker लिखें और सर्च बटन पर टैप करें।', 'Search bar par tap kijiye, DigiLocker likhiye aur search button par tap kijiye.', 'سرچ بار پر ٹیپ کریں، DigiLocker لکھیں اور سرچ بٹن پر ٹیپ کریں۔', 'सर्च बार पर टैप करा, DigiLocker लिखा अर सर्च बटन पर टैप करा।'),
        wrongHint: t('Type DigiLocker in the search bar, then tap the search button.', 'सर्च बार में DigiLocker लिखें, फिर सर्च बटन पर टैप करें।', 'Search bar mein DigiLocker likhiye, phir search button par tap kijiye.', 'سرچ بار میں DigiLocker لکھیں، پھر سرچ بٹن پر ٹیپ کریں۔', 'सर्च बार मा DigiLocker लिखा, फिर सर्च बटन पर टैप करा।'),
      },
      {
        expect: 'pick-official',
        instruction: t('Two apps look similar. Choose the one made by "National e-Governance Division" — that is the official government app.', 'दो ऐप एक जैसे दिखते हैं। "National e-Governance Division" का बनाया ऐप चुनें — वही असली सरकारी ऐप है।', 'Do apps ek jaise dikhte hain. "National e-Governance Division" ka banaya app chuniye — wahi asli sarkari app hai.', 'دو ایپس ایک جیسی دکھتی ہیں۔ "National e-Governance Division" کی بنائی ہوئی ایپ چنیں — وہی اصلی سرکاری ایپ ہے۔', 'द्वी ऐप एक जना दिखेंदन। "National e-Governance Division" कु बणायूं ऐप चुना — वी असली सरकारी ऐप च।'),
        wrongHint: t('Careful! That one is from an unknown company. Fake apps copy famous names. Look for the official publisher.', 'सावधान! वह किसी अनजान कंपनी का है। नकली ऐप मशहूर नामों की नकल करते हैं। असली बनाने वाले (पब्लिशर) का नाम देखें।', 'Saavdhaan! Woh kisi anjaan company ka hai. Nakli apps mashhoor naamon ki nakal karte hain. Official publisher ka naam dekhiye.', 'خبردار! وہ کسی انجان کمپنی کی ہے۔ جعلی ایپس مشہور ناموں کی نقل کرتی ہیں۔ اصلی بنانے والے (پبلشر) کا نام دیکھیں۔', 'सावधान! वु कै अनजान कंपनी कु च। नकली ऐप मशहूर नौं की नकल करदन। असली बणाण वळा (पब्लिशर) कु नौं देखा।'),
      },
      { expect: 'install', instruction: t('Tap "Install" and wait for it to finish.', '"Install" पर टैप करें और पूरा होने तक इंतज़ार करें।', '"Install" par tap kijiye aur poora hone tak intezaar kijiye.', '"Install" پر ٹیپ کریں اور مکمل ہونے تک انتظار کریں۔', '"Install" पर टैप करा अर पूरु होण तक रुका।') },
      { expect: 'open', instruction: t('Tap "Open" to start the app.', 'ऐप शुरू करने के लिए "Open" पर टैप करें।', 'App shuru karne ke liye "Open" par tap kijiye.', 'ایپ شروع کرنے کے لیے "Open" پر ٹیپ کریں۔', 'ऐप शुरू करण कु "Open" पर टैप करा।') },
    ],
    done: t('You installed the official app. Always download from the Play Store or App Store, and check who made the app. Never install apps sent as files on WhatsApp.', 'आपने असली ऐप इंस्टॉल किया। हमेशा Play Store या App Store से ही डाउनलोड करें, और देखें कि ऐप किसने बनाया है। वॉट्सऐप पर फ़ाइल की तरह भेजे गए ऐप कभी इंस्टॉल न करें।', 'Aapne official app install kiya. Hamesha Play Store ya App Store se hi download kijiye, aur dekhiye ki app kisne banaya hai. WhatsApp par file ki tarah bheje gaye apps kabhi install mat kijiye.', 'آپ نے اصلی ایپ انسٹال کی۔ ہمیشہ Play Store یا App Store سے ہی ڈاؤن لوڈ کریں، اور دیکھیں کہ ایپ کس نے بنائی ہے۔ واٹس ایپ پر فائل کی طرح بھیجی گئی ایپس کبھی انسٹال نہ کریں۔', 'तुमुन असली ऐप इंस्टॉल कै। सदनि Play Store या App Store से ही डाउनलोड करा, अर देखा कि ऐप कैन बणै। वॉट्सऐप मा फ़ाइल की तरां भेज्यां ऐप कभी इंस्टॉल नी करा।'),
  },
  {
    id: 'font-size',
    title: t('Make the text bigger on your phone', 'अपने फ़ोन पर अक्षर बड़े करें', 'Apne phone par text bada kijiye', 'اپنے فون پر لکھائی بڑی کریں', 'अपणा फ़ोन मा अक्षर बड़ा करा'),
    desc: t('Change the font size in Settings so it is easier to read.', 'Settings में फ़ॉन्ट साइज़ बदलें, ताकि पढ़ना आसान हो।', 'Settings mein font size badliye, taaki padhna aasaan ho.', 'Settings میں فونٹ سائز بدلیں، تاکہ پڑھنا آسان ہو۔', 'Settings मा फ़ॉन्ट साइज़ बदला, ताकि पढ़ण सौंगु ह्वे जौ।'),
    icon: 'text-size',
    lessonId: 'm1-text-size',
    steps: [
      { expect: 'open-settings', instruction: t('Open "Settings" (the gear icon).', '"Settings" खोलें (पहिये जैसा आइकन)।', '"Settings" kholiye (gear wala icon).', '"Settings" کھولیں (پہیے جیسا آئیکن)۔', '"Settings" खोला (पहिया जनु आइकन)।') },
      { expect: 'display', instruction: t('Tap "Display".', '"Display" पर टैप करें।', '"Display" par tap kijiye.', '"Display" پر ٹیپ کریں۔', '"Display" पर टैप करा।') },
      { expect: 'font', instruction: t('Tap "Font size".', '"Font size" पर टैप करें।', '"Font size" par tap kijiye.', '"Font size" پر ٹیپ کریں۔', '"Font size" पर टैप करा।') },
      {
        expect: 'bigger',
        instruction: t('Tap the big "A+" button two times to make the text larger.', 'अक्षर बड़े करने के लिए बड़े "A+" बटन पर दो बार टैप करें।', 'Text bada karne ke liye bade "A+" button par do baar tap kijiye.', 'لکھائی بڑی کرنے کے لیے بڑے "A+" بٹن پر دو بار ٹیپ کریں۔', 'अक्षर बड़ा करण कु बड़ा "A+" बटन पर द्वी बार टैप करा।'),
        wrongHint: t('Tap "A+" (the bigger A) to make text larger.', 'अक्षर बड़े करने के लिए "A+" (बड़ा A) पर टैप करें।', 'Text bada karne ke liye "A+" (bada A) par tap kijiye.', 'لکھائی بڑی کرنے کے لیے "A+" (بڑا A) پر ٹیپ کریں۔', 'अक्षर बड़ा करण कु "A+" (बड़ु A) पर टैप करा।'),
      },
      { expect: 'done', instruction: t('See how the sample text is bigger now. Tap "Done".', 'देखिए, नमूने के अक्षर अब बड़े हो गए हैं। "Done" पर टैप करें।', 'Dekhiye, sample text ab bada ho gaya hai. "Done" par tap kijiye.', 'دیکھیے، نمونے کی لکھائی اب بڑی ہو گئی ہے۔ "Done" پر ٹیپ کریں۔', 'देखा, नमूना का अक्षर अब बड़ा ह्वेगेन। "Done" पर टैप करा।') },
    ],
    done: t('You made the text bigger. On a real phone the menu names may be a little different, but you will find "Font size" under Settings → Display.', 'आपने अक्षर बड़े कर दिए। असली फ़ोन में मेन्यू के नाम थोड़े अलग हो सकते हैं, पर "Font size" आपको Settings → Display में मिलेगा।', 'Aapne text bada kar diya. Asli phone mein menu ke naam thode alag ho sakte hain, par "Font size" aapko Settings → Display mein milega.', 'آپ نے لکھائی بڑی کر دی۔ اصلی فون میں مینو کے نام تھوڑے مختلف ہو سکتے ہیں، لیکن "Font size" آپ کو Settings → Display میں ملے گا۔', 'तुमुन अक्षर बड़ा करि देन। असली फ़ोन मा मेन्यू का नौं थोड़ा अलग ह्वे सकदन, पर "Font size" तुम थैं Settings → Display मा मिललु।'),
  },
  {
    id: 'online-form',
    title: t('Fill in a simple online form', 'एक आसान ऑनलाइन फ़ॉर्म भरें', 'Ek aasaan online form bhariye', 'ایک آسان آن لائن فارم بھریں', 'एक सौंगु ऑनलाइन फ़ॉर्म भरा'),
    desc: t('Type details, choose from a list, tick a box and submit.', 'जानकारी लिखें, सूची से चुनें, खाने पर टिक लगाएँ और सबमिट करें।', 'Jaankari likhiye, list se chuniye, box par tick lagaiye aur submit kijiye.', 'معلومات لکھیں، فہرست سے چنیں، خانے پر ٹک لگائیں اور جمع کریں۔', 'जाणकारी लिखा, लिस्ट से चुना, खाना मा टिक लगा अर सबमिट करा।'),
    icon: 'form',
    lessonId: 'm4-online-forms',
    safety: t('Use only the practice details shown here. Never type your Aadhaar, bank or card details into a practice form.', 'सिर्फ़ यहाँ दिखाई गई अभ्यास वाली जानकारी इस्तेमाल करें। अभ्यास फ़ॉर्म में अपना आधार, बैंक या कार्ड की जानकारी कभी न लिखें।', 'Sirf yahan dikhayi gayi practice details use kijiye. Practice form mein apna Aadhaar, bank ya card ki details kabhi mat likhiye.', 'صرف یہاں دکھائی گئی مشق والی معلومات استعمال کریں۔ مشق والے فارم میں اپنا آدھار، بینک یا کارڈ کی معلومات کبھی نہ لکھیں۔', 'सिर्फ़ यख दिखईं अभ्यास वळी जाणकारी लगावा। अभ्यास फ़ॉर्म मा अपणु आधार, बैंक या कार्ड की जाणकारी कभी नी लिखा।'),
    steps: [
      {
        expect: 'name',
        instruction: t('Tap the "Full name" box and type the practice name: Kamla Devi. Then tap the next box.', '"Full name" वाले खाने पर टैप करें और अभ्यास का नाम लिखें: Kamla Devi। फिर अगले खाने पर टैप करें।', '"Full name" box par tap kijiye aur practice naam likhiye: Kamla Devi. Phir agle box par tap kijiye.', '"Full name" والے خانے پر ٹیپ کریں اور مشق کا نام لکھیں: Kamla Devi۔ پھر اگلے خانے پر ٹیپ کریں۔', '"Full name" वळा खाना पर टैप करा अर अभ्यास कु नौं लिखा: Kamla Devi। फिर अगला खाना पर टैप करा।'),
        wrongHint: t('Start with the "Full name" box at the top.', 'सबसे ऊपर वाले "Full name" खाने से शुरू करें।', 'Sabse upar wale "Full name" box se shuru kijiye.', 'سب سے اوپر والے "Full name" خانے سے شروع کریں۔', 'सबसे मथि वळा "Full name" खाना से शुरू करा।'),
      },
      {
        expect: 'mobile',
        instruction: t('Tap "Mobile number" and type the practice number 90000 00000.', '"Mobile number" पर टैप करें और अभ्यास नंबर 90000 00000 लिखें।', '"Mobile number" par tap kijiye aur practice number 90000 00000 likhiye.', '"Mobile number" پر ٹیپ کریں اور مشق کا نمبر 90000 00000 لکھیں۔', '"Mobile number" पर टैप करा अर अभ्यास नंबर 90000 00000 लिखा।'),
        wrongHint: t('Type all 10 digits of the practice number in "Mobile number".', '"Mobile number" में अभ्यास नंबर के पूरे 10 अंक लिखें।', '"Mobile number" mein practice number ke poore 10 ank likhiye.', '"Mobile number" میں مشق والے نمبر کے پورے 10 ہندسے لکھیں۔', '"Mobile number" मा अभ्यास नंबर का पूरा 10 अंक लिखा।'),
      },
      {
        expect: 'district',
        instruction: t('Open the "District" list and choose Haridwar (Roorkee is in Haridwar district).', '"District" सूची खोलें और Haridwar चुनें (रुड़की Haridwar ज़िले में है)।', '"District" list kholiye aur Haridwar chuniye (Roorkee Haridwar zile mein hai).', '"District" کی فہرست کھولیں اور Haridwar چنیں (رڑکی Haridwar ضلع میں ہے)۔', '"District" लिस्ट खोला अर Haridwar चुना (रुड़की Haridwar जिला मा च)।'),
        wrongHint: t('Please choose Haridwar from the District list.', 'कृपया "District" सूची से Haridwar चुनें।', 'Kripya "District" list se Haridwar chuniye.', 'براہ کرم "District" کی فہرست سے Haridwar چنیں۔', '"District" लिस्ट से Haridwar चुना।'),
      },
      {
        expect: 'agree',
        instruction: t('Read the line next to the small box, then tick it to confirm your details are correct.', 'छोटे खाने के बगल वाली लाइन पढ़ें, फिर उस पर टिक लगाकर पक्का करें कि आपकी जानकारी सही है।', 'Chhote box ke bagal wali line padhiye, phir us par tick lagakar pakka kijiye ki aapki jaankari sahi hai.', 'چھوٹے خانے کے ساتھ والی لائن پڑھیں، پھر اس پر ٹک لگا کر تصدیق کریں کہ آپ کی معلومات صحیح ہیں۔', 'छोटा खाना का बगल वळी लाइन पढ़ा, फिर वे पर टिक लगैक पक्कु करा कि तुमरी जाणकारी सही च।'),
        wrongHint: t('Tick the small box at the bottom before submitting.', 'सबमिट करने से पहले नीचे वाले छोटे खाने पर टिक लगाएँ।', 'Submit karne se pehle neeche wale chhote box par tick lagaiye.', 'جمع کرنے سے پہلے نیچے والے چھوٹے خانے پر ٹک لگائیں۔', 'सबमिट करण से पैलि तौळ वळा छोटा खाना मा टिक लगा।'),
      },
      {
        expect: 'submit',
        instruction: t('Tap "Submit".', '"Submit" पर टैप करें।', '"Submit" par tap kijiye.', '"Submit" پر ٹیپ کریں۔', '"Submit" पर टैप करा।'),
        wrongHint: t('Some details are missing. Fill every box first, then tap "Submit".', 'कुछ जानकारी छूट गई है। पहले हर खाना भरें, फिर "Submit" पर टैप करें।', 'Kuch jaankari chhoot gayi hai. Pehle har box bhariye, phir "Submit" par tap kijiye.', 'کچھ معلومات رہ گئی ہیں۔ پہلے ہر خانہ بھریں، پھر "Submit" پر ٹیپ کریں۔', 'कुछ जाणकारी छुटीं च। पैलि हर खाना भरा, फिर "Submit" पर टैप करा।'),
      },
      { expect: 'done', instruction: t('Submitted! Write down the acknowledgement number, then tap "Save receipt".', 'सबमिट हो गया! पावती (acknowledgement) नंबर लिख लें, फिर "Save receipt" पर टैप करें।', 'Submit ho gaya! Acknowledgement number likh lijiye, phir "Save receipt" par tap kijiye.', 'جمع ہو گیا! رسید (acknowledgement) نمبر لکھ لیں، پھر "Save receipt" پر ٹیپ کریں۔', 'सबमिट ह्वेगे! पावती (acknowledgement) नंबर लेखि ल्या, फिर "Save receipt" पर टैप करा।') },
    ],
    done: t('You filled in a form. Always keep the acknowledgement number: it is your proof that you applied.', 'आपने फ़ॉर्म भर दिया। पावती नंबर हमेशा संभालकर रखें: यही आपके आवेदन का सबूत है।', 'Aapne form bhar diya. Acknowledgement number hamesha sambhaal kar rakhiye: yahi aapke aavedan ka saboot hai.', 'آپ نے فارم بھر دیا۔ رسید نمبر ہمیشہ سنبھال کر رکھیں: یہی آپ کی درخواست کا ثبوت ہے۔', 'तुमुन फ़ॉर्म भरि दे। पावती नंबर सदनि सम्भाळिक रखा: यी तुमरा आवेदन कु सबूत च।'),
  },
];

export const getSim = (id: string) => practiceSims.find((s) => s.id === id);
export const simForLesson = (lessonId: string) => practiceSims.find((s) => s.lessonId === lessonId);
