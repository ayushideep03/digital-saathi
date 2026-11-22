import type { Lesson } from '../../types/content';

/**
 * Module 5: Internet and Cyber Safety.
 * Report suspected cyber fraud: call 1930 or visit https://cybercrime.gov.in
 * Report fraud calls/messages: Sanchar Saathi "Chakshu" https://sancharsaathi.gov.in
 */
export const safetyLessons: Lesson[] = [
  {
    id: 'm5-phishing',
    moduleId: 'safety',
    title: {
      en: 'Understanding phishing',
      hi: 'फ़िशिंग को समझें',
      hinglish: 'Phishing ko samjhiye',
    },
    intro: {
      en: 'Phishing is a fake message that pretends to come from a bank or company. It tries to get your private details.',
      hi: 'फ़िशिंग एक नकली मैसेज होता है जो बैंक या कंपनी के नाम से आता है। इसका मकसद आपकी निजी जानकारी लेना होता है।',
      hinglish: 'Phishing ek nakli message hota hai jo bank ya company ke naam se aata hai. Iska maksad aapki niji jaankari lena hota hai.',
    },
    difficulty: 'beginner',
    durationMin: 5,
    illustration: 'phishing',
    steps: [
      {
        text: {
          en: 'Read every message slowly. Do not rush.',
          hi: 'हर मैसेज को आराम से पढ़ें। जल्दबाज़ी न करें।',
          hinglish: 'Har message ko aaram se padhiye. Jaldbaazi mat kijiye.',
        },
        tip: {
          en: 'Fake messages often say "urgent", "last chance" or "account blocked".',
          hi: 'नकली मैसेज में अक्सर "तुरंत", "आखिरी मौका" या "खाता बंद" जैसे शब्द होते हैं।',
          hinglish: 'Nakli message mein aksar "urgent", "last chance" ya "account block" jaise shabd hote hain.',
        },
        illustration: 'phishing',
      },
      {
        text: {
          en: 'Check who sent the message. Is it a name or number you know?',
          hi: 'देखें कि मैसेज किसने भेजा है। क्या आप उस नाम या नंबर को जानते हैं?',
          hinglish: 'Dekhiye message kisne bheja hai. Kya aap us naam ya number ko jaante hain?',
        },
      },
      {
        text: {
          en: 'Look for spelling mistakes and strange words.',
          hi: 'स्पेलिंग की गलतियाँ और अजीब शब्द ध्यान से देखें।',
          hinglish: 'Spelling ki galtiyan aur ajeeb shabd dhyan se dekhiye.',
        },
      },
      {
        text: {
          en: 'Never reply with your bank details, OTP or PIN.',
          hi: 'किसी भी मैसेज के जवाब में अपनी बैंक जानकारी, ओटीपी या पिन न भेजें।',
          hinglish: 'Kisi bhi message ke jawab mein apni bank details, OTP ya PIN mat bhejiye.',
        },
        illustration: 'otp',
      },
      {
        text: {
          en: 'If you are unsure, call your bank on the number printed on your passbook or card.',
          hi: 'अगर शक हो, तो पासबुक या कार्ड पर छपे नंबर पर अपने बैंक को फ़ोन करें।',
          hinglish: 'Agar shak ho, to passbook ya card par chhape number par apne bank ko call kijiye.',
        },
        illustration: 'call',
      },
      {
        text: {
          en: 'Report the fake message on Sanchar Saathi "Chakshu" at sancharsaathi.gov.in.',
          hi: 'नकली मैसेज की शिकायत संचार साथी "चक्षु" पर करें: sancharsaathi.gov.in',
          hinglish: 'Nakli message ki shikayat Sanchar Saathi "Chakshu" par kijiye: sancharsaathi.gov.in',
        },
        illustration: 'shield',
      },
    ],
    practice: {
      en: 'Open your SMS inbox. Find a message from your bank and check the sender name. If you see a message about a prize or a blocked account, do not open its link. Just delete it.',
      hi: 'अपना SMS इनबॉक्स खोलें। बैंक का कोई मैसेज ढूँढें और भेजने वाले का नाम देखें। अगर इनाम या खाता बंद होने वाला कोई मैसेज दिखे, तो उसका लिंक न खोलें। बस उसे डिलीट कर दें।',
      hinglish: 'Apna SMS inbox kholiye. Bank ka koi message dhoondhiye aur sender ka naam dekhiye. Agar inaam ya account band hone wala koi message dikhe, to uska link mat kholiye. Bas use delete kar dijiye.',
    },
    quiz: [
      {
        question: {
          en: 'A message says your account will be blocked today unless you update details. What is it most likely?',
          hi: 'मैसेज में लिखा है कि जानकारी अपडेट न करने पर आज आपका खाता बंद हो जाएगा। यह सबसे ज़्यादा क्या हो सकता है?',
          hinglish: 'Message mein likha hai ki details update nahi ki to aaj aapka account band ho jayega. Yeh sabse zyada kya ho sakta hai?',
        },
        options: [
          { en: 'A real bank notice', hi: 'बैंक की असली सूचना', hinglish: 'Bank ki asli soochna' },
          { en: 'A phishing message', hi: 'फ़िशिंग मैसेज', hinglish: 'Phishing message' },
          { en: 'A message from a friend', hi: 'किसी दोस्त का मैसेज', hinglish: 'Kisi dost ka message' },
        ],
        correctIndex: 1,
        explanation: {
          en: 'Fear and hurry are common signs of phishing. Check with your bank directly.',
          hi: 'डर और जल्दबाज़ी फ़िशिंग के आम संकेत हैं। सीधे अपने बैंक से पूछें।',
          hinglish: 'Darr aur jaldbaazi phishing ke aam sanket hain. Seedhe apne bank se poochhiye.',
        },
      },
      {
        question: {
          en: 'A message asks for your PIN. What should you do?',
          hi: 'कोई मैसेज आपका पिन माँग रहा है। आपको क्या करना चाहिए?',
          hinglish: 'Koi message aapka PIN maang raha hai. Aapko kya karna chahiye?',
        },
        options: [
          { en: 'Reply with the PIN', hi: 'पिन भेज दें', hinglish: 'PIN bhej dijiye' },
          {
            en: 'Never share it. Call your bank on the official number.',
            hi: 'कभी न बताएँ। बैंक के आधिकारिक नंबर पर फ़ोन करें।',
            hinglish: 'Kabhi mat bataiye. Bank ke official number par call kijiye.',
          },
          { en: 'Forward it to family', hi: 'परिवार को फ़ॉरवर्ड कर दें', hinglish: 'Family ko forward kar dijiye' },
        ],
        correctIndex: 1,
        explanation: {
          en: 'No bank asks for your PIN by message. Your PIN is only for you.',
          hi: 'कोई भी बैंक मैसेज से पिन नहीं माँगता। आपका पिन सिर्फ़ आपके लिए है।',
          hinglish: 'Koi bhi bank message se PIN nahi maangta. Aapka PIN sirf aapke liye hai.',
        },
      },
    ],
    source: { label: 'Sanchar Saathi (Chakshu)', url: 'https://sancharsaathi.gov.in' },
  },
  {
    id: 'm5-suspicious-links',
    moduleId: 'safety',
    title: {
      en: 'Identifying suspicious links',
      hi: 'संदिग्ध लिंक पहचानें',
      hinglish: 'Shaky links ko pehchaniye',
    },
    intro: {
      en: 'A link can open a fake website. Learn to check a link before you tap it.',
      hi: 'एक लिंक नकली वेबसाइट खोल सकता है। टैप करने से पहले लिंक जाँचना सीखें।',
      hinglish: 'Ek link nakli website khol sakta hai. Tap karne se pehle link check karna seekhiye.',
    },
    difficulty: 'beginner',
    durationMin: 6,
    illustration: 'link',
    steps: [
      {
        text: {
          en: 'Never open links from unknown senders.',
          hi: 'अनजान लोगों के भेजे लिंक कभी न खोलें।',
          hinglish: 'Anjaan logon ke bheje link kabhi mat kholiye.',
        },
        illustration: 'warning',
      },
      {
        text: {
          en: 'Long-press the link to see the full address. Do not tap it.',
          hi: 'पूरा पता देखने के लिए लिंक को देर तक दबाकर रखें। उस पर टैप न करें।',
          hinglish: 'Poora address dekhne ke liye link ko der tak dabakar rakhiye. Us par tap mat kijiye.',
        },
        tip: {
          en: 'On many phones, a long press shows the address without opening it.',
          hi: 'कई फ़ोन में देर तक दबाने से लिंक खुले बिना उसका पता दिख जाता है।',
          hinglish: 'Kai phones mein der tak dabane se link khule bina uska address dikh jata hai.',
        },
        illustration: 'link',
      },
      {
        text: {
          en: 'Check the spelling of the website name. An extra letter or a number in place of a letter is a warning sign.',
          hi: 'वेबसाइट के नाम की स्पेलिंग जाँचें। एक अक्षर ज़्यादा होना या अक्षर की जगह अंक होना ख़तरे का संकेत है।',
          hinglish: 'Website ke naam ki spelling check kijiye. Ek letter zyada ho ya letter ki jagah number ho, to yeh khatre ka sanket hai.',
        },
      },
      {
        text: {
          en: 'Be careful with short links. They hide the real address.',
          hi: 'छोटे (शॉर्ट) लिंक से सावधान रहें। ये असली पता छिपा देते हैं।',
          hinglish: 'Short links se saavdhan rahiye. Yeh asli address chhupa dete hain.',
        },
      },
      {
        text: {
          en: 'Do not open a link that asks you to log in or update KYC. Use the official app or visit the branch instead.',
          hi: 'लॉगिन करने या KYC अपडेट करने को कहने वाला लिंक न खोलें। इसके बजाय आधिकारिक ऐप इस्तेमाल करें या ब्रांच जाएँ।',
          hinglish: 'Login karne ya KYC update karne ko kehne wala link mat kholiye. Iske bajaye official app use kijiye ya branch jaiye.',
        },
        illustration: 'official',
      },
      {
        text: {
          en: 'If you opened a link by mistake, do not type anything. Close the page.',
          hi: 'अगर गलती से लिंक खुल जाए, तो कुछ भी टाइप न करें। पेज बंद कर दें।',
          hinglish: 'Agar galti se link khul jaye, to kuch bhi type mat kijiye. Page band kar dijiye.',
        },
      },
    ],
    practice: {
      en: 'Ask a family member to send you a link to a known website, like https://www.india.gov.in. Long-press the link and read the address without opening it.',
      hi: 'परिवार के किसी सदस्य से किसी जानी-पहचानी वेबसाइट का लिंक भेजने को कहें, जैसे https://www.india.gov.in। लिंक को देर तक दबाएँ और बिना खोले उसका पता पढ़ें।',
      hinglish: 'Ghar ke kisi sadasya se kisi jaani-pehchaani website ka link bhejne ko kahiye, jaise https://www.india.gov.in. Link ko der tak dabaiye aur bina khole uska address padhiye.',
    },
    quiz: [
      {
        question: {
          en: 'Which link is most suspicious?',
          hi: 'कौन-सा लिंक सबसे ज़्यादा संदिग्ध है?',
          hinglish: 'Kaunsa link sabse zyada shaky hai?',
        },
        options: [
          {
            en: 'A link your son sent after you asked him',
            hi: 'आपके कहने पर बेटे का भेजा लिंक',
            hinglish: 'Aapke kehne par bete ka bheja link',
          },
          {
            en: 'A short link from an unknown number saying "Update KYC now"',
            hi: 'अनजान नंबर से आया छोटा लिंक, जिसमें लिखा है "अभी KYC अपडेट करें"',
            hinglish: 'Anjaan number se aaya short link, jisme likha hai "Abhi KYC update karein"',
          },
          {
            en: 'https://www.irctc.co.in typed by you',
            hi: 'आपके द्वारा खुद टाइप किया https://www.irctc.co.in',
            hinglish: 'Aapka khud type kiya https://www.irctc.co.in',
          },
        ],
        correctIndex: 1,
        explanation: {
          en: 'Unknown sender, short link and a KYC request are three warning signs together.',
          hi: 'अनजान भेजने वाला, छोटा लिंक और KYC की माँग, ये तीनों ख़तरे के संकेत हैं।',
          hinglish: 'Anjaan sender, short link aur KYC ki maang, yeh teeno khatre ke sanket hain.',
        },
      },
      {
        question: {
          en: 'How can you see the full address of a link without opening it?',
          hi: 'बिना खोले लिंक का पूरा पता कैसे देखें?',
          hinglish: 'Bina khole link ka poora address kaise dekhein?',
        },
        options: [
          { en: 'Tap it quickly', hi: 'जल्दी से टैप करें', hinglish: 'Jaldi se tap kijiye' },
          { en: 'Long-press it', hi: 'देर तक दबाकर रखें', hinglish: 'Der tak dabakar rakhiye' },
          { en: 'Reply to the sender', hi: 'भेजने वाले को जवाब दें', hinglish: 'Sender ko reply kijiye' },
        ],
        correctIndex: 1,
        explanation: {
          en: 'A long press shows the address so you can check it safely.',
          hi: 'देर तक दबाने से पता दिख जाता है और आप उसे सुरक्षित तरीके से जाँच सकते हैं।',
          hinglish: 'Der tak dabane se address dikh jata hai aur aap use safely check kar sakte hain.',
        },
      },
    ],
    skillId: 'spot-links',
  },
  {
    id: 'm5-otp-pin',
    moduleId: 'safety',
    title: {
      en: 'Protecting OTPs and PINs',
      hi: 'ओटीपी और पिन को सुरक्षित रखें',
      hinglish: 'OTP aur PIN ko surakshit rakhiye',
    },
    intro: {
      en: 'Your OTP and PIN are like the keys to your money. Keep them only to yourself.',
      hi: 'आपका ओटीपी और पिन आपके पैसों की चाबी जैसे हैं। इन्हें सिर्फ़ अपने पास रखें।',
      hinglish: 'Aapka OTP aur PIN aapke paison ki chaabi jaise hain. Inhe sirf apne paas rakhiye.',
    },
    difficulty: 'beginner',
    durationMin: 5,
    illustration: 'otp',
    steps: [
      {
        text: {
          en: 'An OTP is a one-time code sent to your phone by SMS.',
          hi: 'ओटीपी एक बार इस्तेमाल होने वाला कोड है जो SMS से आपके फ़ोन पर आता है।',
          hinglish: 'OTP ek baar use hone wala code hai jo SMS se aapke phone par aata hai.',
        },
        illustration: 'otp',
      },
      {
        text: {
          en: 'Read the full OTP message. It tells you what the code is for.',
          hi: 'ओटीपी वाला पूरा मैसेज पढ़ें। उसमें लिखा होता है कि कोड किस काम का है।',
          hinglish: 'OTP wala poora message padhiye. Usme likha hota hai ki code kis kaam ka hai.',
        },
        tip: {
          en: 'If you did not ask for an OTP, do not use it or share it.',
          hi: 'अगर आपने ओटीपी नहीं माँगा था, तो उसे न इस्तेमाल करें, न किसी को बताएँ।',
          hinglish: 'Agar aapne OTP nahi maanga tha, to use na use kijiye, na kisi ko bataiye.',
        },
      },
      {
        text: {
          en: 'Never tell your OTP to anyone, even if they say they are from the bank.',
          hi: 'अपना ओटीपी किसी को न बताएँ, चाहे वह खुद को बैंक वाला ही क्यों न कहे।',
          hinglish: 'Apna OTP kisi ko mat bataiye, chahe woh khud ko bank wala hi kyon na kahe.',
        },
        illustration: 'warning',
      },
      {
        text: {
          en: 'Never share your ATM or UPI PIN. You need a PIN only to send money, not to receive it.',
          hi: 'अपना ATM या UPI पिन कभी न बताएँ। पिन सिर्फ़ पैसे भेजने के लिए चाहिए, पैसे पाने के लिए नहीं।',
          hinglish: 'Apna ATM ya UPI PIN kabhi share mat kijiye. PIN sirf paise bhejne ke liye chahiye, paise paane ke liye nahi.',
        },
        illustration: 'upi',
      },
      {
        text: {
          en: 'Cover the keypad with your hand when you type your PIN.',
          hi: 'पिन डालते समय कीपैड को हाथ से ढक लें।',
          hinglish: 'PIN daalte waqt keypad ko haath se dhak lijiye.',
        },
      },
      {
        text: {
          en: 'If you shared an OTP or PIN by mistake, call your bank at once. Also call 1930.',
          hi: 'अगर गलती से ओटीपी या पिन बता दिया, तो तुरंत बैंक को फ़ोन करें। 1930 पर भी कॉल करें।',
          hinglish: 'Agar galti se OTP ya PIN bata diya, to turant bank ko call kijiye. 1930 par bhi call kijiye.',
        },
        illustration: 'call',
      },
    ],
    practice: {
      en: 'Open an old OTP message on your phone. Find the line that says not to share it. Notice what the code was for.',
      hi: 'अपने फ़ोन में कोई पुराना ओटीपी मैसेज खोलें। वह लाइन ढूँढें जिसमें लिखा है कि इसे किसी से शेयर न करें। देखें कि कोड किस काम का था।',
      hinglish: 'Apne phone mein koi purana OTP message kholiye. Woh line dhoondhiye jisme likha hai ki ise kisi se share na karein. Dekhiye ki code kis kaam ka tha.',
    },
    quiz: [
      {
        question: {
          en: 'A caller says he is from your bank and asks for the OTP you just got. What do you do?',
          hi: 'फ़ोन करने वाला खुद को बैंक का बताकर अभी आया ओटीपी माँगता है। आप क्या करेंगे?',
          hinglish: 'Call karne wala khud ko bank ka batakar abhi aaya OTP maangta hai. Aap kya karenge?',
        },
        options: [
          { en: 'Tell him the OTP', hi: 'ओटीपी बता दें', hinglish: 'OTP bata dein' },
          {
            en: 'Hang up. Never share an OTP.',
            hi: 'फ़ोन काट दें। ओटीपी कभी न बताएँ।',
            hinglish: 'Phone kaat dein. OTP kabhi na bataein.',
          },
          { en: 'Ask him to call later', hi: 'उसे बाद में फ़ोन करने को कहें', hinglish: 'Use baad mein call karne ko kahein' },
        ],
        correctIndex: 1,
        explanation: {
          en: 'A real bank will never ask for your OTP. Anyone who asks is not to be trusted.',
          hi: 'असली बैंक कभी ओटीपी नहीं माँगता। जो माँगे, उस पर भरोसा न करें।',
          hinglish: 'Asli bank kabhi OTP nahi maangta. Jo maange, us par bharosa mat kijiye.',
        },
      },
      {
        question: {
          en: 'Do you need to enter your UPI PIN to receive money?',
          hi: 'क्या पैसे पाने के लिए UPI पिन डालना पड़ता है?',
          hinglish: 'Kya paise paane ke liye UPI PIN daalna padta hai?',
        },
        options: [
          { en: 'Yes, always', hi: 'हाँ, हमेशा', hinglish: 'Haan, hamesha' },
          {
            en: 'No. The PIN is only for sending money.',
            hi: 'नहीं। पिन सिर्फ़ पैसे भेजने के लिए है।',
            hinglish: 'Nahi. PIN sirf paise bhejne ke liye hai.',
          },
          { en: 'Only for big amounts', hi: 'सिर्फ़ बड़ी रकम के लिए', hinglish: 'Sirf badi rakam ke liye' },
        ],
        correctIndex: 1,
        explanation: {
          en: 'Money comes to you without a PIN. If someone asks for your PIN to "send" you money, it is a scam.',
          hi: 'पैसे पाने के लिए पिन की ज़रूरत नहीं होती। अगर कोई पैसे "भेजने" के लिए आपका पिन माँगे, तो यह धोखा है।',
          hinglish: 'Paise paane ke liye PIN ki zaroorat nahi hoti. Agar koi paise "bhejne" ke liye aapka PIN maange, to yeh dhokha hai.',
        },
      },
    ],
    source: { label: 'National Cyber Crime Reporting Portal', url: 'https://cybercrime.gov.in' },
  },
  {
    id: 'm5-fake-calls',
    moduleId: 'safety',
    title: {
      en: 'Recognising fake calls',
      hi: 'नकली कॉल पहचानें',
      hinglish: 'Nakli calls pehchaniye',
    },
    intro: {
      en: 'Some callers pretend to be from a bank or the police. Learn the signs and what to do.',
      hi: 'कुछ लोग बैंक या पुलिस बनकर फ़ोन करते हैं। इनके संकेत और बचाव के तरीके जानें।',
      hinglish: 'Kuch log bank ya police bankar call karte hain. Inke sanket aur bachaav ke tareeke jaaniye.',
    },
    difficulty: 'beginner',
    durationMin: 7,
    illustration: 'fake-call',
    steps: [
      {
        text: {
          en: 'If a caller asks for your OTP, PIN or password, hang up. Banks never ask for these.',
          hi: 'अगर कोई कॉल पर ओटीपी, पिन या पासवर्ड माँगे, तो फ़ोन काट दें। बैंक ये चीज़ें कभी नहीं माँगते।',
          hinglish: 'Agar koi call par OTP, PIN ya password maange, to phone kaat dijiye. Bank yeh cheezein kabhi nahi maangte.',
        },
        illustration: 'fake-call',
      },
      {
        text: {
          en: 'Police do not arrest anyone over a video call. "Digital arrest" is a scam.',
          hi: 'पुलिस वीडियो कॉल पर किसी को गिरफ़्तार नहीं करती। "डिजिटल अरेस्ट" एक धोखा है।',
          hinglish: 'Police video call par kisi ko giraftaar nahi karti. "Digital arrest" ek dhokha hai.',
        },
        tip: {
          en: 'Police and banks also do not ask for your OTP or PIN.',
          hi: 'पुलिस और बैंक भी आपका ओटीपी या पिन नहीं माँगते।',
          hinglish: 'Police aur bank bhi aapka OTP ya PIN nahi maangte.',
        },
        illustration: 'video-call',
      },
      {
        text: {
          en: 'Do not panic if the caller scares you. Talk to a family member first.',
          hi: 'अगर फ़ोन करने वाला डराए, तो घबराएँ नहीं। पहले परिवार के किसी सदस्य से बात करें।',
          hinglish: 'Agar call karne wala darraye, to ghabraiye nahi. Pehle ghar ke kisi sadasya se baat kijiye.',
        },
      },
      {
        text: {
          en: 'Hang up. Call the official number yourself, from your card, passbook or the official website.',
          hi: 'फ़ोन काटें। खुद आधिकारिक नंबर पर कॉल करें, जो आपके कार्ड, पासबुक या आधिकारिक वेबसाइट पर हो।',
          hinglish: 'Phone kaatiye. Khud official number par call kijiye, jo aapke card, passbook ya official website par ho.',
        },
        illustration: 'call',
      },
      {
        text: {
          en: 'If you lost money, call 1930 at once, or report at cybercrime.gov.in.',
          hi: 'अगर पैसे चले गए हैं, तो तुरंत 1930 पर कॉल करें, या cybercrime.gov.in पर शिकायत करें।',
          hinglish: 'Agar paise chale gaye hain, to turant 1930 par call kijiye, ya cybercrime.gov.in par shikayat kijiye.',
        },
        tip: {
          en: 'Report quickly. Early reporting gives the best chance to stop the money.',
          hi: 'जल्दी शिकायत करें। जल्दी बताने से पैसे रुकने की संभावना ज़्यादा होती है।',
          hinglish: 'Jaldi shikayat kijiye. Jaldi batane se paise rukne ki sambhavna zyada hoti hai.',
        },
        illustration: 'shield',
      },
      {
        text: {
          en: 'Report fraud calls and messages on Sanchar Saathi "Chakshu" at sancharsaathi.gov.in.',
          hi: 'धोखाधड़ी वाले कॉल और मैसेज की शिकायत संचार साथी "चक्षु" पर करें: sancharsaathi.gov.in',
          hinglish: 'Fraud calls aur messages ki shikayat Sanchar Saathi "Chakshu" par kijiye: sancharsaathi.gov.in',
        },
        illustration: 'official',
      },
    ],
    practice: {
      en: 'Save 1930 in your contacts as "Cyber Fraud Helpline". Also save your bank\'s customer care number from your passbook or card.',
      hi: '1930 को अपने कॉन्टैक्ट में "साइबर फ्रॉड हेल्पलाइन" नाम से सेव करें। पासबुक या कार्ड से अपने बैंक का कस्टमर केयर नंबर भी सेव करें।',
      hinglish: '1930 ko apne contacts mein "Cyber Fraud Helpline" naam se save kijiye. Passbook ya card se apne bank ka customer care number bhi save kijiye.',
    },
    quiz: [
      {
        question: {
          en: 'A man on a video call says he is police and you are under "digital arrest". What is true?',
          hi: 'वीडियो कॉल पर एक आदमी खुद को पुलिस बताकर कहता है कि आप "डिजिटल अरेस्ट" में हैं। सच क्या है?',
          hinglish: 'Video call par ek aadmi khud ko police batakar kehta hai ki aap "digital arrest" mein hain. Sach kya hai?',
        },
        options: [
          {
            en: 'You must stay on the call and pay',
            hi: 'आपको कॉल पर रहकर पैसे देने होंगे',
            hinglish: 'Aapko call par rehkar paise dene honge',
          },
          {
            en: 'It is a scam. Police do not arrest over video call.',
            hi: 'यह धोखा है। पुलिस वीडियो कॉल पर गिरफ़्तार नहीं करती।',
            hinglish: 'Yeh dhokha hai. Police video call par giraftaar nahi karti.',
          },
          {
            en: 'You must send your Aadhaar photo',
            hi: 'आपको आधार की फ़ोटो भेजनी होगी',
            hinglish: 'Aapko Aadhaar ki photo bhejni hogi',
          },
        ],
        correctIndex: 1,
        explanation: {
          en: 'There is no such thing as "digital arrest". Hang up and call 1930.',
          hi: '"डिजिटल अरेस्ट" जैसी कोई चीज़ नहीं होती। फ़ोन काटें और 1930 पर कॉल करें।',
          hinglish: '"Digital arrest" jaisi koi cheez nahi hoti. Phone kaatiye aur 1930 par call kijiye.',
        },
      },
      {
        question: {
          en: 'Which number do you call to report cyber fraud?',
          hi: 'साइबर धोखाधड़ी की शिकायत के लिए कौन-सा नंबर मिलाएँ?',
          hinglish: 'Cyber fraud ki shikayat ke liye kaunsa number milayein?',
        },
        options: [
          { en: '139', hi: '139', hinglish: '139' },
          { en: '1930', hi: '1930', hinglish: '1930' },
          { en: '108', hi: '108', hinglish: '108' },
        ],
        correctIndex: 1,
        explanation: {
          en: '1930 is the national cyber fraud helpline. You can also report at cybercrime.gov.in.',
          hi: '1930 राष्ट्रीय साइबर फ्रॉड हेल्पलाइन है। आप cybercrime.gov.in पर भी शिकायत कर सकते हैं।',
          hinglish: '1930 national cyber fraud helpline hai. Aap cybercrime.gov.in par bhi shikayat kar sakte hain.',
        },
      },
    ],
    skillId: 'report-fraud',
    source: { label: 'National Cyber Crime Reporting Portal (Helpline 1930)', url: 'https://cybercrime.gov.in' },
  },
  {
    id: 'm5-privacy',
    moduleId: 'safety',
    title: {
      en: 'Understanding online privacy',
      hi: 'ऑनलाइन प्राइवेसी को समझें',
      hinglish: 'Online privacy ko samjhiye',
    },
    intro: {
      en: 'Privacy means keeping your personal details safe. A few simple settings help a lot.',
      hi: 'प्राइवेसी का मतलब है अपनी निजी जानकारी को सुरक्षित रखना। कुछ आसान सेटिंग्स बहुत मदद करती हैं।',
      hinglish: 'Privacy ka matlab hai apni niji jaankari ko surakshit rakhna. Kuch aasan settings bahut madad karti hain.',
    },
    difficulty: 'beginner',
    durationMin: 6,
    illustration: 'privacy',
    steps: [
      {
        text: {
          en: 'Keep a screen lock on your phone. Use a PIN, pattern or fingerprint.',
          hi: 'फ़ोन पर स्क्रीन लॉक लगाकर रखें। पिन, पैटर्न या फ़िंगरप्रिंट इस्तेमाल करें।',
          hinglish: 'Phone par screen lock lagakar rakhiye. PIN, pattern ya fingerprint use kijiye.',
        },
        illustration: 'shield',
      },
      {
        text: {
          en: 'Do not post your phone number, address or Aadhaar photo on social media.',
          hi: 'सोशल मीडिया पर अपना फ़ोन नंबर, पता या आधार की फ़ोटो न डालें।',
          hinglish: 'Social media par apna phone number, address ya Aadhaar ki photo mat daaliye.',
        },
        illustration: 'warning',
      },
      {
        text: {
          en: 'In WhatsApp, go to Settings, then Privacy. Set Profile photo to "My contacts".',
          hi: 'WhatsApp में Settings, फिर Privacy में जाएँ। Profile photo को "My contacts" पर रखें।',
          hinglish: 'WhatsApp mein Settings, phir Privacy mein jaiye. Profile photo ko "My contacts" par rakhiye.',
        },
        illustration: 'privacy',
      },
      {
        text: {
          en: 'Give apps only the permissions they need. A torch app does not need your contacts.',
          hi: 'ऐप को सिर्फ़ ज़रूरी अनुमति दें। टॉर्च ऐप को आपके कॉन्टैक्ट की ज़रूरत नहीं होती।',
          hinglish: 'App ko sirf zaroori permission dijiye. Torch app ko aapke contacts ki zaroorat nahi hoti.',
        },
      },
      {
        text: {
          en: 'Do not install an app just because a stranger asks you to.',
          hi: 'किसी अनजान व्यक्ति के कहने पर कोई ऐप इंस्टॉल न करें।',
          hinglish: 'Kisi anjaan vyakti ke kehne par koi app install mat kijiye.',
        },
        tip: {
          en: 'Some apps let others see or control your screen. Never give that to a stranger.',
          hi: 'कुछ ऐप दूसरों को आपकी स्क्रीन देखने या चलाने देते हैं। यह अनुमति किसी अनजान को कभी न दें।',
          hinglish: 'Kuch apps doosron ko aapki screen dekhne ya chalane dete hain. Yeh permission kisi anjaan ko kabhi mat dijiye.',
        },
        illustration: 'app-store',
      },
      {
        text: {
          en: 'Log out after using a shared phone or computer.',
          hi: 'किसी और के फ़ोन या कंप्यूटर का इस्तेमाल करने के बाद लॉग आउट करें।',
          hinglish: 'Kisi aur ke phone ya computer use karne ke baad log out kijiye.',
        },
      },
    ],
    practice: {
      en: 'Open WhatsApp. Go to Settings, then Privacy. Set Profile photo and About to "My contacts".',
      hi: 'WhatsApp खोलें। Settings, फिर Privacy में जाएँ। Profile photo और About को "My contacts" पर रखें।',
      hinglish: 'WhatsApp kholiye. Settings, phir Privacy mein jaiye. Profile photo aur About ko "My contacts" par rakhiye.',
    },
    quiz: [
      {
        question: {
          en: 'A torch app asks to read your contacts. What should you do?',
          hi: 'एक टॉर्च ऐप आपके कॉन्टैक्ट देखने की अनुमति माँग रहा है। आपको क्या करना चाहिए?',
          hinglish: 'Ek torch app aapke contacts dekhne ki permission maang raha hai. Aapko kya karna chahiye?',
        },
        options: [
          { en: 'Allow it', hi: 'अनुमति दे दें', hinglish: 'Allow kar dijiye' },
          { en: 'Deny it', hi: 'मना कर दें', hinglish: 'Deny kar dijiye' },
          { en: 'Restart the phone', hi: 'फ़ोन रीस्टार्ट करें', hinglish: 'Phone restart kijiye' },
        ],
        correctIndex: 1,
        explanation: {
          en: 'A torch does not need your contacts. Give only the permissions an app really needs.',
          hi: 'टॉर्च को कॉन्टैक्ट की ज़रूरत नहीं होती। ऐप को सिर्फ़ वही अनुमति दें जो सच में ज़रूरी हो।',
          hinglish: 'Torch ko contacts ki zaroorat nahi hoti. App ko sirf wahi permission dijiye jo sach mein zaroori ho.',
        },
      },
      {
        question: {
          en: 'Which is safe to post publicly?',
          hi: 'सबके सामने क्या पोस्ट करना सुरक्षित है?',
          hinglish: 'Sabke saamne kya post karna safe hai?',
        },
        options: [
          { en: 'A photo of your Aadhaar card', hi: 'आधार कार्ड की फ़ोटो', hinglish: 'Aadhaar card ki photo' },
          { en: 'A photo of flowers in your garden', hi: 'बगीचे के फूलों की फ़ोटो', hinglish: 'Bageeche ke phoolon ki photo' },
          { en: 'Your bank passbook', hi: 'बैंक पासबुक', hinglish: 'Bank passbook' },
        ],
        correctIndex: 1,
        explanation: {
          en: 'Flowers share nothing private. ID cards and bank papers should stay private.',
          hi: 'फूलों की फ़ोटो से कोई निजी जानकारी नहीं जाती। पहचान पत्र और बैंक के कागज़ निजी रखें।',
          hinglish: 'Phoolon ki photo se koi niji jaankari nahi jaati. ID card aur bank ke kaagaz private rakhiye.',
        },
      },
    ],
  },
];
