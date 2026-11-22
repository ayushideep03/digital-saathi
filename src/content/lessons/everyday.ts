import type { Lesson } from '../../types/content';

/** Module 6: Everyday Digital Skills. */
export const everydayLessons: Lesson[] = [
  {
    id: 'm6-google-maps',
    moduleId: 'everyday',
    title: {
      en: 'Using Google Maps',
      hi: 'गूगल मैप्स का इस्तेमाल',
      hinglish: 'Google Maps chalana seekhiye',
    },
    intro: {
      en: 'Google Maps shows you the way to any place. It can even speak the directions.',
      hi: 'गूगल मैप्स किसी भी जगह का रास्ता दिखाता है। यह बोलकर रास्ता भी बता सकता है।',
      hinglish: 'Google Maps kisi bhi jagah ka raasta dikhata hai. Yeh bolkar raasta bhi bata sakta hai.',
    },
    difficulty: 'beginner',
    durationMin: 6,
    illustration: 'map',
    steps: [
      {
        text: {
          en: 'Open the Google Maps app.',
          hi: 'गूगल मैप्स ऐप खोलें।',
          hinglish: 'Google Maps app kholiye.',
        },
        tip: {
          en: 'Turn on Location so Maps knows where you are.',
          hi: 'लोकेशन चालू करें ताकि मैप्स को पता चले कि आप कहाँ हैं।',
          hinglish: 'Location on kijiye taaki Maps ko pata chale ki aap kahan hain.',
        },
        illustration: 'map',
      },
      {
        text: {
          en: 'Tap the search bar at the top.',
          hi: 'ऊपर वाले सर्च बार पर टैप करें।',
          hinglish: 'Upar wale search bar par tap kijiye.',
        },
        illustration: 'search',
      },
      {
        text: {
          en: 'Type the place name, like "Roorkee Railway Station".',
          hi: 'जगह का नाम लिखें, जैसे "Roorkee Railway Station"।',
          hinglish: 'Jagah ka naam likhiye, jaise "Roorkee Railway Station".',
        },
      },
      {
        text: {
          en: 'Tap "Directions".',
          hi: '"Directions" पर टैप करें।',
          hinglish: '"Directions" par tap kijiye.',
        },
      },
      {
        text: {
          en: 'Choose how you will travel: car, two-wheeler, bus or walking.',
          hi: 'चुनें कि आप कैसे जाएँगे: कार, दोपहिया, बस या पैदल।',
          hinglish: 'Chuniye ki aap kaise jayenge: car, two-wheeler, bus ya paidal.',
        },
      },
      {
        text: {
          en: 'Tap "Start" to hear the directions as you go.',
          hi: 'चलते समय रास्ता सुनने के लिए "Start" पर टैप करें।',
          hinglish: 'Chalte waqt raasta sunne ke liye "Start" par tap kijiye.',
        },
      },
    ],
    practice: {
      en: 'Search for "IIT Roorkee" in Google Maps. Tap Directions and see how far it is from your home. You do not need to start the trip.',
      hi: 'गूगल मैप्स में "IIT Roorkee" खोजें। Directions पर टैप करें और देखें कि यह आपके घर से कितनी दूर है। यात्रा शुरू करने की ज़रूरत नहीं है।',
      hinglish: 'Google Maps mein "IIT Roorkee" search kijiye. Directions par tap karke dekhiye ki yeh aapke ghar se kitni door hai. Trip start karne ki zaroorat nahi hai.',
    },
    quiz: [
      {
        question: {
          en: 'Which button shows you the route to a place?',
          hi: 'किसी जगह का रास्ता कौन-सा बटन दिखाता है?',
          hinglish: 'Kisi jagah ka raasta kaunsa button dikhata hai?',
        },
        options: [
          { en: 'Directions', hi: 'Directions', hinglish: 'Directions' },
          { en: 'Share', hi: 'Share', hinglish: 'Share' },
          { en: 'Save', hi: 'Save', hinglish: 'Save' },
        ],
        correctIndex: 0,
        explanation: {
          en: '"Directions" shows the route and the time it will take.',
          hi: '"Directions" रास्ता और लगने वाला समय दिखाता है।',
          hinglish: '"Directions" raasta aur lagne wala time dikhata hai.',
        },
      },
      {
        question: {
          en: 'What must be on for Maps to know where you are?',
          hi: 'मैप्स को आपकी जगह पता चलने के लिए क्या चालू होना चाहिए?',
          hinglish: 'Maps ko aapki jagah pata chalne ke liye kya on hona chahiye?',
        },
        options: [
          { en: 'Location', hi: 'लोकेशन', hinglish: 'Location' },
          { en: 'Torch', hi: 'टॉर्च', hinglish: 'Torch' },
          { en: 'Camera', hi: 'कैमरा', hinglish: 'Camera' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Location lets Maps find where you are right now.',
          hi: 'लोकेशन से मैप्स को पता चलता है कि आप अभी कहाँ हैं।',
          hinglish: 'Location se Maps ko pata chalta hai ki aap abhi kahan hain.',
        },
      },
    ],
  },
  {
    id: 'm6-searching',
    moduleId: 'everyday',
    title: {
      en: 'Searching the internet',
      hi: 'इंटरनेट पर खोजना',
      hinglish: 'Internet par search karna',
    },
    intro: {
      en: 'You can find answers to almost any question online. But not every result is true or safe.',
      hi: 'इंटरनेट पर लगभग हर सवाल का जवाब मिल जाता है। लेकिन हर नतीजा सही या सुरक्षित नहीं होता।',
      hinglish: 'Internet par lagbhag har sawaal ka jawab mil jata hai. Lekin har result sahi ya safe nahi hota.',
    },
    difficulty: 'beginner',
    durationMin: 6,
    illustration: 'search',
    steps: [
      {
        text: {
          en: 'Open Google Chrome or the Google app.',
          hi: 'Google Chrome या Google ऐप खोलें।',
          hinglish: 'Google Chrome ya Google app kholiye.',
        },
      },
      {
        text: {
          en: 'Tap the search bar and type your question in simple words.',
          hi: 'सर्च बार पर टैप करें और अपना सवाल आसान शब्दों में लिखें।',
          hinglish: 'Search bar par tap kijiye aur apna sawaal aasan shabdon mein likhiye.',
        },
        illustration: 'search',
      },
      {
        text: {
          en: 'You can also tap the microphone and speak in Hindi.',
          hi: 'आप माइक पर टैप करके हिंदी में बोलकर भी खोज सकते हैं।',
          hinglish: 'Aap mic par tap karke Hindi mein bolkar bhi search kar sakte hain.',
        },
        illustration: 'voice-note',
      },
      {
        text: {
          en: 'Look for the word "Sponsored" on a result. It means it is an ad.',
          hi: 'नतीजे पर "Sponsored" शब्द देखें। इसका मतलब है कि वह विज्ञापन है।',
          hinglish: 'Result par "Sponsored" shabd dekhiye. Iska matlab hai ki woh ad hai.',
        },
        tip: {
          en: 'An ad is not always the official website.',
          hi: 'विज्ञापन हमेशा आधिकारिक वेबसाइट नहीं होता।',
          hinglish: 'Ad hamesha official website nahi hota.',
        },
        illustration: 'warning',
      },
      {
        text: {
          en: 'Do not trust helpline numbers shown in search results. Some are fake.',
          hi: 'सर्च नतीजों में दिखे हेल्पलाइन नंबरों पर भरोसा न करें। कुछ नकली होते हैं।',
          hinglish: 'Search results mein dikhe helpline numbers par bharosa mat kijiye. Kuch nakli hote hain.',
        },
      },
      {
        text: {
          en: 'Take customer care numbers only from the official website, app, card or passbook.',
          hi: 'कस्टमर केयर नंबर सिर्फ़ आधिकारिक वेबसाइट, ऐप, कार्ड या पासबुक से लें।',
          hinglish: 'Customer care number sirf official website, app, card ya passbook se lijiye.',
        },
        illustration: 'official',
      },
    ],
    practice: {
      en: 'Search "weather Roorkee" and read today\'s weather. Then search "IRCTC" and find the real website, www.irctc.co.in. Notice if any result says "Sponsored".',
      hi: '"weather Roorkee" खोजें और आज का मौसम पढ़ें। फिर "IRCTC" खोजें और असली वेबसाइट www.irctc.co.in ढूँढें। देखें कि किसी नतीजे पर "Sponsored" लिखा है या नहीं।',
      hinglish: '"weather Roorkee" search karke aaj ka mausam padhiye. Phir "IRCTC" search karke asli website www.irctc.co.in dhoondhiye. Dekhiye kisi result par "Sponsored" likha hai ya nahi.',
    },
    quiz: [
      {
        question: {
          en: 'A search result says "Sponsored". What does it mean?',
          hi: 'एक नतीजे पर "Sponsored" लिखा है। इसका क्या मतलब है?',
          hinglish: 'Ek result par "Sponsored" likha hai. Iska kya matlab hai?',
        },
        options: [
          { en: 'It is an ad', hi: 'यह विज्ञापन है', hinglish: 'Yeh ad hai' },
          { en: 'It is approved by the government', hi: 'यह सरकार से मान्य है', hinglish: 'Yeh sarkar se approved hai' },
          { en: 'It is always the best result', hi: 'यह हमेशा सबसे अच्छा नतीजा है', hinglish: 'Yeh hamesha sabse achha result hai' },
        ],
        correctIndex: 0,
        explanation: {
          en: '"Sponsored" means someone paid to show it. Check carefully before you trust it.',
          hi: '"Sponsored" का मतलब है कि इसे दिखाने के लिए पैसे दिए गए हैं। भरोसा करने से पहले ध्यान से जाँचें।',
          hinglish: '"Sponsored" ka matlab hai ki ise dikhane ke liye paise diye gaye hain. Bharosa karne se pehle dhyan se check kijiye.',
        },
      },
      {
        question: {
          en: 'Where should you find your bank\'s customer care number?',
          hi: 'बैंक का कस्टमर केयर नंबर कहाँ से लेना चाहिए?',
          hinglish: 'Bank ka customer care number kahan se lena chahiye?',
        },
        options: [
          { en: 'Any search result', hi: 'कोई भी सर्च नतीजा', hinglish: 'Koi bhi search result' },
          {
            en: 'Your bank\'s official website, app, card or passbook',
            hi: 'बैंक की आधिकारिक वेबसाइट, ऐप, कार्ड या पासबुक',
            hinglish: 'Bank ki official website, app, card ya passbook',
          },
          { en: 'A comment on social media', hi: 'सोशल मीडिया पर कोई कमेंट', hinglish: 'Social media par koi comment' },
        ],
        correctIndex: 1,
        explanation: {
          en: 'Fake helpline numbers can appear online. Official sources are safe.',
          hi: 'इंटरनेट पर नकली हेल्पलाइन नंबर दिख सकते हैं। आधिकारिक स्रोत ही सुरक्षित हैं।',
          hinglish: 'Internet par nakli helpline numbers dikh sakte hain. Official source hi safe hain.',
        },
      },
    ],
  },
  {
    id: 'm6-booking-tickets',
    moduleId: 'everyday',
    title: {
      en: 'Booking tickets',
      hi: 'टिकट बुक करना',
      hinglish: 'Ticket book karna',
    },
    intro: {
      en: 'You can book train tickets from home. Always use the official app or website.',
      hi: 'आप घर बैठे ट्रेन टिकट बुक कर सकते हैं। हमेशा आधिकारिक ऐप या वेबसाइट इस्तेमाल करें।',
      hinglish: 'Aap ghar baithe train ticket book kar sakte hain. Hamesha official app ya website use kijiye.',
    },
    difficulty: 'intermediate',
    durationMin: 8,
    illustration: 'ticket',
    steps: [
      {
        text: {
          en: 'For train tickets, use the IRCTC Rail Connect app or www.irctc.co.in.',
          hi: 'ट्रेन टिकट के लिए IRCTC Rail Connect ऐप या www.irctc.co.in इस्तेमाल करें।',
          hinglish: 'Train ticket ke liye IRCTC Rail Connect app ya www.irctc.co.in use kijiye.',
        },
        illustration: 'official',
      },
      {
        text: {
          en: 'Create an IRCTC account with your own mobile number and email.',
          hi: 'अपने मोबाइल नंबर और ईमेल से IRCTC अकाउंट बनाएँ।',
          hinglish: 'Apne mobile number aur email se IRCTC account banaiye.',
        },
        tip: {
          en: 'Ask a trusted family member to help the first time.',
          hi: 'पहली बार परिवार के किसी भरोसेमंद सदस्य की मदद लें।',
          hinglish: 'Pehli baar ghar ke kisi bharosemand sadasya ki madad lijiye.',
        },
      },
      {
        text: {
          en: 'Enter the From station, To station and travel date.',
          hi: 'कहाँ से, कहाँ तक और यात्रा की तारीख डालें।',
          hinglish: 'Kahan se, kahan tak aur travel ki date daaliye.',
        },
        illustration: 'form',
      },
      {
        text: {
          en: 'Choose a train and class. Then add passenger details.',
          hi: 'ट्रेन और क्लास चुनें। फिर यात्री की जानकारी भरें।',
          hinglish: 'Train aur class chuniye. Phir passenger ki details bhariye.',
        },
        illustration: 'ticket',
      },
      {
        text: {
          en: 'Pay only inside the official app or website.',
          hi: 'भुगतान सिर्फ़ आधिकारिक ऐप या वेबसाइट के अंदर ही करें।',
          hinglish: 'Payment sirf official app ya website ke andar hi kijiye.',
        },
        illustration: 'payment-status',
      },
      {
        text: {
          en: 'Never pay through a link sent by a stranger, even for a "confirmed" or cheap ticket.',
          hi: 'किसी अनजान के भेजे लिंक से कभी भुगतान न करें, चाहे वह "कन्फ़र्म" या सस्ता टिकट ही क्यों न बताए।',
          hinglish: 'Kisi anjaan ke bheje link se kabhi payment mat kijiye, chahe woh "confirm" ya sasta ticket hi kyon na bataye.',
        },
        illustration: 'warning',
      },
    ],
    practice: {
      en: 'Open the IRCTC Rail Connect app or www.irctc.co.in. Search trains from Roorkee to Haridwar for any date. Just look at the list. Do not pay.',
      hi: 'IRCTC Rail Connect ऐप या www.irctc.co.in खोलें। किसी भी तारीख के लिए रुड़की से हरिद्वार की ट्रेनें खोजें। बस सूची देखें। भुगतान न करें।',
      hinglish: 'IRCTC Rail Connect app ya www.irctc.co.in kholiye. Kisi bhi date ke liye Roorkee se Haridwar ki trains search kijiye. Bas list dekhiye. Payment mat kijiye.',
    },
    quiz: [
      {
        question: {
          en: 'Which is the official website for booking train tickets?',
          hi: 'ट्रेन टिकट बुक करने की आधिकारिक वेबसाइट कौन-सी है?',
          hinglish: 'Train ticket book karne ki official website kaunsi hai?',
        },
        options: [
          { en: 'www.irctc.co.in', hi: 'www.irctc.co.in', hinglish: 'www.irctc.co.in' },
          {
            en: 'A link from an agent on WhatsApp',
            hi: 'WhatsApp पर किसी एजेंट का भेजा लिंक',
            hinglish: 'WhatsApp par kisi agent ka bheja link',
          },
          { en: 'Any site in search ads', hi: 'सर्च विज्ञापन में दिखी कोई भी साइट', hinglish: 'Search ads mein dikhi koi bhi site' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'IRCTC is the official Indian Railways booking website and app.',
          hi: 'IRCTC भारतीय रेलवे की आधिकारिक बुकिंग वेबसाइट और ऐप है।',
          hinglish: 'IRCTC Indian Railways ki official booking website aur app hai.',
        },
      },
      {
        question: {
          en: 'A stranger offers a confirmed ticket and sends a payment link. What do you do?',
          hi: 'कोई अनजान व्यक्ति कन्फ़र्म टिकट का वादा करके भुगतान का लिंक भेजता है। आप क्या करेंगे?',
          hinglish: 'Koi anjaan vyakti confirm ticket ka vaada karke payment link bhejta hai. Aap kya karenge?',
        },
        options: [
          { en: 'Pay quickly', hi: 'जल्दी से भुगतान कर दें', hinglish: 'Jaldi se payment kar dein' },
          {
            en: 'Do not pay. Book only on the official app or site.',
            hi: 'भुगतान न करें। सिर्फ़ आधिकारिक ऐप या साइट पर बुक करें।',
            hinglish: 'Payment na karein. Sirf official app ya site par book karein.',
          },
          { en: 'Send him your OTP', hi: 'उसे अपना ओटीपी भेज दें', hinglish: 'Use apna OTP bhej dein' },
        ],
        correctIndex: 1,
        explanation: {
          en: 'Payment links from strangers can take your money. Book only on official platforms.',
          hi: 'अनजान लोगों के भुगतान लिंक से आपके पैसे जा सकते हैं। सिर्फ़ आधिकारिक प्लेटफ़ॉर्म पर बुक करें।',
          hinglish: 'Anjaan logon ke payment link se aapke paise ja sakte hain. Sirf official platform par book kijiye.',
        },
      },
    ],
    source: { label: 'IRCTC (Indian Railways)', url: 'https://www.irctc.co.in' },
  },
  {
    id: 'm6-nearby-services',
    moduleId: 'everyday',
    title: {
      en: 'Finding nearby services',
      hi: 'पास की सेवाएँ ढूँढना',
      hinglish: 'Paas ki services dhoondhna',
    },
    intro: {
      en: 'Google Maps can find the nearest pharmacy, hospital or ATM. It also shows the way.',
      hi: 'गूगल मैप्स सबसे पास की दवा की दुकान, अस्पताल या ATM ढूँढ सकता है। यह रास्ता भी दिखाता है।',
      hinglish: 'Google Maps sabse paas ki medical store, hospital ya ATM dhoondh sakta hai. Yeh raasta bhi dikhata hai.',
    },
    difficulty: 'beginner',
    durationMin: 5,
    illustration: 'nearby',
    steps: [
      {
        text: {
          en: 'Open Google Maps.',
          hi: 'गूगल मैप्स खोलें।',
          hinglish: 'Google Maps kholiye.',
        },
        illustration: 'map',
      },
      {
        text: {
          en: 'Tap the search bar at the top.',
          hi: 'ऊपर वाले सर्च बार पर टैप करें।',
          hinglish: 'Upar wale search bar par tap kijiye.',
        },
      },
      {
        text: {
          en: 'Type "pharmacy near me", "hospital near me" or "ATM near me".',
          hi: '"pharmacy near me", "hospital near me" या "ATM near me" लिखें।',
          hinglish: '"pharmacy near me", "hospital near me" ya "ATM near me" likhiye.',
        },
        illustration: 'nearby',
      },
      {
        text: {
          en: 'Look at the list. Check the distance and if the place is open now.',
          hi: 'सूची देखें। दूरी और यह देखें कि जगह अभी खुली है या नहीं।',
          hinglish: 'List dekhiye. Doori aur yeh dekhiye ki jagah abhi khuli hai ya nahi.',
        },
      },
      {
        text: {
          en: 'Tap a place to see its address and phone number.',
          hi: 'पता और फ़ोन नंबर देखने के लिए किसी जगह पर टैप करें।',
          hinglish: 'Address aur phone number dekhne ke liye kisi jagah par tap kijiye.',
        },
        tip: {
          en: 'In an emergency, call 112. For an ambulance, you can also call 108.',
          hi: 'आपात स्थिति में 112 पर कॉल करें। एम्बुलेंस के लिए 108 पर भी कॉल कर सकते हैं।',
          hinglish: 'Emergency mein 112 par call kijiye. Ambulance ke liye 108 par bhi call kar sakte hain.',
        },
      },
      {
        text: {
          en: 'Tap "Directions" to go there.',
          hi: 'वहाँ जाने के लिए "Directions" पर टैप करें।',
          hinglish: 'Wahan jaane ke liye "Directions" par tap kijiye.',
        },
      },
    ],
    practice: {
      en: 'Search "pharmacy near me" in Google Maps. Find the nearest one that is open now.',
      hi: 'गूगल मैप्स में "pharmacy near me" खोजें। सबसे पास की ऐसी दुकान ढूँढें जो अभी खुली हो।',
      hinglish: 'Google Maps mein "pharmacy near me" search kijiye. Sabse paas ki aisi dukaan dhoondhiye jo abhi khuli ho.',
    },
    quiz: [
      {
        question: {
          en: 'What do you type to find a nearby ATM?',
          hi: 'पास का ATM ढूँढने के लिए क्या लिखेंगे?',
          hinglish: 'Paas ka ATM dhoondhne ke liye kya likhenge?',
        },
        options: [
          { en: 'ATM near me', hi: 'ATM near me', hinglish: 'ATM near me' },
          { en: 'My ATM PIN', hi: 'मेरा ATM पिन', hinglish: 'Mera ATM PIN' },
          { en: 'My account number', hi: 'मेरा खाता नंबर', hinglish: 'Mera account number' },
        ],
        correctIndex: 0,
        explanation: {
          en: '"ATM near me" shows ATMs close to you. Never type your PIN in a search bar.',
          hi: '"ATM near me" आपके पास के ATM दिखाता है। सर्च बार में कभी पिन न लिखें।',
          hinglish: '"ATM near me" aapke paas ke ATM dikhata hai. Search bar mein kabhi PIN mat likhiye.',
        },
      },
      {
        question: {
          en: 'Which number do you call in an emergency in India?',
          hi: 'भारत में आपात स्थिति में कौन-सा नंबर मिलाएँ?',
          hinglish: 'India mein emergency mein kaunsa number milayein?',
        },
        options: [
          { en: '112', hi: '112', hinglish: '112' },
          { en: '1930', hi: '1930', hinglish: '1930' },
          { en: '139', hi: '139', hinglish: '139' },
        ],
        correctIndex: 0,
        explanation: {
          en: '112 is the national emergency number. 1930 is for cyber fraud.',
          hi: '112 राष्ट्रीय आपातकालीन नंबर है। 1930 साइबर धोखाधड़ी के लिए है।',
          hinglish: '112 national emergency number hai. 1930 cyber fraud ke liye hai.',
        },
      },
    ],
  },
  {
    id: 'm6-official-platforms',
    moduleId: 'everyday',
    title: {
      en: 'Using official digital platforms',
      hi: 'आधिकारिक डिजिटल प्लेटफ़ॉर्म का इस्तेमाल',
      hinglish: 'Official digital platforms ka istemaal',
    },
    intro: {
      en: 'Fake websites and apps can look real. Learn to check that you are on the official one.',
      hi: 'नकली वेबसाइट और ऐप असली जैसे दिख सकते हैं। जाँचना सीखें कि आप असली वाले पर हैं।',
      hinglish: 'Nakli websites aur apps asli jaise dikh sakte hain. Check karna seekhiye ki aap asli wale par hain.',
    },
    difficulty: 'intermediate',
    durationMin: 7,
    illustration: 'official',
    steps: [
      {
        text: {
          en: 'Get the website address from a trusted place, like an official letter, notice or your passbook.',
          hi: 'वेबसाइट का पता किसी भरोसेमंद जगह से लें, जैसे सरकारी चिट्ठी, सूचना या पासबुक।',
          hinglish: 'Website ka address kisi bharosemand jagah se lijiye, jaise sarkari chitthi, notice ya passbook.',
        },
        illustration: 'document',
      },
      {
        text: {
          en: 'Indian government websites usually end in ".gov.in" or ".nic.in".',
          hi: 'भारत सरकार की वेबसाइटें आमतौर पर ".gov.in" या ".nic.in" पर खत्म होती हैं।',
          hinglish: 'Bharat sarkar ki websites aam taur par ".gov.in" ya ".nic.in" par khatam hoti hain.',
        },
        illustration: 'gov-web',
      },
      {
        text: {
          en: 'Read the address bar carefully. Check every letter of the name.',
          hi: 'एड्रेस बार ध्यान से पढ़ें। नाम का हर अक्षर जाँचें।',
          hinglish: 'Address bar dhyan se padhiye. Naam ka har letter check kijiye.',
        },
        tip: {
          en: 'A lock symbol alone does not prove a site is real.',
          hi: 'सिर्फ़ ताले का निशान होने से साइट असली साबित नहीं होती।',
          hinglish: 'Sirf lock ka nishaan hone se site asli saabit nahi hoti.',
        },
      },
      {
        text: {
          en: 'In Play Store, read the developer name under the app name before you install.',
          hi: 'Play Store में इंस्टॉल करने से पहले ऐप के नाम के नीचे डेवलपर का नाम पढ़ें।',
          hinglish: 'Play Store mein install karne se pehle app ke naam ke neeche developer ka naam padhiye.',
        },
        tip: {
          en: 'Government apps are usually published by a government department or ministry.',
          hi: 'सरकारी ऐप आमतौर पर किसी सरकारी विभाग या मंत्रालय द्वारा जारी किए जाते हैं।',
          hinglish: 'Sarkari apps aam taur par kisi sarkari vibhag ya mantralaya dwara jaari kiye jaate hain.',
        },
        illustration: 'app-store',
      },
      {
        text: {
          en: 'Check the number of downloads and reviews. Fake apps often have very few.',
          hi: 'डाउनलोड और रिव्यू की संख्या देखें। नकली ऐप में अक्सर बहुत कम होते हैं।',
          hinglish: 'Downloads aur reviews ki sankhya dekhiye. Nakli apps mein aksar bahut kam hote hain.',
        },
      },
      {
        text: {
          en: 'Do not install apps from links sent by SMS or WhatsApp. Use only the Play Store.',
          hi: 'SMS या WhatsApp पर आए लिंक से ऐप इंस्टॉल न करें। सिर्फ़ Play Store इस्तेमाल करें।',
          hinglish: 'SMS ya WhatsApp par aaye link se app install mat kijiye. Sirf Play Store use kijiye.',
        },
        illustration: 'warning',
      },
    ],
    practice: {
      en: 'Open Play Store and search "DigiLocker". Before installing, read the developer name under the app. Check that it is a Government of India publisher.',
      hi: 'Play Store खोलें और "DigiLocker" खोजें। इंस्टॉल करने से पहले ऐप के नीचे डेवलपर का नाम पढ़ें। जाँचें कि यह भारत सरकार का प्रकाशक है।',
      hinglish: 'Play Store kholiye aur "DigiLocker" search kijiye. Install karne se pehle app ke neeche developer ka naam padhiye. Check kijiye ki yeh Government of India ka publisher hai.',
    },
    quiz: [
      {
        question: {
          en: 'Which ending is common for Indian government websites?',
          hi: 'भारत सरकार की वेबसाइटों के अंत में आमतौर पर क्या होता है?',
          hinglish: 'Bharat sarkar ki websites ke end mein aam taur par kya hota hai?',
        },
        options: [
          { en: '.gov.in', hi: '.gov.in', hinglish: '.gov.in' },
          { en: '.xyz', hi: '.xyz', hinglish: '.xyz' },
          { en: '.shop', hi: '.shop', hinglish: '.shop' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Most Indian government sites end in ".gov.in". Still, check the full name carefully.',
          hi: 'ज़्यादातर सरकारी साइटें ".gov.in" पर खत्म होती हैं। फिर भी पूरा नाम ध्यान से जाँचें।',
          hinglish: 'Zyadatar sarkari sites ".gov.in" par khatam hoti hain. Phir bhi poora naam dhyan se check kijiye.',
        },
      },
      {
        question: {
          en: 'What should you check before installing an app?',
          hi: 'ऐप इंस्टॉल करने से पहले क्या जाँचना चाहिए?',
          hinglish: 'App install karne se pehle kya check karna chahiye?',
        },
        options: [
          { en: 'The developer name', hi: 'डेवलपर का नाम', hinglish: 'Developer ka naam' },
          { en: 'The colour of the icon', hi: 'आइकन का रंग', hinglish: 'Icon ka rang' },
          { en: 'Nothing, just install', hi: 'कुछ नहीं, सीधे इंस्टॉल करें', hinglish: 'Kuch nahi, seedhe install kijiye' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'The developer name tells you who made the app. Fake apps copy names and icons.',
          hi: 'डेवलपर के नाम से पता चलता है कि ऐप किसने बनाया। नकली ऐप नाम और आइकन की नकल करते हैं।',
          hinglish: 'Developer ke naam se pata chalta hai ki app kisne banaya. Nakli apps naam aur icon ki nakal karte hain.',
        },
      },
    ],
    skillId: 'official-website',
    source: { label: 'National Portal of India', url: 'https://www.india.gov.in' },
  },
];
