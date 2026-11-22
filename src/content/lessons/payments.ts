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
    },
    intro: {
      en: 'UPI lets you send money from your bank account using your phone. It works in apps like BHIM, PhonePe, Google Pay and Paytm.',
      hi: 'यूपीआई से आप फ़ोन के ज़रिए अपने बैंक खाते से पैसे भेज सकते हैं। यह भीम, फ़ोनपे, गूगल पे और पेटीएम जैसे ऐप में चलता है।',
      hinglish: 'UPI se aap phone ke zariye apne bank account se paise bhej sakte hain. Ye BHIM, PhonePe, Google Pay aur Paytm jaise apps mein chalta hai.',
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
        },
        illustration: 'upi',
      },
      {
        text: {
          en: 'Find your UPI ID. It looks like name@bankname.',
          hi: 'अपनी यूपीआई आईडी देखें। यह नाम@बैंक जैसी दिखती है।',
          hinglish: 'Apni UPI ID dekhiye. Ye kuch naam@bank jaisi dikhti hai.',
        },
        tip: {
          en: 'You can share your UPI ID or phone number so people can send you money.',
          hi: 'पैसे पाने के लिए आप अपनी यूपीआई आईडी या फ़ोन नंबर दूसरों को बता सकते हैं।',
          hinglish: 'Paise paane ke liye aap apni UPI ID ya phone number dusron ko bata sakte hain.',
        },
      },
      {
        text: {
          en: 'Your UPI PIN is a secret number. You set it yourself.',
          hi: 'यूपीआई पिन एक गुप्त नंबर है। इसे आप ख़ुद बनाते हैं।',
          hinglish: 'UPI PIN ek secret number hai. Ise aap khud banate hain.',
        },
        illustration: 'privacy',
      },
      {
        text: {
          en: 'You enter the UPI PIN only when you SEND money.',
          hi: 'यूपीआई पिन सिर्फ़ पैसे भेजते समय डाला जाता है।',
          hinglish: 'UPI PIN sirf paise bhejte waqt daala jaata hai.',
        },
        tip: {
          en: 'You never need your PIN to receive money. If someone says otherwise, it is a fraud.',
          hi: 'पैसे पाने के लिए पिन की कभी ज़रूरत नहीं होती। कोई ऐसा कहे तो वह धोखा है।',
          hinglish: 'Paise paane ke liye PIN ki kabhi zaroorat nahi hoti. Koi aisa kahe to wo fraud hai.',
        },
        illustration: 'warning',
      },
      {
        text: {
          en: 'Never tell your UPI PIN or OTP to anyone, even if they say they are from the bank.',
          hi: 'अपना यूपीआई पिन या ओटीपी किसी को न बताएँ, चाहे वह ख़ुद को बैंक वाला बताए।',
          hinglish: 'Apna UPI PIN ya OTP kisi ko mat bataiye, chahe wo khud ko bank wala bataye.',
        },
        illustration: 'otp',
      },
    ],
    practice: {
      en: 'Open your UPI app and find where your UPI ID is shown. Do not make any payment.',
      hi: 'अपना यूपीआई ऐप खोलें और देखें कि आपकी यूपीआई आईडी कहाँ लिखी है। कोई भुगतान न करें।',
      hinglish: 'Apna UPI app kholiye aur dekhiye ki aapki UPI ID kahan likhi hai. Koi payment mat kijiye.',
    },
    quiz: [
      {
        question: {
          en: 'When do you need to enter your UPI PIN?',
          hi: 'यूपीआई पिन कब डालना होता है?',
          hinglish: 'UPI PIN kab daalna hota hai?',
        },
        options: [
          { en: 'Only when sending money', hi: 'सिर्फ़ पैसे भेजते समय', hinglish: 'Sirf paise bhejte waqt' },
          { en: 'When receiving money', hi: 'पैसे पाते समय', hinglish: 'Paise paate waqt' },
          { en: 'Every time I open the phone', hi: 'हर बार फ़ोन खोलने पर', hinglish: 'Har baar phone kholne par' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'The UPI PIN is only for sending money. Receiving money never needs a PIN.',
          hi: 'यूपीआई पिन सिर्फ़ पैसे भेजने के लिए है। पैसे पाने के लिए पिन कभी नहीं लगता।',
          hinglish: 'UPI PIN sirf paise bhejne ke liye hai. Paise paane ke liye PIN kabhi nahi lagta.',
        },
      },
      {
        question: {
          en: 'A caller says he is from your bank and asks for your UPI PIN. What should you do?',
          hi: 'कोई फ़ोन करके ख़ुद को बैंक वाला बताता है और यूपीआई पिन माँगता है। आप क्या करेंगे?',
          hinglish: 'Koi call karke khud ko bank wala batata hai aur UPI PIN maangta hai. Aap kya karenge?',
        },
        options: [
          { en: 'Tell him the PIN', hi: 'उसे पिन बता दूँगा', hinglish: 'Use PIN bata dunga' },
          { en: 'Refuse and cut the call', hi: 'मना करके फ़ोन काट दूँगा', hinglish: 'Mana karke call kaat dunga' },
          { en: 'Tell him only half the PIN', hi: 'आधा पिन बता दूँगा', hinglish: 'Aadha PIN bata dunga' },
        ],
        correctIndex: 1,
        explanation: {
          en: 'No bank ever asks for your UPI PIN or OTP. Anyone asking for it is a fraud.',
          hi: 'कोई भी बैंक कभी यूपीआई पिन या ओटीपी नहीं माँगता। माँगने वाला धोखेबाज़ है।',
          hinglish: 'Koi bhi bank kabhi UPI PIN ya OTP nahi maangta. Maangne wala fraud hai.',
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
    },
    intro: {
      en: 'A QR code is a square of small black and white boxes. Shops show it so you can pay them quickly.',
      hi: 'क्यूआर कोड काले-सफ़ेद छोटे डिब्बों वाला एक चौकोर निशान है। दुकानें इसे दिखाती हैं ताकि आप जल्दी भुगतान कर सकें।',
      hinglish: 'QR code chhote kaale-safed dabbon wala ek square hota hai. Dukaan wale ise dikhate hain taaki aap jaldi payment kar sakein.',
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
        },
        illustration: 'qr',
      },
      {
        text: {
          en: 'Point the camera at the shop\'s QR code.',
          hi: 'कैमरा दुकान के क्यूआर कोड की तरफ़ करें।',
          hinglish: 'Camera ko dukaan ke QR code ki taraf kijiye.',
        },
        illustration: 'camera',
      },
      {
        text: {
          en: 'Check the shop\'s name shown on the screen.',
          hi: 'स्क्रीन पर दिख रहा दुकान का नाम जाँचें।',
          hinglish: 'Screen par dikh raha dukaan ka naam check kijiye.',
        },
        illustration: 'verify-person',
      },
      {
        text: {
          en: 'Type the amount, then enter your UPI PIN to pay.',
          hi: 'रक़म लिखें, फिर भुगतान के लिए यूपीआई पिन डालें।',
          hinglish: 'Amount likhiye, phir payment ke liye UPI PIN daaliye.',
        },
      },
      {
        text: {
          en: 'Remember: scanning a QR code is only for paying, never for receiving money.',
          hi: 'याद रखें: क्यूआर कोड स्कैन करना सिर्फ़ पैसे देने के लिए है, पैसे पाने के लिए कभी नहीं।',
          hinglish: 'Yaad rakhiye: QR code scan karna sirf paise dene ke liye hai, paise paane ke liye kabhi nahi.',
        },
        tip: {
          en: 'If someone sends you a QR code and says "scan to get money", it is a fraud.',
          hi: 'अगर कोई क्यूआर कोड भेजकर कहे "स्कैन करो, पैसे मिलेंगे", तो वह धोखा है।',
          hinglish: 'Agar koi QR code bhej kar kahe "scan karo, paise milenge", to wo fraud hai.',
        },
        illustration: 'warning',
      },
    ],
    practice: {
      en: 'Open your UPI app and find the "Scan QR" button. Close it without paying.',
      hi: 'अपना यूपीआई ऐप खोलें और "स्कैन क्यूआर" बटन ढूँढें। बिना भुगतान किए बंद कर दें।',
      hinglish: 'Apna UPI app kholiye aur "Scan QR" button dhoondhiye. Bina payment kiye band kar dijiye.',
    },
    quiz: [
      {
        question: {
          en: 'Someone says, "Scan this QR code to receive Rs 5,000." What is true?',
          hi: 'कोई कहता है, "यह क्यूआर कोड स्कैन करो, 5,000 रुपये मिलेंगे।" सही बात क्या है?',
          hinglish: 'Koi kehta hai, "Ye QR code scan karo, 5,000 rupaye milenge." Sahi baat kya hai?',
        },
        options: [
          { en: 'It is true, I will get money', hi: 'सही है, पैसे मिलेंगे', hinglish: 'Sahi hai, paise milenge' },
          { en: 'It is a fraud. Scanning is for paying', hi: 'यह धोखा है। स्कैन करना पैसे देने के लिए है', hinglish: 'Ye fraud hai. Scan karna paise dene ke liye hai' },
          { en: 'It is safe if the amount is small', hi: 'रक़म कम हो तो सुरक्षित है', hinglish: 'Amount kam ho to safe hai' },
        ],
        correctIndex: 1,
        explanation: {
          en: 'You scan a QR code only to pay. You never scan or enter a PIN to receive money.',
          hi: 'क्यूआर कोड सिर्फ़ पैसे देने के लिए स्कैन होता है। पैसे पाने के लिए न स्कैन, न पिन।',
          hinglish: 'QR code sirf paise dene ke liye scan hota hai. Paise paane ke liye na scan, na PIN.',
        },
      },
      {
        question: {
          en: 'After scanning a shop\'s QR code, what should you check first?',
          hi: 'दुकान का क्यूआर कोड स्कैन करने के बाद पहले क्या जाँचें?',
          hinglish: 'Dukaan ka QR code scan karne ke baad pehle kya check karein?',
        },
        options: [
          { en: 'The colour of the code', hi: 'कोड का रंग', hinglish: 'Code ka rang' },
          { en: 'The shop name shown on screen', hi: 'स्क्रीन पर दिखा दुकान का नाम', hinglish: 'Screen par dikha dukaan ka naam' },
          { en: 'My phone battery', hi: 'फ़ोन की बैटरी', hinglish: 'Phone ki battery' },
        ],
        correctIndex: 1,
        explanation: {
          en: 'The name on screen tells you who will get the money. Pay only if it matches.',
          hi: 'स्क्रीन पर दिखा नाम बताता है कि पैसे किसे मिलेंगे। नाम मिले तभी भुगतान करें।',
          hinglish: 'Screen par dikha naam batata hai ki paise kise milenge. Naam match ho tabhi payment kijiye.',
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
    },
    intro: {
      en: 'Before you pay, your UPI app shows the name of the person who will get the money. Always check this name.',
      hi: 'भुगतान से पहले यूपीआई ऐप पैसे पाने वाले का नाम दिखाता है। यह नाम हमेशा जाँचें।',
      hinglish: 'Payment se pehle UPI app paise paane wale ka naam dikhata hai. Ye naam hamesha check kijiye.',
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
        },
      },
      {
        text: {
          en: 'Look at the name that appears on the screen.',
          hi: 'स्क्रीन पर आने वाला नाम ध्यान से देखें।',
          hinglish: 'Screen par aane wala naam dhyan se dekhiye.',
        },
        illustration: 'verify-person',
      },
      {
        text: {
          en: 'Match it with the person or shop you want to pay.',
          hi: 'इसे उस व्यक्ति या दुकान से मिलाएँ जिसे पैसे देने हैं।',
          hinglish: 'Ise us insaan ya dukaan se milaiye jise paise dene hain.',
        },
        tip: {
          en: 'If you are not sure, call the person on their known number and ask.',
          hi: 'शक हो तो उस व्यक्ति को उसके जाने-पहचाने नंबर पर फ़ोन करके पूछ लें।',
          hinglish: 'Shak ho to us insaan ko unke jaane-pehchaane number par call karke pooch lijiye.',
        },
        illustration: 'call',
      },
      {
        text: {
          en: 'If the name is different, stop. Do not enter your PIN.',
          hi: 'नाम अलग हो तो रुक जाएँ। पिन न डालें।',
          hinglish: 'Naam alag ho to ruk jaiye. PIN mat daaliye.',
        },
        illustration: 'warning',
      },
      {
        text: {
          en: 'Check the amount once more before entering the PIN.',
          hi: 'पिन डालने से पहले रक़म एक बार फिर जाँचें।',
          hinglish: 'PIN daalne se pehle amount ek baar phir check kijiye.',
        },
      },
    ],
    practice: {
      en: 'Open your UPI app and type the number of a family member in the pay screen. Look at the name shown, then go back without paying.',
      hi: 'यूपीआई ऐप में पेमेंट वाली जगह परिवार के किसी सदस्य का नंबर लिखें। दिखा नाम देखें, फिर बिना भुगतान किए वापस आ जाएँ।',
      hinglish: 'UPI app mein pay wali jagah ghar ke kisi member ka number likhiye. Dikha naam dekhiye, phir bina payment kiye wapas aa jaiye.',
    },
    quiz: [
      {
        question: {
          en: 'You want to pay "Sharma Medical Store", but the screen shows a different name. What should you do?',
          hi: 'आपको "शर्मा मेडिकल स्टोर" को पैसे देने हैं, पर स्क्रीन पर कोई और नाम है। क्या करेंगे?',
          hinglish: 'Aapko "Sharma Medical Store" ko paise dene hain, par screen par koi aur naam hai. Kya karenge?',
        },
        options: [
          { en: 'Pay anyway', hi: 'फिर भी पैसे भेज दूँगा', hinglish: 'Phir bhi paise bhej dunga' },
          { en: 'Stop and ask the shop', hi: 'रुककर दुकान वाले से पूछूँगा', hinglish: 'Ruk kar dukaan wale se poochhunga' },
          { en: 'Pay half the amount', hi: 'आधी रक़म भेज दूँगा', hinglish: 'Aadha amount bhej dunga' },
        ],
        correctIndex: 1,
        explanation: {
          en: 'A different name can mean the wrong person. Stop and confirm before paying.',
          hi: 'अलग नाम का मतलब ग़लत व्यक्ति हो सकता है। भुगतान से पहले पक्का कर लें।',
          hinglish: 'Alag naam ka matlab galat insaan ho sakta hai. Payment se pehle pakka kar lijiye.',
        },
      },
      {
        question: {
          en: 'When should you check the name?',
          hi: 'नाम कब जाँचना चाहिए?',
          hinglish: 'Naam kab check karna chahiye?',
        },
        options: [
          { en: 'Before entering the UPI PIN', hi: 'यूपीआई पिन डालने से पहले', hinglish: 'UPI PIN daalne se pehle' },
          { en: 'After the money is sent', hi: 'पैसे जाने के बाद', hinglish: 'Paise jaane ke baad' },
          { en: 'Next day', hi: 'अगले दिन', hinglish: 'Agle din' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Once you enter the PIN, the money goes. So check the name before that.',
          hi: 'पिन डालते ही पैसे चले जाते हैं। इसलिए नाम उससे पहले जाँचें।',
          hinglish: 'PIN daalte hi paise chale jaate hain. Isliye naam usse pehle check kijiye.',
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
    },
    intro: {
      en: 'After paying, your app shows if the payment was successful, pending or failed. You can see all past payments in the history.',
      hi: 'भुगतान के बाद ऐप बताता है कि पेमेंट सफल, पेंडिंग या फ़ेल हुआ। पुराने सभी पेमेंट हिस्ट्री में दिखते हैं।',
      hinglish: 'Payment ke baad app batata hai ki payment successful, pending ya failed hua. Purane saare payments history mein dikhte hain.',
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
        },
        illustration: 'payment-status',
      },
      {
        text: {
          en: 'A green tick usually means the payment was successful.',
          hi: 'हरा टिक आमतौर पर बताता है कि भुगतान सफल हुआ।',
          hinglish: 'Hara tick aam taur par batata hai ki payment successful hua.',
        },
        tip: {
          en: 'At a shop, ask the shopkeeper to confirm they got the money.',
          hi: 'दुकान पर दुकानदार से पूछ लें कि पैसे मिल गए या नहीं।',
          hinglish: 'Dukaan par dukaandaar se pooch lijiye ki paise mile ya nahi.',
        },
      },
      {
        text: {
          en: 'To see old payments, open "History" or "Transactions" in the app.',
          hi: 'पुराने पेमेंट देखने के लिए ऐप में "हिस्ट्री" या "ट्रांज़ैक्शन" खोलें।',
          hinglish: 'Purane payments dekhne ke liye app mein "History" ya "Transactions" kholiye.',
        },
      },
      {
        text: {
          en: 'If it says "Pending", wait. Do not pay again straight away.',
          hi: 'अगर "पेंडिंग" लिखा है तो रुकें। तुरंत दोबारा पैसे न भेजें।',
          hinglish: 'Agar "Pending" likha hai to rukiye. Turant dobara paise mat bhejiye.',
        },
      },
      {
        text: {
          en: 'If money was cut but the payment failed, it is usually returned automatically.',
          hi: 'अगर पैसे कट गए पर पेमेंट फ़ेल हुआ, तो आमतौर पर पैसे अपने आप वापस आ जाते हैं।',
          hinglish: 'Agar paise kat gaye par payment fail hua, to aam taur par paise apne aap wapas aa jaate hain.',
        },
      },
      {
        text: {
          en: 'If it does not come back, use the help section in the app or contact your bank directly.',
          hi: 'अगर पैसे वापस न आएँ, तो ऐप के हेल्प सेक्शन से या सीधे अपने बैंक से संपर्क करें।',
          hinglish: 'Agar paise wapas na aayein, to app ke help section se ya seedhe apne bank se baat kijiye.',
        },
        tip: {
          en: 'Never search the internet for "customer care numbers". Fake numbers are common.',
          hi: 'इंटरनेट पर "कस्टमर केयर नंबर" न खोजें। वहाँ नकली नंबर बहुत होते हैं।',
          hinglish: 'Internet par "customer care number" mat dhoondhiye. Wahan nakli number bahut hote hain.',
        },
        illustration: 'warning',
      },
    ],
    practice: {
      en: 'Open your UPI app and find where the payment history is. Look at your last payment and its status.',
      hi: 'अपना यूपीआई ऐप खोलें और पेमेंट हिस्ट्री ढूँढें। अपना आख़िरी पेमेंट और उसकी स्थिति देखें।',
      hinglish: 'Apna UPI app kholiye aur payment history dhoondhiye. Apna aakhri payment aur uska status dekhiye.',
    },
    quiz: [
      {
        question: {
          en: 'Money was cut from your account but the payment failed. What usually happens?',
          hi: 'खाते से पैसे कट गए पर पेमेंट फ़ेल हुआ। आमतौर पर क्या होता है?',
          hinglish: 'Account se paise kat gaye par payment fail hua. Aam taur par kya hota hai?',
        },
        options: [
          { en: 'The money is lost forever', hi: 'पैसे हमेशा के लिए चले गए', hinglish: 'Paise hamesha ke liye chale gaye' },
          { en: 'It is usually returned automatically', hi: 'आमतौर पर पैसे अपने आप लौट आते हैं', hinglish: 'Aam taur par paise apne aap laut aate hain' },
          { en: 'I must pay a fee to get it back', hi: 'वापस पाने के लिए फ़ीस देनी होगी', hinglish: 'Wapas paane ke liye fees deni hogi' },
        ],
        correctIndex: 1,
        explanation: {
          en: 'Failed payments are usually reversed automatically. If not, check through the app or your bank.',
          hi: 'फ़ेल पेमेंट के पैसे आमतौर पर अपने आप लौट आते हैं। न आएँ तो ऐप या बैंक से पूछें।',
          hinglish: 'Fail payment ke paise aam taur par apne aap laut aate hain. Na aayein to app ya bank se poochiye.',
        },
      },
      {
        question: {
          en: 'Where should you go for help with a failed payment?',
          hi: 'फ़ेल पेमेंट की मदद के लिए कहाँ जाएँ?',
          hinglish: 'Fail payment ki madad ke liye kahan jaayein?',
        },
        options: [
          { en: 'A number found in an internet search', hi: 'इंटरनेट पर मिला कोई नंबर', hinglish: 'Internet par mila koi number' },
          { en: 'The app\'s help section or my bank branch', hi: 'ऐप का हेल्प सेक्शन या मेरी बैंक शाखा', hinglish: 'App ka help section ya meri bank branch' },
          { en: 'A stranger who calls me', hi: 'कोई अनजान व्यक्ति जो फ़ोन करे', hinglish: 'Koi anjaan insaan jo call kare' },
        ],
        correctIndex: 1,
        explanation: {
          en: 'Use only official channels. Fake helpline numbers online are a common trick.',
          hi: 'सिर्फ़ आधिकारिक रास्ते अपनाएँ। इंटरनेट पर नकली हेल्पलाइन नंबर आम धोखा है।',
          hinglish: 'Sirf official raaste apnaiye. Internet par nakli helpline number ek aam dhokha hai.',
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
    },
    intro: {
      en: 'A payment request (also called a "collect request") is someone asking you to pay them. If you approve it with your PIN, money leaves your account.',
      hi: 'पेमेंट रिक्वेस्ट (कलेक्ट रिक्वेस्ट) का मतलब है कोई आपसे पैसे माँग रहा है। पिन डालकर मंज़ूर करने पर आपके खाते से पैसे जाते हैं।',
      hinglish: 'Payment request (collect request) ka matlab hai koi aapse paise maang raha hai. PIN daal kar approve karne par aapke account se paise jaate hain.',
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
        },
        illustration: 'payment-request',
      },
      {
        text: {
          en: 'Read who is asking and how much.',
          hi: 'पढ़ें कि कौन माँग रहा है और कितने पैसे।',
          hinglish: 'Padhiye ki kaun maang raha hai aur kitne paise.',
        },
      },
      {
        text: {
          en: 'Pay only if you know the person and you really owe them.',
          hi: 'तभी भुगतान करें जब आप उस व्यक्ति को जानते हों और सच में पैसे देने हों।',
          hinglish: 'Tabhi payment kijiye jab aap us insaan ko jaante hon aur sach mein paise dene hon.',
        },
      },
      {
        text: {
          en: '"Pay" or "Approve" sends money. "Decline" stops it.',
          hi: '"पे" या "अप्रूव" दबाने पर पैसे जाते हैं। "डिक्लाइन" दबाने पर रुक जाते हैं।',
          hinglish: '"Pay" ya "Approve" dabane par paise jaate hain. "Decline" dabane par ruk jaate hain.',
        },
        tip: {
          en: 'Entering your PIN on a request means you are paying, not receiving.',
          hi: 'रिक्वेस्ट पर पिन डालने का मतलब है आप पैसे दे रहे हैं, पा नहीं रहे।',
          hinglish: 'Request par PIN daalne ka matlab hai aap paise de rahe hain, paa nahi rahe.',
        },
        illustration: 'warning',
      },
      {
        text: {
          en: 'If you do not recognise it, tap "Decline".',
          hi: 'अगर आप पहचानते नहीं हैं, तो "डिक्लाइन" दबाएँ।',
          hinglish: 'Agar aap pehchaante nahi hain, to "Decline" dabaiye.',
        },
        illustration: 'block',
      },
    ],
    practice: {
      en: 'Open your UPI app and look for a section called "Pending requests" or "Requests". Just see where it is. Do not approve anything.',
      hi: 'यूपीआई ऐप में "पेंडिंग रिक्वेस्ट" या "रिक्वेस्ट" वाला हिस्सा ढूँढें। बस देखें कहाँ है, कुछ भी मंज़ूर न करें।',
      hinglish: 'UPI app mein "Pending requests" ya "Requests" wala hissa dhoondhiye. Bas dekhiye kahan hai, kuch bhi approve mat kijiye.',
    },
    quiz: [
      {
        question: {
          en: 'You approve a payment request with your UPI PIN. What happens?',
          hi: 'आप यूपीआई पिन डालकर पेमेंट रिक्वेस्ट मंज़ूर करते हैं। क्या होगा?',
          hinglish: 'Aap UPI PIN daal kar payment request approve karte hain. Kya hoga?',
        },
        options: [
          { en: 'I receive money', hi: 'मुझे पैसे मिलेंगे', hinglish: 'Mujhe paise milenge' },
          { en: 'Money goes out of my account', hi: 'मेरे खाते से पैसे जाएँगे', hinglish: 'Mere account se paise jaayenge' },
          { en: 'Nothing happens', hi: 'कुछ नहीं होगा', hinglish: 'Kuch nahi hoga' },
        ],
        correctIndex: 1,
        explanation: {
          en: 'Approving a request with your PIN sends money from your account.',
          hi: 'पिन डालकर रिक्वेस्ट मंज़ूर करने से आपके खाते से पैसे जाते हैं।',
          hinglish: 'PIN daal kar request approve karne se aapke account se paise jaate hain.',
        },
      },
      {
        question: {
          en: 'You get a request from an unknown name. What is the safe choice?',
          hi: 'किसी अनजान नाम से रिक्वेस्ट आई है। सुरक्षित क़दम क्या है?',
          hinglish: 'Kisi anjaan naam se request aayi hai. Safe kadam kya hai?',
        },
        options: [
          { en: 'Approve it to see what happens', hi: 'देखने के लिए मंज़ूर कर दूँ', hinglish: 'Dekhne ke liye approve kar doon' },
          { en: 'Decline it', hi: 'डिक्लाइन कर दूँ', hinglish: 'Decline kar doon' },
          { en: 'Call the number in the request', hi: 'रिक्वेस्ट वाले नंबर पर फ़ोन करूँ', hinglish: 'Request wale number par call karoon' },
        ],
        correctIndex: 1,
        explanation: {
          en: 'If you do not know who is asking, decline. Declining is always safe.',
          hi: 'अगर आप माँगने वाले को नहीं जानते, तो डिक्लाइन करें। डिक्लाइन करना हमेशा सुरक्षित है।',
          hinglish: 'Agar aap maangne wale ko nahi jaante, to decline kijiye. Decline karna hamesha safe hai.',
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
    },
    intro: {
      en: 'Fraudsters send payment requests and tell you that you will receive money. Learn the warning signs and what to do.',
      hi: 'धोखेबाज़ पेमेंट रिक्वेस्ट भेजकर कहते हैं कि आपको पैसे मिलेंगे। ख़तरे के निशान और बचाव के तरीक़े जानें।',
      hinglish: 'Fraud karne wale payment request bhej kar kehte hain ki aapko paise milenge. Khatre ke nishaan aur bachav ke tarike jaaniye.',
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
        },
        tip: {
          en: 'This is always a lie. You never need a PIN to receive money.',
          hi: 'यह हमेशा झूठ होता है। पैसे पाने के लिए पिन कभी नहीं लगता।',
          hinglish: 'Ye hamesha jhooth hota hai. Paise paane ke liye PIN kabhi nahi lagta.',
        },
        illustration: 'warning',
      },
      {
        text: {
          en: 'Be careful of requests about prizes, refunds, cashback or selling items online.',
          hi: 'इनाम, रिफ़ंड, कैशबैक या ऑनलाइन सामान बेचने के नाम पर आई रिक्वेस्ट से सावधान रहें।',
          hinglish: 'Inaam, refund, cashback ya online saamaan bechne ke naam par aayi request se savdhaan rahiye.',
        },
      },
      {
        text: {
          en: 'Do not hurry. Fraudsters pressure you to act fast.',
          hi: 'जल्दबाज़ी न करें। धोखेबाज़ जल्दी करने का दबाव डालते हैं।',
          hinglish: 'Jaldbaazi mat kijiye. Fraud karne wale jaldi karne ka dabav daalte hain.',
        },
        illustration: 'fake-call',
      },
      {
        text: {
          en: 'Tap "Decline" on any request you do not fully trust.',
          hi: 'जिस रिक्वेस्ट पर पूरा भरोसा न हो, उस पर "डिक्लाइन" दबाएँ।',
          hinglish: 'Jis request par poora bharosa na ho, us par "Decline" dabaiye.',
        },
        illustration: 'block',
      },
      {
        text: {
          en: 'If you lost money, call 1930 at once or report at cybercrime.gov.in.',
          hi: 'अगर पैसे चले गए हों, तो तुरंत 1930 पर फ़ोन करें या cybercrime.gov.in पर शिकायत करें।',
          hinglish: 'Agar paise chale gaye hon, to turant 1930 par call kijiye ya cybercrime.gov.in par shikayat kijiye.',
        },
        tip: {
          en: 'Report quickly. Fast reporting gives a better chance to stop the money.',
          hi: 'जल्दी शिकायत करें। जल्दी बताने से पैसे रुकने की संभावना बढ़ती है।',
          hinglish: 'Jaldi shikayat kijiye. Jaldi batane se paise rukne ka chance badhta hai.',
        },
        illustration: 'shield',
      },
      {
        text: {
          en: 'Also tell your bank using its official number or branch.',
          hi: 'अपने बैंक को भी उसके आधिकारिक नंबर या शाखा पर जाकर बताएँ।',
          hinglish: 'Apne bank ko bhi unke official number ya branch par jaakar bataiye.',
        },
      },
    ],
    practice: {
      en: 'Save the number 1930 in your phone contacts as "Cyber Fraud Helpline". Then tell a family member what it is for.',
      hi: 'अपने फ़ोन में 1930 नंबर "साइबर फ़्रॉड हेल्पलाइन" नाम से सेव करें। फिर परिवार के किसी सदस्य को बताएँ कि यह किस काम का है।',
      hinglish: 'Apne phone mein 1930 number "Cyber Fraud Helpline" naam se save kijiye. Phir ghar ke kisi member ko bataiye ki ye kis kaam ka hai.',
    },
    quiz: [
      {
        question: {
          en: 'An online buyer says, "I sent a request. Enter your PIN to get my payment." What is this?',
          hi: 'एक ऑनलाइन ख़रीदार कहता है, "मैंने रिक्वेस्ट भेजी है, पैसे पाने के लिए पिन डालो।" यह क्या है?',
          hinglish: 'Ek online kharidaar kehta hai, "Maine request bheji hai, paise paane ke liye PIN daalo." Ye kya hai?',
        },
        options: [
          { en: 'A normal way to get paid', hi: 'पैसे पाने का सामान्य तरीक़ा', hinglish: 'Paise paane ka normal tarika' },
          { en: 'A fraud. My PIN would send money out', hi: 'धोखा। पिन डालने से मेरे पैसे जाएँगे', hinglish: 'Fraud. PIN daalne se mere paise jaayenge' },
          { en: 'Safe if he sounds polite', hi: 'अगर वह अच्छे से बात करे तो सुरक्षित', hinglish: 'Agar wo achhe se baat kare to safe' },
        ],
        correctIndex: 1,
        explanation: {
          en: 'Entering a PIN always sends money. A real buyer never needs your PIN.',
          hi: 'पिन डालने से हमेशा पैसे जाते हैं। सच्चे ख़रीदार को आपका पिन कभी नहीं चाहिए।',
          hinglish: 'PIN daalne se hamesha paise jaate hain. Sacche kharidaar ko aapka PIN kabhi nahi chahiye.',
        },
      },
      {
        question: {
          en: 'You were cheated through UPI. Which number should you call?',
          hi: 'यूपीआई से आपके साथ धोखा हुआ। किस नंबर पर फ़ोन करें?',
          hinglish: 'UPI se aapke saath dhokha hua. Kis number par call karein?',
        },
        options: [
          { en: '1930', hi: '1930', hinglish: '1930' },
          { en: 'The number that called me', hi: 'जिस नंबर से फ़ोन आया था', hinglish: 'Jis number se call aaya tha' },
          { en: 'Any number found online', hi: 'इंटरनेट पर मिला कोई भी नंबर', hinglish: 'Internet par mila koi bhi number' },
        ],
        correctIndex: 0,
        explanation: {
          en: '1930 is the national cyber fraud helpline. You can also report at cybercrime.gov.in.',
          hi: '1930 राष्ट्रीय साइबर फ़्रॉड हेल्पलाइन है। आप cybercrime.gov.in पर भी शिकायत कर सकते हैं।',
          hinglish: '1930 national cyber fraud helpline hai. Aap cybercrime.gov.in par bhi shikayat kar sakte hain.',
        },
      },
    ],
    source: { label: 'National Cyber Crime Reporting Portal', url: 'https://cybercrime.gov.in' },
  },
];
