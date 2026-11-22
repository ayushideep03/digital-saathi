import type { L10n, Lesson } from '../../types/content';

/** Small helper so every string is written in all three languages. */
const t = (en: string, hi: string, hinglish: string): L10n => ({ en, hi, hinglish });

export const smartphoneLessons: Lesson[] = [
  /* ---------------------------------------------------------------- */
  {
    id: 'm1-home-screen',
    moduleId: 'smartphone',
    title: t(
      "Understanding the home screen",
      "होम स्क्रीन को समझना",
      "Home screen ko samajhna",
    ),
    intro: t(
      "The home screen is the first screen you see when you unlock your phone. Let us learn what is on it.",
      "फ़ोन खोलते ही जो पहली स्क्रीन दिखती है, उसे होम स्क्रीन कहते हैं। आइए देखें उस पर क्या-क्या होता है।",
      "Phone kholte hi jo pehli screen dikhti hai, use home screen kehte hain. Aaiye dekhte hain us par kya-kya hota hai.",
    ),
    difficulty: 'beginner',
    durationMin: 5,
    illustration: 'phone-home',
    steps: [
      {
        text: t(
          "Look at the top of the screen. You will see the time, the battery level and the signal bars.",
          "स्क्रीन के सबसे ऊपर देखिए। वहाँ समय, बैटरी और नेटवर्क के निशान दिखते हैं।",
          "Screen ke sabse upar dekhiye. Wahan time, battery aur network ke nishaan dikhte hain.",
        ),
        illustration: 'phone-home',
      },
      {
        text: t(
          "Each small picture on the screen is an app. Tap an app once to open it.",
          "स्क्रीन पर हर छोटी तस्वीर एक ऐप है। ऐप खोलने के लिए उस पर एक बार दबाइए।",
          "Screen par har chhoti tasveer ek app hai. App kholne ke liye us par ek baar tap kijiye.",
        ),
        tip: t(
          "A light, single tap is enough. You do not need to press hard.",
          "हल्का सा एक बार छूना काफ़ी है। ज़ोर से दबाने की ज़रूरत नहीं।",
          "Halka sa ek baar chhoona kaafi hai. Zor se dabane ki zaroorat nahi.",
        ),
      },
      {
        text: t(
          "Swipe up from the bottom of the screen to see all the apps on your phone.",
          "फ़ोन के सारे ऐप देखने के लिए स्क्रीन के नीचे से उंगली ऊपर की ओर सरकाइए।",
          "Phone ke saare apps dekhne ke liye screen ke neeche se ungli upar ki taraf sarkaiye.",
        ),
      },
      {
        text: t(
          "Swipe down from the top of the screen to see notifications and quick buttons like Wi-Fi and torch.",
          "स्क्रीन के ऊपर से उंगली नीचे सरकाइए। यहाँ नए संदेश और Wi-Fi, टॉर्च जैसे जल्दी वाले बटन दिखते हैं।",
          "Screen ke upar se ungli neeche sarkaiye. Yahan notifications aur Wi-Fi, torch jaise quick buttons dikhte hain.",
        ),
      },
      {
        text: t(
          "To come back to the home screen from any app, tap the Home button or swipe up from the bottom edge.",
          "किसी भी ऐप से होम स्क्रीन पर लौटने के लिए होम बटन दबाइए या नीचे के किनारे से ऊपर स्वाइप कीजिए।",
          "Kisi bhi app se home screen par lautne ke liye Home button dabaiye ya neeche ke kinaare se upar swipe kijiye.",
        ),
        tip: t(
          "Lost? Going back to the home screen is always safe.",
          "उलझन हो तो होम स्क्रीन पर लौट आइए। इससे कुछ नहीं बिगड़ता।",
          "Uljhan ho to home screen par laut aaiye. Isse kuch nahi bigadta.",
        ),
      },
    ],
    practice: t(
      "Unlock your phone, open the Camera app, then go back to the home screen. Now swipe down from the top and find the torch button.",
      "फ़ोन खोलिए, कैमरा ऐप खोलिए, फिर होम स्क्रीन पर लौटिए। अब ऊपर से नीचे स्वाइप करके टॉर्च का बटन ढूँढिए।",
      "Phone unlock kijiye, Camera app kholiye, phir home screen par lautiye. Ab upar se neeche swipe karke torch ka button dhoondhiye.",
    ),
    quiz: [
      {
        question: t(
          "How do you open an app?",
          "ऐप कैसे खोलते हैं?",
          "App kaise kholte hain?",
        ),
        options: [
          t("Tap it once", "उस पर एक बार दबाकर", "Us par ek baar tap karke"),
          t("Shake the phone", "फ़ोन हिलाकर", "Phone hila kar"),
          t("Switch the phone off and on", "फ़ोन बंद करके फिर चालू करके", "Phone band karke phir chalu karke"),
        ],
        correctIndex: 0,
        explanation: t(
          "A single light tap on the app picture opens it.",
          "ऐप की तस्वीर पर हल्का सा एक बार छूने से ऐप खुल जाता है।",
          "App ki tasveer par halka sa ek baar chhoone se app khul jaata hai.",
        ),
      },
      {
        question: t(
          "Where can you see how much battery is left?",
          "बैटरी कितनी बची है, यह कहाँ दिखता है?",
          "Battery kitni bachi hai, yeh kahan dikhta hai?",
        ),
        options: [
          t("At the bottom of the screen", "स्क्रीन के नीचे", "Screen ke neeche"),
          t("At the top of the screen", "स्क्रीन के ऊपर", "Screen ke upar"),
          t("Inside the Camera app", "कैमरा ऐप के अंदर", "Camera app ke andar"),
        ],
        correctIndex: 1,
        explanation: t(
          "The top bar shows the time, battery and network signal.",
          "ऊपर की पट्टी में समय, बैटरी और नेटवर्क दिखता है।",
          "Upar ki patti mein time, battery aur network dikhta hai.",
        ),
      },
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    id: 'm1-calls',
    moduleId: 'smartphone',
    title: t("Making calls", "कॉल करना", "Call karna"),
    intro: t(
      "Calling someone is easy. You only need the Phone app and the number.",
      "किसी को कॉल करना आसान है। बस फ़ोन ऐप और नंबर चाहिए।",
      "Kisi ko call karna aasaan hai. Bas Phone app aur number chahiye.",
    ),
    difficulty: 'beginner',
    durationMin: 4,
    illustration: 'call',
    steps: [
      {
        text: t(
          "Open the Phone app. It usually has a green phone picture.",
          "फ़ोन ऐप खोलिए। इस पर अक्सर हरे रंग के फ़ोन की तस्वीर होती है।",
          "Phone app kholiye. Is par aksar hare rang ke phone ki tasveer hoti hai.",
        ),
        illustration: 'call',
      },
      {
        text: t(
          "Tap the keypad button to see the number buttons.",
          "नंबर वाले बटन देखने के लिए कीपैड बटन दबाइए।",
          "Number wale buttons dekhne ke liye keypad button dabaiye.",
        ),
      },
      {
        text: t(
          "Type the full 10-digit mobile number.",
          "पूरा 10 अंकों का मोबाइल नंबर लिखिए।",
          "Poora 10 ank ka mobile number type kijiye.",
        ),
        tip: t(
          "Made a mistake? Tap the small back arrow next to the number to erase one digit.",
          "गलती हो गई? नंबर के पास वाले छोटे तीर को दबाकर एक अंक मिटाइए।",
          "Galti ho gayi? Number ke paas wale chhote teer ko dabakar ek ank mitaiye.",
        ),
      },
      {
        text: t(
          "Tap the green call button to start the call.",
          "कॉल लगाने के लिए हरा कॉल बटन दबाइए।",
          "Call lagane ke liye hara call button dabaiye.",
        ),
      },
      {
        text: t(
          "To hear better, tap Speaker. When you are done, tap the red button to end the call.",
          "ठीक से सुनने के लिए स्पीकर दबाइए। बात पूरी होने पर लाल बटन दबाकर कॉल काटिए।",
          "Theek se sunne ke liye Speaker dabaiye. Baat poori hone par laal button dabakar call kaatiye.",
        ),
      },
    ],
    practice: t(
      "Call a family member by typing their number on the keypad. Turn on the speaker during the call, then end the call with the red button.",
      "परिवार के किसी सदस्य का नंबर कीपैड पर लिखकर कॉल कीजिए। बात करते समय स्पीकर चालू कीजिए, फिर लाल बटन से कॉल काटिए।",
      "Parivaar ke kisi sadasya ka number keypad par type karke call kijiye. Baat karte samay speaker on kijiye, phir laal button se call kaatiye.",
    ),
    quiz: [
      {
        question: t(
          "Which button ends a call?",
          "कॉल किस बटन से कटती है?",
          "Call kis button se kat-ti hai?",
        ),
        options: [
          t("The green button", "हरा बटन", "Hara button"),
          t("The red button", "लाल बटन", "Laal button"),
          t("The volume button", "आवाज़ वाला बटन", "Volume button"),
        ],
        correctIndex: 1,
        explanation: t(
          "Green starts a call and red ends it.",
          "हरा बटन कॉल लगाता है और लाल बटन कॉल काटता है।",
          "Hara button call lagata hai aur laal button call kaat-ta hai.",
        ),
      },
      {
        question: t(
          "You cannot hear the other person clearly. What can you tap?",
          "सामने वाले की आवाज़ साफ़ नहीं आ रही। आप क्या दबा सकते हैं?",
          "Saamne wale ki awaaz saaf nahi aa rahi. Aap kya daba sakte hain?",
        ),
        options: [
          t("Speaker", "स्पीकर", "Speaker"),
          t("Mute", "म्यूट", "Mute"),
          t("Keypad", "कीपैड", "Keypad"),
        ],
        correctIndex: 0,
        explanation: t(
          "Speaker makes the voice louder. Mute only stops the other person from hearing you.",
          "स्पीकर से आवाज़ तेज़ हो जाती है। म्यूट करने से सामने वाला आपकी आवाज़ नहीं सुन पाता।",
          "Speaker se awaaz tez ho jaati hai. Mute karne se saamne wala aapki awaaz nahi sun paata.",
        ),
      },
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    id: 'm1-save-contacts',
    moduleId: 'smartphone',
    title: t("Saving contacts", "नंबर सेव करना", "Contact save karna"),
    intro: t(
      "Save a number with a name, so you do not have to remember or type it again.",
      "नंबर को नाम के साथ सेव कर लीजिए, ताकि उसे याद रखना या बार-बार लिखना न पड़े।",
      "Number ko naam ke saath save kar lijiye, taaki use yaad rakhna ya baar-baar type karna na pade.",
    ),
    difficulty: 'beginner',
    durationMin: 5,
    illustration: 'contacts',
    skillId: 'save-contact',
    steps: [
      {
        text: t(
          "Open the Contacts app. You can also open the Phone app and tap Contacts.",
          "कॉन्टैक्ट्स ऐप खोलिए। आप फ़ोन ऐप खोलकर कॉन्टैक्ट्स पर भी दबा सकते हैं।",
          "Contacts app kholiye. Aap Phone app kholkar Contacts par bhi tap kar sakte hain.",
        ),
        illustration: 'contacts',
      },
      {
        text: t(
          "Tap the plus (+) button or 'Create contact'.",
          "प्लस (+) बटन या 'Create contact' दबाइए।",
          "Plus (+) button ya 'Create contact' par tap kijiye.",
        ),
      },
      {
        text: t(
          "Type the person's name in the Name box.",
          "नाम वाले खाने में उस व्यक्ति का नाम लिखिए।",
          "Naam wale khaane mein us vyakti ka naam likhiye.",
        ),
        tip: t(
          "Add a word that helps you remember, like 'Ramesh Doctor' or 'Sunita Beti'.",
          "पहचान के लिए कोई शब्द जोड़ दीजिए, जैसे 'रमेश डॉक्टर' या 'सुनीता बेटी'।",
          "Pehchaan ke liye koi shabd jod dijiye, jaise 'Ramesh Doctor' ya 'Sunita Beti'.",
        ),
      },
      {
        text: t(
          "Type the mobile number in the Phone box.",
          "फ़ोन वाले खाने में मोबाइल नंबर लिखिए।",
          "Phone wale khaane mein mobile number likhiye.",
        ),
      },
      {
        text: t(
          "Tap Save. The contact now appears in your list.",
          "Save दबाइए। अब यह नंबर आपकी सूची में दिखेगा।",
          "Save dabaiye. Ab yeh contact aapki list mein dikhega.",
        ),
        tip: t(
          "A number that called you can also be saved. Open Recent calls, tap the number and choose 'Add contact'.",
          "जिस नंबर से कॉल आई थी, उसे भी सेव कर सकते हैं। हाल की कॉल्स खोलिए, नंबर दबाइए और 'Add contact' चुनिए।",
          "Jis number se call aayi thi, use bhi save kar sakte hain. Recent calls kholiye, number par tap kijiye aur 'Add contact' chuniye.",
        ),
      },
    ],
    practice: t(
      "Save the number of your doctor or chemist with a clear name. Then search for that name in Contacts to check it is saved.",
      "अपने डॉक्टर या दवा वाले का नंबर साफ़ नाम के साथ सेव कीजिए। फिर कॉन्टैक्ट्स में वह नाम खोजकर देखिए कि नंबर सेव हुआ या नहीं।",
      "Apne doctor ya chemist ka number saaf naam ke saath save kijiye. Phir Contacts mein woh naam search karke dekhiye ki number save hua ya nahi.",
    ),
    quiz: [
      {
        question: t(
          "After typing the name and number, what must you tap?",
          "नाम और नंबर लिखने के बाद क्या दबाना ज़रूरी है?",
          "Naam aur number likhne ke baad kya dabana zaroori hai?",
        ),
        options: [
          t("Back", "पीछे वाला बटन", "Back"),
          t("Save", "Save", "Save"),
          t("Call", "कॉल", "Call"),
        ],
        correctIndex: 1,
        explanation: t(
          "If you do not tap Save, the contact is not stored.",
          "Save दबाए बिना नंबर सेव नहीं होता।",
          "Save dabaye bina contact save nahi hota.",
        ),
      },
      {
        question: t(
          "Which is the most helpful name for a contact?",
          "कॉन्टैक्ट के लिए सबसे काम का नाम कौन-सा है?",
          "Contact ke liye sabse kaam ka naam kaun sa hai?",
        ),
        options: [
          t("New number", "नया नंबर", "Naya number"),
          t("Only the first letter, like 'R'", "सिर्फ़ पहला अक्षर, जैसे 'R'", "Sirf pehla akshar, jaise 'R'"),
          t("Name with a hint, like 'Ramesh Doctor'", "पहचान के साथ नाम, जैसे 'रमेश डॉक्टर'", "Pehchaan ke saath naam, jaise 'Ramesh Doctor'"),
        ],
        correctIndex: 2,
        explanation: t(
          "A clear name with a hint helps you find the right person quickly.",
          "पहचान वाला साफ़ नाम सही व्यक्ति को जल्दी ढूँढने में मदद करता है।",
          "Pehchaan wala saaf naam sahi vyakti ko jaldi dhoondhne mein madad karta hai.",
        ),
      },
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    id: 'm1-wifi',
    moduleId: 'smartphone',
    title: t("Connecting to Wi-Fi", "Wi-Fi से जुड़ना", "Wi-Fi se judna"),
    intro: t(
      "Wi-Fi lets you use the internet at home without using your mobile data.",
      "Wi-Fi से आप घर पर मोबाइल डेटा खर्च किए बिना इंटरनेट चला सकते हैं।",
      "Wi-Fi se aap ghar par mobile data kharch kiye bina internet chala sakte hain.",
    ),
    difficulty: 'beginner',
    durationMin: 5,
    illustration: 'wifi',
    skillId: 'wifi-connect',
    steps: [
      {
        text: t(
          "Open the Settings app. It looks like a small gear wheel.",
          "सेटिंग्स ऐप खोलिए। यह छोटे पहिये जैसा दिखता है।",
          "Settings app kholiye. Yeh chhote gear wheel jaisa dikhta hai.",
        ),
      },
      {
        text: t(
          "Tap Wi-Fi. On some phones it is inside 'Network' or 'Connections'.",
          "Wi-Fi पर दबाइए। कुछ फ़ोन में यह 'Network' या 'Connections' के अंदर होता है।",
          "Wi-Fi par tap kijiye. Kuch phones mein yeh 'Network' ya 'Connections' ke andar hota hai.",
        ),
        illustration: 'wifi',
      },
      {
        text: t(
          "Turn the Wi-Fi switch on. A list of Wi-Fi names will appear.",
          "Wi-Fi का बटन चालू कीजिए। Wi-Fi के नामों की सूची दिखेगी।",
          "Wi-Fi ka switch on kijiye. Wi-Fi ke naamon ki list dikhegi.",
        ),
      },
      {
        text: t(
          "Tap the name of your home Wi-Fi.",
          "अपने घर के Wi-Fi के नाम पर दबाइए।",
          "Apne ghar ke Wi-Fi ke naam par tap kijiye.",
        ),
        tip: t(
          "The name and password are often printed on a sticker on the Wi-Fi box (router).",
          "Wi-Fi का नाम और पासवर्ड अक्सर Wi-Fi डिब्बे (राउटर) पर लगे स्टिकर पर लिखा होता है।",
          "Wi-Fi ka naam aur password aksar Wi-Fi dibbe (router) par lage sticker par likha hota hai.",
        ),
      },
      {
        text: t(
          "Type the password carefully and tap Connect. When it says 'Connected', you are online.",
          "पासवर्ड ध्यान से लिखिए और Connect दबाइए। 'Connected' लिखा आए तो इंटरनेट चालू है।",
          "Password dhyaan se likhiye aur Connect dabaiye. 'Connected' likha aaye to internet chalu hai.",
        ),
        tip: t(
          "Avoid banking or payments on free public Wi-Fi at stations or shops.",
          "स्टेशन या दुकान के मुफ़्त Wi-Fi पर बैंकिंग या पेमेंट न करें।",
          "Station ya dukaan ke free Wi-Fi par banking ya payment na karein.",
        ),
      },
    ],
    practice: t(
      "Connect your phone to your home Wi-Fi. Then swipe down from the top of the screen and check that the Wi-Fi symbol is shown.",
      "अपने फ़ोन को घर के Wi-Fi से जोड़िए। फिर स्क्रीन के ऊपर से नीचे स्वाइप करके देखिए कि Wi-Fi का निशान दिख रहा है।",
      "Apne phone ko ghar ke Wi-Fi se jodiye. Phir screen ke upar se neeche swipe karke dekhiye ki Wi-Fi ka nishaan dikh raha hai.",
    ),
    quiz: [
      {
        question: t(
          "Where do you usually find the Wi-Fi option?",
          "Wi-Fi का विकल्प अक्सर कहाँ मिलता है?",
          "Wi-Fi ka option aksar kahan milta hai?",
        ),
        options: [
          t("In the Settings app", "सेटिंग्स ऐप में", "Settings app mein"),
          t("In the Camera app", "कैमरा ऐप में", "Camera app mein"),
          t("In the Contacts app", "कॉन्टैक्ट्स ऐप में", "Contacts app mein"),
        ],
        correctIndex: 0,
        explanation: t(
          "Wi-Fi is turned on and chosen from the Settings app.",
          "Wi-Fi सेटिंग्स ऐप से चालू किया और चुना जाता है।",
          "Wi-Fi Settings app se on kiya aur chuna jaata hai.",
        ),
      },
      {
        question: t(
          "Is it safe to do bank payments on free Wi-Fi at a railway station?",
          "क्या रेलवे स्टेशन के मुफ़्त Wi-Fi पर बैंक पेमेंट करना सुरक्षित है?",
          "Kya railway station ke free Wi-Fi par bank payment karna safe hai?",
        ),
        options: [
          t("Yes, always", "हाँ, हमेशा", "Haan, hamesha"),
          t("No, it is better to avoid it", "नहीं, इससे बचना बेहतर है", "Nahi, isse bachna behtar hai"),
          t("Only at night", "सिर्फ़ रात में", "Sirf raat mein"),
        ],
        correctIndex: 1,
        explanation: t(
          "Public Wi-Fi is open to many people. Use your home Wi-Fi or mobile data for money matters.",
          "सार्वजनिक Wi-Fi बहुत लोग इस्तेमाल करते हैं। पैसों के काम के लिए घर का Wi-Fi या मोबाइल डेटा इस्तेमाल करें।",
          "Public Wi-Fi bahut log use karte hain. Paison ke kaam ke liye ghar ka Wi-Fi ya mobile data use karein.",
        ),
      },
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    id: 'm1-text-size',
    moduleId: 'smartphone',
    title: t("Adjusting text size", "अक्षरों का आकार बड़ा करना", "Text size bada karna"),
    intro: t(
      "If the letters on your phone are too small, you can make them bigger in a few steps.",
      "अगर फ़ोन के अक्षर बहुत छोटे लगते हैं, तो आप उन्हें कुछ ही कदमों में बड़ा कर सकते हैं।",
      "Agar phone ke akshar bahut chhote lagte hain, to aap unhe kuch hi steps mein bada kar sakte hain.",
    ),
    difficulty: 'beginner',
    durationMin: 4,
    illustration: 'text-size',
    steps: [
      {
        text: t(
          "Open the Settings app.",
          "सेटिंग्स ऐप खोलिए।",
          "Settings app kholiye.",
        ),
      },
      {
        text: t(
          "Tap Display. On an iPhone, tap 'Display & Brightness'.",
          "Display पर दबाइए। iPhone में 'Display & Brightness' पर दबाइए।",
          "Display par tap kijiye. iPhone mein 'Display & Brightness' par tap kijiye.",
        ),
      },
      {
        text: t(
          "Tap 'Font size' (on iPhone, 'Text Size').",
          "'Font size' पर दबाइए (iPhone में 'Text Size')।",
          "'Font size' par tap kijiye (iPhone mein 'Text Size').",
        ),
        illustration: 'text-size',
        tip: t(
          "Cannot find it? Use the search box at the top of Settings and type 'font'.",
          "नहीं मिल रहा? सेटिंग्स में ऊपर खोज वाले खाने में 'font' लिखिए।",
          "Nahi mil raha? Settings mein upar search box mein 'font' likhiye.",
        ),
      },
      {
        text: t(
          "Move the slider to the right to make the letters bigger.",
          "अक्षर बड़े करने के लिए स्लाइडर को दाईं ओर सरकाइए।",
          "Akshar bade karne ke liye slider ko daayi taraf sarkaiye.",
        ),
      },
      {
        text: t(
          "Check the sample text. When it is easy to read, go back. The change is saved on its own.",
          "नमूने वाला लिखा देखिए। जब आसानी से पढ़ा जाए तो वापस आ जाइए। बदलाव अपने आप सेव हो जाता है।",
          "Sample text dekhiye. Jab aasaani se padha jaaye to wapas aa jaiye. Badlaav apne aap save ho jaata hai.",
        ),
        tip: t(
          "Many Android phones also have 'Display size' or 'Screen zoom' to make everything bigger.",
          "कई Android फ़ोन में 'Display size' या 'Screen zoom' भी होता है, जिससे सब कुछ बड़ा दिखता है।",
          "Kai Android phones mein 'Display size' ya 'Screen zoom' bhi hota hai, jisse sab kuch bada dikhta hai.",
        ),
      },
    ],
    practice: t(
      "Make the text size on your phone one step bigger. Then open your messages and check if they are easier to read.",
      "अपने फ़ोन के अक्षर एक दर्जा बड़े कीजिए। फिर अपने संदेश खोलकर देखिए कि पढ़ना आसान हुआ या नहीं।",
      "Apne phone ka text size ek step bada kijiye. Phir apne messages kholkar dekhiye ki padhna aasaan hua ya nahi.",
    ),
    quiz: [
      {
        question: t(
          "Which app do you open to change the text size?",
          "अक्षरों का आकार बदलने के लिए कौन-सा ऐप खोलते हैं?",
          "Text size badalne ke liye kaun sa app kholte hain?",
        ),
        options: [
          t("Phone", "फ़ोन", "Phone"),
          t("Settings", "सेटिंग्स", "Settings"),
          t("Camera", "कैमरा", "Camera"),
        ],
        correctIndex: 1,
        explanation: t(
          "Text size is changed in Settings, under Display.",
          "अक्षरों का आकार सेटिंग्स में Display के अंदर बदला जाता है।",
          "Text size Settings mein Display ke andar badla jaata hai.",
        ),
      },
      {
        question: t(
          "Which way do you move the slider to make letters bigger?",
          "अक्षर बड़े करने के लिए स्लाइडर किस ओर सरकाते हैं?",
          "Akshar bade karne ke liye slider kis taraf sarkaate hain?",
        ),
        options: [
          t("To the left", "बाईं ओर", "Baayi taraf"),
          t("To the right", "दाईं ओर", "Daayi taraf"),
          t("It cannot be moved", "यह सरकता ही नहीं", "Yeh sarakta hi nahi"),
        ],
        correctIndex: 1,
        explanation: t(
          "Moving the slider to the right makes the text larger.",
          "स्लाइडर को दाईं ओर सरकाने से अक्षर बड़े होते हैं।",
          "Slider ko daayi taraf sarkaane se akshar bade hote hain.",
        ),
      },
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    id: 'm1-camera',
    moduleId: 'smartphone',
    title: t("Using the camera", "कैमरा चलाना", "Camera chalana"),
    intro: t(
      "Your phone camera can take clear photos of family, places and even documents.",
      "फ़ोन के कैमरे से आप परिवार, जगहों और कागज़ों की भी साफ़ फ़ोटो ले सकते हैं।",
      "Phone ke camera se aap parivaar, jagahon aur kaagazon ki bhi saaf photo le sakte hain.",
    ),
    difficulty: 'beginner',
    durationMin: 5,
    illustration: 'camera',
    steps: [
      {
        text: t(
          "Open the Camera app.",
          "कैमरा ऐप खोलिए।",
          "Camera app kholiye.",
        ),
        illustration: 'camera',
      },
      {
        text: t(
          "Hold the phone steady with both hands and point it at what you want to click.",
          "फ़ोन को दोनों हाथों से स्थिर पकड़िए और जिसकी फ़ोटो लेनी है उसकी ओर रखिए।",
          "Phone ko dono haathon se sthir pakadiye aur jiski photo leni hai uski taraf rakhiye.",
        ),
      },
      {
        text: t(
          "Tap on the screen where the face or object is, so it becomes sharp.",
          "स्क्रीन पर जहाँ चेहरा या चीज़ है वहाँ छूइए, ताकि वह साफ़ दिखे।",
          "Screen par jahan chehra ya cheez hai wahan touch kijiye, taaki woh saaf dikhe.",
        ),
      },
      {
        text: t(
          "Tap the big round button at the bottom to take the photo.",
          "फ़ोटो लेने के लिए नीचे वाला बड़ा गोल बटन दबाइए।",
          "Photo lene ke liye neeche wala bada gol button dabaiye.",
        ),
        tip: t(
          "To take a selfie, tap the button with two curved arrows to switch to the front camera.",
          "सेल्फ़ी लेने के लिए दो घुमावदार तीर वाला बटन दबाकर सामने वाला कैमरा चालू कीजिए।",
          "Selfie lene ke liye do ghumaavdaar teer wala button dabakar front camera chalu kijiye.",
        ),
      },
      {
        text: t(
          "Tap the small picture in the corner to see your photo. All photos are kept in the Gallery or Photos app.",
          "अपनी फ़ोटो देखने के लिए कोने में छोटी तस्वीर पर दबाइए। सारी फ़ोटो गैलरी या Photos ऐप में रहती हैं।",
          "Apni photo dekhne ke liye kone mein chhoti tasveer par tap kijiye. Saari photos Gallery ya Photos app mein rehti hain.",
        ),
      },
    ],
    practice: t(
      "Take a photo of a flower or a family member. Then open the Gallery and find the photo you just took.",
      "किसी फूल या परिवार के सदस्य की फ़ोटो लीजिए। फिर गैलरी खोलकर अभी ली गई फ़ोटो ढूँढिए।",
      "Kisi phool ya parivaar ke sadasya ki photo lijiye. Phir Gallery kholkar abhi li gayi photo dhoondhiye.",
    ),
    quiz: [
      {
        question: t(
          "How do you make the picture sharp before clicking?",
          "फ़ोटो लेने से पहले तस्वीर साफ़ कैसे करें?",
          "Photo lene se pehle tasveer saaf kaise karein?",
        ),
        options: [
          t("Tap on the face or object on the screen", "स्क्रीन पर चेहरे या चीज़ पर छूकर", "Screen par chehre ya cheez par touch karke"),
          t("Shake the phone", "फ़ोन हिलाकर", "Phone hila kar"),
          t("Turn the volume up", "आवाज़ बढ़ाकर", "Volume badha kar"),
        ],
        correctIndex: 0,
        explanation: t(
          "Tapping on the subject tells the camera what to focus on.",
          "जिस चीज़ पर छूते हैं, कैमरा उसी को साफ़ दिखाता है।",
          "Jis cheez par touch karte hain, camera usi ko saaf dikhata hai.",
        ),
      },
      {
        question: t(
          "Where are your photos saved?",
          "आपकी फ़ोटो कहाँ सेव होती हैं?",
          "Aapki photos kahan save hoti hain?",
        ),
        options: [
          t("In the Phone app", "फ़ोन ऐप में", "Phone app mein"),
          t("In the Gallery or Photos app", "गैलरी या Photos ऐप में", "Gallery ya Photos app mein"),
          t("In the Settings app", "सेटिंग्स ऐप में", "Settings app mein"),
        ],
        correctIndex: 1,
        explanation: t(
          "Every photo you take is stored in the Gallery or Photos app.",
          "आप जो भी फ़ोटो लेते हैं, वह गैलरी या Photos ऐप में रहती है।",
          "Aap jo bhi photo lete hain, woh Gallery ya Photos app mein rehti hai.",
        ),
      },
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    id: 'm1-install-apps',
    moduleId: 'smartphone',
    title: t("Installing applications", "ऐप डाउनलोड करना", "App install karna"),
    intro: t(
      "New apps should come only from the Google Play Store (or the App Store on iPhone). Never install an app file sent to you on WhatsApp or SMS.",
      "नए ऐप सिर्फ़ Google Play Store (iPhone में App Store) से ही लें। WhatsApp या SMS पर आई ऐप फ़ाइल कभी इंस्टॉल न करें।",
      "Naye apps sirf Google Play Store (iPhone mein App Store) se hi lijiye. WhatsApp ya SMS par aayi app file kabhi install na karein.",
    ),
    difficulty: 'beginner',
    durationMin: 7,
    illustration: 'app-store',
    steps: [
      {
        text: t(
          "Open the Play Store app. It has a coloured triangle. On iPhone, open the App Store.",
          "Play Store ऐप खोलिए। इस पर रंगीन तिकोन बना होता है। iPhone में App Store खोलिए।",
          "Play Store app kholiye. Is par rangeen tikon bana hota hai. iPhone mein App Store kholiye.",
        ),
        illustration: 'app-store',
      },
      {
        text: t(
          "Tap the search box at the top and type the app name.",
          "ऊपर खोज वाले खाने पर दबाइए और ऐप का नाम लिखिए।",
          "Upar search box par tap kijiye aur app ka naam likhiye.",
        ),
      },
      {
        text: t(
          "Before installing, check the maker's name, the number of downloads and the reviews.",
          "इंस्टॉल करने से पहले बनाने वाली कंपनी का नाम, डाउनलोड की संख्या और रिव्यू देखिए।",
          "Install karne se pehle banane wali company ka naam, downloads ki sankhya aur reviews dekhiye.",
        ),
        tip: t(
          "Fake apps copy real names. A bank app should be made by the bank itself.",
          "नकली ऐप असली नाम की नकल करते हैं। बैंक का ऐप उसी बैंक का बनाया होना चाहिए।",
          "Nakli apps asli naam ki nakal karte hain. Bank ka app usi bank ka banaya hona chahiye.",
        ),
        illustration: 'warning',
      },
      {
        text: t(
          "Tap Install (on iPhone, tap Get) and wait for it to finish.",
          "Install दबाइए (iPhone में Get) और पूरा होने तक रुकिए।",
          "Install dabaiye (iPhone mein Get) aur poora hone tak rukiye.",
        ),
      },
      {
        text: t(
          "Tap Open to start the app. It will also appear on your home screen.",
          "ऐप चालू करने के लिए Open दबाइए। यह होम स्क्रीन पर भी दिखने लगेगा।",
          "App chalu karne ke liye Open dabaiye. Yeh home screen par bhi dikhne lagega.",
        ),
      },
      {
        text: t(
          "If anyone sends you an app file (ending in .apk) on WhatsApp or SMS, do not open it. Delete it.",
          "अगर कोई WhatsApp या SMS पर ऐप फ़ाइल (.apk वाली) भेजे, तो उसे न खोलें। उसे डिलीट कर दें।",
          "Agar koi WhatsApp ya SMS par app file (.apk wali) bheje, to use na kholein. Use delete kar dein.",
        ),
        tip: t(
          "Such files can steal your OTPs and bank money, even if they look like they come from a bank or electricity office.",
          "ऐसी फ़ाइलें आपके OTP और बैंक के पैसे चुरा सकती हैं, चाहे वे बैंक या बिजली दफ़्तर की लगें।",
          "Aisi files aapke OTP aur bank ke paise chura sakti hain, chahe woh bank ya bijli daftar ki lagein.",
        ),
        illustration: 'warning',
      },
    ],
    practice: t(
      "Open the Play Store and search for a useful app, such as a weather app. Check the maker's name and reviews before you tap Install.",
      "Play Store खोलिए और कोई काम का ऐप खोजिए, जैसे मौसम वाला ऐप। Install दबाने से पहले बनाने वाले का नाम और रिव्यू देखिए।",
      "Play Store kholiye aur koi kaam ka app search kijiye, jaise mausam wala app. Install dabaane se pehle banane wale ka naam aur reviews dekhiye.",
    ),
    quiz: [
      {
        question: t(
          "Someone on WhatsApp sends you a file called 'Bank_KYC.apk' and asks you to install it. What should you do?",
          "WhatsApp पर कोई 'Bank_KYC.apk' नाम की फ़ाइल भेजकर इंस्टॉल करने को कहता है। आपको क्या करना चाहिए?",
          "WhatsApp par koi 'Bank_KYC.apk' naam ki file bhejkar install karne ko kehta hai. Aapko kya karna chahiye?",
        ),
        options: [
          t("Install it quickly", "जल्दी से इंस्टॉल कर लें", "Jaldi se install kar lein"),
          t("Do not open it, and delete it", "उसे न खोलें और डिलीट कर दें", "Use na kholein aur delete kar dein"),
          t("Forward it to friends", "दोस्तों को आगे भेज दें", "Doston ko aage bhej dein"),
        ],
        correctIndex: 1,
        explanation: t(
          "Banks never send app files on WhatsApp. Such files are used by fraudsters to steal money.",
          "बैंक कभी WhatsApp पर ऐप फ़ाइल नहीं भेजते। ऐसी फ़ाइलों से ठग पैसे चुराते हैं।",
          "Bank kabhi WhatsApp par app file nahi bhejte. Aisi files se thag paise churaate hain.",
        ),
      },
      {
        question: t(
          "Where should you install apps from on an Android phone?",
          "Android फ़ोन में ऐप कहाँ से इंस्टॉल करने चाहिए?",
          "Android phone mein apps kahan se install karne chahiye?",
        ),
        options: [
          t("Google Play Store", "Google Play Store", "Google Play Store"),
          t("Any website link", "किसी भी वेबसाइट लिंक से", "Kisi bhi website link se"),
          t("Files sent on SMS", "SMS पर आई फ़ाइलों से", "SMS par aayi files se"),
        ],
        correctIndex: 0,
        explanation: t(
          "The Play Store checks apps for safety. Links and files from others may be harmful.",
          "Play Store ऐप्स की सुरक्षा जाँचता है। दूसरों के भेजे लिंक और फ़ाइलें नुकसानदायक हो सकती हैं।",
          "Play Store apps ki suraksha jaanchta hai. Doosron ke bheje links aur files nuksaandeh ho sakte hain.",
        ),
      },
    ],
  },
];
