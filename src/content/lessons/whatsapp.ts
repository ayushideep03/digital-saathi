import type { L10n, Lesson } from '../../types/content';

/** Small helper so every string is written in all five languages. */
const t = (en: string, hi: string, hinglish: string, ur: string, gbm: string): L10n => ({
  en,
  hi,
  hinglish,
  ur,
  gbm,
});

export const whatsappLessons: Lesson[] = [
  /* ---------------------------------------------------------------- */
  {
    id: 'm2-messages',
    moduleId: 'whatsapp',
    title: t("Sending messages", "संदेश भेजना", "Message bhejna", "پیغام بھیجنا", "मैसेज भेजण"),
    intro: t(
      "WhatsApp lets you send written messages to family and friends for free over the internet.",
      "WhatsApp से आप इंटरनेट के ज़रिए परिवार और दोस्तों को मुफ़्त में लिखकर संदेश भेज सकते हैं।",
      "WhatsApp se aap internet ke zariye parivaar aur doston ko free mein likh kar message bhej sakte hain.",
      "واٹس ایپ سے آپ گھر والوں اور دوستوں کو انٹرنیٹ کے ذریعے مفت لکھے ہوئے پیغام بھیج سکتے ہیں۔",
      "वॉट्सऐप से परिवार अर दगड़्यों थैं इंटरनेट से मुफ्त मा लिख्यां मैसेज भेजे सकेंदन।",
    ),
    difficulty: 'beginner',
    durationMin: 5,
    illustration: 'chat',
    steps: [
      {
        text: t(
          "Open WhatsApp. It has a green icon with a white phone.",
          "WhatsApp खोलिए। इसका निशान हरे रंग का है जिसमें सफ़ेद फ़ोन बना है।",
          "WhatsApp kholiye. Iska icon hare rang ka hai jismein safed phone bana hai.",
          "واٹس ایپ کھولیے۔ اس کا نشان ہرا ہے جس میں سفید فون بنا ہے۔",
          "वॉट्सऐप खोला। वेकु निसाण हरु छ, जैमा सफेद फोन बण्यूं छ।",
        ),
      },
      {
        text: t(
          "Tap the person's name in your chat list. To start a new chat, tap the new chat button and choose a contact.",
          "चैट की सूची में उस व्यक्ति के नाम पर दबाइए। नई चैट के लिए नई चैट वाला बटन दबाकर नाम चुनिए।",
          "Chat list mein us vyakti ke naam par tap kijiye. Nayi chat ke liye new chat wala button dabakar contact chuniye.",
          "چیٹ کی فہرست میں اس شخص کا نام دبائیے۔ نئی چیٹ شروع کرنے کے لیے نئی چیٹ کا بٹن دبائیے اور رابطہ چنیے۔",
          "चैट लिस्ट मा वै आदिम कु नौ दबा। नई चैट शुरू करणा खातिर नई चैट कु बटन दबा अर कॉन्टैक्ट चुना।",
        ),
        illustration: 'chat',
      },
      {
        text: t(
          "Tap the 'Message' box at the bottom. The keyboard will open.",
          "नीचे 'Message' वाले खाने पर दबाइए। कीबोर्ड खुल जाएगा।",
          "Neeche 'Message' wale box par tap kijiye. Keyboard khul jaayega.",
          "نیچے 'Message' والا خانہ دبائیے۔ کی بورڈ کھل جائے گا۔",
          "तौळ 'Message' वळु खाना दबा। कीबोर्ड खुलि जालु।",
        ),
      },
      {
        text: t(
          "Type your message.",
          "अपना संदेश लिखिए।",
          "Apna message likhiye.",
          "اپنا پیغام لکھیے۔",
          "अपणु मैसेज लेखा।",
        ),
        tip: t(
          "Many keyboards have a microphone button. Tap it and speak, and your words are typed for you.",
          "कई कीबोर्ड में माइक का बटन होता है। उसे दबाकर बोलिए, आपकी बात अपने आप लिख जाएगी।",
          "Kai keyboards mein mic ka button hota hai. Use dabakar boliye, aapki baat apne aap type ho jaayegi.",
          "بہت سے کی بورڈ میں مائیک کا بٹن ہوتا ہے۔ اسے دبا کر بولیے، آپ کی بات خود لکھ دی جائے گی۔",
          "भौत सा कीबोर्ड मा माइक कु बटन होंद। वै थैं दबैकि बोला, तुमरि बात अफ्वी लिखे जालि।",
        ),
      },
      {
        text: t(
          "Tap the green send arrow to send it.",
          "भेजने के लिए हरे तीर वाला बटन दबाइए।",
          "Bhejne ke liye hare teer wala button dabaiye.",
          "بھیجنے کے لیے ہرا تیر والا بٹن دبائیے۔",
          "भेजणा खातिर हरु तीर वळु बटन दबा।",
        ),
      },
      {
        text: t(
          "Look at the ticks next to your message. One grey tick means sent, two grey ticks mean delivered, and two blue ticks mean read.",
          "संदेश के पास के निशान देखिए। एक स्लेटी टिक यानी भेजा गया, दो स्लेटी टिक यानी पहुँच गया, और दो नीले टिक यानी पढ़ लिया गया।",
          "Message ke paas ke ticks dekhiye. Ek grey tick matlab bhej diya, do grey tick matlab pahunch gaya, aur do neele tick matlab padh liya gaya.",
          "اپنے پیغام کے پاس ٹک کے نشان دیکھیے۔ ایک سلیٹی ٹک یعنی بھیج دیا، دو سلیٹی ٹک یعنی پہنچ گیا، اور دو نیلے ٹک یعنی پڑھ لیا۔",
          "अपणा मैसेज का बगल मा टिक देखा। एक स्लेटी टिक मतलब भेजि दे, द्वी स्लेटी टिक मतलब पौंछि गे, अर द्वी नीला टिक मतलब पढ़ि याले।",
        ),
      },
    ],
    practice: t(
      "Send a short good morning message to a family member on WhatsApp. Later, check if the ticks have turned blue.",
      "WhatsApp पर परिवार के किसी सदस्य को छोटा सा सुप्रभात संदेश भेजिए। बाद में देखिए कि टिक नीले हुए या नहीं।",
      "WhatsApp par parivaar ke kisi sadasya ko chhota sa good morning message bhejiye. Baad mein dekhiye ki ticks neele hue ya nahi.",
      "واٹس ایپ پر گھر کے کسی فرد کو چھوٹا سا صبح بخیر کا پیغام بھیجیے۔ بعد میں دیکھیے کہ ٹک نیلے ہوئے یا نہیں۔",
      "वॉट्सऐप मा घौर का कै आदिम थैं छ्वटु सि 'सुप्रभात' कु मैसेज भेजा। बाद मा देखा कि टिक नीला ह्वेन कि नी।",
    ),
    quiz: [
      {
        question: t(
          "What do two blue ticks mean?",
          "दो नीले टिक का क्या मतलब है?",
          "Do neele tick ka kya matlab hai?",
          "دو نیلے ٹک کا کیا مطلب ہے؟",
          "द्वी नीला टिक कु क्य मतलब छ?",
        ),
        options: [
          t("The message was not sent", "संदेश नहीं गया", "Message nahi gaya", "پیغام نہیں گیا", "मैसेज नी गे"),
          t("The message has been read", "संदेश पढ़ लिया गया", "Message padh liya gaya", "پیغام پڑھ لیا گیا ہے", "मैसेज पढ़ि याले"),
          t("The message was deleted", "संदेश मिटा दिया गया", "Message delete ho gaya", "پیغام ڈیلیٹ ہو گیا", "मैसेज डिलीट ह्वे गे"),
        ],
        correctIndex: 1,
        explanation: t(
          "Two blue ticks show that the other person has opened and read your message.",
          "दो नीले टिक बताते हैं कि सामने वाले ने आपका संदेश खोलकर पढ़ लिया है।",
          "Do neele tick batate hain ki saamne wale ne aapka message kholkar padh liya hai.",
          "دو نیلے ٹک بتاتے ہیں کہ دوسرے شخص نے آپ کا پیغام کھول کر پڑھ لیا ہے۔",
          "द्वी नीला टिक बतौंदन कि दुसरा आदिम न तुमरु मैसेज खोलिकै पढ़ि याले।",
        ),
      },
      {
        question: t(
          "After typing a message, what do you tap to send it?",
          "संदेश लिखने के बाद भेजने के लिए क्या दबाते हैं?",
          "Message likhne ke baad bhejne ke liye kya dabaate hain?",
          "پیغام لکھنے کے بعد بھیجنے کے لیے کیا دباتے ہیں؟",
          "मैसेज लेखण का बाद भेजणा खातिर क्य दबौण?",
        ),
        options: [
          t("The green send arrow", "हरे तीर वाला बटन", "Hare teer wala button", "ہرا تیر والا بٹن", "हरु तीर वळु बटन"),
          t("The Home button", "होम बटन", "Home button", "ہوم بٹن", "होम बटन"),
          t("The power button", "फ़ोन बंद करने वाला बटन", "Power button", "پاور بٹن", "पावर बटन"),
        ],
        correctIndex: 0,
        explanation: t(
          "The green arrow next to the message box sends your message.",
          "संदेश वाले खाने के पास का हरा तीर संदेश भेजता है।",
          "Message box ke paas ka hara teer message bhejta hai.",
          "پیغام کے خانے کے پاس والا ہرا تیر آپ کا پیغام بھیجتا ہے۔",
          "मैसेज का खाना का बगल वळु हरु तीर तुमरु मैसेज भेजद।",
        ),
      },
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    id: 'm2-voice-notes',
    moduleId: 'whatsapp',
    title: t("Sending voice notes", "आवाज़ वाला संदेश भेजना", "Voice note bhejna", "وائس نوٹ بھیجنا", "आवाज वळु मैसेज (वॉइस नोट) भेजण"),
    intro: t(
      "If typing is hard, you can simply speak and send your voice as a message.",
      "अगर लिखना मुश्किल लगे, तो आप बोलकर अपनी आवाज़ संदेश के रूप में भेज सकते हैं।",
      "Agar type karna mushkil lage, to aap bol kar apni awaaz message ki tarah bhej sakte hain.",
      "اگر لکھنا مشکل ہو تو آپ بس بول کر اپنی آواز پیغام کی طرح بھیج سکتے ہیں۔",
      "जु लेखण मुश्किल छ, त बस बोलिकै अपणि आवाज मैसेज जनि भेजे सकेंद।",
    ),
    difficulty: 'beginner',
    durationMin: 4,
    illustration: 'voice-note',
    steps: [
      {
        text: t(
          "Open WhatsApp and open the chat of the person.",
          "WhatsApp खोलिए और उस व्यक्ति की चैट खोलिए।",
          "WhatsApp kholiye aur us vyakti ki chat kholiye.",
          "واٹس ایپ کھولیے اور اس شخص کی چیٹ کھولیے۔",
          "वॉट्सऐप खोला अर वै आदिम की चैट खोला।",
        ),
      },
      {
        text: t(
          "Find the microphone button at the bottom right.",
          "नीचे दाईं ओर माइक वाला बटन ढूँढिए।",
          "Neeche daayi taraf mic wala button dhoondhiye.",
          "نیچے دائیں طرف مائیک کا بٹن ڈھونڈیے۔",
          "तौळ दैंणा जनै माइक कु बटन खोजा।",
        ),
        illustration: 'voice-note',
      },
      {
        text: t(
          "Press and hold the microphone button, and speak clearly.",
          "माइक वाले बटन को दबाकर रखिए और साफ़-साफ़ बोलिए।",
          "Mic wale button ko dabakar rakhiye aur saaf-saaf boliye.",
          "مائیک کا بٹن دبا کر رکھیے، اور صاف صاف بولیے۔",
          "माइक कु बटन दबैकि रखा, अर साफ-साफ बोला।",
        ),
        tip: t(
          "For a long message, slide your finger up to the lock symbol. Then you can let go and keep speaking.",
          "लंबे संदेश के लिए उंगली को ऊपर ताले के निशान तक सरकाइए। फिर उंगली हटाकर भी बोलते रह सकते हैं।",
          "Lambe message ke liye ungli ko upar taale ke nishaan tak sarkaiye. Phir ungli hata kar bhi bolte reh sakte hain.",
          "لمبے پیغام کے لیے انگلی اوپر تالے کے نشان تک سرکائیے۔ پھر انگلی چھوڑ کر بولتے رہیے۔",
          "लंबा मैसेज खातिर उंगळि मथि ताळा का निसाण तक सरका। फिर उंगळि छोड़िकै बोलदा रावा।",
        ),
      },
      {
        text: t(
          "Lift your finger when you finish. The voice note is sent.",
          "बात पूरी होने पर उंगली हटा लीजिए। आवाज़ वाला संदेश चला जाएगा।",
          "Baat poori hone par ungli hata lijiye. Voice note chala jaayega.",
          "بات ختم ہونے پر انگلی اٹھا لیجیے۔ وائس نوٹ چلا جائے گا۔",
          "बात खतम ह्वे जौ त उंगळि उठा। वॉइस नोट चलि जालु।",
        ),
        tip: t(
          "Made a mistake? While holding, slide your finger to the left to cancel.",
          "गलती हो गई? दबाए रखते हुए उंगली बाईं ओर सरकाइए, संदेश रद्द हो जाएगा।",
          "Galti ho gayi? Dabaye rakhte hue ungli baayi taraf sarkaiye, message cancel ho jaayega.",
          "غلطی ہو گئی؟ دبائے رکھتے ہوئے انگلی بائیں طرف سرکائیے، ریکارڈنگ رد ہو جائے گی۔",
          "गलती ह्वे गे? दबैकि रखदा-रखदा उंगळि बौं जनै सरका, रिकॉर्डिंग कैंसल ह्वे जालि।",
        ),
      },
      {
        text: t(
          "To listen to a voice note you received, tap the play button next to it.",
          "आए हुए आवाज़ वाले संदेश को सुनने के लिए उसके पास का प्ले बटन दबाइए।",
          "Aaye hue voice note ko sunne ke liye uske paas ka play button dabaiye.",
          "آیا ہوا وائس نوٹ سننے کے لیے اس کے پاس چلانے کا بٹن دبائیے۔",
          "अयूं वॉइस नोट सुणना खातिर वैका बगल मा चलौण (प्ले) कु बटन दबा।",
        ),
      },
    ],
    practice: t(
      "Send a short voice note to a family member saying how your day was. Then ask them to send one back and play it.",
      "परिवार के किसी सदस्य को आवाज़ वाला छोटा संदेश भेजिए कि आपका दिन कैसा रहा। फिर उनसे भी एक भेजने को कहिए और उसे सुनिए।",
      "Parivaar ke kisi sadasya ko chhota voice note bhejiye ki aapka din kaisa raha. Phir unse bhi ek bhejne ko kahiye aur use suniye.",
      "گھر کے کسی فرد کو چھوٹا سا وائس نوٹ بھیجیے کہ آپ کا دن کیسا رہا۔ پھر ان سے کہیے کہ وہ بھی ایک بھیجیں، اور اسے چلائیے۔",
      "घौर का कै आदिम थैं छ्वटु सि वॉइस नोट भेजा कि तुमरु दिन कनु रै। फिर ऊं थैं बोला कि वु बि एक भेजुन, अर वै थैं चलावा।",
    ),
    quiz: [
      {
        question: t(
          "How do you record a voice note?",
          "आवाज़ वाला संदेश कैसे रिकॉर्ड करते हैं?",
          "Voice note kaise record karte hain?",
          "وائس نوٹ کیسے ریکارڈ کرتے ہیں؟",
          "वॉइस नोट कनै रिकॉर्ड करण?",
        ),
        options: [
          t("Press and hold the microphone button", "माइक बटन को दबाकर रखते हैं", "Mic button ko dabakar rakhte hain", "مائیک کا بٹن دبا کر رکھیں", "माइक कु बटन दबैकि रखा"),
          t("Tap the camera button", "कैमरा बटन दबाते हैं", "Camera button dabaate hain", "کیمرے کا بٹن دبائیں", "कैमरा कु बटन दबा"),
          t("Shake the phone", "फ़ोन हिलाते हैं", "Phone hilaate hain", "فون کو ہلائیں", "फोन थैं हिला"),
        ],
        correctIndex: 0,
        explanation: t(
          "Keep holding the microphone button while you speak, then let go to send.",
          "बोलते समय माइक बटन दबाए रखिए, फिर भेजने के लिए उंगली हटा लीजिए।",
          "Bolte samay mic button dabaye rakhiye, phir bhejne ke liye ungli hata lijiye.",
          "بولتے وقت مائیک کا بٹن دبائے رکھیے، پھر بھیجنے کے لیے چھوڑ دیجیے۔",
          "बोलदी दां माइक कु बटन दबैकि रखा, फिर भेजणा खातिर छोड़ि द्या।",
        ),
      },
      {
        question: t(
          "You started recording by mistake. How can you cancel it?",
          "गलती से रिकॉर्डिंग शुरू हो गई। इसे कैसे रद्द करें?",
          "Galti se recording shuru ho gayi. Ise cancel kaise karein?",
          "غلطی سے ریکارڈنگ شروع ہو گئی۔ اسے کیسے رد کریں؟",
          "गलती से रिकॉर्डिंग शुरू ह्वे गे। वीं थैं कनै कैंसल करण?",
        ),
        options: [
          t("Lift your finger quickly", "जल्दी से उंगली हटा लें", "Jaldi se ungli hata lein", "جلدی سے انگلی اٹھا لیں", "जल्दी उंगळि उठा"),
          t("Slide your finger to the left", "उंगली को बाईं ओर सरकाएँ", "Ungli ko baayi taraf sarkaayein", "انگلی بائیں طرف سرکائیں", "उंगळि बौं जनै सरका"),
          t("Switch off the phone", "फ़ोन बंद कर दें", "Phone band kar dein", "فون بند کر دیں", "फोन बंद करि द्या"),
        ],
        correctIndex: 1,
        explanation: t(
          "Lifting your finger sends the note. Sliding left cancels it.",
          "उंगली हटाने से संदेश चला जाता है। बाईं ओर सरकाने से रद्द हो जाता है।",
          "Ungli hataane se message chala jaata hai. Baayi taraf sarkaane se cancel ho jaata hai.",
          "انگلی اٹھانے سے نوٹ چلا جاتا ہے۔ بائیں سرکانے سے رد ہو جاتا ہے۔",
          "उंगळि उठाण से नोट चलि जांद। बौं जनै सरकाण से कैंसल ह्वे जांद।",
        ),
      },
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    id: 'm2-video-calls',
    moduleId: 'whatsapp',
    title: t("Making video calls", "वीडियो कॉल करना", "Video call karna", "ویڈیو کال کرنا", "वीडियो कॉल करण"),
    intro: t(
      "With a video call you can see and talk to your loved ones, even if they live far away.",
      "वीडियो कॉल से आप अपनों को देखकर बात कर सकते हैं, चाहे वे कितनी भी दूर रहते हों।",
      "Video call se aap apno ko dekh kar baat kar sakte hain, chahe woh kitni bhi door rehte hon.",
      "ویڈیو کال سے آپ اپنے پیاروں کو دیکھ کر بات کر سکتے ہیں، چاہے وہ دور رہتے ہوں۔",
      "वीडियो कॉल से अपणा प्यारा लोखु थैं देखिकै बात करे सकेंद, चाहे वु दूर रौंदा हो।",
    ),
    difficulty: 'beginner',
    durationMin: 5,
    illustration: 'video-call',
    skillId: 'video-call',
    steps: [
      {
        text: t(
          "Open WhatsApp and open the chat of the person you want to call.",
          "WhatsApp खोलिए और जिसे कॉल करना है उसकी चैट खोलिए।",
          "WhatsApp kholiye aur jise call karna hai unki chat kholiye.",
          "واٹس ایپ کھولیے اور جسے کال کرنی ہے اس کی چیٹ کھولیے۔",
          "वॉट्सऐप खोला अर जै थैं कॉल करण, वेकी चैट खोला।",
        ),
      },
      {
        text: t(
          "Tap the video camera button at the top of the chat.",
          "चैट के ऊपर वीडियो कैमरा वाला बटन दबाइए।",
          "Chat ke upar video camera wala button dabaiye.",
          "چیٹ کے اوپر ویڈیو کیمرے کا بٹن دبائیے۔",
          "चैट का मथि वीडियो कैमरा कु बटन दबा।",
        ),
        illustration: 'video-call',
      },
      {
        text: t(
          "Hold the phone in front of your face and wait for the other person to answer.",
          "फ़ोन को अपने चेहरे के सामने रखिए और सामने वाले के कॉल उठाने का इंतज़ार कीजिए।",
          "Phone ko apne chehre ke saamne rakhiye aur saamne wale ke call uthaane ka intezaar kijiye.",
          "فون کو اپنے چہرے کے سامنے رکھیے اور دوسرے شخص کے جواب دینے کا انتظار کیجیے۔",
          "फोन थैं अपणा मुख का अगनै रखा अर दुसरा आदिम का फोन उठाण तक रुका।",
        ),
        tip: t(
          "Sit in a well-lit place so they can see you clearly. Wi-Fi gives a smoother call.",
          "रोशनी वाली जगह बैठिए ताकि आप साफ़ दिखें। Wi-Fi पर कॉल ज़्यादा अच्छी चलती है।",
          "Roshni wali jagah baithiye taaki aap saaf dikhein. Wi-Fi par call zyada achhi chalti hai.",
          "اچھی روشنی والی جگہ بیٹھیے تاکہ وہ آپ کو صاف دیکھ سکیں۔ وائی فائی سے کال بہتر چلتی ہے۔",
          "उज्यळा वळि जगा मा बैठा, ताकि वु तुम थैं साफ देखि सकुन। वाई-फाई से कॉल बढ़िया चलद।",
        ),
      },
      {
        text: t(
          "During the call, tap the screen to see the buttons. You can turn the camera around or mute your voice.",
          "कॉल के दौरान बटन देखने के लिए स्क्रीन छूइए। आप कैमरा घुमा सकते हैं या अपनी आवाज़ बंद कर सकते हैं।",
          "Call ke dauraan buttons dekhne ke liye screen touch kijiye. Aap camera ghuma sakte hain ya apni awaaz mute kar sakte hain.",
          "کال کے دوران بٹن دیکھنے کے لیے اسکرین پر ٹیپ کیجیے۔ آپ کیمرا گھما سکتے ہیں یا اپنی آواز بند کر سکتے ہیں۔",
          "कॉल का बीच मा बटन देखणा खातिर स्क्रीन फर दबा। कैमरा घुमये सकेंद या अपणि आवाज बंद करे सकेंद।",
        ),
      },
      {
        text: t(
          "Tap the red button to end the call.",
          "कॉल खत्म करने के लिए लाल बटन दबाइए।",
          "Call khatam karne ke liye laal button dabaiye.",
          "کال ختم کرنے کے لیے لال بٹن دبائیے۔",
          "कॉल खतम करणा खातिर लाल बटन दबा।",
        ),
        tip: t(
          "Do not accept video calls from unknown numbers. Some fraudsters use them to trick people.",
          "अनजान नंबर से आई वीडियो कॉल न उठाएँ। कुछ ठग इनसे लोगों को फँसाते हैं।",
          "Anjaan number se aayi video call na uthaayein. Kuch thag inse logon ko phansaate hain.",
          "انجان نمبروں کی ویڈیو کال نہ اٹھائیے۔ کچھ دھوکے باز ان سے لوگوں کو پھنساتے ہیں۔",
          "अनजान नंबरों की वीडियो कॉल नी उठा। कुछ ठग येसे लोखु थैं फंसौंदन।",
        ),
        illustration: 'warning',
      },
    ],
    practice: t(
      "Make a WhatsApp video call to a grandchild or relative. During the call, switch to the back camera to show them your room, then end the call.",
      "पोते-पोती या किसी रिश्तेदार को WhatsApp वीडियो कॉल कीजिए। कॉल के दौरान पीछे वाला कैमरा चालू करके उन्हें अपना कमरा दिखाइए, फिर कॉल खत्म कीजिए।",
      "Pote-poti ya kisi rishtedaar ko WhatsApp video call kijiye. Call ke dauraan back camera chalu karke unhe apna kamra dikhaiye, phir call khatam kijiye.",
      "کسی پوتے پوتی یا رشتے دار کو واٹس ایپ ویڈیو کال کیجیے۔ کال کے دوران پیچھے والا کیمرا چالو کر کے انہیں اپنا کمرہ دکھائیے، پھر کال ختم کیجیے۔",
      "कै नाती-नतेण या रिश्तेदार थैं वॉट्सऐप वीडियो कॉल करा। कॉल का बीच मा पैथर वळु कैमरा चालू करिकै ऊं थैं अपणु कमरा दिखावा, फिर कॉल खतम करा।",
    ),
    quiz: [
      {
        question: t(
          "Which button starts a video call in a chat?",
          "चैट में वीडियो कॉल किस बटन से शुरू होती है?",
          "Chat mein video call kis button se shuru hoti hai?",
          "چیٹ میں کون سا بٹن ویڈیو کال شروع کرتا ہے؟",
          "चैट मा कु बटन वीडियो कॉल शुरू करद?",
        ),
        options: [
          t("The microphone button", "माइक वाला बटन", "Mic wala button", "مائیک کا بٹن", "माइक कु बटन"),
          t("The video camera button at the top", "ऊपर वाला वीडियो कैमरा बटन", "Upar wala video camera button", "اوپر ویڈیو کیمرے کا بٹن", "मथि वीडियो कैमरा कु बटन"),
          t("The paperclip button", "पिन (अटैच) वाला बटन", "Paperclip (attach) wala button", "پیپر کلپ کا بٹن", "पेपरक्लिप कु बटन"),
        ],
        correctIndex: 1,
        explanation: t(
          "The video camera button at the top of the chat starts a video call.",
          "चैट के ऊपर का वीडियो कैमरा बटन वीडियो कॉल शुरू करता है।",
          "Chat ke upar ka video camera button video call shuru karta hai.",
          "چیٹ کے اوپر ویڈیو کیمرے کا بٹن ویڈیو کال شروع کرتا ہے۔",
          "चैट का मथि वीडियो कैमरा कु बटन वीडियो कॉल शुरू करद।",
        ),
      },
      {
        question: t(
          "A video call comes from a number you do not know. What is safest?",
          "किसी अनजान नंबर से वीडियो कॉल आती है। सबसे सुरक्षित क्या है?",
          "Kisi anjaan number se video call aati hai. Sabse safe kya hai?",
          "کسی انجان نمبر سے ویڈیو کال آئی ہے۔ سب سے محفوظ کیا ہے؟",
          "कै अनजान नंबर बटि वीडियो कॉल ऐ। सबसे ठीक क्य छ?",
        ),
        options: [
          t("Answer it quickly", "जल्दी से उठा लें", "Jaldi se utha lein", "جلدی سے اٹھا لیں", "जल्दी उठा"),
          t("Do not answer it", "न उठाएँ", "Na uthaayein", "نہ اٹھائیں", "नी उठा"),
          t("Answer and share your details", "उठाकर अपनी जानकारी बता दें", "Utha kar apni details bata dein", "اٹھا کر اپنی معلومات بتا دیں", "उठैकि अपणि जानकारी बतै द्या"),
        ],
        correctIndex: 1,
        explanation: t(
          "Unknown video calls can be used for scams. If it is important, the person can send a message first.",
          "अनजान वीडियो कॉल से धोखा हो सकता है। ज़रूरी बात हो तो वह व्यक्ति पहले संदेश भेज सकता है।",
          "Anjaan video call se dhokha ho sakta hai. Zaroori baat ho to woh vyakti pehle message bhej sakta hai.",
          "انجان ویڈیو کال دھوکے کے لیے ہو سکتی ہے۔ اگر بات ضروری ہو تو وہ شخص پہلے پیغام بھیج سکتا ہے۔",
          "अनजान वीडियो कॉल ठगी खातिर ह्वे सकद। जु बात जरूरी छ, त वु आदिम पैलि मैसेज भेजि सकद।",
        ),
      },
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    id: 'm2-share-photos',
    moduleId: 'whatsapp',
    title: t("Sharing photographs", "फ़ोटो भेजना", "Photo bhejna", "تصویریں بھیجنا", "फोटो भेजण"),
    intro: t(
      "You can send photos from your phone to anyone on WhatsApp in a few taps.",
      "आप कुछ ही बार दबाकर अपने फ़ोन की फ़ोटो WhatsApp पर किसी को भी भेज सकते हैं।",
      "Aap kuch hi taps mein apne phone ki photo WhatsApp par kisi ko bhi bhej sakte hain.",
      "آپ چند ٹیپ میں اپنے فون سے کسی کو بھی واٹس ایپ پر تصویریں بھیج سکتے ہیں۔",
      "कुछ बार दबैकि अपणा फोन बटि कै थैं बि वॉट्सऐप मा फोटो भेजे सकेंदन।",
    ),
    difficulty: 'beginner',
    durationMin: 5,
    illustration: 'photo-share',
    skillId: 'whatsapp-photo',
    steps: [
      {
        text: t(
          "Open WhatsApp and open the chat of the person you want to send the photo to.",
          "WhatsApp खोलिए और जिसे फ़ोटो भेजनी है उसकी चैट खोलिए।",
          "WhatsApp kholiye aur jis vyakti ko photo bhejni hai unki chat kholiye.",
          "واٹس ایپ کھولیے اور جسے تصویر بھیجنی ہے اس کی چیٹ کھولیے۔",
          "वॉट्सऐप खोला अर जै थैं फोटो भेजण, वेकी चैट खोला।",
        ),
      },
      {
        text: t(
          "Tap the paperclip button next to the message box. On iPhone, tap the plus (+) button.",
          "संदेश वाले खाने के पास पिन (अटैच) वाला बटन दबाइए। iPhone में प्लस (+) बटन दबाइए।",
          "Message box ke paas paperclip (attach) wala button dabaiye. iPhone mein plus (+) button dabaiye.",
          "پیغام کے خانے کے پاس پیپر کلپ کا بٹن دبائیے۔ آئی فون پر جمع (+) کا بٹن دبائیے۔",
          "मैसेज का खाना का बगल मा पेपरक्लिप कु बटन दबा। आईफोन मा प्लस (+) बटन दबा।",
        ),
      },
      {
        text: t(
          "Tap Gallery (on iPhone, Photos).",
          "Gallery पर दबाइए (iPhone में Photos)।",
          "Gallery par tap kijiye (iPhone mein Photos).",
          "Gallery دبائیے (آئی فون پر Photos)۔",
          "Gallery दबा (आईफोन मा Photos)।",
        ),
        illustration: 'photo-share',
      },
      {
        text: t(
          "Tap the photo you want to send. You can tap more than one.",
          "जो फ़ोटो भेजनी है उस पर दबाइए। आप एक से ज़्यादा भी चुन सकते हैं।",
          "Jo photo bhejni hai us par tap kijiye. Aap ek se zyada bhi chun sakte hain.",
          "جو تصویر بھیجنی ہے اسے دبائیے۔ آپ ایک سے زیادہ بھی چن سکتے ہیں۔",
          "जु फोटो भेजण, वीं थैं दबा। एक से जादा बि चुने सकेंदन।",
        ),
      },
      {
        text: t(
          "If you like, type a few words as a caption. Then tap the green send arrow.",
          "चाहें तो फ़ोटो के साथ कुछ शब्द लिखिए। फिर हरे तीर वाला बटन दबाइए।",
          "Chahein to photo ke saath kuch shabd likhiye. Phir hare teer wala button dabaiye.",
          "چاہیں تو کیپشن کے طور پر چند الفاظ لکھیے۔ پھر ہرا تیر والا بٹن دبائیے۔",
          "मन हो त कैप्शन मा द्वी-चार शब्द लेखा। फिर हरु तीर वळु बटन दबा।",
        ),
        tip: t(
          "Before sending, check you are in the right chat. A sent photo can be deleted for everyone only for a short time.",
          "भेजने से पहले देख लीजिए कि चैट सही व्यक्ति की है। भेजी गई फ़ोटो सबके लिए सिर्फ़ थोड़े समय तक ही मिटाई जा सकती है।",
          "Bhejne se pehle dekh lijiye ki chat sahi vyakti ki hai. Bheji gayi photo sabke liye sirf thode samay tak hi delete ki ja sakti hai.",
          "بھیجنے سے پہلے دیکھ لیجیے کہ آپ صحیح چیٹ میں ہیں۔ بھیجی ہوئی تصویر سب کے لیے صرف تھوڑی دیر تک ہی ڈیلیٹ ہو سکتی ہے۔",
          "भेजण से पैलि देखि ल्या कि तुम सही चैट मा छन। भेज्यूं फोटो सब्यूं खातिर थोड़ा देर तक ही डिलीट ह्वे सकद।",
        ),
      },
    ],
    practice: t(
      "Send a photo of your garden, a festival or your grandchild to a family member on WhatsApp, with a short caption.",
      "अपने बगीचे, किसी त्योहार या पोते-पोती की फ़ोटो छोटे से संदेश के साथ WhatsApp पर परिवार के किसी सदस्य को भेजिए।",
      "Apne bageeche, kisi tyohaar ya pote-poti ki photo chhote se caption ke saath WhatsApp par parivaar ke kisi sadasya ko bhejiye.",
      "اپنے باغ، کسی تہوار یا پوتے پوتی کی تصویر چھوٹے کیپشن کے ساتھ واٹس ایپ پر گھر کے کسی فرد کو بھیجیے۔",
      "अपणा बगीचा, कै त्यौहार या नाती-नतेण की फोटो छ्वटा कैप्शन का दगड़ वॉट्सऐप मा घौर का कै आदिम थैं भेजा।",
    ),
    quiz: [
      {
        question: t(
          "Which button do you tap in a chat to attach a photo on Android?",
          "Android में चैट में फ़ोटो जोड़ने के लिए कौन-सा बटन दबाते हैं?",
          "Android mein chat mein photo jodne ke liye kaun sa button dabaate hain?",
          "اینڈرائیڈ پر تصویر لگانے کے لیے چیٹ میں کون سا بٹن دباتے ہیں؟",
          "एंड्रॉयड मा फोटो लगौणा खातिर चैट मा कु बटन दबौण?",
        ),
        options: [
          t("The paperclip button", "पिन (अटैच) वाला बटन", "Paperclip (attach) wala button", "پیپر کلپ کا بٹن", "पेपरक्लिप कु बटन"),
          t("The video call button", "वीडियो कॉल बटन", "Video call button", "ویڈیو کال کا بٹن", "वीडियो कॉल कु बटन"),
          t("The back button", "पीछे वाला बटन", "Back button", "واپس جانے کا بٹن", "पैथर जाण कु बटन"),
        ],
        correctIndex: 0,
        explanation: t(
          "The paperclip button opens options like Gallery, Camera and Document.",
          "पिन (अटैच) वाला बटन Gallery, Camera और Document जैसे विकल्प खोलता है।",
          "Paperclip button Gallery, Camera aur Document jaise options kholta hai.",
          "پیپر کلپ کا بٹن Gallery، Camera اور Document جیسے آپشن کھولتا ہے۔",
          "पेपरक्लिप कु बटन Gallery, Camera अर Document जना विकल्प खोलद।",
        ),
      },
      {
        question: t(
          "What should you check before tapping send?",
          "भेजने से पहले क्या देख लेना चाहिए?",
          "Bhejne se pehle kya dekh lena chahiye?",
          "بھیجنے سے پہلے کیا دیکھنا چاہیے؟",
          "भेजण से पैलि क्य देखण चैंद?",
        ),
        options: [
          t("The battery level", "बैटरी कितनी है", "Battery kitni hai", "بیٹری کتنی ہے", "बैटरी कतगा छ"),
          t("That you are in the right person's chat", "कि चैट सही व्यक्ति की है", "Ki chat sahi vyakti ki hai", "کہ آپ صحیح شخص کی چیٹ میں ہیں", "कि तुम सही आदिम की चैट मा छन"),
          t("The time", "समय", "Time", "وقت", "टैम"),
        ],
        correctIndex: 1,
        explanation: t(
          "Photos are personal. Make sure they go to the right person.",
          "फ़ोटो निजी होती हैं। पक्का कीजिए कि वे सही व्यक्ति को जाएँ।",
          "Photos personal hoti hain. Pakka kijiye ki woh sahi vyakti ko jaayein.",
          "تصویریں ذاتی ہوتی ہیں۔ یقین کر لیجیے کہ وہ صحیح شخص کو جائیں۔",
          "फोटो अपणि निजी होंदन। पक्कु करा कि वु सही आदिम मा जौन।",
        ),
      },
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    id: 'm2-share-documents',
    moduleId: 'whatsapp',
    title: t("Sharing documents", "कागज़ात (डॉक्यूमेंट) भेजना", "Document bhejna", "دستاویزات بھیجنا", "कागज (डॉक्यूमेंट) भेजण"),
    intro: t(
      "You can send files like PDF reports, bills or forms on WhatsApp. Share personal papers only with people you trust.",
      "आप WhatsApp पर PDF रिपोर्ट, बिल या फ़ॉर्म जैसी फ़ाइलें भेज सकते हैं। निजी कागज़ सिर्फ़ भरोसेमंद लोगों को ही भेजें।",
      "Aap WhatsApp par PDF report, bill ya form jaisi files bhej sakte hain. Personal kaagaz sirf bharosemand logon ko hi bhejein.",
      "آپ واٹس ایپ پر پی ڈی ایف رپورٹ، بل یا فارم جیسی فائلیں بھیج سکتے ہیں۔ ذاتی کاغذات صرف بھروسے کے لوگوں کو بھیجیے۔",
      "वॉट्सऐप मा PDF रिपोर्ट, बिल या फॉर्म जनि फाइल भेजे सकेंदन। अपणा निजी कागज सिर्फ भरोसा का लोखु थैं भेजा।",
    ),
    difficulty: 'intermediate',
    durationMin: 6,
    illustration: 'document',
    steps: [
      {
        text: t(
          "Open WhatsApp and open the chat of the person.",
          "WhatsApp खोलिए और उस व्यक्ति की चैट खोलिए।",
          "WhatsApp kholiye aur us vyakti ki chat kholiye.",
          "واٹس ایپ کھولیے اور اس شخص کی چیٹ کھولیے۔",
          "वॉट्सऐप खोला अर वै आदिम की चैट खोला।",
        ),
      },
      {
        text: t(
          "Tap the paperclip button (on iPhone, the plus button).",
          "पिन (अटैच) वाला बटन दबाइए (iPhone में प्लस बटन)।",
          "Paperclip (attach) wala button dabaiye (iPhone mein plus button).",
          "پیپر کلپ کا بٹن دبائیے (آئی فون پر جمع کا بٹن)۔",
          "पेपरक्लिप कु बटन दबा (आईफोन मा प्लस बटन)।",
        ),
      },
      {
        text: t(
          "Tap Document.",
          "Document पर दबाइए।",
          "Document par tap kijiye.",
          "Document دبائیے۔",
          "Document दबा।",
        ),
        illustration: 'document',
      },
      {
        text: t(
          "Find the file in the list and tap it. Recent files are usually shown at the top.",
          "सूची में फ़ाइल ढूँढकर उस पर दबाइए। हाल की फ़ाइलें अक्सर सबसे ऊपर दिखती हैं।",
          "List mein file dhoondh kar us par tap kijiye. Recent files aksar sabse upar dikhti hain.",
          "فہرست میں فائل ڈھونڈ کر اسے دبائیے۔ حال کی فائلیں عام طور پر سب سے اوپر ہوتی ہیں۔",
          "लिस्ट मा फाइल खोजिकै वीं थैं दबा। नई फाइल अक्सर सबसे मथि होंदन।",
        ),
        tip: t(
          "Downloaded files are often in the 'Downloads' folder.",
          "डाउनलोड की गई फ़ाइलें अक्सर 'Downloads' फ़ोल्डर में होती हैं।",
          "Download ki gayi files aksar 'Downloads' folder mein hoti hain.",
          "ڈاؤن لوڈ کی ہوئی فائلیں اکثر 'Downloads' فولڈر میں ہوتی ہیں۔",
          "डाउनलोड करीं फाइल अक्सर 'Downloads' फोल्डर मा होंदन।",
        ),
      },
      {
        text: t(
          "Check the file name, then tap Send.",
          "फ़ाइल का नाम जाँचिए, फिर Send दबाइए।",
          "File ka naam check kijiye, phir Send dabaiye.",
          "فائل کا نام دیکھیے، پھر Send دبائیے۔",
          "फाइल कु नौ देखा, फिर Send दबा।",
        ),
      },
      {
        text: t(
          "Never send copies of your Aadhaar, PAN, bank passbook or cheque to unknown people, even if they say they are from a bank or office.",
          "अपने आधार, PAN, बैंक पासबुक या चेक की कॉपी किसी अनजान को कभी न भेजें, चाहे वह खुद को बैंक या दफ़्तर का बताए।",
          "Apne Aadhaar, PAN, bank passbook ya cheque ki copy kisi anjaan ko kabhi na bhejein, chahe woh khud ko bank ya daftar ka bataaye.",
          "اپنے آدھار، پین، بینک پاس بک یا چیک کی کاپی کبھی انجان لوگوں کو نہ بھیجیے، چاہے وہ خود کو بینک یا دفتر والا بتائیں۔",
          "अपणा आधार, पैन, बैंक पासबुक या चैक की कॉपी कबि अनजान लोखु थैं नी भेजा, चाहे वु अफु थैं बैंक या दफ्तर कु बतौन।",
        ),
        tip: t(
          "Also, do not open files from unknown numbers. They can be harmful.",
          "अनजान नंबर से आई फ़ाइलें भी न खोलें। वे नुकसानदायक हो सकती हैं।",
          "Anjaan number se aayi files bhi na kholein. Woh nuksaandeh ho sakti hain.",
          "اور انجان نمبروں کی فائلیں نہ کھولیے۔ وہ نقصان دہ ہو سکتی ہیں۔",
          "अर अनजान नंबरों की फाइल नी खोला। वु नुकसान करि सकदन।",
        ),
        illustration: 'warning',
      },
    ],
    practice: t(
      "Ask a family member to send you a PDF, such as a medical report. Then send the same PDF back to them using the Document option.",
      "परिवार के किसी सदस्य से कोई PDF मँगवाइए, जैसे मेडिकल रिपोर्ट। फिर Document वाले विकल्प से वही PDF उन्हें वापस भेजिए।",
      "Parivaar ke kisi sadasya se koi PDF mangwaiye, jaise medical report. Phir Document wale option se wahi PDF unhe wapas bhejiye.",
      "گھر کے کسی فرد سے کہیے کہ آپ کو کوئی پی ڈی ایف بھیجیں، جیسے میڈیکل رپورٹ۔ پھر Document آپشن سے وہی پی ڈی ایف انہیں واپس بھیجیے۔",
      "घौर का कै आदिम थैं बोला कि तुम थैं क्वी PDF भेजुन, जनु डॉक्टरी रिपोर्ट। फिर Document विकल्प से वा ही PDF ऊं थैं वापस भेजा।",
    ),
    quiz: [
      {
        question: t(
          "After tapping the paperclip button, which option sends a PDF file?",
          "पिन (अटैच) बटन दबाने के बाद PDF फ़ाइल किस विकल्प से भेजते हैं?",
          "Paperclip button dabaane ke baad PDF file kis option se bhejte hain?",
          "پیپر کلپ کا بٹن دبانے کے بعد کون سا آپشن پی ڈی ایف فائل بھیجتا ہے؟",
          "पेपरक्लिप कु बटन दबाण का बाद कु विकल्प PDF फाइल भेजद?",
        ),
        options: [
          t("Camera", "Camera", "Camera", "Camera", "Camera"),
          t("Document", "Document", "Document", "Document", "Document"),
          t("Location", "Location", "Location", "Location", "Location"),
        ],
        correctIndex: 1,
        explanation: t(
          "The Document option lets you choose files like PDFs from your phone.",
          "Document विकल्प से आप फ़ोन में रखी PDF जैसी फ़ाइलें चुन सकते हैं।",
          "Document option se aap phone mein rakhi PDF jaisi files chun sakte hain.",
          "Document آپشن سے آپ اپنے فون سے پی ڈی ایف جیسی فائلیں چن سکتے ہیں۔",
          "Document विकल्प से अपणा फोन बटि PDF जनि फाइल चुने सकेंदन।",
        ),
      },
      {
        question: t(
          "An unknown caller says he is from your bank and asks for a photo of your Aadhaar card on WhatsApp. What should you do?",
          "एक अनजान व्यक्ति खुद को आपके बैंक का बताकर WhatsApp पर आधार कार्ड की फ़ोटो माँगता है। आपको क्या करना चाहिए?",
          "Ek anjaan vyakti khud ko aapke bank ka bata kar WhatsApp par Aadhaar card ki photo maangta hai. Aapko kya karna chahiye?",
          "ایک انجان شخص کہتا ہے کہ وہ آپ کے بینک سے ہے اور واٹس ایپ پر آپ کے آدھار کارڈ کی تصویر مانگتا ہے۔ آپ کو کیا کرنا چاہیے؟",
          "एक अनजान आदिम बोल्द कि वु तुमरा बैंक बटि छ, अर वॉट्सऐप मा तुमरा आधार कार्ड की फोटो मांगद। तुम थैं क्य करण चैंद?",
        ),
        options: [
          t("Send it, since it is the bank", "भेज दें, बैंक है तो", "Bhej dein, bank hai to", "بھیج دیں، کیونکہ یہ بینک ہے", "भेजि द्या, किलै कि यु बैंक छ"),
          t("Do not send it. Visit or call your bank yourself.", "न भेजें। खुद बैंक जाएँ या बैंक को फ़ोन करें।", "Na bhejein. Khud bank jaayein ya bank ko phone karein.", "نہ بھیجیں۔ خود بینک جائیں یا بینک کو فون کریں۔", "नी भेजा। खुद बैंक जावा या बैंक थैं फोन करा।"),
          t("Send only the back side", "सिर्फ़ पीछे वाला हिस्सा भेज दें", "Sirf peeche wala hissa bhej dein", "صرف پیچھے والی طرف بھیجیں", "सिर्फ पैथर वळु हिस्सा भेजा"),
        ],
        correctIndex: 1,
        explanation: t(
          "Fraudsters pretend to be bank staff. Check directly with your bank branch or its official number.",
          "ठग बैंक वाले बनकर बात करते हैं। सीधे अपनी बैंक शाखा या बैंक के असली नंबर से पता कीजिए।",
          "Thag bank wale bankar baat karte hain. Seedhe apni bank branch ya bank ke asli number se pata kijiye.",
          "دھوکے باز بینک کے ملازم بن کر بات کرتے ہیں۔ سیدھے اپنی بینک شاخ یا اس کے سرکاری نمبر سے پوچھیے۔",
          "ठग बैंक का कर्मचारी बणिकै बात करदन। सीधा अपणि बैंक शाखा या वेका असली नंबर से पूछा।",
        ),
      },
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    id: 'm2-privacy',
    moduleId: 'whatsapp',
    title: t("Privacy settings", "प्राइवेसी सेटिंग्स", "Privacy settings", "پرائیویسی سیٹنگز", "प्राइवेसी सेटिंग्स"),
    intro: t(
      "Privacy settings decide who can see your photo and details on WhatsApp. Keeping them limited to your contacts keeps you safer.",
      "प्राइवेसी सेटिंग्स तय करती हैं कि WhatsApp पर आपकी फ़ोटो और जानकारी कौन देख सकता है। इन्हें सिर्फ़ अपने कॉन्टैक्ट्स तक रखना ज़्यादा सुरक्षित है।",
      "Privacy settings tay karti hain ki WhatsApp par aapki photo aur jaankari kaun dekh sakta hai. Inhe sirf apne contacts tak rakhna zyada safe hai.",
      "پرائیویسی سیٹنگز طے کرتی ہیں کہ واٹس ایپ پر آپ کی تصویر اور معلومات کون دیکھ سکتا ہے۔ انہیں اپنے رابطوں تک محدود رکھنا زیادہ محفوظ ہے۔",
      "प्राइवेसी सेटिंग्स तय करदन कि वॉट्सऐप मा तुमरि फोटो अर जानकारी कु देखि सकद। ऊं थैं अपणा कॉन्टैक्ट्स तक रखण जादा सुरक्षित छ।",
    ),
    difficulty: 'intermediate',
    durationMin: 7,
    illustration: 'privacy',
    steps: [
      {
        text: t(
          "Open WhatsApp. Tap the three dots at the top right and tap Settings. On iPhone, tap Settings at the bottom.",
          "WhatsApp खोलिए। ऊपर दाईं ओर तीन बिंदु दबाइए और Settings चुनिए। iPhone में नीचे Settings दबाइए।",
          "WhatsApp kholiye. Upar daayi taraf teen dots dabaiye aur Settings chuniye. iPhone mein neeche Settings dabaiye.",
          "واٹس ایپ کھولیے۔ اوپر دائیں طرف تین نقطے دبائیے اور Settings دبائیے۔ آئی فون پر نیچے Settings دبائیے۔",
          "वॉट्सऐप खोला। मथि दैंणा जनै तीन बिंदु दबा अर Settings दबा। आईफोन मा तौळ Settings दबा।",
        ),
      },
      {
        text: t(
          "Tap Privacy.",
          "Privacy पर दबाइए।",
          "Privacy par tap kijiye.",
          "Privacy دبائیے۔",
          "Privacy दबा।",
        ),
        illustration: 'privacy',
      },
      {
        text: t(
          "Tap 'Profile photo' and choose 'My contacts'. Now strangers cannot see your photo.",
          "'Profile photo' पर दबाइए और 'My contacts' चुनिए। अब अनजान लोग आपकी फ़ोटो नहीं देख पाएँगे।",
          "'Profile photo' par tap kijiye aur 'My contacts' chuniye. Ab anjaan log aapki photo nahi dekh paayenge.",
          "'Profile photo' دبائیے اور 'My contacts' چنیے۔ اب انجان لوگ آپ کی تصویر نہیں دیکھ سکیں گے۔",
          "'Profile photo' दबा अर 'My contacts' चुना। अब अनजान लोग तुमरि फोटो नी देखि सकला।",
        ),
      },
      {
        text: t(
          "Do the same for 'Last seen and online' and 'About'.",
          "'Last seen and online' और 'About' के लिए भी यही कीजिए।",
          "'Last seen and online' aur 'About' ke liye bhi yahi kijiye.",
          "'Last seen and online' اور 'About' کے لیے بھی یہی کیجیے۔",
          "'Last seen and online' अर 'About' खातिर बि इनि करा।",
        ),
      },
      {
        text: t(
          "Tap Groups and choose 'My contacts', so strangers cannot add you to groups.",
          "Groups पर दबाइए और 'My contacts' चुनिए, ताकि अनजान लोग आपको ग्रुप में न जोड़ सकें।",
          "Groups par tap kijiye aur 'My contacts' chuniye, taaki anjaan log aapko group mein na jod sakein.",
          "Groups دبائیے اور 'My contacts' چنیے، تاکہ انجان لوگ آپ کو گروپ میں نہ جوڑ سکیں۔",
          "Groups दबा अर 'My contacts' चुना, ताकि अनजान लोग तुम थैं ग्रुप मा नी जोड़ि सकुन।",
        ),
      },
      {
        text: t(
          "Tap Calls and turn on 'Silence unknown callers', so calls from unknown numbers do not ring.",
          "Calls पर दबाइए और 'Silence unknown callers' चालू कीजिए, ताकि अनजान नंबर की कॉल पर घंटी न बजे।",
          "Calls par tap kijiye aur 'Silence unknown callers' on kijiye, taaki anjaan number ki call par ghanti na baje.",
          "Calls دبائیے اور 'Silence unknown callers' چالو کیجیے، تاکہ انجان نمبروں کی کال پر گھنٹی نہ بجے۔",
          "Calls दबा अर 'Silence unknown callers' चालू करा, ताकि अनजान नंबरों की कॉल फर घंटी नी बजो।",
        ),
        tip: t(
          "For extra safety, also turn on 'Two-step verification' under Settings, then Account. Never share its PIN with anyone.",
          "और सुरक्षा के लिए Settings में Account के अंदर 'Two-step verification' भी चालू करें। इसका PIN किसी को न बताएँ।",
          "Aur suraksha ke liye Settings mein Account ke andar 'Two-step verification' bhi on karein. Iska PIN kisi ko na bataayein.",
          "زیادہ حفاظت کے لیے Settings میں Account کے اندر 'Two-step verification' بھی چالو کیجیے۔ اس کا پن کبھی کسی کو نہ بتائیے۔",
          "जादा हिफाजत खातिर Settings मा Account का भितर 'Two-step verification' बि चालू करा। वेकु PIN कबि कै थैं नी बतावा।",
        ),
        illustration: 'shield',
      },
    ],
    practice: t(
      "Open WhatsApp Privacy settings and set your Profile photo, Last seen and Groups to 'My contacts'.",
      "WhatsApp की Privacy सेटिंग्स खोलिए और Profile photo, Last seen और Groups को 'My contacts' पर कीजिए।",
      "WhatsApp ki Privacy settings kholiye aur Profile photo, Last seen aur Groups ko 'My contacts' par kijiye.",
      "واٹس ایپ کی Privacy سیٹنگز کھولیے اور Profile photo، Last seen اور Groups کو 'My contacts' پر کیجیے۔",
      "वॉट्सऐप की Privacy सेटिंग्स खोला अर Profile photo, Last seen अर Groups थैं 'My contacts' फर करा।",
    ),
    quiz: [
      {
        question: t(
          "Who should be able to see your profile photo?",
          "आपकी प्रोफ़ाइल फ़ोटो कौन देख सके, यह कैसा रखना बेहतर है?",
          "Aapki profile photo kaun dekh sake, yeh kaisa rakhna behtar hai?",
          "آپ کی پروفائل تصویر کون دیکھ سکے؟",
          "तुमरि प्रोफाइल फोटो कु देखि सको?",
        ),
        options: [
          t("Everyone", "Everyone (सभी)", "Everyone (sab log)", "سب لوگ", "सब्या लोग"),
          t("My contacts", "My contacts (मेरे कॉन्टैक्ट्स)", "My contacts (mere contacts)", "My contacts (میرے رابطے)", "My contacts (मेरा कॉन्टैक्ट)"),
          t("It does not matter", "कोई फ़र्क नहीं पड़ता", "Koi fark nahi padta", "کوئی فرق نہیں پڑتا", "क्वी फरक नी पड़दु"),
        ],
        correctIndex: 1,
        explanation: t(
          "With 'My contacts', only people you have saved can see your photo. Strangers cannot misuse it.",
          "'My contacts' रखने पर सिर्फ़ आपके सेव किए लोग फ़ोटो देख सकते हैं। अनजान लोग उसका गलत इस्तेमाल नहीं कर पाते।",
          "'My contacts' rakhne par sirf aapke save kiye log photo dekh sakte hain. Anjaan log uska galat istemaal nahi kar paate.",
          "'My contacts' رکھنے پر صرف آپ کے محفوظ کیے ہوئے لوگ تصویر دیکھ سکتے ہیں۔ انجان لوگ اس کا غلط استعمال نہیں کر سکتے۔",
          "'My contacts' रखण से सिर्फ तुमरा सेव करयां लोग फोटो देखि सकदन। अनजान लोग वेकु गलत इस्तेमाल नी करि सकदन।",
        ),
      },
      {
        question: t(
          "Strangers keep adding you to groups. Which setting helps?",
          "अनजान लोग आपको बार-बार ग्रुप में जोड़ते हैं। कौन-सी सेटिंग मदद करेगी?",
          "Anjaan log aapko baar-baar group mein jodte hain. Kaun si setting madad karegi?",
          "انجان لوگ بار بار آپ کو گروپوں میں جوڑ رہے ہیں۔ کون سی سیٹنگ مدد کرے گی؟",
          "अनजान लोग बार-बार तुम थैं ग्रुपों मा जोड़णा छन। कु सेटिंग काम आलि?",
        ),
        options: [
          t("Privacy, then Groups, then 'My contacts'", "Privacy में Groups, फिर 'My contacts'", "Privacy mein Groups, phir 'My contacts'", "Privacy، پھر Groups، پھر 'My contacts'", "Privacy, फिर Groups, फिर 'My contacts'"),
          t("Changing the text size", "अक्षरों का आकार बदलना", "Text size badalna", "حروف کا سائز بدلنا", "अक्षरों कु साइज बदलण"),
          t("Turning off Wi-Fi", "Wi-Fi बंद करना", "Wi-Fi band karna", "وائی فائی بند کرنا", "वाई-फाई बंद करण"),
        ],
        correctIndex: 0,
        explanation: t(
          "This setting allows only your saved contacts to add you to groups.",
          "इस सेटिंग से सिर्फ़ आपके सेव किए कॉन्टैक्ट्स ही आपको ग्रुप में जोड़ पाएँगे।",
          "Is setting se sirf aapke save kiye contacts hi aapko group mein jod paayenge.",
          "اس سیٹنگ سے صرف آپ کے محفوظ رابطے ہی آپ کو گروپوں میں جوڑ سکتے ہیں۔",
          "ईं सेटिंग से सिर्फ तुमरा सेव करयां कॉन्टैक्ट ही तुम थैं ग्रुपों मा जोड़ि सकदन।",
        ),
      },
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    id: 'm2-block-contacts',
    moduleId: 'whatsapp',
    title: t("Blocking suspicious contacts", "संदिग्ध नंबर ब्लॉक करना", "Shakki number block karna", "مشکوک رابطوں کو بلاک کرنا", "शक वळा नंबरों थैं ब्लॉक करण"),
    intro: t(
      "If an unknown number sends strange messages, asks for money or sends links, you can block it. A blocked number cannot message or call you on WhatsApp.",
      "अगर कोई अनजान नंबर अजीब संदेश, पैसे की माँग या लिंक भेजे, तो आप उसे ब्लॉक कर सकते हैं। ब्लॉक किया नंबर आपको WhatsApp पर न संदेश भेज सकता है, न कॉल कर सकता है।",
      "Agar koi anjaan number ajeeb message, paise ki maang ya link bheje, to aap use block kar sakte hain. Block kiya number aapko WhatsApp par na message bhej sakta hai, na call kar sakta hai.",
      "اگر کوئی انجان نمبر عجیب پیغام بھیجے، پیسے مانگے یا لنک بھیجے، تو آپ اسے بلاک کر سکتے ہیں۔ بلاک کیا ہوا نمبر آپ کو واٹس ایپ پر نہ پیغام بھیج سکتا ہے نہ کال کر سکتا ہے۔",
      "जु क्वी अनजान नंबर अजीब मैसेज भेजो, पैसा मांगो या लिंक भेजो, त वै थैं ब्लॉक करे सकेंद। ब्लॉक करयूं नंबर तुम थैं वॉट्सऐप मा न मैसेज भेजि सकद, न कॉल करि सकद।",
    ),
    difficulty: 'beginner',
    durationMin: 5,
    illustration: 'block',
    steps: [
      {
        text: t(
          "Open the chat with the suspicious number. Do not tap any link in it.",
          "संदिग्ध नंबर की चैट खोलिए। उसमें किसी भी लिंक पर न दबाएँ।",
          "Shakki number ki chat kholiye. Usmein kisi bhi link par na dabaayein.",
          "مشکوک نمبر کی چیٹ کھولیے۔ اس میں کسی لنک کو نہ دبائیے۔",
          "शक वळा नंबर की चैट खोला। वैमा कै बि लिंक फर नी दबा।",
        ),
        illustration: 'warning',
      },
      {
        text: t(
          "Tap the number or name at the top of the chat.",
          "चैट के ऊपर नंबर या नाम पर दबाइए।",
          "Chat ke upar number ya naam par tap kijiye.",
          "چیٹ کے اوپر نمبر یا نام دبائیے۔",
          "चैट का मथि नंबर या नौ दबा।",
        ),
        tip: t(
          "For a new unknown number, WhatsApp often shows 'Block' and 'Report' buttons right inside the chat.",
          "नए अनजान नंबर की चैट में WhatsApp अक्सर सीधे 'Block' और 'Report' बटन दिखा देता है।",
          "Naye anjaan number ki chat mein WhatsApp aksar seedhe 'Block' aur 'Report' button dikha deta hai.",
          "نئے انجان نمبر کے لیے واٹس ایپ اکثر چیٹ کے اندر ہی 'Block' اور 'Report' کے بٹن دکھاتا ہے۔",
          "नयां अनजान नंबर खातिर वॉट्सऐप अक्सर चैट का भितर ही 'Block' अर 'Report' का बटन दिखौंद।",
        ),
      },
      {
        text: t(
          "Scroll down and tap Block.",
          "नीचे स्क्रॉल कीजिए और Block पर दबाइए।",
          "Neeche scroll kijiye aur Block par tap kijiye.",
          "نیچے سرکائیے اور Block دبائیے۔",
          "तौळ सरका अर Block दबा।",
        ),
        illustration: 'block',
      },
      {
        text: t(
          "Tap Block again to confirm. You can also choose Report to tell WhatsApp about it.",
          "पक्का करने के लिए फिर से Block दबाइए। WhatsApp को बताने के लिए आप Report भी चुन सकते हैं।",
          "Pakka karne ke liye phir se Block dabaiye. WhatsApp ko batane ke liye aap Report bhi chun sakte hain.",
          "پکا کرنے کے لیے دوبارہ Block دبائیے۔ آپ Report چن کر واٹس ایپ کو اس کے بارے میں بتا بھی سکتے ہیں۔",
          "पक्कु करणा खातिर फिर Block दबा। Report चुनिकै वॉट्सऐप थैं वैका बारा मा बतै बि सकेंद।",
        ),
        tip: t(
          "The other person is not told that you blocked them.",
          "सामने वाले को यह नहीं बताया जाता कि आपने उसे ब्लॉक किया है।",
          "Saamne wale ko yeh nahi bataya jaata ki aapne use block kiya hai.",
          "دوسرے شخص کو یہ نہیں بتایا جاتا کہ آپ نے اسے بلاک کیا ہے۔",
          "दुसरा आदिम थैं नी बतये जांद कि तुमन वै थैं ब्लॉक करि।",
        ),
      },
      {
        text: t(
          "To see or undo blocked numbers, go to Settings, then Privacy, then 'Blocked contacts'.",
          "ब्लॉक किए नंबर देखने या हटाने के लिए Settings, फिर Privacy, फिर 'Blocked contacts' में जाइए।",
          "Block kiye number dekhne ya unblock karne ke liye Settings, phir Privacy, phir 'Blocked contacts' mein jaiye.",
          "بلاک کیے ہوئے نمبر دیکھنے یا ہٹانے کے لیے Settings، پھر Privacy، پھر 'Blocked contacts' میں جائیے۔",
          "ब्लॉक करयां नंबर देखणा या हटौणा खातिर Settings, फिर Privacy, फिर 'Blocked contacts' मा जावा।",
        ),
      },
    ],
    practice: t(
      "Open WhatsApp Settings, then Privacy, then 'Blocked contacts' and see where this list is. If you have a spam chat, block and report that number.",
      "WhatsApp में Settings, फिर Privacy, फिर 'Blocked contacts' खोलकर देखिए कि यह सूची कहाँ है। अगर कोई फ़र्ज़ी चैट है, तो उस नंबर को ब्लॉक और रिपोर्ट कीजिए।",
      "WhatsApp mein Settings, phir Privacy, phir 'Blocked contacts' kholkar dekhiye ki yeh list kahan hai. Agar koi fake chat hai, to us number ko block aur report kijiye.",
      "واٹس ایپ کی Settings، پھر Privacy، پھر 'Blocked contacts' کھولیے اور دیکھیے یہ فہرست کہاں ہے۔ اگر کوئی فضول چیٹ ہے تو اس نمبر کو بلاک اور رپورٹ کیجیے۔",
      "वॉट्सऐप की Settings, फिर Privacy, फिर 'Blocked contacts' खोला अर देखा कि या लिस्ट कख छ। जु क्वी फालतू (स्पैम) चैट छ, त वै नंबर थैं ब्लॉक अर रिपोर्ट करा।",
    ),
    quiz: [
      {
        question: t(
          "An unknown number sends you a link saying you have won a prize. What should you do?",
          "एक अनजान नंबर से लिंक आता है कि आपने इनाम जीता है। आपको क्या करना चाहिए?",
          "Ek anjaan number se link aata hai ki aapne inaam jeeta hai. Aapko kya karna chahiye?",
          "ایک انجان نمبر آپ کو لنک بھیجتا ہے کہ آپ نے انعام جیتا ہے۔ آپ کو کیا کرنا چاہیے؟",
          "एक अनजान नंबर तुम थैं लिंक भेजद कि तुमन इनाम जीति। तुम थैं क्य करण चैंद?",
        ),
        options: [
          t("Open the link to claim the prize", "इनाम लेने के लिए लिंक खोलें", "Inaam lene ke liye link kholein", "انعام لینے کے لیے لنک کھولیں", "इनाम लेणा खातिर लिंक खोला"),
          t("Do not open it. Block and report the number.", "लिंक न खोलें। नंबर को ब्लॉक और रिपोर्ट करें।", "Link na kholein. Number ko block aur report karein.", "اسے نہ کھولیں۔ نمبر کو بلاک اور رپورٹ کریں۔", "वै थैं नी खोला। नंबर थैं ब्लॉक अर रिपोर्ट करा।"),
          t("Send it to your friends", "दोस्तों को भेज दें", "Doston ko bhej dein", "اپنے دوستوں کو بھیج دیں", "अपणा दगड़्यों थैं भेजि द्या"),
        ],
        correctIndex: 1,
        explanation: t(
          "Prize messages from unknown numbers are a common trick. Blocking stops them from contacting you again.",
          "अनजान नंबर से इनाम वाले संदेश एक आम धोखा हैं। ब्लॉक करने से वे दोबारा संपर्क नहीं कर पाते।",
          "Anjaan number se inaam wale message ek aam dhokha hain. Block karne se woh dobara contact nahi kar paate.",
          "انجان نمبروں سے انعام کے پیغام ایک عام دھوکا ہیں۔ بلاک کرنے سے وہ آپ سے دوبارہ رابطہ نہیں کر سکتے۔",
          "अनजान नंबरों बटि इनाम का मैसेज एक आम ठगी छ। ब्लॉक करण से वु तुम से फिर बात नी करि सकदन।",
        ),
      },
      {
        question: t(
          "Does the blocked person get a message that you blocked them?",
          "क्या ब्लॉक किए गए व्यक्ति को पता चलता है कि आपने उसे ब्लॉक किया?",
          "Kya block kiye gaye vyakti ko pata chalta hai ki aapne use block kiya?",
          "کیا بلاک کیے گئے شخص کو پیغام جاتا ہے کہ آپ نے اسے بلاک کیا؟",
          "क्य ब्लॉक करयां आदिम थैं मैसेज जांद कि तुमन वै थैं ब्लॉक करि?",
        ),
        options: [
          t("Yes, WhatsApp tells them", "हाँ, WhatsApp उसे बता देता है", "Haan, WhatsApp use bata deta hai", "ہاں، واٹس ایپ انہیں بتاتا ہے", "हाँ, वॉट्सऐप वै थैं बतौंद"),
          t("No, WhatsApp does not tell them", "नहीं, WhatsApp उसे नहीं बताता", "Nahi, WhatsApp use nahi batata", "نہیں، واٹس ایپ انہیں نہیں بتاتا", "ना, वॉट्सऐप वै थैं नी बतौंदु"),
          t("Only if they call", "सिर्फ़ अगर वह कॉल करे", "Sirf agar woh call kare", "صرف اگر وہ کال کریں", "सिर्फ जब वु कॉल करो"),
        ],
        correctIndex: 1,
        explanation: t(
          "WhatsApp does not send any alert when you block someone.",
          "किसी को ब्लॉक करने पर WhatsApp उसे कोई सूचना नहीं भेजता।",
          "Kisi ko block karne par WhatsApp use koi suchna nahi bhejta.",
          "جب آپ کسی کو بلاک کرتے ہیں تو واٹس ایپ کوئی اطلاع نہیں بھیجتا۔",
          "जब तुम कै थैं ब्लॉक करदां, त वॉट्सऐप क्वी सूचना नी भेजदु।",
        ),
      },
    ],
  },
];
