import type { Lesson } from '../../types/content';

const NPCI_SOURCE = { label: 'NPCI – UPI safety', url: 'https://www.npci.org.in' };

export const paymentLessons: Lesson[] = [
  /* ---------- 1. Understanding UPI ---------- */
  {
    id: 'm3-upi-basics',
    moduleId: 'payments',
    title: {
      en: 'Understanding UPI',
      hi: 'यूपीआई को समझें',
      hinglish: 'UPI ko samjhiye',
      ur: 'یو پی آئی کو سمجھیں',
      gbm: 'यूपीआई थैं समझा',
    },
    intro: {
      en: 'UPI lets you send money from your bank account using your phone. It works in apps like BHIM, PhonePe, Google Pay and Paytm.',
      hi: 'यूपीआई से आप फ़ोन के ज़रिए अपने बैंक खाते से पैसे भेज सकते हैं। यह भीम, फ़ोनपे, गूगल पे और पेटीएम जैसे ऐप में चलता है।',
      hinglish: 'UPI se aap phone ke zariye apne bank account se paise bhej sakte hain. Ye BHIM, PhonePe, Google Pay aur Paytm jaise apps mein chalta hai.',
      ur: 'یو پی آئی سے آپ فون کے ذریعے اپنے بینک کھاتے سے پیسے بھیج سکتے ہیں۔ یہ بھیم، فون پے، گوگل پے اور پے ٹی ایم جیسی ایپ میں چلتا ہے۔',
      gbm: 'यूपीआई से तुम फोन से अपणा बैंक खाता कु पैसा भेजि सकदन। यु भीम, फोनपे, गूगल पे अर पेटीएम जना ऐप मा चलदु।',
    },
    difficulty: 'beginner',
    durationMin: 5,
    illustration: 'upi',
    steps: [
      {
        text: {
          en: 'Open your UPI app. Your bank account is linked to it.',
          hi: 'अपना यूपीआई ऐप खोलें। आपका बैंक खाता इससे जुड़ा होता है।',
          hinglish: 'Apna UPI app kholiye. Aapka bank account isse juda hota hai.',
          ur: 'اپنی یو پی آئی ایپ کھولیں۔ آپ کا بینک کھاتہ اس سے جڑا ہوتا ہے۔',
          gbm: 'अपणु यूपीआई ऐप खोला। तुमरु बैंक खाता येसे जुड़्यूं छ।',
        },
        illustration: 'upi',
      },
      {
        text: {
          en: 'Find your UPI ID. It looks like name@bankname.',
          hi: 'अपनी यूपीआई आईडी देखें। यह नाम@बैंक जैसी दिखती है।',
          hinglish: 'Apni UPI ID dekhiye. Ye kuch naam@bank jaisi dikhti hai.',
          ur: 'اپنی یو پی آئی آئی ڈی دیکھیں۔ یہ name@bankname جیسی ہوتی ہے۔',
          gbm: 'अपणी यूपीआई आईडी देखा। या name@bankname जनि दिखेंदी।',
        },
        tip: {
          en: 'You can share your UPI ID or phone number so people can send you money.',
          hi: 'पैसे पाने के लिए आप अपनी यूपीआई आईडी या फ़ोन नंबर दूसरों को बता सकते हैं।',
          hinglish: 'Paise paane ke liye aap apni UPI ID ya phone number dusron ko bata sakte hain.',
          ur: 'پیسے پانے کے لیے آپ اپنی یو پی آئی آئی ڈی یا فون نمبر دوسروں کو بتا سکتے ہیں۔',
          gbm: 'पैसा पौण कु तुम अपणी यूपीआई आईडी या फोन नंबर हैंकि थैं बतै सकदन।',
        },
      },
      {
        text: {
          en: 'Your UPI PIN is a secret number. You set it yourself.',
          hi: 'यूपीआई पिन एक गुप्त नंबर है। इसे आप ख़ुद बनाते हैं।',
          hinglish: 'UPI PIN ek secret number hai. Ise aap khud banate hain.',
          ur: 'آپ کا یو پی آئی پن ایک خفیہ نمبر ہے۔ اسے آپ خود بناتے ہیں۔',
          gbm: 'तुमरु यूपीआई पिन एक गुप्त नंबर छ। यु तुम खुद बणौंदन।',
        },
        illustration: 'privacy',
      },
      {
        text: {
          en: 'You enter the UPI PIN only when you SEND money.',
          hi: 'यूपीआई पिन सिर्फ़ पैसे भेजते समय डाला जाता है।',
          hinglish: 'UPI PIN sirf paise bhejte waqt daala jaata hai.',
          ur: 'یو پی آئی پن صرف پیسے بھیجتے وقت ڈالا جاتا ہے۔',
          gbm: 'यूपीआई पिन सिरफ पैसा भेजद दौं डाल्ये जांद।',
        },
        tip: {
          en: 'You never need your PIN to receive money. If someone says otherwise, it is a fraud.',
          hi: 'पैसे पाने के लिए पिन की कभी ज़रूरत नहीं होती। कोई ऐसा कहे तो वह धोखा है।',
          hinglish: 'Paise paane ke liye PIN ki kabhi zaroorat nahi hoti. Koi aisa kahe to wo fraud hai.',
          ur: 'پیسے پانے کے لیے کبھی پن نہیں چاہیے۔ کوئی اور کہے تو یہ دھوکا ہے۔',
          gbm: 'पैसा पौण कु पिन कबि नी चैंदु। क्वी हौर बोलु त यु धोखा छ।',
        },
        illustration: 'warning',
      },
      {
        text: {
          en: 'Never tell your UPI PIN or OTP to anyone, even if they say they are from the bank.',
          hi: 'अपना यूपीआई पिन या ओटीपी किसी को न बताएँ, चाहे वह ख़ुद को बैंक वाला बताए।',
          hinglish: 'Apna UPI PIN ya OTP kisi ko mat bataiye, chahe wo khud ko bank wala bataye.',
          ur: 'اپنا یو پی آئی پن یا او ٹی پی کسی کو نہ بتائیں، چاہے وہ خود کو بینک والا کہے۔',
          gbm: 'अपणु यूपीआई पिन या ओटीपी कै थैं नी बता, चा वु बैंक वळु बोलु।',
        },
        illustration: 'otp',
      },
    ],
    practice: {
      en: 'Open your UPI app and find where your UPI ID is shown. Do not make any payment.',
      hi: 'अपना यूपीआई ऐप खोलें और देखें कि आपकी यूपीआई आईडी कहाँ लिखी है। कोई भुगतान न करें।',
      hinglish: 'Apna UPI app kholiye aur dekhiye ki aapki UPI ID kahan likhi hai. Koi payment mat kijiye.',
      ur: 'اپنی یو پی آئی ایپ کھولیں اور دیکھیں کہ آپ کی یو پی آئی آئی ڈی کہاں دکھتی ہے۔ کوئی ادائیگی نہ کریں۔',
      gbm: 'अपणु यूपीआई ऐप खोला अर देखा कि तुमरी यूपीआई आईडी कख दिखेंदी। क्वी पेमेंट नी करा।',
    },
    quiz: [
      {
        question: {
          en: 'When do you need to enter your UPI PIN?',
          hi: 'यूपीआई पिन कब डालना होता है?',
          hinglish: 'UPI PIN kab daalna hota hai?',
          ur: 'یو پی آئی پن کب ڈالنا ہوتا ہے؟',
          gbm: 'यूपीआई पिन कब डालणु पड़दु?',
        },
        options: [
          { en: 'Only when sending money', hi: 'सिर्फ़ पैसे भेजते समय', hinglish: 'Sirf paise bhejte waqt', ur: 'صرف پیسے بھیجتے وقت', gbm: 'सिरफ पैसा भेजद दौं' },
          { en: 'When receiving money', hi: 'पैसे पाते समय', hinglish: 'Paise paate waqt', ur: 'پیسے پاتے وقت', gbm: 'पैसा पौंद दौं' },
          { en: 'Every time I open the phone', hi: 'हर बार फ़ोन खोलने पर', hinglish: 'Har baar phone kholne par', ur: 'ہر بار فون کھولنے پر', gbm: 'हर दौं फोन खोलद दौं' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'The UPI PIN is only for sending money. Receiving money never needs a PIN.',
          hi: 'यूपीआई पिन सिर्फ़ पैसे भेजने के लिए है। पैसे पाने के लिए पिन कभी नहीं लगता।',
          hinglish: 'UPI PIN sirf paise bhejne ke liye hai. Paise paane ke liye PIN kabhi nahi lagta.',
          ur: 'یو پی آئی پن صرف پیسے بھیجنے کے لیے ہے۔ پیسے پانے میں کبھی پن نہیں لگتا۔',
          gbm: 'यूपीआई पिन सिरफ पैसा भेजण कु छ। पैसा पौण मा पिन कबि नी लगदु।',
        },
      },
      {
        question: {
          en: 'A caller says he is from your bank and asks for your UPI PIN. What should you do?',
          hi: 'कोई फ़ोन करके ख़ुद को बैंक वाला बताता है और यूपीआई पिन माँगता है। आप क्या करेंगे?',
          hinglish: 'Koi call karke khud ko bank wala batata hai aur UPI PIN maangta hai. Aap kya karenge?',
          ur: 'فون کرنے والا کہتا ہے کہ وہ آپ کے بینک سے ہے اور یو پی آئی پن مانگتا ہے۔ آپ کیا کریں گے؟',
          gbm: 'फोन करण वळु बोल्दु कि वु तुमरा बैंक बटि छ अर यूपीआई पिन मंगदु। तुम क्य करिल्या?',
        },
        options: [
          { en: 'Tell him the PIN', hi: 'उसे पिन बता दूँगा', hinglish: 'Use PIN bata dunga', ur: 'اسے پن بتا دوں گا', gbm: 'वे थैं पिन बतै द्यूलु' },
          { en: 'Refuse and cut the call', hi: 'मना करके फ़ोन काट दूँगा', hinglish: 'Mana karke call kaat dunga', ur: 'منع کر کے فون کاٹ دوں گا', gbm: 'मना करिक फोन काटि द्यूलु' },
          { en: 'Tell him only half the PIN', hi: 'आधा पिन बता दूँगा', hinglish: 'Aadha PIN bata dunga', ur: 'آدھا پن بتا دوں گا', gbm: 'आधु पिन बतै द्यूलु' },
        ],
        correctIndex: 1,
        explanation: {
          en: 'No bank ever asks for your UPI PIN or OTP. Anyone asking for it is a fraud.',
          hi: 'कोई भी बैंक कभी यूपीआई पिन या ओटीपी नहीं माँगता। माँगने वाला धोखेबाज़ है।',
          hinglish: 'Koi bhi bank kabhi UPI PIN ya OTP nahi maangta. Maangne wala fraud hai.',
          ur: 'کوئی بینک کبھی یو پی آئی پن یا او ٹی پی نہیں مانگتا۔ جو مانگے وہ دھوکے باز ہے۔',
          gbm: 'क्वी बैंक कबि यूपीआई पिन या ओटीपी नी मंगदु। जु मंगदु, वु धोखेबाज छ।',
        },
      },
    ],
    source: NPCI_SOURCE,
  },

  /* ---------- 2. Understanding QR codes ---------- */
  {
    id: 'm3-qr-codes',
    moduleId: 'payments',
    title: {
      en: 'Understanding QR codes',
      hi: 'क्यूआर कोड को समझें',
      hinglish: 'QR code ko samjhiye',
      ur: 'کیو آر کوڈ کو سمجھیں',
      gbm: 'क्यूआर कोड थैं समझा',
    },
    intro: {
      en: 'A QR code is a square of small black and white boxes. Shops show it so you can pay them quickly.',
      hi: 'क्यूआर कोड काले-सफ़ेद छोटे डिब्बों वाला एक चौकोर निशान है। दुकानें इसे दिखाती हैं ताकि आप जल्दी भुगतान कर सकें।',
      hinglish: 'QR code chhote kaale-safed dabbon wala ek square hota hai. Dukaan wale ise dikhate hain taaki aap jaldi payment kar sakein.',
      ur: 'کیو آر کوڈ چھوٹے کالے اور سفید خانوں کا ایک چوکور ہے۔ دکانیں اسے دکھاتی ہیں تاکہ آپ جلدی ادائیگی کر سکیں۔',
      gbm: 'क्यूआर कोड छ्वटा काळा अर सफेद खानौं कु एक चौकोर छ। दुकान वळा येथैं दिखौंदन, ताकि तुम जल्दी पैसा दे सका।',
    },
    difficulty: 'beginner',
    durationMin: 5,
    illustration: 'qr',
    steps: [
      {
        text: {
          en: 'Open your UPI app and tap "Scan QR".',
          hi: 'यूपीआई ऐप खोलें और "स्कैन क्यूआर" दबाएँ।',
          hinglish: 'UPI app kholiye aur "Scan QR" dabaiye.',
          ur: 'اپنی یو پی آئی ایپ کھولیں اور "Scan QR" دبائیں۔',
          gbm: 'अपणु यूपीआई ऐप खोला अर "Scan QR" दबा।',
        },
        illustration: 'qr',
      },
      {
        text: {
          en: 'Point the camera at the shop\'s QR code.',
          hi: 'कैमरा दुकान के क्यूआर कोड की तरफ़ करें।',
          hinglish: 'Camera ko dukaan ke QR code ki taraf kijiye.',
          ur: 'کیمرہ دکان کے کیو آر کوڈ کی طرف کریں۔',
          gbm: 'कैमरा दुकान का क्यूआर कोड का तरफ करा।',
        },
        illustration: 'camera',
      },
      {
        text: {
          en: 'Check the shop\'s name shown on the screen.',
          hi: 'स्क्रीन पर दिख रहा दुकान का नाम जाँचें।',
          hinglish: 'Screen par dikh raha dukaan ka naam check kijiye.',
          ur: 'اسکرین پر دکھایا گیا دکان کا نام دیکھیں۔',
          gbm: 'स्क्रीन मा दिख्यूं दुकान कु नौं देखा।',
        },
        illustration: 'verify-person',
      },
      {
        text: {
          en: 'Type the amount, then enter your UPI PIN to pay.',
          hi: 'रक़म लिखें, फिर भुगतान के लिए यूपीआई पिन डालें।',
          hinglish: 'Amount likhiye, phir payment ke liye UPI PIN daaliye.',
          ur: 'رقم لکھیں، پھر ادائیگی کے لیے یو پی آئی پن ڈالیں۔',
          gbm: 'रकम लेखा, फिर पैसा देण कु यूपीआई पिन डाला।',
        },
      },
      {
        text: {
          en: 'Remember: scanning a QR code is only for paying, never for receiving money.',
          hi: 'याद रखें: क्यूआर कोड स्कैन करना सिर्फ़ पैसे देने के लिए है, पैसे पाने के लिए कभी नहीं।',
          hinglish: 'Yaad rakhiye: QR code scan karna sirf paise dene ke liye hai, paise paane ke liye kabhi nahi.',
          ur: 'یاد رکھیں: کیو آر کوڈ اسکین کرنا صرف پیسے دینے کے لیے ہے، پیسے پانے کے لیے کبھی نہیں۔',
          gbm: 'याद रखा: क्यूआर कोड स्कैन करणु सिरफ पैसा देण कु छ, पैसा पौण कु कबि नी।',
        },
        tip: {
          en: 'If someone sends you a QR code and says "scan to get money", it is a fraud.',
          hi: 'अगर कोई क्यूआर कोड भेजकर कहे "स्कैन करो, पैसे मिलेंगे", तो वह धोखा है।',
          hinglish: 'Agar koi QR code bhej kar kahe "scan karo, paise milenge", to wo fraud hai.',
          ur: 'اگر کوئی کیو آر کوڈ بھیج کر کہے "اسکین کرو اور پیسے پاؤ" تو یہ دھوکا ہے۔',
          gbm: 'जु क्वी क्यूआर कोड भेजिक बोलु "स्कैन करा अर पैसा पावा", त यु धोखा छ।',
        },
        illustration: 'warning',
      },
    ],
    practice: {
      en: 'Open your UPI app and find the "Scan QR" button. Close it without paying.',
      hi: 'अपना यूपीआई ऐप खोलें और "स्कैन क्यूआर" बटन ढूँढें। बिना भुगतान किए बंद कर दें।',
      hinglish: 'Apna UPI app kholiye aur "Scan QR" button dhoondhiye. Bina payment kiye band kar dijiye.',
      ur: 'اپنی یو پی آئی ایپ کھولیں اور "Scan QR" بٹن ڈھونڈیں۔ ادائیگی کیے بغیر بند کر دیں۔',
      gbm: 'अपणु यूपीआई ऐप खोला अर "Scan QR" बटन खोजा। पैसा दियां बिना बंद करि द्या।',
    },
    quiz: [
      {
        question: {
          en: 'Someone says, "Scan this QR code to receive Rs 5,000." What is true?',
          hi: 'कोई कहता है, "यह क्यूआर कोड स्कैन करो, 5,000 रुपये मिलेंगे।" सही बात क्या है?',
          hinglish: 'Koi kehta hai, "Ye QR code scan karo, 5,000 rupaye milenge." Sahi baat kya hai?',
          ur: 'کوئی کہتا ہے، "یہ کیو آر کوڈ اسکین کرو اور 5,000 روپے پاؤ۔" سچ کیا ہے؟',
          gbm: 'क्वी बोल्दु, "यु क्यूआर कोड स्कैन करा अर 5,000 रुपया पावा।" सच क्य छ?',
        },
        options: [
          { en: 'It is true, I will get money', hi: 'सही है, पैसे मिलेंगे', hinglish: 'Sahi hai, paise milenge', ur: 'یہ سچ ہے، پیسے ملیں گے', gbm: 'यु सच छ, पैसा मिललु' },
          { en: 'It is a fraud. Scanning is for paying', hi: 'यह धोखा है। स्कैन करना पैसे देने के लिए है', hinglish: 'Ye fraud hai. Scan karna paise dene ke liye hai', ur: 'یہ دھوکا ہے۔ اسکین کرنا پیسے دینے کے لیے ہے', gbm: 'यु धोखा छ। स्कैन करणु पैसा देण कु छ' },
          { en: 'It is safe if the amount is small', hi: 'रक़म कम हो तो सुरक्षित है', hinglish: 'Amount kam ho to safe hai', ur: 'رقم کم ہو تو محفوظ ہے', gbm: 'रकम कम ह्वा त सुरक्षित छ' },
        ],
        correctIndex: 1,
        explanation: {
          en: 'You scan a QR code only to pay. You never scan or enter a PIN to receive money.',
          hi: 'क्यूआर कोड सिर्फ़ पैसे देने के लिए स्कैन होता है। पैसे पाने के लिए न स्कैन, न पिन।',
          hinglish: 'QR code sirf paise dene ke liye scan hota hai. Paise paane ke liye na scan, na PIN.',
          ur: 'کیو آر کوڈ صرف ادائیگی کے لیے اسکین کیا جاتا ہے۔ پیسے پانے کے لیے نہ اسکین کرنا ہے، نہ پن ڈالنا ہے۔',
          gbm: 'क्यूआर कोड सिरफ पैसा देण कु स्कैन करे जांद। पैसा पौण कु न स्कैन करणु, न पिन डालणु।',
        },
      },
      {
        question: {
          en: 'After scanning a shop\'s QR code, what should you check first?',
          hi: 'दुकान का क्यूआर कोड स्कैन करने के बाद पहले क्या जाँचें?',
          hinglish: 'Dukaan ka QR code scan karne ke baad pehle kya check karein?',
          ur: 'دکان کا کیو آر کوڈ اسکین کرنے کے بعد سب سے پہلے کیا دیکھیں؟',
          gbm: 'दुकान कु क्यूआर कोड स्कैन करण का बाद सबसे पैलि क्य देखण?',
        },
        options: [
          { en: 'The colour of the code', hi: 'कोड का रंग', hinglish: 'Code ka rang', ur: 'کوڈ کا رنگ', gbm: 'कोड कु रंग' },
          { en: 'The shop name shown on screen', hi: 'स्क्रीन पर दिखा दुकान का नाम', hinglish: 'Screen par dikha dukaan ka naam', ur: 'اسکرین پر دکھا دکان کا نام', gbm: 'स्क्रीन मा दिख्यूं दुकान कु नौं' },
          { en: 'My phone battery', hi: 'फ़ोन की बैटरी', hinglish: 'Phone ki battery', ur: 'فون کی بیٹری', gbm: 'मेरा फोन की बैटरी' },
        ],
        correctIndex: 1,
        explanation: {
          en: 'The name on screen tells you who will get the money. Pay only if it matches.',
          hi: 'स्क्रीन पर दिखा नाम बताता है कि पैसे किसे मिलेंगे। नाम मिले तभी भुगतान करें।',
          hinglish: 'Screen par dikha naam batata hai ki paise kise milenge. Naam match ho tabhi payment kijiye.',
          ur: 'اسکرین پر نام بتاتا ہے کہ پیسے کسے ملیں گے۔ نام ملے تبھی ادائیگی کریں۔',
          gbm: 'स्क्रीन मा नौं बतौंदु कि पैसा कै थैं मिललु। नौं मिलु तबि पैसा द्या।',
        },
      },
    ],
    source: NPCI_SOURCE,
  },

  /* ---------- 3. Verifying recipients ---------- */
  {
    id: 'm3-verify-recipient',
    moduleId: 'payments',
    title: {
      en: 'Checking who you are paying',
      hi: 'किसे पैसे भेज रहे हैं, यह जाँचें',
      hinglish: 'Kise paise bhej rahe hain, ye check kijiye',
      ur: 'دیکھیں کہ آپ کسے پیسے دے رہے ہیں',
      gbm: 'देखा कि तुम कै थैं पैसा द्यणा छन',
    },
    intro: {
      en: 'Before you pay, your UPI app shows the name of the person who will get the money. Always check this name.',
      hi: 'भुगतान से पहले यूपीआई ऐप पैसे पाने वाले का नाम दिखाता है। यह नाम हमेशा जाँचें।',
      hinglish: 'Payment se pehle UPI app paise paane wale ka naam dikhata hai. Ye naam hamesha check kijiye.',
      ur: 'ادائیگی سے پہلے آپ کی یو پی آئی ایپ اس شخص کا نام دکھاتی ہے جسے پیسے ملیں گے۔ یہ نام ہمیشہ دیکھیں۔',
      gbm: 'पैसा देण से पैलि तुमरु यूपीआई ऐप वे आदिम कु नौं दिखौंदु, जै थैं पैसा मिललु। यु नौं हमेशा देखा।',
    },
    difficulty: 'beginner',
    durationMin: 4,
    illustration: 'verify-person',
    steps: [
      {
        text: {
          en: 'Enter the phone number, UPI ID or scan the QR code.',
          hi: 'फ़ोन नंबर या यूपीआई आईडी डालें, या क्यूआर कोड स्कैन करें।',
          hinglish: 'Phone number ya UPI ID daaliye, ya QR code scan kijiye.',
          ur: 'فون نمبر یا یو پی آئی آئی ڈی ڈالیں، یا کیو آر کوڈ اسکین کریں۔',
          gbm: 'फोन नंबर या यूपीआई आईडी डाला, या क्यूआर कोड स्कैन करा।',
        },
      },
      {
        text: {
          en: 'Look at the name that appears on the screen.',
          hi: 'स्क्रीन पर आने वाला नाम ध्यान से देखें।',
          hinglish: 'Screen par aane wala naam dhyan se dekhiye.',
          ur: 'اسکرین پر آنے والا نام دیکھیں۔',
          gbm: 'स्क्रीन मा जु नौं आंदु, वु देखा।',
        },
        illustration: 'verify-person',
      },
      {
        text: {
          en: 'Match it with the person or shop you want to pay.',
          hi: 'इसे उस व्यक्ति या दुकान से मिलाएँ जिसे पैसे देने हैं।',
          hinglish: 'Ise us insaan ya dukaan se milaiye jise paise dene hain.',
          ur: 'اسے اس شخص یا دکان سے ملائیں جسے آپ پیسے دینا چاہتے ہیں۔',
          gbm: 'वे थैं वे आदिम या दुकान से मिलावा, जै थैं तुम पैसा देण चांदन।',
        },
        tip: {
          en: 'If you are not sure, call the person on their known number and ask.',
          hi: 'शक हो तो उस व्यक्ति को उसके जाने-पहचाने नंबर पर फ़ोन करके पूछ लें।',
          hinglish: 'Shak ho to us insaan ko unke jaane-pehchaane number par call karke pooch lijiye.',
          ur: 'اگر یقین نہ ہو تو اس شخص کو اس کے جانے پہچانے نمبر پر فون کر کے پوچھیں۔',
          gbm: 'जु पक्कु नी छ, त वे आदिम थैं वेका पछ्याण्यां नंबर पर फोन करिक पूछा।',
        },
        illustration: 'call',
      },
      {
        text: {
          en: 'If the name is different, stop. Do not enter your PIN.',
          hi: 'नाम अलग हो तो रुक जाएँ। पिन न डालें।',
          hinglish: 'Naam alag ho to ruk jaiye. PIN mat daaliye.',
          ur: 'اگر نام الگ ہو تو رک جائیں۔ پن نہ ڈالیں۔',
          gbm: 'जु नौं अलग छ, त रुकि जा। पिन नी डाला।',
        },
        illustration: 'warning',
      },
      {
        text: {
          en: 'Check the amount once more before entering the PIN.',
          hi: 'पिन डालने से पहले रक़म एक बार फिर जाँचें।',
          hinglish: 'PIN daalne se pehle amount ek baar phir check kijiye.',
          ur: 'پن ڈالنے سے پہلے رقم ایک بار پھر دیکھیں۔',
          gbm: 'पिन डालण से पैलि रकम एक दौं फिर देखा।',
        },
      },
    ],
    practice: {
      en: 'Open your UPI app and type the number of a family member in the pay screen. Look at the name shown, then go back without paying.',
      hi: 'यूपीआई ऐप में पेमेंट वाली जगह परिवार के किसी सदस्य का नंबर लिखें। दिखा नाम देखें, फिर बिना भुगतान किए वापस आ जाएँ।',
      hinglish: 'UPI app mein pay wali jagah ghar ke kisi member ka number likhiye. Dikha naam dekhiye, phir bina payment kiye wapas aa jaiye.',
      ur: 'اپنی یو پی آئی ایپ کھولیں اور پے اسکرین میں گھر کے کسی فرد کا نمبر لکھیں۔ دکھایا گیا نام دیکھیں، پھر ادائیگی کیے بغیر واپس آ جائیں۔',
      gbm: 'अपणु यूपीआई ऐप खोला अर पे स्क्रीन मा घौर का कै आदिम कु नंबर लेखा। दिख्यूं नौं देखा, फिर पैसा दियां बिना पैथर ऐ जा।',
    },
    quiz: [
      {
        question: {
          en: 'You want to pay "Sharma Medical Store", but the screen shows a different name. What should you do?',
          hi: 'आपको "शर्मा मेडिकल स्टोर" को पैसे देने हैं, पर स्क्रीन पर कोई और नाम है। क्या करेंगे?',
          hinglish: 'Aapko "Sharma Medical Store" ko paise dene hain, par screen par koi aur naam hai. Kya karenge?',
          ur: 'آپ "Sharma Medical Store" کو پیسے دینا چاہتے ہیں، لیکن اسکرین پر کوئی اور نام ہے۔ آپ کیا کریں گے؟',
          gbm: 'तुम "Sharma Medical Store" थैं पैसा देण चांदन, पर स्क्रीन मा हैंकु नौं छ। तुम क्य करिल्या?',
        },
        options: [
          { en: 'Pay anyway', hi: 'फिर भी पैसे भेज दूँगा', hinglish: 'Phir bhi paise bhej dunga', ur: 'پھر بھی پیسے بھیج دوں گا', gbm: 'फिर बि पैसा भेजि द्यूलु' },
          { en: 'Stop and ask the shop', hi: 'रुककर दुकान वाले से पूछूँगा', hinglish: 'Ruk kar dukaan wale se poochhunga', ur: 'رک کر دکان والے سے پوچھوں گا', gbm: 'रुकिक दुकान वळा से पुछलु' },
          { en: 'Pay half the amount', hi: 'आधी रक़म भेज दूँगा', hinglish: 'Aadha amount bhej dunga', ur: 'آدھی رقم بھیج دوں گا', gbm: 'आधी रकम भेजि द्यूलु' },
        ],
        correctIndex: 1,
        explanation: {
          en: 'A different name can mean the wrong person. Stop and confirm before paying.',
          hi: 'अलग नाम का मतलब ग़लत व्यक्ति हो सकता है। भुगतान से पहले पक्का कर लें।',
          hinglish: 'Alag naam ka matlab galat insaan ho sakta hai. Payment se pehle pakka kar lijiye.',
          ur: 'الگ نام کا مطلب غلط شخص ہو سکتا ہے۔ ادائیگی سے پہلے رک کر تصدیق کریں۔',
          gbm: 'अलग नौं कु मतलब गलत आदिम ह्वे सकद। पैसा देण से पैलि रुकिक पक्कु करा।',
        },
      },
      {
        question: {
          en: 'When should you check the name?',
          hi: 'नाम कब जाँचना चाहिए?',
          hinglish: 'Naam kab check karna chahiye?',
          ur: 'نام کب دیکھنا چاہیے؟',
          gbm: 'नौं कब देखण चैंदु?',
        },
        options: [
          { en: 'Before entering the UPI PIN', hi: 'यूपीआई पिन डालने से पहले', hinglish: 'UPI PIN daalne se pehle', ur: 'یو پی آئی پن ڈالنے سے پہلے', gbm: 'यूपीआई पिन डालण से पैलि' },
          { en: 'After the money is sent', hi: 'पैसे जाने के बाद', hinglish: 'Paise jaane ke baad', ur: 'پیسے جانے کے بعد', gbm: 'पैसा जाण का बाद' },
          { en: 'Next day', hi: 'अगले दिन', hinglish: 'Agle din', ur: 'اگلے دن', gbm: 'हैंका दिन' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Once you enter the PIN, the money goes. So check the name before that.',
          hi: 'पिन डालते ही पैसे चले जाते हैं। इसलिए नाम उससे पहले जाँचें।',
          hinglish: 'PIN daalte hi paise chale jaate hain. Isliye naam usse pehle check kijiye.',
          ur: 'پن ڈالتے ہی پیسے چلے جاتے ہیں۔ اس لیے نام اس سے پہلے دیکھیں۔',
          gbm: 'पिन डालद ही पैसा चलि जांद। इलै नौं वेसे पैलि देखा।',
        },
      },
    ],
    source: NPCI_SOURCE,
  },

  /* ---------- 4. Checking payment status ---------- */
  {
    id: 'm3-payment-status',
    moduleId: 'payments',
    title: {
      en: 'Checking payment status',
      hi: 'भुगतान की स्थिति जाँचें',
      hinglish: 'Payment ka status check kijiye',
      ur: 'ادائیگی کی حالت دیکھنا',
      gbm: 'पेमेंट कु हाल देखणु',
    },
    intro: {
      en: 'After paying, your app shows if the payment was successful, pending or failed. You can see all past payments in the history.',
      hi: 'भुगतान के बाद ऐप बताता है कि पेमेंट सफल, पेंडिंग या फ़ेल हुआ। पुराने सभी पेमेंट हिस्ट्री में दिखते हैं।',
      hinglish: 'Payment ke baad app batata hai ki payment successful, pending ya failed hua. Purane saare payments history mein dikhte hain.',
      ur: 'ادائیگی کے بعد ایپ بتاتی ہے کہ ادائیگی کامیاب رہی، رکی ہوئی ہے یا ناکام ہوئی۔ پرانی سب ادائیگیاں ہسٹری میں دیکھ سکتے ہیں۔',
      gbm: 'पैसा देण का बाद ऐप बतौंदु कि पेमेंट ह्वे ग्ये, अटक्यूं छ या फेल ह्वे ग्ये। पुराणा सब पेमेंट हिस्ट्री मा देखि सकदन।',
    },
    difficulty: 'beginner',
    durationMin: 5,
    illustration: 'payment-status',
    steps: [
      {
        text: {
          en: 'After paying, wait for the result screen.',
          hi: 'भुगतान के बाद नतीजे वाली स्क्रीन का इंतज़ार करें।',
          hinglish: 'Payment ke baad result wali screen ka intezaar kijiye.',
          ur: 'ادائیگی کے بعد نتیجے والی اسکرین کا انتظار کریں۔',
          gbm: 'पैसा देण का बाद नतीजा वळी स्क्रीन कु इंतजार करा।',
        },
        illustration: 'payment-status',
      },
      {
        text: {
          en: 'A green tick usually means the payment was successful.',
          hi: 'हरा टिक आमतौर पर बताता है कि भुगतान सफल हुआ।',
          hinglish: 'Hara tick aam taur par batata hai ki payment successful hua.',
          ur: 'ہرا نشان عام طور پر بتاتا ہے کہ ادائیگی کامیاب رہی۔',
          gbm: 'हर्यूं निशान अक्सर बतौंदु कि पेमेंट ह्वे ग्ये।',
        },
        tip: {
          en: 'At a shop, ask the shopkeeper to confirm they got the money.',
          hi: 'दुकान पर दुकानदार से पूछ लें कि पैसे मिल गए या नहीं।',
          hinglish: 'Dukaan par dukaandaar se pooch lijiye ki paise mile ya nahi.',
          ur: 'دکان پر دکاندار سے پوچھ لیں کہ پیسے مل گئے۔',
          gbm: 'दुकान मा दुकानदार से पूछि ल्या कि पैसा मिलि गेनी।',
        },
      },
      {
        text: {
          en: 'To see old payments, open "History" or "Transactions" in the app.',
          hi: 'पुराने पेमेंट देखने के लिए ऐप में "हिस्ट्री" या "ट्रांज़ैक्शन" खोलें।',
          hinglish: 'Purane payments dekhne ke liye app mein "History" ya "Transactions" kholiye.',
          ur: 'پرانی ادائیگیاں دیکھنے کے لیے ایپ میں "History" یا "Transactions" کھولیں۔',
          gbm: 'पुराणा पेमेंट देखण कु ऐप मा "History" या "Transactions" खोला।',
        },
      },
      {
        text: {
          en: 'If it says "Pending", wait. Do not pay again straight away.',
          hi: 'अगर "पेंडिंग" लिखा है तो रुकें। तुरंत दोबारा पैसे न भेजें।',
          hinglish: 'Agar "Pending" likha hai to rukiye. Turant dobara paise mat bhejiye.',
          ur: 'اگر "Pending" لکھا ہو تو انتظار کریں۔ فوراً دوبارہ ادائیگی نہ کریں۔',
          gbm: 'जु "Pending" लेख्यूं छ, त इंतजार करा। तुरंत दुबारा पैसा नी द्या।',
        },
      },
      {
        text: {
          en: 'If money was cut but the payment failed, it is usually returned automatically.',
          hi: 'अगर पैसे कट गए पर पेमेंट फ़ेल हुआ, तो आमतौर पर पैसे अपने आप वापस आ जाते हैं।',
          hinglish: 'Agar paise kat gaye par payment fail hua, to aam taur par paise apne aap wapas aa jaate hain.',
          ur: 'اگر پیسے کٹ گئے لیکن ادائیگی ناکام ہوئی، تو عام طور پر پیسے خود واپس آ جاتے ہیں۔',
          gbm: 'जु पैसा कटि ग्ये पर पेमेंट फेल ह्वे ग्ये, त अक्सर पैसा अफ्वी वापस ऐ जांद।',
        },
      },
      {
        text: {
          en: 'If it does not come back, use the help section in the app or contact your bank directly.',
          hi: 'अगर पैसे वापस न आएँ, तो ऐप के हेल्प सेक्शन से या सीधे अपने बैंक से संपर्क करें।',
          hinglish: 'Agar paise wapas na aayein, to app ke help section se ya seedhe apne bank se baat kijiye.',
          ur: 'اگر واپس نہ آئے تو ایپ کا مدد والا حصہ استعمال کریں یا سیدھے اپنے بینک سے رابطہ کریں۔',
          gbm: 'जु वापस नी आंदु, त ऐप कु मदद वळु हिस्सा देखा या सीधा अपणा बैंक से बात करा।',
        },
        tip: {
          en: 'Never search the internet for "customer care numbers". Fake numbers are common.',
          hi: 'इंटरनेट पर "कस्टमर केयर नंबर" न खोजें। वहाँ नकली नंबर बहुत होते हैं।',
          hinglish: 'Internet par "customer care number" mat dhoondhiye. Wahan nakli number bahut hote hain.',
          ur: 'انٹرنیٹ پر "کسٹمر کیئر نمبر" کبھی نہ ڈھونڈیں۔ جعلی نمبر بہت ہوتے ہیں۔',
          gbm: 'इंटरनेट मा "कस्टमर केयर नंबर" कबि नी खोजा। नकली नंबर भौत छन।',
        },
        illustration: 'warning',
      },
    ],
    practice: {
      en: 'Open your UPI app and find where the payment history is. Look at your last payment and its status.',
      hi: 'अपना यूपीआई ऐप खोलें और पेमेंट हिस्ट्री ढूँढें। अपना आख़िरी पेमेंट और उसकी स्थिति देखें।',
      hinglish: 'Apna UPI app kholiye aur payment history dhoondhiye. Apna aakhri payment aur uska status dekhiye.',
      ur: 'اپنی یو پی آئی ایپ کھولیں اور ادائیگی کی ہسٹری ڈھونڈیں۔ اپنی آخری ادائیگی اور اس کی حالت دیکھیں۔',
      gbm: 'अपणु यूपीआई ऐप खोला अर पेमेंट हिस्ट्री खोजा। अपणु आखिरी पेमेंट अर वेकु हाल देखा।',
    },
    quiz: [
      {
        question: {
          en: 'Money was cut from your account but the payment failed. What usually happens?',
          hi: 'खाते से पैसे कट गए पर पेमेंट फ़ेल हुआ। आमतौर पर क्या होता है?',
          hinglish: 'Account se paise kat gaye par payment fail hua. Aam taur par kya hota hai?',
          ur: 'آپ کے کھاتے سے پیسے کٹ گئے لیکن ادائیگی ناکام ہوئی۔ عام طور پر کیا ہوتا ہے؟',
          gbm: 'तुमरा खाता से पैसा कटि ग्ये पर पेमेंट फेल ह्वे ग्ये। अक्सर क्य हूंद?',
        },
        options: [
          { en: 'The money is lost forever', hi: 'पैसे हमेशा के लिए चले गए', hinglish: 'Paise hamesha ke liye chale gaye', ur: 'پیسے ہمیشہ کے لیے چلے گئے', gbm: 'पैसा सदानि कु चलि ग्ये' },
          { en: 'It is usually returned automatically', hi: 'आमतौर पर पैसे अपने आप लौट आते हैं', hinglish: 'Aam taur par paise apne aap laut aate hain', ur: 'عام طور پر پیسے خود واپس آ جاتے ہیں', gbm: 'अक्सर पैसा अफ्वी वापस ऐ जांद' },
          { en: 'I must pay a fee to get it back', hi: 'वापस पाने के लिए फ़ीस देनी होगी', hinglish: 'Wapas paane ke liye fees deni hogi', ur: 'واپس پانے کے لیے فیس دینی ہوگی', gbm: 'वापस पौण कु फीस देण पड़लि' },
        ],
        correctIndex: 1,
        explanation: {
          en: 'Failed payments are usually reversed automatically. If not, check through the app or your bank.',
          hi: 'फ़ेल पेमेंट के पैसे आमतौर पर अपने आप लौट आते हैं। न आएँ तो ऐप या बैंक से पूछें।',
          hinglish: 'Fail payment ke paise aam taur par apne aap laut aate hain. Na aayein to app ya bank se poochiye.',
          ur: 'ناکام ادائیگی کے پیسے عام طور پر خود واپس آ جاتے ہیں۔ نہ آئیں تو ایپ یا اپنے بینک سے پتہ کریں۔',
          gbm: 'फेल पेमेंट कु पैसा अक्सर अफ्वी वापस ऐ जांद। नी आंदु त ऐप या अपणा बैंक से पता करा।',
        },
      },
      {
        question: {
          en: 'Where should you go for help with a failed payment?',
          hi: 'फ़ेल पेमेंट की मदद के लिए कहाँ जाएँ?',
          hinglish: 'Fail payment ki madad ke liye kahan jaayein?',
          ur: 'ناکام ادائیگی میں مدد کے لیے کہاں جائیں؟',
          gbm: 'फेल पेमेंट की मदद कु कख जाण?',
        },
        options: [
          { en: 'A number found in an internet search', hi: 'इंटरनेट पर मिला कोई नंबर', hinglish: 'Internet par mila koi number', ur: 'انٹرنیٹ پر ملا کوئی نمبر', gbm: 'इंटरनेट मा मिल्यूं क्वी नंबर' },
          { en: 'The app\'s help section or my bank branch', hi: 'ऐप का हेल्प सेक्शन या मेरी बैंक शाखा', hinglish: 'App ka help section ya meri bank branch', ur: 'ایپ کا مدد والا حصہ یا میری بینک شاخ', gbm: 'ऐप कु मदद वळु हिस्सा या मेरी बैंक शाखा' },
          { en: 'A stranger who calls me', hi: 'कोई अनजान व्यक्ति जो फ़ोन करे', hinglish: 'Koi anjaan insaan jo call kare', ur: 'کوئی انجان شخص جو فون کرے', gbm: 'क्वी अणजाण आदिम जु फोन करु' },
        ],
        correctIndex: 1,
        explanation: {
          en: 'Use only official channels. Fake helpline numbers online are a common trick.',
          hi: 'सिर्फ़ आधिकारिक रास्ते अपनाएँ। इंटरनेट पर नकली हेल्पलाइन नंबर आम धोखा है।',
          hinglish: 'Sirf official raaste apnaiye. Internet par nakli helpline number ek aam dhokha hai.',
          ur: 'صرف سرکاری ذرائع استعمال کریں۔ انٹرنیٹ پر جعلی ہیلپ لائن نمبر عام دھوکا ہیں۔',
          gbm: 'सिरफ सरकारी रस्ता अपनावा। इंटरनेट मा नकली हेल्पलाइन नंबर एक आम धोखा छ।',
        },
      },
    ],
    source: NPCI_SOURCE,
  },

  /* ---------- 5. Understanding payment requests ---------- */
  {
    id: 'm3-payment-requests',
    moduleId: 'payments',
    title: {
      en: 'Understanding payment requests',
      hi: 'पेमेंट रिक्वेस्ट को समझें',
      hinglish: 'Payment request ko samjhiye',
      ur: 'پیسوں کی درخواست کو سمجھیں',
      gbm: 'पैसा की रिक्वेस्ट थैं समझा',
    },
    intro: {
      en: 'A payment request (also called a "collect request") is someone asking you to pay them. If you approve it with your PIN, money leaves your account.',
      hi: 'पेमेंट रिक्वेस्ट (कलेक्ट रिक्वेस्ट) का मतलब है कोई आपसे पैसे माँग रहा है। पिन डालकर मंज़ूर करने पर आपके खाते से पैसे जाते हैं।',
      hinglish: 'Payment request (collect request) ka matlab hai koi aapse paise maang raha hai. PIN daal kar approve karne par aapke account se paise jaate hain.',
      ur: 'پیسوں کی درخواست (جسے "کلیکٹ ریکویسٹ" بھی کہتے ہیں) کا مطلب ہے کوئی آپ سے پیسے مانگ رہا ہے۔ اگر آپ پن ڈال کر منظور کریں تو پیسے آپ کے کھاتے سے چلے جاتے ہیں۔',
      gbm: 'पैसा की रिक्वेस्ट (जै थैं "कलेक्ट रिक्वेस्ट" बि बोल्दन) कु मतलब छ कि क्वी तुम से पैसा मंगणु छ। जु तुम पिन डालिक मंजूर करदन, त पैसा तुमरा खाता से चलि जांद।',
    },
    difficulty: 'intermediate',
    durationMin: 5,
    illustration: 'payment-request',
    steps: [
      {
        text: {
          en: 'A request appears as a notification or inside your UPI app.',
          hi: 'रिक्वेस्ट नोटिफ़िकेशन में या यूपीआई ऐप के अंदर दिखती है।',
          hinglish: 'Request notification mein ya UPI app ke andar dikhti hai.',
          ur: 'درخواست نوٹیفکیشن میں یا آپ کی یو پی آئی ایپ کے اندر آتی ہے۔',
          gbm: 'रिक्वेस्ट नोटिफिकेशन मा या तुमरा यूपीआई ऐप का भितर आंद।',
        },
        illustration: 'payment-request',
      },
      {
        text: {
          en: 'Read who is asking and how much.',
          hi: 'पढ़ें कि कौन माँग रहा है और कितने पैसे।',
          hinglish: 'Padhiye ki kaun maang raha hai aur kitne paise.',
          ur: 'پڑھیں کہ کون مانگ رہا ہے اور کتنا۔',
          gbm: 'पढ़ा कि कु मंगणु छ अर कतगा।',
        },
      },
      {
        text: {
          en: 'Pay only if you know the person and you really owe them.',
          hi: 'तभी भुगतान करें जब आप उस व्यक्ति को जानते हों और सच में पैसे देने हों।',
          hinglish: 'Tabhi payment kijiye jab aap us insaan ko jaante hon aur sach mein paise dene hon.',
          ur: 'صرف تب ادائیگی کریں جب آپ اس شخص کو جانتے ہوں اور سچ میں اس کے پیسے دینے ہوں۔',
          gbm: 'तबि पैसा द्या जब तुम वे आदिम थैं जणदन अर सच मा वेकु पैसा देण छ।',
        },
      },
      {
        text: {
          en: '"Pay" or "Approve" sends money. "Decline" stops it.',
          hi: '"पे" या "अप्रूव" दबाने पर पैसे जाते हैं। "डिक्लाइन" दबाने पर रुक जाते हैं।',
          hinglish: '"Pay" ya "Approve" dabane par paise jaate hain. "Decline" dabane par ruk jaate hain.',
          ur: '"Pay" یا "Approve" سے پیسے جاتے ہیں۔ "Decline" سے رک جاتے ہیں۔',
          gbm: '"Pay" या "Approve" से पैसा जांद। "Decline" से रुकि जांद।',
        },
        tip: {
          en: 'Entering your PIN on a request means you are paying, not receiving.',
          hi: 'रिक्वेस्ट पर पिन डालने का मतलब है आप पैसे दे रहे हैं, पा नहीं रहे।',
          hinglish: 'Request par PIN daalne ka matlab hai aap paise de rahe hain, paa nahi rahe.',
          ur: 'درخواست پر پن ڈالنے کا مطلب ہے آپ پیسے دے رہے ہیں، پا نہیں رہے۔',
          gbm: 'रिक्वेस्ट मा पिन डालण कु मतलब छ तुम पैसा द्यणा छन, पौणा नी छन।',
        },
        illustration: 'warning',
      },
      {
        text: {
          en: 'If you do not recognise it, tap "Decline".',
          hi: 'अगर आप पहचानते नहीं हैं, तो "डिक्लाइन" दबाएँ।',
          hinglish: 'Agar aap pehchaante nahi hain, to "Decline" dabaiye.',
          ur: 'اگر آپ اسے نہیں پہچانتے تو "Decline" دبائیں۔',
          gbm: 'जु तुम येथैं नी पछ्याणदन, त "Decline" दबा।',
        },
        illustration: 'block',
      },
    ],
    practice: {
      en: 'Open your UPI app and look for a section called "Pending requests" or "Requests". Just see where it is. Do not approve anything.',
      hi: 'यूपीआई ऐप में "पेंडिंग रिक्वेस्ट" या "रिक्वेस्ट" वाला हिस्सा ढूँढें। बस देखें कहाँ है, कुछ भी मंज़ूर न करें।',
      hinglish: 'UPI app mein "Pending requests" ya "Requests" wala hissa dhoondhiye. Bas dekhiye kahan hai, kuch bhi approve mat kijiye.',
      ur: 'اپنی یو پی آئی ایپ کھولیں اور "Pending requests" یا "Requests" والا حصہ ڈھونڈیں۔ بس دیکھیں کہ یہ کہاں ہے۔ کچھ بھی منظور نہ کریں۔',
      gbm: 'अपणु यूपीआई ऐप खोला अर "Pending requests" या "Requests" वळु हिस्सा खोजा। बस देखा कि यु कख छ। कुछ बि मंजूर नी करा।',
    },
    quiz: [
      {
        question: {
          en: 'You approve a payment request with your UPI PIN. What happens?',
          hi: 'आप यूपीआई पिन डालकर पेमेंट रिक्वेस्ट मंज़ूर करते हैं। क्या होगा?',
          hinglish: 'Aap UPI PIN daal kar payment request approve karte hain. Kya hoga?',
          ur: 'آپ یو پی آئی پن سے پیسوں کی درخواست منظور کرتے ہیں۔ کیا ہوتا ہے؟',
          gbm: 'तुम यूपीआई पिन से पैसा की रिक्वेस्ट मंजूर करदन। क्य हूंद?',
        },
        options: [
          { en: 'I receive money', hi: 'मुझे पैसे मिलेंगे', hinglish: 'Mujhe paise milenge', ur: 'مجھے پیسے ملیں گے', gbm: 'मी थैं पैसा मिललु' },
          { en: 'Money goes out of my account', hi: 'मेरे खाते से पैसे जाएँगे', hinglish: 'Mere account se paise jaayenge', ur: 'میرے کھاتے سے پیسے جائیں گے', gbm: 'मेरा खाता से पैसा जालु' },
          { en: 'Nothing happens', hi: 'कुछ नहीं होगा', hinglish: 'Kuch nahi hoga', ur: 'کچھ نہیں ہوگا', gbm: 'कुछ नी होलु' },
        ],
        correctIndex: 1,
        explanation: {
          en: 'Approving a request with your PIN sends money from your account.',
          hi: 'पिन डालकर रिक्वेस्ट मंज़ूर करने से आपके खाते से पैसे जाते हैं।',
          hinglish: 'PIN daal kar request approve karne se aapke account se paise jaate hain.',
          ur: 'پن سے درخواست منظور کرنے پر آپ کے کھاتے سے پیسے چلے جاتے ہیں۔',
          gbm: 'पिन से रिक्वेस्ट मंजूर करण पर तुमरा खाता से पैसा चलि जांद।',
        },
      },
      {
        question: {
          en: 'You get a request from an unknown name. What is the safe choice?',
          hi: 'किसी अनजान नाम से रिक्वेस्ट आई है। सुरक्षित क़दम क्या है?',
          hinglish: 'Kisi anjaan naam se request aayi hai. Safe kadam kya hai?',
          ur: 'آپ کو کسی انجان نام سے درخواست آتی ہے۔ محفوظ راستہ کیا ہے؟',
          gbm: 'तुम थैं क्वी अणजाण नौं से रिक्वेस्ट आंद। सुरक्षित रस्ता क्य छ?',
        },
        options: [
          { en: 'Approve it to see what happens', hi: 'देखने के लिए मंज़ूर कर दूँ', hinglish: 'Dekhne ke liye approve kar doon', ur: 'دیکھنے کے لیے منظور کر دوں', gbm: 'देखण कु मंजूर करि द्यूं' },
          { en: 'Decline it', hi: 'डिक्लाइन कर दूँ', hinglish: 'Decline kar doon', ur: 'ڈکلائن کر دوں', gbm: 'डिक्लाइन करि द्यूं' },
          { en: 'Call the number in the request', hi: 'रिक्वेस्ट वाले नंबर पर फ़ोन करूँ', hinglish: 'Request wale number par call karoon', ur: 'درخواست والے نمبر پر فون کروں', gbm: 'रिक्वेस्ट वळा नंबर पर फोन करूं' },
        ],
        correctIndex: 1,
        explanation: {
          en: 'If you do not know who is asking, decline. Declining is always safe.',
          hi: 'अगर आप माँगने वाले को नहीं जानते, तो डिक्लाइन करें। डिक्लाइन करना हमेशा सुरक्षित है।',
          hinglish: 'Agar aap maangne wale ko nahi jaante, to decline kijiye. Decline karna hamesha safe hai.',
          ur: 'اگر آپ نہیں جانتے کہ کون مانگ رہا ہے تو ڈکلائن کریں۔ ڈکلائن کرنا ہمیشہ محفوظ ہے۔',
          gbm: 'जु तुम नी जणदन कि कु मंगणु छ, त डिक्लाइन करा। डिक्लाइन करणु हमेशा सुरक्षित छ।',
        },
      },
    ],
    source: NPCI_SOURCE,
  },

  /* ---------- 6. Identifying suspicious payment requests ---------- */
  {
    id: 'm3-suspicious-requests',
    moduleId: 'payments',
    title: {
      en: 'Spotting suspicious payment requests',
      hi: 'संदिग्ध पेमेंट रिक्वेस्ट पहचानें',
      hinglish: 'Shaky payment request ko pehchaniye',
      ur: 'مشکوک پیسوں کی درخواست پہچانیں',
      gbm: 'शक वळी पैसा की रिक्वेस्ट पछ्याणा',
    },
    intro: {
      en: 'Fraudsters send payment requests and tell you that you will receive money. Learn the warning signs and what to do.',
      hi: 'धोखेबाज़ पेमेंट रिक्वेस्ट भेजकर कहते हैं कि आपको पैसे मिलेंगे। ख़तरे के निशान और बचाव के तरीक़े जानें।',
      hinglish: 'Fraud karne wale payment request bhej kar kehte hain ki aapko paise milenge. Khatre ke nishaan aur bachav ke tarike jaaniye.',
      ur: 'دھوکے باز پیسوں کی درخواست بھیجتے ہیں اور کہتے ہیں کہ آپ کو پیسے ملیں گے۔ خطرے کی نشانیاں اور بچاؤ کا طریقہ سیکھیں۔',
      gbm: 'धोखेबाज पैसा की रिक्वेस्ट भेजदन अर बोल्दन कि तुम थैं पैसा मिललु। खतरा का निशान अर क्य करण, यु सीखा।',
    },
    difficulty: 'intermediate',
    durationMin: 6,
    illustration: 'warning',
    skillId: 'upi-safety',
    steps: [
      {
        text: {
          en: 'Be alert if someone says "enter your PIN to receive money".',
          hi: 'अगर कोई कहे "पैसे पाने के लिए पिन डालो", तो सावधान हो जाएँ।',
          hinglish: 'Agar koi kahe "paise paane ke liye PIN daalo", to savdhaan ho jaiye.',
          ur: 'ہوشیار رہیں اگر کوئی کہے "پیسے پانے کے لیے پن ڈالیں"۔',
          gbm: 'होशियार रा, जु क्वी बोलु "पैसा पौण कु पिन डाला"।',
        },
        tip: {
          en: 'This is always a lie. You never need a PIN to receive money.',
          hi: 'यह हमेशा झूठ होता है। पैसे पाने के लिए पिन कभी नहीं लगता।',
          hinglish: 'Ye hamesha jhooth hota hai. Paise paane ke liye PIN kabhi nahi lagta.',
          ur: 'یہ ہمیشہ جھوٹ ہے۔ پیسے پانے کے لیے کبھی پن نہیں چاہیے۔',
          gbm: 'यु हमेशा झूठ छ। पैसा पौण कु पिन कबि नी चैंदु।',
        },
        illustration: 'warning',
      },
      {
        text: {
          en: 'Be careful of requests about prizes, refunds, cashback or selling items online.',
          hi: 'इनाम, रिफ़ंड, कैशबैक या ऑनलाइन सामान बेचने के नाम पर आई रिक्वेस्ट से सावधान रहें।',
          hinglish: 'Inaam, refund, cashback ya online saamaan bechne ke naam par aayi request se savdhaan rahiye.',
          ur: 'انعام، ریفنڈ، کیش بیک یا آن لائن سامان بیچنے والی درخواستوں سے ہوشیار رہیں۔',
          gbm: 'इनाम, रिफंड, कैशबैक या ऑनलाइन सामान बेचण वळी रिक्वेस्ट से होशियार रा।',
        },
      },
      {
        text: {
          en: 'Do not hurry. Fraudsters pressure you to act fast.',
          hi: 'जल्दबाज़ी न करें। धोखेबाज़ जल्दी करने का दबाव डालते हैं।',
          hinglish: 'Jaldbaazi mat kijiye. Fraud karne wale jaldi karne ka dabav daalte hain.',
          ur: 'جلدی نہ کریں۔ دھوکے باز جلدی کرنے کا دباؤ ڈالتے ہیں۔',
          gbm: 'जल्दबाजी नी करा। धोखेबाज जल्दी करण कु दबाव डाल्दन।',
        },
        illustration: 'fake-call',
      },
      {
        text: {
          en: 'Tap "Decline" on any request you do not fully trust.',
          hi: 'जिस रिक्वेस्ट पर पूरा भरोसा न हो, उस पर "डिक्लाइन" दबाएँ।',
          hinglish: 'Jis request par poora bharosa na ho, us par "Decline" dabaiye.',
          ur: 'جس درخواست پر پورا بھروسہ نہ ہو، اس پر "Decline" دبائیں۔',
          gbm: 'जै रिक्वेस्ट पर पूरु भरोसा नी छ, वेमा "Decline" दबा।',
        },
        illustration: 'block',
      },
      {
        text: {
          en: 'If you lost money, call 1930 at once or report at cybercrime.gov.in.',
          hi: 'अगर पैसे चले गए हों, तो तुरंत 1930 पर फ़ोन करें या cybercrime.gov.in पर शिकायत करें।',
          hinglish: 'Agar paise chale gaye hon, to turant 1930 par call kijiye ya cybercrime.gov.in par shikayat kijiye.',
          ur: 'اگر پیسے چلے گئے تو فوراً 1930 پر فون کریں یا cybercrime.gov.in پر شکایت کریں۔',
          gbm: 'जु पैसा चलि ग्ये, त तुरंत 1930 पर फोन करा या cybercrime.gov.in पर शिकायत करा।',
        },
        tip: {
          en: 'Report quickly. Fast reporting gives a better chance to stop the money.',
          hi: 'जल्दी शिकायत करें। जल्दी बताने से पैसे रुकने की संभावना बढ़ती है।',
          hinglish: 'Jaldi shikayat kijiye. Jaldi batane se paise rukne ka chance badhta hai.',
          ur: 'جلدی شکایت کریں۔ جلدی شکایت سے پیسے روکنے کا موقع زیادہ ہوتا ہے۔',
          gbm: 'जल्दी शिकायत करा। जल्दी शिकायत से पैसा रुकण कु मौका ज्यादा हूंद।',
        },
        illustration: 'shield',
      },
      {
        text: {
          en: 'Also tell your bank using its official number or branch.',
          hi: 'अपने बैंक को भी उसके आधिकारिक नंबर या शाखा पर जाकर बताएँ।',
          hinglish: 'Apne bank ko bhi unke official number ya branch par jaakar bataiye.',
          ur: 'اپنے بینک کو بھی اس کے سرکاری نمبر یا شاخ پر بتائیں۔',
          gbm: 'अपणा बैंक थैं बि वेका असली नंबर या शाखा मा बतावा।',
        },
      },
    ],
    practice: {
      en: 'Save the number 1930 in your phone contacts as "Cyber Fraud Helpline". Then tell a family member what it is for.',
      hi: 'अपने फ़ोन में 1930 नंबर "साइबर फ़्रॉड हेल्पलाइन" नाम से सेव करें। फिर परिवार के किसी सदस्य को बताएँ कि यह किस काम का है।',
      hinglish: 'Apne phone mein 1930 number "Cyber Fraud Helpline" naam se save kijiye. Phir ghar ke kisi member ko bataiye ki ye kis kaam ka hai.',
      ur: 'نمبر 1930 کو فون میں "Cyber Fraud Helpline" کے نام سے محفوظ کریں۔ پھر گھر کے کسی فرد کو بتائیں کہ یہ کس لیے ہے۔',
      gbm: '1930 नंबर थैं फोन मा "Cyber Fraud Helpline" नौं से सेव करा। फिर घौर का कै आदिम थैं बतावा कि यु कैकु छ।',
    },
    quiz: [
      {
        question: {
          en: 'An online buyer says, "I sent a request. Enter your PIN to get my payment." What is this?',
          hi: 'एक ऑनलाइन ख़रीदार कहता है, "मैंने रिक्वेस्ट भेजी है, पैसे पाने के लिए पिन डालो।" यह क्या है?',
          hinglish: 'Ek online kharidaar kehta hai, "Maine request bheji hai, paise paane ke liye PIN daalo." Ye kya hai?',
          ur: 'ایک آن لائن خریدار کہتا ہے، "میں نے درخواست بھیجی ہے۔ میری ادائیگی پانے کے لیے پن ڈالیں۔" یہ کیا ہے؟',
          gbm: 'एक ऑनलाइन खरीदार बोल्दु, "मिन रिक्वेस्ट भेजी। मेरु पैसा पौण कु पिन डाला।" यु क्य छ?',
        },
        options: [
          { en: 'A normal way to get paid', hi: 'पैसे पाने का सामान्य तरीक़ा', hinglish: 'Paise paane ka normal tarika', ur: 'پیسے پانے کا عام طریقہ', gbm: 'पैसा पौण कु आम तरीका' },
          { en: 'A fraud. My PIN would send money out', hi: 'धोखा। पिन डालने से मेरे पैसे जाएँगे', hinglish: 'Fraud. PIN daalne se mere paise jaayenge', ur: 'دھوکا۔ پن ڈالنے سے میرے پیسے جائیں گے', gbm: 'धोखा। पिन डालण से मेरु पैसा जालु' },
          { en: 'Safe if he sounds polite', hi: 'अगर वह अच्छे से बात करे तो सुरक्षित', hinglish: 'Agar wo achhe se baat kare to safe', ur: 'اگر وہ اچھے سے بات کرے تو محفوظ', gbm: 'जु वु भलु बचळ्यांदु त सुरक्षित' },
        ],
        correctIndex: 1,
        explanation: {
          en: 'Entering a PIN always sends money. A real buyer never needs your PIN.',
          hi: 'पिन डालने से हमेशा पैसे जाते हैं। सच्चे ख़रीदार को आपका पिन कभी नहीं चाहिए।',
          hinglish: 'PIN daalne se hamesha paise jaate hain. Sacche kharidaar ko aapka PIN kabhi nahi chahiye.',
          ur: 'پن ڈالنے سے ہمیشہ پیسے جاتے ہیں۔ سچے خریدار کو کبھی آپ کا پن نہیں چاہیے۔',
          gbm: 'पिन डालण से हमेशा पैसा जांद। सच्चा खरीदार थैं तुमरु पिन कबि नी चैंदु।',
        },
      },
      {
        question: {
          en: 'You were cheated through UPI. Which number should you call?',
          hi: 'यूपीआई से आपके साथ धोखा हुआ। किस नंबर पर फ़ोन करें?',
          hinglish: 'UPI se aapke saath dhokha hua. Kis number par call karein?',
          ur: 'یو پی آئی کے ذریعے آپ کے ساتھ دھوکا ہوا۔ کس نمبر پر فون کریں؟',
          gbm: 'यूपीआई से तुमरा दगड़ धोखा ह्वे ग्ये। कै नंबर पर फोन करण?',
        },
        options: [
          { en: '1930', hi: '1930', hinglish: '1930', ur: '1930', gbm: '1930' },
          { en: 'The number that called me', hi: 'जिस नंबर से फ़ोन आया था', hinglish: 'Jis number se call aaya tha', ur: 'جس نمبر سے فون آیا تھا', gbm: 'जै नंबर से फोन आई छौ' },
          { en: 'Any number found online', hi: 'इंटरनेट पर मिला कोई भी नंबर', hinglish: 'Internet par mila koi bhi number', ur: 'انٹرنیٹ پر ملا کوئی بھی نمبر', gbm: 'इंटरनेट मा मिल्यूं क्वी बि नंबर' },
        ],
        correctIndex: 0,
        explanation: {
          en: '1930 is the national cyber fraud helpline. You can also report at cybercrime.gov.in.',
          hi: '1930 राष्ट्रीय साइबर फ़्रॉड हेल्पलाइन है। आप cybercrime.gov.in पर भी शिकायत कर सकते हैं।',
          hinglish: '1930 national cyber fraud helpline hai. Aap cybercrime.gov.in par bhi shikayat kar sakte hain.',
          ur: '1930 قومی سائبر فراڈ ہیلپ لائن ہے۔ آپ cybercrime.gov.in پر بھی شکایت کر سکتے ہیں۔',
          gbm: '1930 राष्ट्रीय साइबर फ्रॉड हेल्पलाइन छ। तुम cybercrime.gov.in पर बि शिकायत करि सकदन।',
        },
      },
    ],
    source: { label: 'National Cyber Crime Reporting Portal', url: 'https://cybercrime.gov.in' },
  },
];
