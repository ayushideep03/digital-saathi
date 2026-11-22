import type { SimulatorScenario } from '../types/content';

export const simulatorScenarios: SimulatorScenario[] = [
  {
    id: 'sim-bank-kyc-sms',
    title: {
      en: 'Bank KYC message',
      hi: 'बैंक KYC वाला मैसेज',
      hinglish: 'Bank KYC wala message',
    },
    channel: 'sms',
    sender: 'VK-SMPLBK',
    message: {
      en: 'Dear customer, your Sample Bank account will be BLOCKED today due to pending KYC. Update now: http://samplebank-kyc.example.invalid',
      hi: 'प्रिय ग्राहक, KYC बाकी होने के कारण आपका सैंपल बैंक खाता आज ब्लॉक हो जाएगा। अभी अपडेट करें: http://samplebank-kyc.example.invalid',
      hinglish: 'Priya grahak, KYC baaki hone ke kaaran aapka Sample Bank account aaj BLOCK ho jayega. Abhi update karein: http://samplebank-kyc.example.invalid',
    },
    question: {
      en: 'What should you do?',
      hi: 'आपको क्या करना चाहिए?',
      hinglish: 'Aapko kya karna chahiye?',
    },
    choices: [
      {
        label: {
          en: 'Click the link and update KYC quickly',
          hi: 'लिंक पर क्लिक करके जल्दी KYC अपडेट करें',
          hinglish: 'Link par click karke jaldi KYC update karein',
        },
        safe: false,
        feedback: {
          en: 'Not safe. The link leads to a fake website that can steal your bank details. Banks do not send KYC links like this.',
          hi: 'सुरक्षित नहीं। यह लिंक नकली वेबसाइट पर ले जाता है जो आपकी बैंक जानकारी चुरा सकती है। बैंक ऐसे KYC लिंक नहीं भेजते।',
          hinglish: 'Surakshit nahi. Yeh link nakli website par le jaata hai jo aapki bank jaankari chura sakti hai. Bank aise KYC link nahi bhejte.',
        },
      },
      {
        label: {
          en: 'Ignore the link and call the bank on the number on your passbook',
          hi: 'लिंक छोड़ दें और पासबुक पर लिखे नंबर से बैंक को कॉल करें',
          hinglish: 'Link chhod dein aur passbook par likhe number se bank ko call karein',
        },
        safe: true,
        feedback: {
          en: 'Correct! Checking with the bank through its official number is the safe way. You can also visit your branch.',
          hi: 'सही! बैंक के official नंबर से पूछना ही सुरक्षित तरीका है। आप शाखा भी जा सकते हैं।',
          hinglish: 'Sahi! Bank ke official number se poochhna hi surakshit tareeka hai. Aap branch bhi ja sakte hain.',
        },
      },
      {
        label: {
          en: 'Reply to the SMS with your account number',
          hi: 'SMS के जवाब में अपना खाता नंबर भेजें',
          hinglish: 'SMS ke jawab mein apna account number bhejein',
        },
        safe: false,
        feedback: {
          en: 'Not safe. Replying tells the scammer your number is active, and your details can be misused.',
          hi: 'सुरक्षित नहीं। जवाब देने से ठग को पता चलता है कि आपका नंबर चालू है, और आपकी जानकारी का गलत इस्तेमाल हो सकता है।',
          hinglish: 'Surakshit nahi. Jawab dene se thag ko pata chalta hai ki aapka number chalu hai, aur aapki jaankari ka galat istemaal ho sakta hai.',
        },
      },
    ],
    lesson: {
      en: 'Banks never ask you to update KYC through a link in an SMS. When in doubt, call the number on your passbook or card.',
      hi: 'बैंक कभी SMS के लिंक से KYC अपडेट करने को नहीं कहते। शक हो तो पासबुक या कार्ड पर लिखे नंबर पर कॉल करें।',
      hinglish: 'Bank kabhi SMS ke link se KYC update karne ko nahi kehte. Shak ho to passbook ya card par likhe number par call karein.',
    },
  },
  {
    id: 'sim-lottery-whatsapp',
    title: {
      en: 'You won a prize!',
      hi: 'आपने इनाम जीता!',
      hinglish: 'Aapne inaam jeeta!',
    },
    channel: 'whatsapp',
    sender: 'Lucky Draw Team (+91 98XXXXXX10)',
    message: {
      en: 'Congratulations! Your number has won Rs 25,00,000 in our Lucky Draw. To receive the prize, pay Rs 4,999 processing fee here: http://lucky-prize.example.invalid',
      hi: 'बधाई हो! आपके नंबर ने हमारे लकी ड्रॉ में 25,00,000 रुपये जीते हैं। इनाम पाने के लिए 4,999 रुपये processing fee यहाँ भरें: http://lucky-prize.example.invalid',
      hinglish: 'Badhai ho! Aapke number ne hamare Lucky Draw mein 25,00,000 rupaye jeete hain. Inaam paane ke liye 4,999 rupaye processing fee yahan bharein: http://lucky-prize.example.invalid',
    },
    question: {
      en: 'What should you do?',
      hi: 'आपको क्या करना चाहिए?',
      hinglish: 'Aapko kya karna chahiye?',
    },
    choices: [
      {
        label: {
          en: 'Pay the small fee to get the big prize',
          hi: 'बड़ा इनाम पाने के लिए छोटी फ़ीस भर दें',
          hinglish: 'Bada inaam paane ke liye chhoti fees bhar dein',
        },
        safe: false,
        feedback: {
          en: 'Not safe. There is no prize. Once you pay, they will keep asking for more "fees".',
          hi: 'सुरक्षित नहीं। कोई इनाम नहीं है। एक बार पैसे देने पर वे और "फ़ीस" माँगते रहेंगे।',
          hinglish: 'Surakshit nahi. Koi inaam nahi hai. Ek baar paise dene par woh aur "fees" maangte rahenge.',
        },
      },
      {
        label: {
          en: 'Forward it to family so they can also try',
          hi: 'परिवार को forward करें ताकि वे भी कोशिश करें',
          hinglish: 'Family ko forward karein taaki woh bhi koshish karein',
        },
        safe: false,
        feedback: {
          en: 'Not safe. Forwarding spreads the scam to people you love.',
          hi: 'सुरक्षित नहीं। forward करने से यह ठगी आपके अपनों तक पहुँचती है।',
          hinglish: 'Surakshit nahi. Forward karne se yeh thagi aapke apnon tak pahunchti hai.',
        },
      },
      {
        label: {
          en: 'Do not reply. Block and report the number',
          hi: 'जवाब न दें। नंबर को ब्लॉक और रिपोर्ट करें',
          hinglish: 'Jawab na dein. Number ko block aur report karein',
        },
        safe: true,
        feedback: {
          en: 'Correct! You never entered this draw, so you could not have won. Blocking keeps you safe.',
          hi: 'सही! आपने इस ड्रॉ में हिस्सा ही नहीं लिया, तो जीत भी नहीं सकते। ब्लॉक करने से आप सुरक्षित रहते हैं।',
          hinglish: 'Sahi! Aapne is draw mein hissa hi nahi liya, to jeet bhi nahi sakte. Block karne se aap surakshit rehte hain.',
        },
      },
    ],
    lesson: {
      en: 'If you did not enter, you did not win. A real prize never asks you to pay first.',
      hi: 'अगर आपने हिस्सा नहीं लिया, तो आप जीते नहीं। असली इनाम के लिए पहले पैसे नहीं देने पड़ते।',
      hinglish: 'Agar aapne hissa nahi liya, to aap jeete nahi. Asli inaam ke liye pehle paise nahi dene padte.',
    },
  },
  {
    id: 'sim-job-offer',
    title: {
      en: 'Easy work-from-home job',
      hi: 'घर बैठे आसान नौकरी',
      hinglish: 'Ghar baithe aasaan naukri',
    },
    channel: 'whatsapp',
    sender: 'Priya HR (+91 98XXXXXX10)',
    message: {
      en: 'Hello ji! Part-time job: like YouTube videos and earn Rs 150 per like, up to Rs 3,000 daily. Pay Rs 999 registration fee to start. Join: http://easy-earn.example.invalid',
      hi: 'नमस्ते जी! पार्ट-टाइम काम: YouTube वीडियो लाइक करें और हर लाइक पर 150 रुपये, रोज़ 3,000 रुपये तक कमाएँ। शुरू करने के लिए 999 रुपये registration fee दें। जुड़ें: http://easy-earn.example.invalid',
      hinglish: 'Namaste ji! Part-time kaam: YouTube video like karein aur har like par 150 rupaye, roz 3,000 rupaye tak kamayein. Shuru karne ke liye 999 rupaye registration fee dein. Judein: http://easy-earn.example.invalid',
    },
    question: {
      en: 'What should you do?',
      hi: 'आपको क्या करना चाहिए?',
      hinglish: 'Aapko kya karna chahiye?',
    },
    choices: [
      {
        label: {
          en: 'Pay Rs 999. It will come back quickly',
          hi: '999 रुपये दे दें, जल्दी वापस आ जाएँगे',
          hinglish: '999 rupaye de dein, jaldi wapas aa jayenge',
        },
        safe: false,
        feedback: {
          en: 'Not safe. Real jobs never ask you to pay to join. This money is usually lost, and they ask for more.',
          hi: 'सुरक्षित नहीं। असली नौकरी में जुड़ने के लिए पैसे नहीं लगते। यह पैसा अक्सर डूब जाता है, और वे और माँगते हैं।',
          hinglish: 'Surakshit nahi. Asli naukri mein judne ke liye paise nahi lagte. Yeh paisa aksar doob jaata hai, aur woh aur maangte hain.',
        },
      },
      {
        label: {
          en: 'Do not pay. Ignore and block the sender',
          hi: 'पैसे न दें। अनदेखा करें और भेजने वाले को ब्लॉक करें',
          hinglish: 'Paise na dein. Ignore karein aur bhejne wale ko block karein',
        },
        safe: true,
        feedback: {
          en: 'Correct! Too much money for too little work, plus a fee to start, is a clear sign of a scam.',
          hi: 'सही! बहुत कम काम के बदले बहुत ज़्यादा पैसे, और शुरू करने की फ़ीस, साफ़ ठगी के संकेत हैं।',
          hinglish: 'Sahi! Bahut kam kaam ke badle bahut zyada paise, aur shuru karne ki fees, saaf thagi ke sanket hain.',
        },
      },
      {
        label: {
          en: 'Do a few free tasks first to test it',
          hi: 'पहले कुछ मुफ़्त काम करके देख लें',
          hinglish: 'Pehle kuch free task karke dekh lein',
        },
        safe: false,
        feedback: {
          en: 'Not safe. They may pay a little at first to win your trust, then ask for bigger deposits.',
          hi: 'सुरक्षित नहीं। भरोसा जीतने के लिए वे पहले थोड़े पैसे दे सकते हैं, फिर बड़ी रकम माँगते हैं।',
          hinglish: 'Surakshit nahi. Bharosa jeetne ke liye woh pehle thode paise de sakte hain, phir badi rakam maangte hain.',
        },
      },
    ],
    lesson: {
      en: 'A real employer never asks you to pay to get a job. Easy money offers on WhatsApp are almost always scams.',
      hi: 'असली नौकरी देने वाला कभी पैसे नहीं माँगता। WhatsApp पर आसान कमाई के ऑफ़र लगभग हमेशा ठगी होते हैं।',
      hinglish: 'Asli naukri dene wala kabhi paise nahi maangta. WhatsApp par aasaan kamai ke offer lagbhag hamesha thagi hote hain.',
    },
  },
  {
    id: 'sim-qr-receive-money',
    title: {
      en: 'Scan to receive money',
      hi: 'पैसे पाने के लिए स्कैन करें',
      hinglish: 'Paise paane ke liye scan karein',
    },
    channel: 'qr',
    sender: 'Ramesh, buyer (+91 98XXXXXX10)',
    message: {
      en: 'I want to buy your old fridge for Rs 8,000. I am sending you a QR code. Scan it and enter your UPI PIN to receive the money.',
      hi: 'मैं आपका पुराना फ़्रिज 8,000 रुपये में खरीदना चाहता हूँ। आपको QR code भेज रहा हूँ। उसे स्कैन करके UPI PIN डालिए, पैसे आ जाएँगे।',
      hinglish: 'Main aapka purana fridge 8,000 rupaye mein khareedna chahta hoon. Aapko QR code bhej raha hoon. Use scan karke UPI PIN daaliye, paise aa jayenge.',
    },
    question: {
      en: 'What should you do?',
      hi: 'आपको क्या करना चाहिए?',
      hinglish: 'Aapko kya karna chahiye?',
    },
    choices: [
      {
        label: {
          en: 'Scan the QR code and enter the PIN',
          hi: 'QR code स्कैन करके PIN डाल दें',
          hinglish: 'QR code scan karke PIN daal dein',
        },
        safe: false,
        feedback: {
          en: 'Not safe. Scanning a QR and entering your PIN sends money from your account. You would lose Rs 8,000.',
          hi: 'सुरक्षित नहीं। QR स्कैन करके PIN डालने से आपके खाते से पैसे जाते हैं। आपके 8,000 रुपये चले जाते।',
          hinglish: 'Surakshit nahi. QR scan karke PIN daalne se aapke account se paise jaate hain. Aapke 8,000 rupaye chale jaate.',
        },
      },
      {
        label: {
          en: 'Refuse. Ask the buyer to pay to your UPI ID or number instead',
          hi: 'मना करें। खरीदार से कहें कि आपकी UPI ID या नंबर पर पैसे भेजे',
          hinglish: 'Mana karein. Kharidaar se kahein ki aapki UPI ID ya number par paise bheje',
        },
        safe: true,
        feedback: {
          en: 'Correct! To receive money you do nothing. The money simply arrives. Check your bank app to confirm it came.',
          hi: 'सही! पैसे पाने के लिए आपको कुछ नहीं करना होता, पैसे अपने आप आ जाते हैं। बैंक ऐप में जाँच लें कि पैसे आए या नहीं।',
          hinglish: 'Sahi! Paise paane ke liye aapko kuch nahi karna hota, paise apne aap aa jaate hain. Bank app mein check kar lein ki paise aaye ya nahi.',
        },
      },
      {
        label: {
          en: 'Scan it but enter a wrong PIN to check',
          hi: 'स्कैन करें पर जाँचने के लिए गलत PIN डालें',
          hinglish: 'Scan karein par check karne ke liye galat PIN daalein',
        },
        safe: false,
        feedback: {
          en: 'Not safe. Do not play along with a scam. Too many wrong PINs can also lock your UPI.',
          hi: 'सुरक्षित नहीं। ठगी के साथ खेल न करें। बार-बार गलत PIN से आपका UPI भी लॉक हो सकता है।',
          hinglish: 'Surakshit nahi. Thagi ke saath khel na karein. Baar-baar galat PIN se aapka UPI bhi lock ho sakta hai.',
        },
      },
    ],
    lesson: {
      en: 'Your UPI PIN is only for sending money. You never need to scan a QR code or enter a PIN to receive money.',
      hi: 'UPI PIN सिर्फ़ पैसे भेजने के लिए है। पैसे पाने के लिए कभी QR स्कैन करने या PIN डालने की ज़रूरत नहीं होती।',
      hinglish: 'UPI PIN sirf paise bhejne ke liye hai. Paise paane ke liye kabhi QR scan karne ya PIN daalne ki zaroorat nahi hoti.',
    },
  },
  {
    id: 'sim-fake-customer-care',
    title: {
      en: 'Customer care found online',
      hi: 'इंटरनेट पर मिला कस्टमर केयर',
      hinglish: 'Internet par mila customer care',
    },
    channel: 'call',
    sender: 'Sample Shop Care (+91 98XXXXXX10)',
    message: {
      en: 'You searched online for a refund helpline and called this number. The person says: "Sir, to process your refund, please install the Quick Help screen-sharing app and tell me the code."',
      hi: 'आपने इंटरनेट पर refund हेल्पलाइन खोजकर यह नंबर मिलाया। सामने वाला कहता है: "सर, refund के लिए Quick Help screen-sharing ऐप install कीजिए और कोड बताइए।"',
      hinglish: 'Aapne internet par refund helpline khojkar yeh number milaya. Saamne wala kehta hai: "Sir, refund ke liye Quick Help screen-sharing app install kijiye aur code bataiye."',
    },
    question: {
      en: 'What should you do?',
      hi: 'आपको क्या करना चाहिए?',
      hinglish: 'Aapko kya karna chahiye?',
    },
    choices: [
      {
        label: {
          en: 'Install the app. They are only trying to help',
          hi: 'ऐप install कर लें, वे बस मदद कर रहे हैं',
          hinglish: 'App install kar lein, woh bas madad kar rahe hain',
        },
        safe: false,
        feedback: {
          en: 'Not safe. A screen-sharing app lets the caller see everything on your phone, including your PIN and OTPs.',
          hi: 'सुरक्षित नहीं। screen-sharing ऐप से कॉलर आपके फ़ोन की हर चीज़ देख सकता है, आपका PIN और OTP भी।',
          hinglish: 'Surakshit nahi. Screen-sharing app se caller aapke phone ki har cheez dekh sakta hai, aapka PIN aur OTP bhi.',
        },
      },
      {
        label: {
          en: 'Hang up. Find the helpline in the official app or website',
          hi: 'फ़ोन काटें। हेल्पलाइन नंबर official ऐप या वेबसाइट से लें',
          hinglish: 'Phone kaatein. Helpline number official app ya website se lein',
        },
        safe: true,
        feedback: {
          en: 'Correct! Numbers in search results can be fake. The official app, website or your bill has the real helpline.',
          hi: 'सही! सर्च में मिले नंबर नकली हो सकते हैं। असली हेल्पलाइन official ऐप, वेबसाइट या बिल पर होती है।',
          hinglish: 'Sahi! Search mein mile number nakli ho sakte hain. Asli helpline official app, website ya bill par hoti hai.',
        },
      },
      {
        label: {
          en: 'Do not install, but share your card details for the refund',
          hi: 'ऐप न डालें, पर refund के लिए कार्ड की जानकारी बता दें',
          hinglish: 'App na daalein, par refund ke liye card ki jaankari bata dein',
        },
        safe: false,
        feedback: {
          en: 'Not safe. A refund never needs your card number, PIN or OTP.',
          hi: 'सुरक्षित नहीं। refund के लिए कभी कार्ड नंबर, PIN या OTP नहीं चाहिए।',
          hinglish: 'Surakshit nahi. Refund ke liye kabhi card number, PIN ya OTP nahi chahiye.',
        },
      },
    ],
    lesson: {
      en: 'Take helpline numbers only from the official app, website or bill. Never install an app because a caller asked you to.',
      hi: 'हेल्पलाइन नंबर सिर्फ़ official ऐप, वेबसाइट या बिल से लें। किसी कॉलर के कहने पर कभी ऐप install न करें।',
      hinglish: 'Helpline number sirf official app, website ya bill se lein. Kisi caller ke kehne par kabhi app install na karein.',
    },
  },
  {
    id: 'sim-nephew-in-trouble',
    title: {
      en: 'Nephew needs urgent money',
      hi: 'भतीजे को तुरंत पैसे चाहिए',
      hinglish: 'Bhatije ko turant paise chahiye',
    },
    channel: 'whatsapp',
    sender: 'Unknown (+91 98XXXXXX10)',
    message: {
      en: 'Chacha ji, this is Rohit. My phone broke, this is my new number. I had an accident and need Rs 15,000 for the hospital right now. Please send to this UPI: rohit.help@example. Do not tell anyone, I will explain later.',
      hi: 'चाचा जी, मैं रोहित। मेरा फ़ोन टूट गया, यह मेरा नया नंबर है। मेरा एक्सीडेंट हो गया है, अस्पताल के लिए अभी 15,000 रुपये चाहिए। इस UPI पर भेज दीजिए: rohit.help@example। किसी को मत बताना, बाद में समझाऊँगा।',
      hinglish: 'Chacha ji, main Rohit. Mera phone toot gaya, yeh mera naya number hai. Mera accident ho gaya hai, hospital ke liye abhi 15,000 rupaye chahiye. Is UPI par bhej dijiye: rohit.help@example. Kisi ko mat batana, baad mein samjhaunga.',
    },
    question: {
      en: 'What should you do?',
      hi: 'आपको क्या करना चाहिए?',
      hinglish: 'Aapko kya karna chahiye?',
    },
    choices: [
      {
        label: {
          en: 'Send the money right away. It is an emergency',
          hi: 'तुरंत पैसे भेज दें, इमरजेंसी है',
          hinglish: 'Turant paise bhej dein, emergency hai',
        },
        safe: false,
        feedback: {
          en: 'Not safe. Scammers create panic so you do not stop to check. The real Rohit may be perfectly fine.',
          hi: 'सुरक्षित नहीं। ठग घबराहट पैदा करते हैं ताकि आप जाँच न करें। असली रोहित बिल्कुल ठीक हो सकता है।',
          hinglish: 'Surakshit nahi. Thag ghabrahat paida karte hain taaki aap check na karein. Asli Rohit bilkul theek ho sakta hai.',
        },
      },
      {
        label: {
          en: 'Call Rohit on his old saved number, or call his parents',
          hi: 'रोहित के पुराने सेव नंबर पर या उसके माता-पिता को कॉल करें',
          hinglish: 'Rohit ke purane saved number par ya uske mata-pita ko call karein',
        },
        safe: true,
        feedback: {
          en: 'Correct! Always check through a number you already trust before sending any money.',
          hi: 'सही! पैसे भेजने से पहले हमेशा किसी भरोसेमंद नंबर से पक्का कर लें।',
          hinglish: 'Sahi! Paise bhejne se pehle hamesha kisi bharosemand number se pakka kar lein.',
        },
      },
      {
        label: {
          en: 'Ask him to send a photo to prove it is him',
          hi: 'उससे कहें कि सबूत के लिए फ़ोटो भेजे',
          hinglish: 'Usse kahein ki saboot ke liye photo bheje',
        },
        safe: false,
        feedback: {
          en: 'Not enough. Scammers can easily copy family photos from social media.',
          hi: 'काफ़ी नहीं। ठग सोशल मीडिया से परिवार की फ़ोटो आसानी से ले सकते हैं।',
          hinglish: 'Kaafi nahi. Thag social media se family ki photo aasaani se le sakte hain.',
        },
      },
    ],
    lesson: {
      en: 'A new number plus an urgent money request is a warning sign. Call the person on their old number before you send anything.',
      hi: 'नया नंबर और तुरंत पैसों की माँग खतरे का संकेत है। कुछ भी भेजने से पहले उस व्यक्ति के पुराने नंबर पर कॉल करें।',
      hinglish: 'Naya number aur turant paison ki maang khatre ka sanket hai. Kuch bhi bhejne se pehle us vyakti ke purane number par call karein.',
    },
  },
];
