import type { L10n, Lesson } from '../../types/content';

/** Small helper so every string is written in all five languages. */
const t = (en: string, hi: string, hinglish: string, ur: string, gbm: string): L10n => ({
  en,
  hi,
  hinglish,
  ur,
  gbm,
});

export const smartphoneLessons: Lesson[] = [
  /* ---------------------------------------------------------------- */
  {
    id: 'm1-home-screen',
    moduleId: 'smartphone',
    title: t(
      "Understanding the home screen",
      "होम स्क्रीन को समझना",
      "Home screen ko samajhna",
      "ہوم اسکرین کو سمجھنا",
      "होम स्क्रीन थैं समझण",
    ),
    intro: t(
      "The home screen is the first screen you see when you unlock your phone. Let us learn what is on it.",
      "फ़ोन खोलते ही जो पहली स्क्रीन दिखती है, उसे होम स्क्रीन कहते हैं। आइए देखें उस पर क्या-क्या होता है।",
      "Phone kholte hi jo pehli screen dikhti hai, use home screen kehte hain. Aaiye dekhte hain us par kya-kya hota hai.",
      "فون کھولتے ہی جو پہلی اسکرین نظر آتی ہے، اسے ہوم اسکرین کہتے ہیں۔ آئیے دیکھیں اس پر کیا کیا ہوتا ہے۔",
      "फोन खोलदै ही जो पैलि स्क्रीन दिखेंद, वीं थैं होम स्क्रीन बोल्दन। आवा, देखदां वीं मा क्य-क्य छ।",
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
          "اسکرین کے سب سے اوپر دیکھیے۔ وہاں وقت، بیٹری اور سگنل کے نشان نظر آتے ہیں۔",
          "स्क्रीन का सबसे मथि देखा। वख टैम, बैटरी अर सिग्नल का निसाण दिखेंदन।",
        ),
        illustration: 'phone-home',
      },
      {
        text: t(
          "Each small picture on the screen is an app. Tap an app once to open it.",
          "स्क्रीन पर हर छोटी तस्वीर एक ऐप है। ऐप खोलने के लिए उस पर एक बार दबाइए।",
          "Screen par har chhoti tasveer ek app hai. App kholne ke liye us par ek baar tap kijiye.",
          "اسکرین پر ہر چھوٹی تصویر ایک ایپ ہے۔ ایپ کھولنے کے لیے اس پر ایک بار ٹیپ کیجیے۔",
          "स्क्रीन मा हर छ्वटि फोटो एक ऐप छ। ऐप खोलणा खातिर वैं फर एक बार दबा।",
        ),
        tip: t(
          "A light, single tap is enough. You do not need to press hard.",
          "हल्का सा एक बार छूना काफ़ी है। ज़ोर से दबाने की ज़रूरत नहीं।",
          "Halka sa ek baar chhoona kaafi hai. Zor se dabane ki zaroorat nahi.",
          "ہلکا سا ایک بار چھونا کافی ہے۔ زور سے دبانے کی ضرورت نہیں۔",
          "हल्कु सि एक बार छूण काफी छ। जोर से दबाण नी पड़दु।",
        ),
      },
      {
        text: t(
          "Swipe up from the bottom of the screen to see all the apps on your phone.",
          "फ़ोन के सारे ऐप देखने के लिए स्क्रीन के नीचे से उंगली ऊपर की ओर सरकाइए।",
          "Phone ke saare apps dekhne ke liye screen ke neeche se ungli upar ki taraf sarkaiye.",
          "فون کی سب ایپس دیکھنے کے لیے اسکرین کے نیچے سے اوپر کی طرف انگلی سرکائیے۔",
          "फोन का सब्या ऐप देखणा खातिर स्क्रीन का तौळ बटि मथि जनै उंगळि सरका।",
        ),
      },
      {
        text: t(
          "Swipe down from the top of the screen to see notifications and quick buttons like Wi-Fi and torch.",
          "स्क्रीन के ऊपर से उंगली नीचे सरकाइए। यहाँ नए संदेश और Wi-Fi, टॉर्च जैसे जल्दी वाले बटन दिखते हैं।",
          "Screen ke upar se ungli neeche sarkaiye. Yahan notifications aur Wi-Fi, torch jaise quick buttons dikhte hain.",
          "نوٹیفکیشن اور وائی فائی، ٹارچ جیسے فوری بٹن دیکھنے کے لیے اسکرین کے اوپر سے نیچے کی طرف انگلی سرکائیے۔",
          "सूचना अर वाई-फाई, टॉर्च जना बटन देखणा खातिर स्क्रीन का मथि बटि तौळ जनै उंगळि सरका।",
        ),
      },
      {
        text: t(
          "To come back to the home screen from any app, tap the Home button or swipe up from the bottom edge.",
          "किसी भी ऐप से होम स्क्रीन पर लौटने के लिए होम बटन दबाइए या नीचे के किनारे से ऊपर स्वाइप कीजिए।",
          "Kisi bhi app se home screen par lautne ke liye Home button dabaiye ya neeche ke kinaare se upar swipe kijiye.",
          "کسی بھی ایپ سے ہوم اسکرین پر واپس آنے کے لیے ہوم بٹن دبائیے، یا نیچے کے کنارے سے اوپر انگلی سرکائیے۔",
          "कै बि ऐप बटि होम स्क्रीन मा वापस आणा खातिर होम बटन दबा, या तौळ का किनारा बटि मथि उंगळि सरका।",
        ),
        tip: t(
          "Lost? Going back to the home screen is always safe.",
          "उलझन हो तो होम स्क्रीन पर लौट आइए। इससे कुछ नहीं बिगड़ता।",
          "Uljhan ho to home screen par laut aaiye. Isse kuch nahi bigadta.",
          "راستہ بھول گئے؟ ہوم اسکرین پر واپس جانا ہمیشہ محفوظ ہے۔",
          "बाटु भूलि गेन? होम स्क्रीन मा वापस जाण हमेशा ठीक छ।",
        ),
      },
    ],
    practice: t(
      "Unlock your phone, open the Camera app, then go back to the home screen. Now swipe down from the top and find the torch button.",
      "फ़ोन खोलिए, कैमरा ऐप खोलिए, फिर होम स्क्रीन पर लौटिए। अब ऊपर से नीचे स्वाइप करके टॉर्च का बटन ढूँढिए।",
      "Phone unlock kijiye, Camera app kholiye, phir home screen par lautiye. Ab upar se neeche swipe karke torch ka button dhoondhiye.",
      "فون کھولیے، کیمرا ایپ کھولیے، پھر ہوم اسکرین پر واپس آئیے۔ اب اوپر سے نیچے انگلی سرکائیے اور ٹارچ کا بٹن ڈھونڈیے۔",
      "फोन खोला, कैमरा ऐप खोला, फिर होम स्क्रीन मा वापस आवा। अब मथि बटि तौळ उंगळि सरका अर टॉर्च कु बटन खोजा।",
    ),
    quiz: [
      {
        question: t(
          "How do you open an app?",
          "ऐप कैसे खोलते हैं?",
          "App kaise kholte hain?",
          "ایپ کیسے کھولتے ہیں؟",
          "ऐप कनै खुलद?",
        ),
        options: [
          t("Tap it once", "उस पर एक बार दबाकर", "Us par ek baar tap karke", "اس پر ایک بار ٹیپ کریں", "वैं फर एक बार दबा"),
          t("Shake the phone", "फ़ोन हिलाकर", "Phone hila kar", "فون کو ہلائیں", "फोन थैं हिला"),
          t("Switch the phone off and on", "फ़ोन बंद करके फिर चालू करके", "Phone band karke phir chalu karke", "فون بند کر کے دوبارہ چالو کریں", "फोन बंद करिकै फिर चालू करा"),
        ],
        correctIndex: 0,
        explanation: t(
          "A single light tap on the app picture opens it.",
          "ऐप की तस्वीर पर हल्का सा एक बार छूने से ऐप खुल जाता है।",
          "App ki tasveer par halka sa ek baar chhoone se app khul jaata hai.",
          "ایپ کی تصویر پر ہلکا سا ایک بار ٹیپ کرنے سے وہ کھل جاتی ہے۔",
          "ऐप की फोटो फर हल्कु सि एक बार दबाण से ऐप खुलि जांद।",
        ),
      },
      {
        question: t(
          "Where can you see how much battery is left?",
          "बैटरी कितनी बची है, यह कहाँ दिखता है?",
          "Battery kitni bachi hai, yeh kahan dikhta hai?",
          "بیٹری کتنی باقی ہے، یہ کہاں نظر آتا ہے؟",
          "बैटरी कतगा बचीं छ, यु कख दिखेंद?",
        ),
        options: [
          t("At the bottom of the screen", "स्क्रीन के नीचे", "Screen ke neeche", "اسکرین کے نیچے", "स्क्रीन का तौळ"),
          t("At the top of the screen", "स्क्रीन के ऊपर", "Screen ke upar", "اسکرین کے اوپر", "स्क्रीन का मथि"),
          t("Inside the Camera app", "कैमरा ऐप के अंदर", "Camera app ke andar", "کیمرا ایپ کے اندر", "कैमरा ऐप का भितर"),
        ],
        correctIndex: 1,
        explanation: t(
          "The top bar shows the time, battery and network signal.",
          "ऊपर की पट्टी में समय, बैटरी और नेटवर्क दिखता है।",
          "Upar ki patti mein time, battery aur network dikhta hai.",
          "اوپر کی پٹی میں وقت، بیٹری اور نیٹ ورک سگنل نظر آتے ہیں۔",
          "मथि वळि पट्टी मा टैम, बैटरी अर नेटवर्क सिग्नल दिखेंदन।",
        ),
      },
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    id: 'm1-calls',
    moduleId: 'smartphone',
    title: t("Making calls", "कॉल करना", "Call karna", "فون کال کرنا", "फोन कॉल करण"),
    intro: t(
      "Calling someone is easy. You only need the Phone app and the number.",
      "किसी को कॉल करना आसान है। बस फ़ोन ऐप और नंबर चाहिए।",
      "Kisi ko call karna aasaan hai. Bas Phone app aur number chahiye.",
      "کسی کو فون کرنا آسان ہے۔ بس فون ایپ اور نمبر چاہیے۔",
      "कै थैं फोन करण सौंगु छ। बस फोन ऐप अर नंबर चैंद।",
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
          "فون ایپ کھولیے۔ اس پر عام طور پر ہرے رنگ کے فون کی تصویر ہوتی ہے۔",
          "फोन ऐप खोला। वैं फर अक्सर हरा रंग का फोन की फोटो होंद।",
        ),
        illustration: 'call',
      },
      {
        text: t(
          "Tap the keypad button to see the number buttons.",
          "नंबर वाले बटन देखने के लिए कीपैड बटन दबाइए।",
          "Number wale buttons dekhne ke liye keypad button dabaiye.",
          "نمبر کے بٹن دیکھنے کے لیے کی پیڈ کا بٹن دبائیے۔",
          "नंबर का बटन देखणा खातिर कीपैड कु बटन दबा।",
        ),
      },
      {
        text: t(
          "Type the full 10-digit mobile number.",
          "पूरा 10 अंकों का मोबाइल नंबर लिखिए।",
          "Poora 10 ank ka mobile number type kijiye.",
          "پورا 10 ہندسوں کا موبائل نمبر لکھیے۔",
          "पूरु 10 अंकों कु मोबाइल नंबर लेखा।",
        ),
        tip: t(
          "Made a mistake? Tap the small back arrow next to the number to erase one digit.",
          "गलती हो गई? नंबर के पास वाले छोटे तीर को दबाकर एक अंक मिटाइए।",
          "Galti ho gayi? Number ke paas wale chhote teer ko dabakar ek ank mitaiye.",
          "غلطی ہو گئی؟ ایک ہندسہ مٹانے کے لیے نمبر کے پاس چھوٹا پیچھے والا تیر دبائیے۔",
          "गलती ह्वे गे? एक अंक मिटौणा खातिर नंबर का बगल मा छ्वटु पैथर वळु तीर दबा।",
        ),
      },
      {
        text: t(
          "Tap the green call button to start the call.",
          "कॉल लगाने के लिए हरा कॉल बटन दबाइए।",
          "Call lagane ke liye hara call button dabaiye.",
          "کال شروع کرنے کے لیے ہرا کال بٹن دبائیے۔",
          "कॉल शुरू करणा खातिर हरु कॉल बटन दबा।",
        ),
      },
      {
        text: t(
          "To hear better, tap Speaker. When you are done, tap the red button to end the call.",
          "ठीक से सुनने के लिए स्पीकर दबाइए। बात पूरी होने पर लाल बटन दबाकर कॉल काटिए।",
          "Theek se sunne ke liye Speaker dabaiye. Baat poori hone par laal button dabakar call kaatiye.",
          "بہتر سننے کے لیے اسپیکر دبائیے۔ بات ختم ہو جائے تو کال بند کرنے کے لیے لال بٹن دبائیے۔",
          "साफ सुणना खातिर स्पीकर दबा। बात खतम ह्वे जौ त कॉल बंद करणा खातिर लाल बटन दबा।",
        ),
      },
    ],
    practice: t(
      "Call a family member by typing their number on the keypad. Turn on the speaker during the call, then end the call with the red button.",
      "परिवार के किसी सदस्य का नंबर कीपैड पर लिखकर कॉल कीजिए। बात करते समय स्पीकर चालू कीजिए, फिर लाल बटन से कॉल काटिए।",
      "Parivaar ke kisi sadasya ka number keypad par type karke call kijiye. Baat karte samay speaker on kijiye, phir laal button se call kaatiye.",
      "کی پیڈ پر نمبر لکھ کر گھر کے کسی فرد کو کال کیجیے۔ کال کے دوران اسپیکر چالو کیجیے، پھر لال بٹن سے کال بند کیجیے۔",
      "कीपैड मा नंबर लेखिकै घौर का कै आदिम थैं कॉल करा। कॉल का बीच मा स्पीकर चालू करा, फिर लाल बटन से कॉल बंद करा।",
    ),
    quiz: [
      {
        question: t(
          "Which button ends a call?",
          "कॉल किस बटन से कटती है?",
          "Call kis button se kat-ti hai?",
          "کون سا بٹن کال بند کرتا ہے؟",
          "कै बटन से कॉल बंद होंद?",
        ),
        options: [
          t("The green button", "हरा बटन", "Hara button", "ہرا بٹن", "हरु बटन"),
          t("The red button", "लाल बटन", "Laal button", "لال بٹن", "लाल बटन"),
          t("The volume button", "आवाज़ वाला बटन", "Volume button", "آواز کا بٹن", "आवाज कु बटन"),
        ],
        correctIndex: 1,
        explanation: t(
          "Green starts a call and red ends it.",
          "हरा बटन कॉल लगाता है और लाल बटन कॉल काटता है।",
          "Hara button call lagata hai aur laal button call kaat-ta hai.",
          "ہرا بٹن کال شروع کرتا ہے اور لال بٹن کال بند کرتا ہے۔",
          "हरु बटन कॉल शुरू करद अर लाल बटन कॉल बंद करद।",
        ),
      },
      {
        question: t(
          "You cannot hear the other person clearly. What can you tap?",
          "सामने वाले की आवाज़ साफ़ नहीं आ रही। आप क्या दबा सकते हैं?",
          "Saamne wale ki awaaz saaf nahi aa rahi. Aap kya daba sakte hain?",
          "آپ کو دوسرے شخص کی آواز صاف نہیں آ رہی۔ آپ کیا دبا سکتے ہیں؟",
          "तुम थैं दुसरा की आवाज साफ नी सुणेणी। क्य दबाण चैंद?",
        ),
        options: [
          t("Speaker", "स्पीकर", "Speaker", "اسپیکر", "स्पीकर"),
          t("Mute", "म्यूट", "Mute", "میوٹ", "म्यूट"),
          t("Keypad", "कीपैड", "Keypad", "کی پیڈ", "कीपैड"),
        ],
        correctIndex: 0,
        explanation: t(
          "Speaker makes the voice louder. Mute only stops the other person from hearing you.",
          "स्पीकर से आवाज़ तेज़ हो जाती है। म्यूट करने से सामने वाला आपकी आवाज़ नहीं सुन पाता।",
          "Speaker se awaaz tez ho jaati hai. Mute karne se saamne wala aapki awaaz nahi sun paata.",
          "اسپیکر آواز کو تیز کرتا ہے۔ میوٹ صرف دوسرے شخص کو آپ کی آواز سننے سے روکتا ہے۔",
          "स्पीकर आवाज थैं जोर कु करद। म्यूट सिर्फ दुसरा थैं तुमरि आवाज सुणन से रोकद।",
        ),
      },
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    id: 'm1-save-contacts',
    moduleId: 'smartphone',
    title: t("Saving contacts", "नंबर सेव करना", "Contact save karna", "رابطے محفوظ کرنا", "कॉन्टैक्ट सेव करण"),
    intro: t(
      "Save a number with a name, so you do not have to remember or type it again.",
      "नंबर को नाम के साथ सेव कर लीजिए, ताकि उसे याद रखना या बार-बार लिखना न पड़े।",
      "Number ko naam ke saath save kar lijiye, taaki use yaad rakhna ya baar-baar type karna na pade.",
      "نمبر کو نام کے ساتھ محفوظ کیجیے، تاکہ اسے یاد رکھنا یا دوبارہ لکھنا نہ پڑے۔",
      "नंबर थैं नौ का दगड़ सेव करा, ताकि वै थैं याद रखण या फिर से लेखण नी पड़ो।",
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
          "کانٹیکٹس ایپ کھولیے۔ یا فون ایپ کھول کر کانٹیکٹس دبائیے۔",
          "कॉन्टैक्ट्स ऐप खोला। या फोन ऐप खोलिकै कॉन्टैक्ट्स दबा।",
        ),
        illustration: 'contacts',
      },
      {
        text: t(
          "Tap the plus (+) button or 'Create contact'.",
          "प्लस (+) बटन या 'Create contact' दबाइए।",
          "Plus (+) button ya 'Create contact' par tap kijiye.",
          "جمع (+) کا بٹن یا 'Create contact' دبائیے۔",
          "प्लस (+) बटन या 'Create contact' दबा।",
        ),
      },
      {
        text: t(
          "Type the person's name in the Name box.",
          "नाम वाले खाने में उस व्यक्ति का नाम लिखिए।",
          "Naam wale khaane mein us vyakti ka naam likhiye.",
          "نام والے خانے میں اس شخص کا نام لکھیے۔",
          "Name वळा खाना मा वै आदिम कु नौ लेखा।",
        ),
        tip: t(
          "Add a word that helps you remember, like 'Ramesh Doctor' or 'Sunita Beti'.",
          "पहचान के लिए कोई शब्द जोड़ दीजिए, जैसे 'रमेश डॉक्टर' या 'सुनीता बेटी'।",
          "Pehchaan ke liye koi shabd jod dijiye, jaise 'Ramesh Doctor' ya 'Sunita Beti'.",
          "کوئی ایسا لفظ جوڑیے جو یاد رکھنے میں مدد کرے، جیسے 'Ramesh Doctor' یا 'Sunita Beti'۔",
          "क्वी इनु शब्द जोड़ा जो याद रखण मा मदद करो, जनु 'Ramesh Doctor' या 'Sunita Beti'।",
        ),
      },
      {
        text: t(
          "Type the mobile number in the Phone box.",
          "फ़ोन वाले खाने में मोबाइल नंबर लिखिए।",
          "Phone wale khaane mein mobile number likhiye.",
          "فون والے خانے میں موبائل نمبر لکھیے۔",
          "Phone वळा खाना मा मोबाइल नंबर लेखा।",
        ),
      },
      {
        text: t(
          "Tap Save. The contact now appears in your list.",
          "Save दबाइए। अब यह नंबर आपकी सूची में दिखेगा।",
          "Save dabaiye. Ab yeh contact aapki list mein dikhega.",
          "Save دبائیے۔ اب یہ رابطہ آپ کی فہرست میں نظر آئے گا۔",
          "Save दबा। अब यु कॉन्टैक्ट तुमरि लिस्ट मा दिखेलु।",
        ),
        tip: t(
          "A number that called you can also be saved. Open Recent calls, tap the number and choose 'Add contact'.",
          "जिस नंबर से कॉल आई थी, उसे भी सेव कर सकते हैं। हाल की कॉल्स खोलिए, नंबर दबाइए और 'Add contact' चुनिए।",
          "Jis number se call aayi thi, use bhi save kar sakte hain. Recent calls kholiye, number par tap kijiye aur 'Add contact' chuniye.",
          "جس نمبر سے آپ کو کال آئی ہو، اسے بھی محفوظ کر سکتے ہیں۔ حالیہ کالز کھولیے، نمبر دبائیے اور 'Add contact' چنیے۔",
          "जै नंबर बटि तुम थैं कॉल ऐ छै, वै थैं बि सेव करे सकेंद। Recent calls खोला, नंबर दबा अर 'Add contact' चुना।",
        ),
      },
    ],
    practice: t(
      "Save the number of your doctor or chemist with a clear name. Then search for that name in Contacts to check it is saved.",
      "अपने डॉक्टर या दवा वाले का नंबर साफ़ नाम के साथ सेव कीजिए। फिर कॉन्टैक्ट्स में वह नाम खोजकर देखिए कि नंबर सेव हुआ या नहीं।",
      "Apne doctor ya chemist ka number saaf naam ke saath save kijiye. Phir Contacts mein woh naam search karke dekhiye ki number save hua ya nahi.",
      "اپنے ڈاکٹر یا دوا والے کا نمبر صاف نام کے ساتھ محفوظ کیجیے۔ پھر کانٹیکٹس میں وہ نام ڈھونڈ کر دیکھیے کہ محفوظ ہوا یا نہیں۔",
      "अपणा डॉक्टर या दवै वळा कु नंबर साफ नौ का दगड़ सेव करा। फिर कॉन्टैक्ट्स मा वु नौ खोजिकै देखा कि सेव ह्वे कि नी।",
    ),
    quiz: [
      {
        question: t(
          "After typing the name and number, what must you tap?",
          "नाम और नंबर लिखने के बाद क्या दबाना ज़रूरी है?",
          "Naam aur number likhne ke baad kya dabana zaroori hai?",
          "نام اور نمبر لکھنے کے بعد کیا دبانا ضروری ہے؟",
          "नौ अर नंबर लेखण का बाद क्य दबाण जरूरी छ?",
        ),
        options: [
          t("Back", "पीछे वाला बटन", "Back", "واپس", "पैथर (Back)"),
          t("Save", "Save", "Save", "محفوظ کریں (Save)", "सेव (Save)"),
          t("Call", "कॉल", "Call", "کال", "कॉल"),
        ],
        correctIndex: 1,
        explanation: t(
          "If you do not tap Save, the contact is not stored.",
          "Save दबाए बिना नंबर सेव नहीं होता।",
          "Save dabaye bina contact save nahi hota.",
          "اگر آپ Save نہیں دبائیں گے تو رابطہ محفوظ نہیں ہوگا۔",
          "जु तुम Save नी दबैला, त कॉन्टैक्ट सेव नी होलु।",
        ),
      },
      {
        question: t(
          "Which is the most helpful name for a contact?",
          "कॉन्टैक्ट के लिए सबसे काम का नाम कौन-सा है?",
          "Contact ke liye sabse kaam ka naam kaun sa hai?",
          "رابطے کے لیے سب سے مددگار نام کون سا ہے؟",
          "कॉन्टैक्ट कु सबसे काम कु नौ कु छ?",
        ),
        options: [
          t("New number", "नया नंबर", "Naya number", "نیا نمبر", "नयु नंबर"),
          t("Only the first letter, like 'R'", "सिर्फ़ पहला अक्षर, जैसे 'R'", "Sirf pehla akshar, jaise 'R'", "صرف پہلا حرف، جیسے 'R'", "सिर्फ पैलु अक्षर, जनु 'R'"),
          t("Name with a hint, like 'Ramesh Doctor'", "पहचान के साथ नाम, जैसे 'रमेश डॉक्टर'", "Pehchaan ke saath naam, jaise 'Ramesh Doctor'", "اشارے کے ساتھ نام، جیسے 'Ramesh Doctor'", "पछ्याण का दगड़ नौ, जनु 'Ramesh Doctor'"),
        ],
        correctIndex: 2,
        explanation: t(
          "A clear name with a hint helps you find the right person quickly.",
          "पहचान वाला साफ़ नाम सही व्यक्ति को जल्दी ढूँढने में मदद करता है।",
          "Pehchaan wala saaf naam sahi vyakti ko jaldi dhoondhne mein madad karta hai.",
          "اشارے کے ساتھ صاف نام سے صحیح شخص جلدی مل جاتا ہے۔",
          "पछ्याण का दगड़ साफ नौ से सही आदिम जल्दी मिलि जांद।",
        ),
      },
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    id: 'm1-wifi',
    moduleId: 'smartphone',
    title: t("Connecting to Wi-Fi", "Wi-Fi से जुड़ना", "Wi-Fi se judna", "وائی فائی سے جوڑنا", "वाई-फाई से जोड़ण"),
    intro: t(
      "Wi-Fi lets you use the internet at home without using your mobile data.",
      "Wi-Fi से आप घर पर मोबाइल डेटा खर्च किए बिना इंटरनेट चला सकते हैं।",
      "Wi-Fi se aap ghar par mobile data kharch kiye bina internet chala sakte hain.",
      "وائی فائی سے آپ گھر پر اپنا موبائل ڈیٹا خرچ کیے بغیر انٹرنیٹ چلا سکتے ہیں۔",
      "वाई-फाई से घौर मा अपणु मोबाइल डेटा खर्च करयां बिना इंटरनेट चलदु।",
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
          "سیٹنگز ایپ کھولیے۔ یہ ایک چھوٹے پہیے (گراری) جیسی نظر آتی ہے۔",
          "सेटिंग्स ऐप खोला। यु एक छ्वटा पहिया (गरारी) जनु दिखेंद।",
        ),
      },
      {
        text: t(
          "Tap Wi-Fi. On some phones it is inside 'Network' or 'Connections'.",
          "Wi-Fi पर दबाइए। कुछ फ़ोन में यह 'Network' या 'Connections' के अंदर होता है।",
          "Wi-Fi par tap kijiye. Kuch phones mein yeh 'Network' ya 'Connections' ke andar hota hai.",
          "وائی فائی دبائیے۔ کچھ فونوں میں یہ 'Network' یا 'Connections' کے اندر ہوتا ہے۔",
          "वाई-फाई दबा। कुछ फोनों मा यु 'Network' या 'Connections' का भितर होंद।",
        ),
        illustration: 'wifi',
      },
      {
        text: t(
          "Turn the Wi-Fi switch on. A list of Wi-Fi names will appear.",
          "Wi-Fi का बटन चालू कीजिए। Wi-Fi के नामों की सूची दिखेगी।",
          "Wi-Fi ka switch on kijiye. Wi-Fi ke naamon ki list dikhegi.",
          "وائی فائی کا سوئچ چالو کیجیے۔ وائی فائی کے ناموں کی فہرست آ جائے گی۔",
          "वाई-फाई कु स्विच चालू करा। वाई-फाई का नौं की लिस्ट ऐ जालि।",
        ),
      },
      {
        text: t(
          "Tap the name of your home Wi-Fi.",
          "अपने घर के Wi-Fi के नाम पर दबाइए।",
          "Apne ghar ke Wi-Fi ke naam par tap kijiye.",
          "اپنے گھر کے وائی فائی کا نام دبائیے۔",
          "अपणा घौर का वाई-फाई कु नौ दबा।",
        ),
        tip: t(
          "The name and password are often printed on a sticker on the Wi-Fi box (router).",
          "Wi-Fi का नाम और पासवर्ड अक्सर Wi-Fi डिब्बे (राउटर) पर लगे स्टिकर पर लिखा होता है।",
          "Wi-Fi ka naam aur password aksar Wi-Fi dibbe (router) par lage sticker par likha hota hai.",
          "نام اور پاس ورڈ اکثر وائی فائی کے ڈبے (راؤٹر) پر لگے اسٹیکر پر لکھے ہوتے ہیں۔",
          "नौ अर पासवर्ड अक्सर वाई-फाई का डब्बा (राउटर) फर लग्यां स्टिकर मा लिख्यां होंदन।",
        ),
      },
      {
        text: t(
          "Type the password carefully and tap Connect. When it says 'Connected', you are online.",
          "पासवर्ड ध्यान से लिखिए और Connect दबाइए। 'Connected' लिखा आए तो इंटरनेट चालू है।",
          "Password dhyaan se likhiye aur Connect dabaiye. 'Connected' likha aaye to internet chalu hai.",
          "پاس ورڈ دھیان سے لکھیے اور Connect دبائیے۔ جب 'Connected' لکھا آئے تو آپ آن لائن ہیں۔",
          "पासवर्ड ध्यान से लेखा अर Connect दबा। जब 'Connected' लिख्यूं ऐ जौ, त तुम ऑनलाइन छन।",
        ),
        tip: t(
          "Avoid banking or payments on free public Wi-Fi at stations or shops.",
          "स्टेशन या दुकान के मुफ़्त Wi-Fi पर बैंकिंग या पेमेंट न करें।",
          "Station ya dukaan ke free Wi-Fi par banking ya payment na karein.",
          "اسٹیشن یا دکان کے مفت عوامی وائی فائی پر بینک یا پیسوں کا کام نہ کیجیے۔",
          "स्टेशन या दुकान का मुफ्त वाई-फाई मा बैंक या पैसा कु काम नी करा।",
        ),
      },
    ],
    practice: t(
      "Connect your phone to your home Wi-Fi. Then swipe down from the top of the screen and check that the Wi-Fi symbol is shown.",
      "अपने फ़ोन को घर के Wi-Fi से जोड़िए। फिर स्क्रीन के ऊपर से नीचे स्वाइप करके देखिए कि Wi-Fi का निशान दिख रहा है।",
      "Apne phone ko ghar ke Wi-Fi se jodiye. Phir screen ke upar se neeche swipe karke dekhiye ki Wi-Fi ka nishaan dikh raha hai.",
      "اپنا فون گھر کے وائی فائی سے جوڑیے۔ پھر اسکرین کے اوپر سے نیچے انگلی سرکائیے اور دیکھیے کہ وائی فائی کا نشان نظر آ رہا ہے۔",
      "अपणु फोन घौर का वाई-फाई से जोड़ा। फिर स्क्रीन का मथि बटि तौळ उंगळि सरका अर देखा कि वाई-फाई कु निसाण दिखेणु छ।",
    ),
    quiz: [
      {
        question: t(
          "Where do you usually find the Wi-Fi option?",
          "Wi-Fi का विकल्प अक्सर कहाँ मिलता है?",
          "Wi-Fi ka option aksar kahan milta hai?",
          "وائی فائی کا آپشن عام طور پر کہاں ملتا ہے؟",
          "वाई-फाई कु बटन अक्सर कख मिलद?",
        ),
        options: [
          t("In the Settings app", "सेटिंग्स ऐप में", "Settings app mein", "سیٹنگز ایپ میں", "सेटिंग्स ऐप मा"),
          t("In the Camera app", "कैमरा ऐप में", "Camera app mein", "کیمرا ایپ میں", "कैमरा ऐप मा"),
          t("In the Contacts app", "कॉन्टैक्ट्स ऐप में", "Contacts app mein", "کانٹیکٹس ایپ میں", "कॉन्टैक्ट्स ऐप मा"),
        ],
        correctIndex: 0,
        explanation: t(
          "Wi-Fi is turned on and chosen from the Settings app.",
          "Wi-Fi सेटिंग्स ऐप से चालू किया और चुना जाता है।",
          "Wi-Fi Settings app se on kiya aur chuna jaata hai.",
          "وائی فائی سیٹنگز ایپ سے چالو کیا اور چنا جاتا ہے۔",
          "वाई-फाई सेटिंग्स ऐप बटि चालू करे जांद अर चुने जांद।",
        ),
      },
      {
        question: t(
          "Is it safe to do bank payments on free Wi-Fi at a railway station?",
          "क्या रेलवे स्टेशन के मुफ़्त Wi-Fi पर बैंक पेमेंट करना सुरक्षित है?",
          "Kya railway station ke free Wi-Fi par bank payment karna safe hai?",
          "کیا ریلوے اسٹیشن کے مفت وائی فائی پر بینک کی ادائیگی کرنا محفوظ ہے؟",
          "क्य रेलवे स्टेशन का मुफ्त वाई-फाई मा बैंक कु पैसा भेजण ठीक छ?",
        ),
        options: [
          t("Yes, always", "हाँ, हमेशा", "Haan, hamesha", "ہاں، ہمیشہ", "हाँ, हमेशा"),
          t("No, it is better to avoid it", "नहीं, इससे बचना बेहतर है", "Nahi, isse bachna behtar hai", "نہیں، اس سے بچنا بہتر ہے", "ना, येसे बचण ठीक छ"),
          t("Only at night", "सिर्फ़ रात में", "Sirf raat mein", "صرف رات کو", "सिर्फ रात मा"),
        ],
        correctIndex: 1,
        explanation: t(
          "Public Wi-Fi is open to many people. Use your home Wi-Fi or mobile data for money matters.",
          "सार्वजनिक Wi-Fi बहुत लोग इस्तेमाल करते हैं। पैसों के काम के लिए घर का Wi-Fi या मोबाइल डेटा इस्तेमाल करें।",
          "Public Wi-Fi bahut log use karte hain. Paison ke kaam ke liye ghar ka Wi-Fi ya mobile data use karein.",
          "عوامی وائی فائی بہت سے لوگوں کے لیے کھلا ہوتا ہے۔ پیسوں کے کام کے لیے گھر کا وائی فائی یا موبائل ڈیٹا استعمال کیجیے۔",
          "सार्वजनिक वाई-फाई भौत लोखु कु खुल्यूं होंद। पैसा का काम खातिर घौर कु वाई-फाई या मोबाइल डेटा चलावा।",
        ),
      },
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    id: 'm1-text-size',
    moduleId: 'smartphone',
    title: t("Adjusting text size", "अक्षरों का आकार बड़ा करना", "Text size bada karna", "حروف کا سائز بدلنا", "अक्षरों कु साइज बदलण"),
    intro: t(
      "If the letters on your phone are too small, you can make them bigger in a few steps.",
      "अगर फ़ोन के अक्षर बहुत छोटे लगते हैं, तो आप उन्हें कुछ ही कदमों में बड़ा कर सकते हैं।",
      "Agar phone ke akshar bahut chhote lagte hain, to aap unhe kuch hi steps mein bada kar sakte hain.",
      "اگر فون کے حروف بہت چھوٹے ہیں تو آپ چند قدموں میں انہیں بڑا کر سکتے ہیں۔",
      "जु फोन का अक्षर भौत छ्वटा छन, त कुछ कदमों मा ऊं थैं बड़ा करे सकेंद।",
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
          "سیٹنگز ایپ کھولیے۔",
          "सेटिंग्स ऐप खोला।",
        ),
      },
      {
        text: t(
          "Tap Display. On an iPhone, tap 'Display & Brightness'.",
          "Display पर दबाइए। iPhone में 'Display & Brightness' पर दबाइए।",
          "Display par tap kijiye. iPhone mein 'Display & Brightness' par tap kijiye.",
          "Display دبائیے۔ آئی فون پر 'Display & Brightness' دبائیے۔",
          "Display दबा। आईफोन मा 'Display & Brightness' दबा।",
        ),
      },
      {
        text: t(
          "Tap 'Font size' (on iPhone, 'Text Size').",
          "'Font size' पर दबाइए (iPhone में 'Text Size')।",
          "'Font size' par tap kijiye (iPhone mein 'Text Size').",
          "'Font size' دبائیے (آئی فون پر 'Text Size')۔",
          "'Font size' दबा (आईफोन मा 'Text Size')।",
        ),
        illustration: 'text-size',
        tip: t(
          "Cannot find it? Use the search box at the top of Settings and type 'font'.",
          "नहीं मिल रहा? सेटिंग्स में ऊपर खोज वाले खाने में 'font' लिखिए।",
          "Nahi mil raha? Settings mein upar search box mein 'font' likhiye.",
          "نہیں مل رہا؟ سیٹنگز کے اوپر سرچ والے خانے میں 'font' لکھیے۔",
          "नी मिलणु? सेटिंग्स का मथि सर्च वळा खाना मा 'font' लेखा।",
        ),
      },
      {
        text: t(
          "Move the slider to the right to make the letters bigger.",
          "अक्षर बड़े करने के लिए स्लाइडर को दाईं ओर सरकाइए।",
          "Akshar bade karne ke liye slider ko daayi taraf sarkaiye.",
          "حروف بڑے کرنے کے لیے سلائیڈر کو دائیں طرف سرکائیے۔",
          "अक्षर बड़ा करणा खातिर स्लाइडर थैं दैंणा जनै सरका।",
        ),
      },
      {
        text: t(
          "Check the sample text. When it is easy to read, go back. The change is saved on its own.",
          "नमूने वाला लिखा देखिए। जब आसानी से पढ़ा जाए तो वापस आ जाइए। बदलाव अपने आप सेव हो जाता है।",
          "Sample text dekhiye. Jab aasaani se padha jaaye to wapas aa jaiye. Badlaav apne aap save ho jaata hai.",
          "نمونے کی تحریر دیکھیے۔ جب پڑھنا آسان ہو جائے تو واپس جائیے۔ تبدیلی خود محفوظ ہو جاتی ہے۔",
          "नमूना वळु लिख्यूं देखा। जब पढ़ण सौंगु ह्वे जौ, त पैथर जावा। बदलाव अफ्वी सेव ह्वे जांद।",
        ),
        tip: t(
          "Many Android phones also have 'Display size' or 'Screen zoom' to make everything bigger.",
          "कई Android फ़ोन में 'Display size' या 'Screen zoom' भी होता है, जिससे सब कुछ बड़ा दिखता है।",
          "Kai Android phones mein 'Display size' ya 'Screen zoom' bhi hota hai, jisse sab kuch bada dikhta hai.",
          "بہت سے اینڈرائیڈ فونوں میں سب کچھ بڑا کرنے کے لیے 'Display size' یا 'Screen zoom' بھی ہوتا ہے۔",
          "भौत सा एंड्रॉयड फोनों मा सब कुछ बड़ु करणा खातिर 'Display size' या 'Screen zoom' बि होंद।",
        ),
      },
    ],
    practice: t(
      "Make the text size on your phone one step bigger. Then open your messages and check if they are easier to read.",
      "अपने फ़ोन के अक्षर एक दर्जा बड़े कीजिए। फिर अपने संदेश खोलकर देखिए कि पढ़ना आसान हुआ या नहीं।",
      "Apne phone ka text size ek step bada kijiye. Phir apne messages kholkar dekhiye ki padhna aasaan hua ya nahi.",
      "اپنے فون کے حروف ایک درجہ بڑے کیجیے۔ پھر اپنے میسج کھول کر دیکھیے کہ پڑھنا آسان ہوا یا نہیں۔",
      "अपणा फोन का अक्षर एक दर्जा बड़ा करा। फिर अपणा मैसेज खोलिकै देखा कि पढ़ण सौंगु ह्वे कि नी।",
    ),
    quiz: [
      {
        question: t(
          "Which app do you open to change the text size?",
          "अक्षरों का आकार बदलने के लिए कौन-सा ऐप खोलते हैं?",
          "Text size badalne ke liye kaun sa app kholte hain?",
          "حروف کا سائز بدلنے کے لیے کون سی ایپ کھولتے ہیں؟",
          "अक्षरों कु साइज बदलणा खातिर कु ऐप खोलण?",
        ),
        options: [
          t("Phone", "फ़ोन", "Phone", "فون", "फोन"),
          t("Settings", "सेटिंग्स", "Settings", "سیٹنگز", "सेटिंग्स"),
          t("Camera", "कैमरा", "Camera", "کیمرا", "कैमरा"),
        ],
        correctIndex: 1,
        explanation: t(
          "Text size is changed in Settings, under Display.",
          "अक्षरों का आकार सेटिंग्स में Display के अंदर बदला जाता है।",
          "Text size Settings mein Display ke andar badla jaata hai.",
          "حروف کا سائز سیٹنگز میں Display کے اندر بدلا جاتا ہے۔",
          "अक्षरों कु साइज सेटिंग्स मा Display का भितर बदले जांद।",
        ),
      },
      {
        question: t(
          "Which way do you move the slider to make letters bigger?",
          "अक्षर बड़े करने के लिए स्लाइडर किस ओर सरकाते हैं?",
          "Akshar bade karne ke liye slider kis taraf sarkaate hain?",
          "حروف بڑے کرنے کے لیے سلائیڈر کو کس طرف سرکاتے ہیں؟",
          "अक्षर बड़ा करणा खातिर स्लाइडर थैं कै जनै सरकाण?",
        ),
        options: [
          t("To the left", "बाईं ओर", "Baayi taraf", "بائیں طرف", "बौं जनै"),
          t("To the right", "दाईं ओर", "Daayi taraf", "دائیں طرف", "दैंणा जनै"),
          t("It cannot be moved", "यह सरकता ही नहीं", "Yeh sarakta hi nahi", "یہ سرکتا ہی نہیں", "यु सरकदु ही नी"),
        ],
        correctIndex: 1,
        explanation: t(
          "Moving the slider to the right makes the text larger.",
          "स्लाइडर को दाईं ओर सरकाने से अक्षर बड़े होते हैं।",
          "Slider ko daayi taraf sarkaane se akshar bade hote hain.",
          "سلائیڈر دائیں طرف سرکانے سے حروف بڑے ہو جاتے ہیں۔",
          "स्लाइडर दैंणा जनै सरकाण से अक्षर बड़ा ह्वे जांदन।",
        ),
      },
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    id: 'm1-camera',
    moduleId: 'smartphone',
    title: t("Using the camera", "कैमरा चलाना", "Camera chalana", "کیمرا چلانا", "कैमरा चलौण"),
    intro: t(
      "Your phone camera can take clear photos of family, places and even documents.",
      "फ़ोन के कैमरे से आप परिवार, जगहों और कागज़ों की भी साफ़ फ़ोटो ले सकते हैं।",
      "Phone ke camera se aap parivaar, jagahon aur kaagazon ki bhi saaf photo le sakte hain.",
      "آپ کے فون کا کیمرا گھر والوں، جگہوں اور کاغذات کی بھی صاف تصویریں لے سکتا ہے۔",
      "तुमरा फोन कु कैमरा परिवार, जगों अर कागजों की बि साफ फोटो खैंच सकद।",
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
          "کیمرا ایپ کھولیے۔",
          "कैमरा ऐप खोला।",
        ),
        illustration: 'camera',
      },
      {
        text: t(
          "Hold the phone steady with both hands and point it at what you want to click.",
          "फ़ोन को दोनों हाथों से स्थिर पकड़िए और जिसकी फ़ोटो लेनी है उसकी ओर रखिए।",
          "Phone ko dono haathon se sthir pakadiye aur jiski photo leni hai uski taraf rakhiye.",
          "فون کو دونوں ہاتھوں سے سیدھا پکڑیے اور جس چیز کی تصویر لینی ہے اس کی طرف رکھیے۔",
          "फोन थैं द्वी हाथों से सीधु पकड़ा अर जैकी फोटो खैंचण, वै जनै रखा।",
        ),
      },
      {
        text: t(
          "Tap on the screen where the face or object is, so it becomes sharp.",
          "स्क्रीन पर जहाँ चेहरा या चीज़ है वहाँ छूइए, ताकि वह साफ़ दिखे।",
          "Screen par jahan chehra ya cheez hai wahan touch kijiye, taaki woh saaf dikhe.",
          "اسکرین پر جہاں چہرہ یا چیز ہے وہاں ٹیپ کیجیے، تاکہ وہ صاف نظر آئے۔",
          "स्क्रीन मा जख मुख या चीज छ, वख दबा, ताकि वा साफ दिखो।",
        ),
      },
      {
        text: t(
          "Tap the big round button at the bottom to take the photo.",
          "फ़ोटो लेने के लिए नीचे वाला बड़ा गोल बटन दबाइए।",
          "Photo lene ke liye neeche wala bada gol button dabaiye.",
          "تصویر لینے کے لیے نیچے بڑا گول بٹن دبائیے۔",
          "फोटो खैंचणा खातिर तौळ बड़ु गोल बटन दबा।",
        ),
        tip: t(
          "To take a selfie, tap the button with two curved arrows to switch to the front camera.",
          "सेल्फ़ी लेने के लिए दो घुमावदार तीर वाला बटन दबाकर सामने वाला कैमरा चालू कीजिए।",
          "Selfie lene ke liye do ghumaavdaar teer wala button dabakar front camera chalu kijiye.",
          "سیلفی لینے کے لیے دو مڑے ہوئے تیروں والا بٹن دبا کر سامنے کا کیمرا چالو کیجیے۔",
          "सेल्फी खातिर द्वी मुड़्यां तीरों वळु बटन दबैकि अगनै कु कैमरा चालू करा।",
        ),
      },
      {
        text: t(
          "Tap the small picture in the corner to see your photo. All photos are kept in the Gallery or Photos app.",
          "अपनी फ़ोटो देखने के लिए कोने में छोटी तस्वीर पर दबाइए। सारी फ़ोटो गैलरी या Photos ऐप में रहती हैं।",
          "Apni photo dekhne ke liye kone mein chhoti tasveer par tap kijiye. Saari photos Gallery ya Photos app mein rehti hain.",
          "اپنی تصویر دیکھنے کے لیے کونے کی چھوٹی تصویر دبائیے۔ سب تصویریں گیلری یا Photos ایپ میں رہتی ہیں۔",
          "अपणि फोटो देखणा खातिर कूणा की छ्वटि फोटो दबा। सब्या फोटो गैलरी या Photos ऐप मा रौंदन।",
        ),
      },
    ],
    practice: t(
      "Take a photo of a flower or a family member. Then open the Gallery and find the photo you just took.",
      "किसी फूल या परिवार के सदस्य की फ़ोटो लीजिए। फिर गैलरी खोलकर अभी ली गई फ़ोटो ढूँढिए।",
      "Kisi phool ya parivaar ke sadasya ki photo lijiye. Phir Gallery kholkar abhi li gayi photo dhoondhiye.",
      "کسی پھول یا گھر کے فرد کی تصویر لیجیے۔ پھر گیلری کھول کر ابھی لی ہوئی تصویر ڈھونڈیے۔",
      "कै फूल या घौर का आदिम की फोटो खैंचा। फिर गैलरी खोलिकै अबि खैंचीं फोटो खोजा।",
    ),
    quiz: [
      {
        question: t(
          "How do you make the picture sharp before clicking?",
          "फ़ोटो लेने से पहले तस्वीर साफ़ कैसे करें?",
          "Photo lene se pehle tasveer saaf kaise karein?",
          "تصویر لینے سے پہلے اسے صاف کیسے کرتے ہیں؟",
          "फोटो खैंचण से पैलि वीं थैं साफ कनै करण?",
        ),
        options: [
          t("Tap on the face or object on the screen", "स्क्रीन पर चेहरे या चीज़ पर छूकर", "Screen par chehre ya cheez par touch karke", "اسکرین پر چہرے یا چیز پر ٹیپ کریں", "स्क्रीन मा मुख या चीज फर दबा"),
          t("Shake the phone", "फ़ोन हिलाकर", "Phone hila kar", "فون کو ہلائیں", "फोन थैं हिला"),
          t("Turn the volume up", "आवाज़ बढ़ाकर", "Volume badha kar", "آواز بڑھائیں", "आवाज बढ़ावा"),
        ],
        correctIndex: 0,
        explanation: t(
          "Tapping on the subject tells the camera what to focus on.",
          "जिस चीज़ पर छूते हैं, कैमरा उसी को साफ़ दिखाता है।",
          "Jis cheez par touch karte hain, camera usi ko saaf dikhata hai.",
          "جس چیز پر ٹیپ کرتے ہیں، کیمرا اسی پر فوکس کرتا ہے۔",
          "जै चीज फर दबौंदन, कैमरा वैं फर ही फोकस करद।",
        ),
      },
      {
        question: t(
          "Where are your photos saved?",
          "आपकी फ़ोटो कहाँ सेव होती हैं?",
          "Aapki photos kahan save hoti hain?",
          "آپ کی تصویریں کہاں محفوظ ہوتی ہیں؟",
          "तुमरि फोटो कख सेव होंदन?",
        ),
        options: [
          t("In the Phone app", "फ़ोन ऐप में", "Phone app mein", "فون ایپ میں", "फोन ऐप मा"),
          t("In the Gallery or Photos app", "गैलरी या Photos ऐप में", "Gallery ya Photos app mein", "گیلری یا Photos ایپ میں", "गैलरी या Photos ऐप मा"),
          t("In the Settings app", "सेटिंग्स ऐप में", "Settings app mein", "سیٹنگز ایپ میں", "सेटिंग्स ऐप मा"),
        ],
        correctIndex: 1,
        explanation: t(
          "Every photo you take is stored in the Gallery or Photos app.",
          "आप जो भी फ़ोटो लेते हैं, वह गैलरी या Photos ऐप में रहती है।",
          "Aap jo bhi photo lete hain, woh Gallery ya Photos app mein rehti hai.",
          "آپ کی لی ہوئی ہر تصویر گیلری یا Photos ایپ میں رہتی ہے۔",
          "तुमरि खैंचीं हर फोटो गैलरी या Photos ऐप मा रौंद।",
        ),
      },
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    id: 'm1-install-apps',
    moduleId: 'smartphone',
    title: t("Installing applications", "ऐप डाउनलोड करना", "App install karna", "ایپ انسٹال کرنا", "ऐप इंस्टॉल करण"),
    intro: t(
      "New apps should come only from the Google Play Store (or the App Store on iPhone). Never install an app file sent to you on WhatsApp or SMS.",
      "नए ऐप सिर्फ़ Google Play Store (iPhone में App Store) से ही लें। WhatsApp या SMS पर आई ऐप फ़ाइल कभी इंस्टॉल न करें।",
      "Naye apps sirf Google Play Store (iPhone mein App Store) se hi lijiye. WhatsApp ya SMS par aayi app file kabhi install na karein.",
      "نئی ایپس صرف گوگل پلے اسٹور سے لیجیے (آئی فون پر ایپ اسٹور سے)۔ واٹس ایپ یا ایس ایم ایس پر بھیجی گئی ایپ فائل کبھی انسٹال نہ کیجیے۔",
      "नयां ऐप सिर्फ गूगल प्ले स्टोर बटि ल्यावा (आईफोन मा ऐप स्टोर बटि)। वॉट्सऐप या SMS मा भेज्यूं ऐप फाइल कबि इंस्टॉल नी करा।",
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
          "پلے اسٹور ایپ کھولیے۔ اس پر رنگین تکون بنی ہوتی ہے۔ آئی فون پر ایپ اسٹور کھولیے۔",
          "प्ले स्टोर ऐप खोला। वैं फर रंगीन तिकोण बण्यूं होंद। आईफोन मा ऐप स्टोर खोला।",
        ),
        illustration: 'app-store',
      },
      {
        text: t(
          "Tap the search box at the top and type the app name.",
          "ऊपर खोज वाले खाने पर दबाइए और ऐप का नाम लिखिए।",
          "Upar search box par tap kijiye aur app ka naam likhiye.",
          "اوپر سرچ والا خانہ دبائیے اور ایپ کا نام لکھیے۔",
          "मथि सर्च वळु खाना दबा अर ऐप कु नौ लेखा।",
        ),
      },
      {
        text: t(
          "Before installing, check the maker's name, the number of downloads and the reviews.",
          "इंस्टॉल करने से पहले बनाने वाली कंपनी का नाम, डाउनलोड की संख्या और रिव्यू देखिए।",
          "Install karne se pehle banane wali company ka naam, downloads ki sankhya aur reviews dekhiye.",
          "انسٹال کرنے سے پہلے بنانے والے کا نام، ڈاؤن لوڈ کی تعداد اور ریویو دیکھیے۔",
          "इंस्टॉल करण से पैलि बणौण वळा कु नौ, डाउनलोड की गिनती अर रिव्यू देखा।",
        ),
        tip: t(
          "Fake apps copy real names. A bank app should be made by the bank itself.",
          "नकली ऐप असली नाम की नकल करते हैं। बैंक का ऐप उसी बैंक का बनाया होना चाहिए।",
          "Nakli apps asli naam ki nakal karte hain. Bank ka app usi bank ka banaya hona chahiye.",
          "نقلی ایپس اصلی ناموں کی نقل کرتی ہیں۔ بینک کی ایپ خود بینک کی بنائی ہوئی ہونی چاہیے۔",
          "नकली ऐप असली नौं की नकल करदन। बैंक कु ऐप खुद बैंक कु बणायूं होण चैंद।",
        ),
        illustration: 'warning',
      },
      {
        text: t(
          "Tap Install (on iPhone, tap Get) and wait for it to finish.",
          "Install दबाइए (iPhone में Get) और पूरा होने तक रुकिए।",
          "Install dabaiye (iPhone mein Get) aur poora hone tak rukiye.",
          "Install دبائیے (آئی فون پر Get) اور مکمل ہونے کا انتظار کیجیے۔",
          "Install दबा (आईफोन मा Get) अर पूरु होण तक रुका।",
        ),
      },
      {
        text: t(
          "Tap Open to start the app. It will also appear on your home screen.",
          "ऐप चालू करने के लिए Open दबाइए। यह होम स्क्रीन पर भी दिखने लगेगा।",
          "App chalu karne ke liye Open dabaiye. Yeh home screen par bhi dikhne lagega.",
          "ایپ چلانے کے لیے Open دبائیے۔ یہ ہوم اسکرین پر بھی آ جائے گی۔",
          "ऐप चलौणा खातिर Open दबा। यु होम स्क्रीन मा बि ऐ जालु।",
        ),
      },
      {
        text: t(
          "If anyone sends you an app file (ending in .apk) on WhatsApp or SMS, do not open it. Delete it.",
          "अगर कोई WhatsApp या SMS पर ऐप फ़ाइल (.apk वाली) भेजे, तो उसे न खोलें। उसे डिलीट कर दें।",
          "Agar koi WhatsApp ya SMS par app file (.apk wali) bheje, to use na kholein. Use delete kar dein.",
          "اگر کوئی آپ کو واٹس ایپ یا ایس ایم ایس پر ایپ فائل (جس کے آخر میں .apk ہو) بھیجے تو اسے نہ کھولیے۔ اسے ڈیلیٹ کر دیجیے۔",
          "जु क्वी तुम थैं वॉट्सऐप या SMS मा ऐप फाइल (जैका आखिर मा .apk हो) भेजो, त वीं थैं नी खोला। वीं थैं डिलीट करि द्या।",
        ),
        tip: t(
          "Such files can steal your OTPs and bank money, even if they look like they come from a bank or electricity office.",
          "ऐसी फ़ाइलें आपके OTP और बैंक के पैसे चुरा सकती हैं, चाहे वे बैंक या बिजली दफ़्तर की लगें।",
          "Aisi files aapke OTP aur bank ke paise chura sakti hain, chahe woh bank ya bijli daftar ki lagein.",
          "ایسی فائلیں آپ کا او ٹی پی اور بینک کے پیسے چرا سکتی ہیں، چاہے وہ بینک یا بجلی دفتر کی لگیں۔",
          "इनि फाइल तुमरु OTP अर बैंक कु पैसा चोरि सकदन, चाहे वु बैंक या बिजली दफ्तर की लगुन।",
        ),
        illustration: 'warning',
      },
    ],
    practice: t(
      "Open the Play Store and search for a useful app, such as a weather app. Check the maker's name and reviews before you tap Install.",
      "Play Store खोलिए और कोई काम का ऐप खोजिए, जैसे मौसम वाला ऐप। Install दबाने से पहले बनाने वाले का नाम और रिव्यू देखिए।",
      "Play Store kholiye aur koi kaam ka app search kijiye, jaise mausam wala app. Install dabaane se pehle banane wale ka naam aur reviews dekhiye.",
      "پلے اسٹور کھولیے اور کوئی کام کی ایپ ڈھونڈیے، جیسے موسم کی ایپ۔ Install دبانے سے پہلے بنانے والے کا نام اور ریویو دیکھیے۔",
      "प्ले स्टोर खोला अर क्वी काम कु ऐप खोजा, जनु मौसम कु ऐप। Install दबाण से पैलि बणौण वळा कु नौ अर रिव्यू देखा।",
    ),
    quiz: [
      {
        question: t(
          "Someone on WhatsApp sends you a file called 'Bank_KYC.apk' and asks you to install it. What should you do?",
          "WhatsApp पर कोई 'Bank_KYC.apk' नाम की फ़ाइल भेजकर इंस्टॉल करने को कहता है। आपको क्या करना चाहिए?",
          "WhatsApp par koi 'Bank_KYC.apk' naam ki file bhejkar install karne ko kehta hai. Aapko kya karna chahiye?",
          "واٹس ایپ پر کوئی 'Bank_KYC.apk' نام کی فائل بھیج کر انسٹال کرنے کو کہتا ہے۔ آپ کو کیا کرنا چاہیے؟",
          "वॉट्सऐप मा क्वी 'Bank_KYC.apk' नौ की फाइल भेजिकै इंस्टॉल करण कु बोल्द। तुम थैं क्य करण चैंद?",
        ),
        options: [
          t("Install it quickly", "जल्दी से इंस्टॉल कर लें", "Jaldi se install kar lein", "جلدی سے انسٹال کریں", "जल्दी इंस्टॉल करा"),
          t("Do not open it, and delete it", "उसे न खोलें और डिलीट कर दें", "Use na kholein aur delete kar dein", "اسے نہ کھولیں، اور ڈیلیٹ کر دیں", "वीं थैं नी खोला, अर डिलीट करि द्या"),
          t("Forward it to friends", "दोस्तों को आगे भेज दें", "Doston ko aage bhej dein", "دوستوں کو آگے بھیج دیں", "दगड़्यों थैं अगनै भेजि द्या"),
        ],
        correctIndex: 1,
        explanation: t(
          "Banks never send app files on WhatsApp. Such files are used by fraudsters to steal money.",
          "बैंक कभी WhatsApp पर ऐप फ़ाइल नहीं भेजते। ऐसी फ़ाइलों से ठग पैसे चुराते हैं।",
          "Bank kabhi WhatsApp par app file nahi bhejte. Aisi files se thag paise churaate hain.",
          "بینک کبھی واٹس ایپ پر ایپ فائل نہیں بھیجتے۔ ایسی فائلوں سے دھوکے باز پیسے چراتے ہیں۔",
          "बैंक कबि वॉट्सऐप मा ऐप फाइल नी भेजदन। इनि फाइलों से ठग पैसा चोरदन।",
        ),
      },
      {
        question: t(
          "Where should you install apps from on an Android phone?",
          "Android फ़ोन में ऐप कहाँ से इंस्टॉल करने चाहिए?",
          "Android phone mein apps kahan se install karne chahiye?",
          "اینڈرائیڈ فون پر ایپس کہاں سے انسٹال کرنی چاہییں؟",
          "एंड्रॉयड फोन मा ऐप कख बटि इंस्टॉल करण चैंदन?",
        ),
        options: [
          t("Google Play Store", "Google Play Store", "Google Play Store", "گوگل پلے اسٹور", "गूगल प्ले स्टोर"),
          t("Any website link", "किसी भी वेबसाइट लिंक से", "Kisi bhi website link se", "کسی بھی ویب سائٹ کا لنک", "कै बि वेबसाइट कु लिंक"),
          t("Files sent on SMS", "SMS पर आई फ़ाइलों से", "SMS par aayi files se", "ایس ایم ایس پر آئی فائلیں", "SMS मा अयीं फाइल"),
        ],
        correctIndex: 0,
        explanation: t(
          "The Play Store checks apps for safety. Links and files from others may be harmful.",
          "Play Store ऐप्स की सुरक्षा जाँचता है। दूसरों के भेजे लिंक और फ़ाइलें नुकसानदायक हो सकती हैं।",
          "Play Store apps ki suraksha jaanchta hai. Doosron ke bheje links aur files nuksaandeh ho sakte hain.",
          "پلے اسٹور ایپس کو حفاظت کے لیے جانچتا ہے۔ دوسروں کے لنک اور فائلیں نقصان دہ ہو سکتی ہیں۔",
          "प्ले स्टोर ऐपों थैं हिफाजत खातिर जाँचद। हौरूं का लिंक अर फाइल नुकसान करि सकदन।",
        ),
      },
    ],
  },
];
