import type { Lesson } from '../../types/content';

export const governmentLessons: Lesson[] = [
  /* ---------- 1. DigiLocker ---------- */
  {
    id: 'm4-digilocker',
    moduleId: 'government',
    title: {
      en: 'Understanding DigiLocker',
      hi: 'डिजीलॉकर को समझें',
      hinglish: 'DigiLocker ko samjhiye',
    },
    intro: {
      en: 'DigiLocker is a government service to keep digital copies of your documents. Documents issued in DigiLocker are legally valid.',
      hi: 'डिजीलॉकर सरकार की सेवा है जिसमें आप अपने दस्तावेज़ों की डिजिटल कॉपी रख सकते हैं। इसमें जारी दस्तावेज़ क़ानूनी रूप से मान्य हैं।',
      hinglish: 'DigiLocker sarkar ki service hai jismein aap apne documents ki digital copy rakh sakte hain. Ismein issue hue documents legally valid hain.',
    },
    difficulty: 'beginner',
    durationMin: 6,
    illustration: 'gov-locker',
    steps: [
      {
        text: {
          en: 'Get the DigiLocker app from the Play Store, or open digilocker.gov.in.',
          hi: 'प्ले स्टोर से डिजीलॉकर ऐप लें, या digilocker.gov.in खोलें।',
          hinglish: 'Play Store se DigiLocker app lijiye, ya digilocker.gov.in kholiye.',
        },
        tip: {
          en: 'Check that the app is published by the Government of India before installing.',
          hi: 'इंस्टॉल करने से पहले देखें कि ऐप भारत सरकार का ही है।',
          hinglish: 'Install karne se pehle dekhiye ki app Government of India ka hi hai.',
        },
        illustration: 'app-store',
      },
      {
        text: {
          en: 'Sign up with your mobile number. You will get an OTP on your phone.',
          hi: 'अपने मोबाइल नंबर से साइन अप करें। फ़ोन पर ओटीपी आएगा।',
          hinglish: 'Apne mobile number se sign up kijiye. Phone par OTP aayega.',
        },
        tip: {
          en: 'Type the OTP only inside the app yourself. Never tell it to anyone.',
          hi: 'ओटीपी ख़ुद ऐप में ही डालें। किसी को न बताएँ।',
          hinglish: 'OTP khud app mein hi daaliye. Kisi ko mat bataiye.',
        },
        illustration: 'otp',
      },
      {
        text: {
          en: 'Link your Aadhaar when the app asks.',
          hi: 'ऐप माँगे तो अपना आधार जोड़ें।',
          hinglish: 'App maange to apna Aadhaar link kijiye.',
        },
      },
      {
        text: {
          en: 'Open "Issued Documents" to fetch documents like Aadhaar or driving licence.',
          hi: 'आधार या ड्राइविंग लाइसेंस जैसे दस्तावेज़ लाने के लिए "इश्यूड डॉक्यूमेंट्स" खोलें।',
          hinglish: 'Aadhaar ya driving licence jaise documents laane ke liye "Issued Documents" kholiye.',
        },
        illustration: 'document',
      },
      {
        text: {
          en: 'Show the document from the app when an office asks for it.',
          hi: 'किसी दफ़्तर में माँगे जाने पर ऐप से दस्तावेज़ दिखाएँ।',
          hinglish: 'Kisi office mein maange jaane par app se document dikhaiye.',
        },
      },
    ],
    practice: {
      en: 'Open digilocker.gov.in in your phone\'s browser. Check that the address ends in .gov.in. Look around the home page.',
      hi: 'फ़ोन के ब्राउज़र में digilocker.gov.in खोलें। देखें कि पता .gov.in पर ख़त्म होता है। होम पेज देखें।',
      hinglish: 'Phone ke browser mein digilocker.gov.in kholiye. Dekhiye ki address .gov.in par khatam hota hai. Home page dekhiye.',
    },
    quiz: [
      {
        question: {
          en: 'What is DigiLocker used for?',
          hi: 'डिजीलॉकर किस काम आता है?',
          hinglish: 'DigiLocker kis kaam aata hai?',
        },
        options: [
          { en: 'Keeping digital copies of documents', hi: 'दस्तावेज़ों की डिजिटल कॉपी रखने के लिए', hinglish: 'Documents ki digital copy rakhne ke liye' },
          { en: 'Sending money', hi: 'पैसे भेजने के लिए', hinglish: 'Paise bhejne ke liye' },
          { en: 'Watching videos', hi: 'वीडियो देखने के लिए', hinglish: 'Video dekhne ke liye' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'DigiLocker stores your documents, like Aadhaar and driving licence, safely in one place.',
          hi: 'डिजीलॉकर आपके आधार, ड्राइविंग लाइसेंस जैसे दस्तावेज़ एक जगह सुरक्षित रखता है।',
          hinglish: 'DigiLocker aapke Aadhaar, driving licence jaise documents ek jagah safe rakhta hai.',
        },
      },
      {
        question: {
          en: 'Which is the official DigiLocker website?',
          hi: 'डिजीलॉकर की आधिकारिक वेबसाइट कौन सी है?',
          hinglish: 'DigiLocker ki official website kaunsi hai?',
        },
        options: [
          { en: 'digilocker-help.com', hi: 'digilocker-help.com', hinglish: 'digilocker-help.com' },
          { en: 'digilocker.gov.in', hi: 'digilocker.gov.in', hinglish: 'digilocker.gov.in' },
          { en: 'free-digilocker.in', hi: 'free-digilocker.in', hinglish: 'free-digilocker.in' },
        ],
        correctIndex: 1,
        explanation: {
          en: 'The official site ends in .gov.in. Other lookalike names can be fake.',
          hi: 'आधिकारिक साइट .gov.in पर ख़त्म होती है। मिलते-जुलते नाम नकली हो सकते हैं।',
          hinglish: 'Official site .gov.in par khatam hoti hai. Milte-julte naam nakli ho sakte hain.',
        },
      },
    ],
    source: { label: 'DigiLocker (Government of India)', url: 'https://www.digilocker.gov.in' },
  },

  /* ---------- 2. UMANG ---------- */
  {
    id: 'm4-umang',
    moduleId: 'government',
    title: {
      en: 'Understanding UMANG',
      hi: 'उमंग ऐप को समझें',
      hinglish: 'UMANG app ko samjhiye',
    },
    intro: {
      en: 'UMANG is one government app for many central and state services. You can use it instead of many separate apps.',
      hi: 'उमंग एक सरकारी ऐप है जिसमें केंद्र और राज्य की कई सेवाएँ मिलती हैं। अलग-अलग ऐप की जगह आप इसे इस्तेमाल कर सकते हैं।',
      hinglish: 'UMANG ek sarkari app hai jismein centre aur state ki kai services milti hain. Alag-alag apps ki jagah aap ise use kar sakte hain.',
    },
    difficulty: 'beginner',
    durationMin: 5,
    illustration: 'gov-app',
    steps: [
      {
        text: {
          en: 'Get the UMANG app from the Play Store, or open web.umang.gov.in.',
          hi: 'प्ले स्टोर से उमंग ऐप लें, या web.umang.gov.in खोलें।',
          hinglish: 'Play Store se UMANG app lijiye, ya web.umang.gov.in kholiye.',
        },
        illustration: 'app-store',
      },
      {
        text: {
          en: 'Register with your mobile number and the OTP you receive.',
          hi: 'अपने मोबाइल नंबर और आए हुए ओटीपी से रजिस्टर करें।',
          hinglish: 'Apne mobile number aur aaye hue OTP se register kijiye.',
        },
        illustration: 'otp',
      },
      {
        text: {
          en: 'Use the search bar to find a service by its name.',
          hi: 'सेवा का नाम लिखकर सर्च बार में खोजें।',
          hinglish: 'Service ka naam likh kar search bar mein dhoondhiye.',
        },
        illustration: 'search',
      },
      {
        text: {
          en: 'Open the service and read the instructions on screen.',
          hi: 'सेवा खोलें और स्क्रीन पर लिखी जानकारी पढ़ें।',
          hinglish: 'Service kholiye aur screen par likhi jaankari padhiye.',
        },
        tip: {
          en: 'Services can change over time. If you cannot find one, ask at the related office.',
          hi: 'सेवाएँ समय के साथ बदल सकती हैं। कोई सेवा न मिले तो संबंधित दफ़्तर में पूछें।',
          hinglish: 'Services time ke saath badal sakti hain. Koi service na mile to us office mein poochiye.',
        },
      },
    ],
    practice: {
      en: 'Open web.umang.gov.in in your browser and use the search to look for "pension". Just read the results.',
      hi: 'ब्राउज़र में web.umang.gov.in खोलें और सर्च में "पेंशन" लिखें। बस नतीजे पढ़ें।',
      hinglish: 'Browser mein web.umang.gov.in kholiye aur search mein "pension" likhiye. Bas results padhiye.',
    },
    quiz: [
      {
        question: {
          en: 'What is special about UMANG?',
          hi: 'उमंग की ख़ास बात क्या है?',
          hinglish: 'UMANG ki khaas baat kya hai?',
        },
        options: [
          { en: 'Many government services in one app', hi: 'एक ऐप में कई सरकारी सेवाएँ', hinglish: 'Ek app mein kai sarkari services' },
          { en: 'It is a game', hi: 'यह एक गेम है', hinglish: 'Ye ek game hai' },
          { en: 'It is only for shopping', hi: 'यह सिर्फ़ ख़रीदारी के लिए है', hinglish: 'Ye sirf shopping ke liye hai' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'UMANG brings many central and state government services into a single app.',
          hi: 'उमंग केंद्र और राज्य की कई सरकारी सेवाओं को एक ही ऐप में लाता है।',
          hinglish: 'UMANG centre aur state ki kai sarkari services ko ek hi app mein laata hai.',
        },
      },
      {
        question: {
          en: 'Which web address is the official UMANG site?',
          hi: 'उमंग की आधिकारिक वेबसाइट कौन सी है?',
          hinglish: 'UMANG ki official website kaunsi hai?',
        },
        options: [
          { en: 'umang-services.com', hi: 'umang-services.com', hinglish: 'umang-services.com' },
          { en: 'umangapp.online', hi: 'umangapp.online', hinglish: 'umangapp.online' },
          { en: 'web.umang.gov.in', hi: 'web.umang.gov.in', hinglish: 'web.umang.gov.in' },
        ],
        correctIndex: 2,
        explanation: {
          en: 'Official government sites end in .gov.in. The others are not official.',
          hi: 'सरकारी साइटें .gov.in पर ख़त्म होती हैं। बाक़ी आधिकारिक नहीं हैं।',
          hinglish: 'Sarkari sites .gov.in par khatam hoti hain. Baaki official nahi hain.',
        },
      },
    ],
    source: { label: 'UMANG (Government of India)', url: 'https://web.umang.gov.in' },
  },

  /* ---------- 3. Finding official websites ---------- */
  {
    id: 'm4-official-websites',
    moduleId: 'government',
    title: {
      en: 'Finding official government websites',
      hi: 'आधिकारिक सरकारी वेबसाइट पहचानें',
      hinglish: 'Official sarkari website pehchaniye',
    },
    intro: {
      en: 'Many fake websites look like government sites. Learn simple checks to find the real one.',
      hi: 'कई नकली वेबसाइटें सरकारी साइट जैसी दिखती हैं। असली साइट पहचानने के आसान तरीक़े सीखें।',
      hinglish: 'Kai nakli websites sarkari site jaisi dikhti hain. Asli site pehchaanne ke aasaan tarike seekhiye.',
    },
    difficulty: 'intermediate',
    durationMin: 6,
    illustration: 'gov-web',
    skillId: 'official-website',
    steps: [
      {
        text: {
          en: 'Look at the web address at the top of the browser.',
          hi: 'ब्राउज़र में सबसे ऊपर लिखा वेब पता देखें।',
          hinglish: 'Browser mein sabse upar likha web address dekhiye.',
        },
        illustration: 'gov-web',
      },
      {
        text: {
          en: 'Official sites usually end in .gov.in or .nic.in.',
          hi: 'आधिकारिक साइटें आमतौर पर .gov.in या .nic.in पर ख़त्म होती हैं।',
          hinglish: 'Official sites aam taur par .gov.in ya .nic.in par khatam hoti hain.',
        },
        illustration: 'official',
      },
      {
        text: {
          en: 'Watch for lookalike names, like extra words or .com at the end.',
          hi: 'मिलते-जुलते नामों से सावधान रहें, जैसे बीच में अतिरिक्त शब्द या आख़िर में .com।',
          hinglish: 'Milte-julte naamon se savdhaan rahiye, jaise extra words ya end mein .com.',
        },
        illustration: 'warning',
      },
      {
        text: {
          en: 'In search results, skip links marked "Ad" or "Sponsored".',
          hi: 'सर्च नतीजों में "Ad" या "Sponsored" लिखे लिंक छोड़ दें।',
          hinglish: 'Search results mein "Ad" ya "Sponsored" likhe links chhod dijiye.',
        },
        illustration: 'search',
      },
      {
        text: {
          en: 'For a safe start, open india.gov.in and use its links.',
          hi: 'सुरक्षित शुरुआत के लिए india.gov.in खोलें और वहीं के लिंक इस्तेमाल करें।',
          hinglish: 'Safe shuruaat ke liye india.gov.in kholiye aur wahin ke links use kijiye.',
        },
        tip: {
          en: 'Do not open government links sent by strangers on SMS or WhatsApp.',
          hi: 'अनजान लोगों के एसएमएस या व्हाट्सऐप पर भेजे सरकारी लिंक न खोलें।',
          hinglish: 'Anjaan logon ke SMS ya WhatsApp par bheje sarkari links mat kholiye.',
        },
        illustration: 'link',
      },
    ],
    practice: {
      en: 'Open www.india.gov.in in your browser. Read the web address at the top and find where it says .gov.in.',
      hi: 'ब्राउज़र में www.india.gov.in खोलें। ऊपर लिखा पता पढ़ें और देखें कि .gov.in कहाँ लिखा है।',
      hinglish: 'Browser mein www.india.gov.in kholiye. Upar likha address padhiye aur dekhiye ki .gov.in kahan likha hai.',
    },
    quiz: [
      {
        question: {
          en: 'Which address is most likely an official government site?',
          hi: 'कौन सा पता सबसे ज़्यादा आधिकारिक सरकारी साइट का लगता है?',
          hinglish: 'Kaunsa address sabse zyada official sarkari site ka lagta hai?',
        },
        options: [
          { en: 'pension-help-india.com', hi: 'pension-help-india.com', hinglish: 'pension-help-india.com' },
          { en: 'www.india.gov.in', hi: 'www.india.gov.in', hinglish: 'www.india.gov.in' },
          { en: 'govt-services.online', hi: 'govt-services.online', hinglish: 'govt-services.online' },
        ],
        correctIndex: 1,
        explanation: {
          en: 'Government sites end in .gov.in or .nic.in. Names with .com or .online are not official.',
          hi: 'सरकारी साइटें .gov.in या .nic.in पर ख़त्म होती हैं। .com या .online वाले आधिकारिक नहीं हैं।',
          hinglish: 'Sarkari sites .gov.in ya .nic.in par khatam hoti hain. .com ya .online wale official nahi hain.',
        },
      },
      {
        question: {
          en: 'The first search result says "Sponsored". What should you do?',
          hi: 'सर्च में पहले नतीजे पर "Sponsored" लिखा है। क्या करें?',
          hinglish: 'Search mein pehle result par "Sponsored" likha hai. Kya karein?',
        },
        options: [
          { en: 'Click it, it is the first one', hi: 'पहला है, इसलिए खोल लूँ', hinglish: 'Pehla hai, isliye khol loon' },
          { en: 'Skip it and look for a .gov.in link', hi: 'छोड़कर .gov.in वाला लिंक ढूँढूँ', hinglish: 'Chhod kar .gov.in wala link dhoondhoon' },
          { en: 'Share it with friends', hi: 'दोस्तों को भेज दूँ', hinglish: 'Doston ko bhej doon' },
        ],
        correctIndex: 1,
        explanation: {
          en: 'Ads can lead to fake sites. Look for the .gov.in or .nic.in address instead.',
          hi: 'विज्ञापन नकली साइट पर ले जा सकते हैं। इसकी जगह .gov.in या .nic.in वाला पता ढूँढें।',
          hinglish: 'Ads nakli site par le ja sakte hain. Iski jagah .gov.in ya .nic.in wala address dhoondhiye.',
        },
      },
    ],
    source: { label: 'National Portal of India', url: 'https://www.india.gov.in' },
  },

  /* ---------- 4. Online forms ---------- */
  {
    id: 'm4-online-forms',
    moduleId: 'government',
    title: {
      en: 'Understanding online forms',
      hi: 'ऑनलाइन फ़ॉर्म को समझें',
      hinglish: 'Online form ko samjhiye',
    },
    intro: {
      en: 'Many government services ask you to fill a form online. Going slowly and carefully helps you avoid mistakes.',
      hi: 'कई सरकारी सेवाओं के लिए ऑनलाइन फ़ॉर्म भरना होता है। धीरे और ध्यान से भरने से ग़लतियाँ नहीं होतीं।',
      hinglish: 'Kai sarkari services ke liye online form bharna hota hai. Dheere aur dhyan se bharne se galtiyan nahi hoti.',
    },
    difficulty: 'intermediate',
    durationMin: 7,
    illustration: 'form',
    steps: [
      {
        text: {
          en: 'Open the form only on the official .gov.in website.',
          hi: 'फ़ॉर्म सिर्फ़ आधिकारिक .gov.in वेबसाइट पर ही खोलें।',
          hinglish: 'Form sirf official .gov.in website par hi kholiye.',
        },
        illustration: 'official',
      },
      {
        text: {
          en: 'Keep your documents ready, like Aadhaar and bank passbook.',
          hi: 'अपने दस्तावेज़ तैयार रखें, जैसे आधार और बैंक पासबुक।',
          hinglish: 'Apne documents taiyaar rakhiye, jaise Aadhaar aur bank passbook.',
        },
        illustration: 'document',
      },
      {
        text: {
          en: 'Read each question carefully before you type.',
          hi: 'लिखने से पहले हर सवाल ध्यान से पढ़ें।',
          hinglish: 'Likhne se pehle har sawaal dhyan se padhiye.',
        },
        illustration: 'form',
      },
      {
        text: {
          en: 'Check all details once more, then press Submit.',
          hi: 'सारी जानकारी एक बार फिर जाँचें, फिर सबमिट दबाएँ।',
          hinglish: 'Saari jaankari ek baar phir check kijiye, phir Submit dabaiye.',
        },
      },
      {
        text: {
          en: 'Write down or take a screenshot of the acknowledgement number.',
          hi: 'एक्नॉलेजमेंट नंबर लिख लें या उसका स्क्रीनशॉट ले लें।',
          hinglish: 'Acknowledgement number likh lijiye ya uska screenshot le lijiye.',
        },
        tip: {
          en: 'You will need this number to check the status of your application.',
          hi: 'आवेदन की स्थिति जाँचने के लिए यह नंबर काम आएगा।',
          hinglish: 'Application ka status check karne ke liye ye number kaam aayega.',
        },
      },
      {
        text: {
          en: 'Never pay agents who promise to make it faster.',
          hi: 'काम जल्दी करवाने का वादा करने वाले एजेंट को कभी पैसे न दें।',
          hinglish: 'Kaam jaldi karwane ka waada karne wale agent ko kabhi paise mat dijiye.',
        },
        tip: {
          en: 'Pay any official fee only on the official website or at the office.',
          hi: 'कोई भी सरकारी फ़ीस सिर्फ़ आधिकारिक वेबसाइट या दफ़्तर में ही भरें।',
          hinglish: 'Koi bhi sarkari fees sirf official website ya office mein hi bhariye.',
        },
        illustration: 'warning',
      },
    ],
    practice: {
      en: 'Make a small list of the documents you keep for government work, like Aadhaar and pension papers. Keep it in one safe place.',
      hi: 'सरकारी काम के लिए रखे दस्तावेज़ों की छोटी सूची बनाएँ, जैसे आधार और पेंशन के काग़ज़। इन्हें एक सुरक्षित जगह रखें।',
      hinglish: 'Sarkari kaam ke liye rakhe documents ki chhoti list banaiye, jaise Aadhaar aur pension ke kaagaz. Inhein ek safe jagah rakhiye.',
    },
    quiz: [
      {
        question: {
          en: 'After you submit a form, what should you save?',
          hi: 'फ़ॉर्म सबमिट करने के बाद क्या सँभालकर रखें?',
          hinglish: 'Form submit karne ke baad kya sambhaal kar rakhein?',
        },
        options: [
          { en: 'The acknowledgement number', hi: 'एक्नॉलेजमेंट नंबर', hinglish: 'Acknowledgement number' },
          { en: 'Nothing', hi: 'कुछ नहीं', hinglish: 'Kuch nahi' },
          { en: 'The website colour', hi: 'वेबसाइट का रंग', hinglish: 'Website ka rang' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'The acknowledgement number helps you track your application later.',
          hi: 'एक्नॉलेजमेंट नंबर से आप बाद में अपने आवेदन की जानकारी ले सकते हैं।',
          hinglish: 'Acknowledgement number se aap baad mein apni application track kar sakte hain.',
        },
      },
      {
        question: {
          en: 'Someone offers to get your work done faster for extra money. What should you do?',
          hi: 'कोई अतिरिक्त पैसे लेकर आपका काम जल्दी करवाने की बात करता है। क्या करें?',
          hinglish: 'Koi extra paise lekar aapka kaam jaldi karwane ki baat karta hai. Kya karein?',
        },
        options: [
          { en: 'Pay him', hi: 'उसे पैसे दे दूँ', hinglish: 'Use paise de doon' },
          { en: 'Refuse and use only the official process', hi: 'मना करूँ और सिर्फ़ आधिकारिक तरीक़ा अपनाऊँ', hinglish: 'Mana karoon aur sirf official tarika apnaoon' },
          { en: 'Give him my documents', hi: 'उसे अपने दस्तावेज़ दे दूँ', hinglish: 'Use apne documents de doon' },
        ],
        correctIndex: 1,
        explanation: {
          en: 'Such agents are often frauds. Follow only the official website or office.',
          hi: 'ऐसे एजेंट अक्सर धोखेबाज़ होते हैं। सिर्फ़ आधिकारिक वेबसाइट या दफ़्तर का रास्ता अपनाएँ।',
          hinglish: 'Aise agent aksar fraud hote hain. Sirf official website ya office ka raasta apnaiye.',
        },
      },
    ],
    source: { label: 'National Portal of India – Services', url: 'https://www.india.gov.in' },
  },

  /* ---------- 5. Pension and welfare information ---------- */
  {
    id: 'm4-pension-welfare',
    moduleId: 'government',
    title: {
      en: 'Finding official pension and welfare information',
      hi: 'पेंशन और कल्याण योजनाओं की सही जानकारी पाएँ',
      hinglish: 'Pension aur welfare yojanaon ki sahi jaankari paiye',
    },
    intro: {
      en: 'Pensioners can give a digital life certificate through Jeevan Pramaan. Get scheme information only from official sources.',
      hi: 'पेंशनभोगी जीवन प्रमाण के ज़रिए डिजिटल जीवन प्रमाण पत्र दे सकते हैं। योजनाओं की जानकारी सिर्फ़ आधिकारिक जगहों से लें।',
      hinglish: 'Pensioners Jeevan Pramaan ke zariye digital life certificate de sakte hain. Yojanaon ki jaankari sirf official jagah se lijiye.',
    },
    difficulty: 'intermediate',
    durationMin: 7,
    illustration: 'pension',
    steps: [
      {
        text: {
          en: 'Open jeevanpramaan.gov.in to learn about the digital life certificate.',
          hi: 'डिजिटल जीवन प्रमाण पत्र के बारे में जानने के लिए jeevanpramaan.gov.in खोलें।',
          hinglish: 'Digital life certificate ke baare mein jaanne ke liye jeevanpramaan.gov.in kholiye.',
        },
        illustration: 'pension',
      },
      {
        text: {
          en: 'Read the steps on the site about how to give your life certificate.',
          hi: 'साइट पर जीवन प्रमाण पत्र देने का तरीक़ा पढ़ें।',
          hinglish: 'Site par life certificate dene ka tarika padhiye.',
        },
      },
      {
        text: {
          en: 'Ask your pension-paying bank or office about your dates and rules.',
          hi: 'अपनी तारीख़ों और नियमों के बारे में पेंशन देने वाले बैंक या दफ़्तर से पूछें।',
          hinglish: 'Apni dates aur rules ke baare mein pension dene wale bank ya office se poochiye.',
        },
        tip: {
          en: 'Rules can differ for each pension, so confirm with your own bank or office.',
          hi: 'हर पेंशन के नियम अलग हो सकते हैं, इसलिए अपने बैंक या दफ़्तर से पक्का करें।',
          hinglish: 'Har pension ke rules alag ho sakte hain, isliye apne bank ya office se pakka kijiye.',
        },
      },
      {
        text: {
          en: 'For other welfare schemes, start from www.india.gov.in.',
          hi: 'दूसरी कल्याण योजनाओं के लिए www.india.gov.in से शुरुआत करें।',
          hinglish: 'Dusri welfare yojanaon ke liye www.india.gov.in se shuruaat kijiye.',
        },
        illustration: 'official',
      },
      {
        text: {
          en: 'Ignore calls or messages saying your pension will stop unless you share an OTP or pay.',
          hi: 'ऐसे फ़ोन या मैसेज को अनदेखा करें जो कहें कि ओटीपी या पैसे न देने पर पेंशन बंद हो जाएगी।',
          hinglish: 'Aise call ya message ko ignore kijiye jo kahein ki OTP ya paise na dene par pension band ho jaayegi.',
        },
        tip: {
          en: 'If you are cheated, call 1930 or report at cybercrime.gov.in.',
          hi: 'धोखा हो जाए तो 1930 पर फ़ोन करें या cybercrime.gov.in पर शिकायत करें।',
          hinglish: 'Dhokha ho jaaye to 1930 par call kijiye ya cybercrime.gov.in par shikayat kijiye.',
        },
        illustration: 'fake-call',
      },
    ],
    practice: {
      en: 'Open jeevanpramaan.gov.in in your browser and read the home page. Then write down your pension bank branch\'s phone number from your passbook.',
      hi: 'ब्राउज़र में jeevanpramaan.gov.in खोलें और होम पेज पढ़ें। फिर पासबुक से अपनी पेंशन वाली बैंक शाखा का फ़ोन नंबर लिख लें।',
      hinglish: 'Browser mein jeevanpramaan.gov.in kholiye aur home page padhiye. Phir passbook se apni pension wali bank branch ka phone number likh lijiye.',
    },
    quiz: [
      {
        question: {
          en: 'What is Jeevan Pramaan used for?',
          hi: 'जीवन प्रमाण किस काम आता है?',
          hinglish: 'Jeevan Pramaan kis kaam aata hai?',
        },
        options: [
          { en: 'Booking train tickets', hi: 'ट्रेन टिकट बुक करना', hinglish: 'Train ticket book karna' },
          { en: 'Digital life certificate for pensioners', hi: 'पेंशनभोगियों का डिजिटल जीवन प्रमाण पत्र', hinglish: 'Pensioners ka digital life certificate' },
          { en: 'Paying electricity bills', hi: 'बिजली का बिल भरना', hinglish: 'Bijli ka bill bharna' },
        ],
        correctIndex: 1,
        explanation: {
          en: 'Jeevan Pramaan is the official service for a digital life certificate for pensioners.',
          hi: 'जीवन प्रमाण पेंशनभोगियों के डिजिटल जीवन प्रमाण पत्र की आधिकारिक सेवा है।',
          hinglish: 'Jeevan Pramaan pensioners ke digital life certificate ki official service hai.',
        },
      },
      {
        question: {
          en: 'A caller says your pension will stop unless you share an OTP. What should you do?',
          hi: 'कोई फ़ोन पर कहता है कि ओटीपी न बताने पर पेंशन बंद हो जाएगी। क्या करें?',
          hinglish: 'Koi call par kehta hai ki OTP na batane par pension band ho jaayegi. Kya karein?',
        },
        options: [
          { en: 'Share the OTP quickly', hi: 'जल्दी से ओटीपी बता दूँ', hinglish: 'Jaldi se OTP bata doon' },
          { en: 'Cut the call and check with my bank directly', hi: 'फ़ोन काटकर सीधे अपने बैंक से पूछूँ', hinglish: 'Call kaat kar seedhe apne bank se poochhoon' },
          { en: 'Call back the same number', hi: 'उसी नंबर पर वापस फ़ोन करूँ', hinglish: 'Usi number par wapas call karoon' },
        ],
        correctIndex: 1,
        explanation: {
          en: 'Never share an OTP. Confirm any pension issue with your own bank or pension office.',
          hi: 'ओटीपी कभी न बताएँ। पेंशन की कोई भी बात अपने बैंक या पेंशन दफ़्तर से पक्की करें।',
          hinglish: 'OTP kabhi mat bataiye. Pension ki koi bhi baat apne bank ya pension office se pakki kijiye.',
        },
      },
    ],
    source: { label: 'Jeevan Pramaan (Government of India)', url: 'https://jeevanpramaan.gov.in' },
  },
];
