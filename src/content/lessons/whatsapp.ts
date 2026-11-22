import type { L10n, Lesson } from '../../types/content';

/** Small helper so every string is written in all three languages. */
const t = (en: string, hi: string, hinglish: string): L10n => ({ en, hi, hinglish });

export const whatsappLessons: Lesson[] = [
  /* ---------------------------------------------------------------- */
  {
    id: 'm2-messages',
    moduleId: 'whatsapp',
    title: t("Sending messages", "संदेश भेजना", "Message bhejna"),
    intro: t(
      "WhatsApp lets you send written messages to family and friends for free over the internet.",
      "WhatsApp से आप इंटरनेट के ज़रिए परिवार और दोस्तों को मुफ़्त में लिखकर संदेश भेज सकते हैं।",
      "WhatsApp se aap internet ke zariye parivaar aur doston ko free mein likh kar message bhej sakte hain.",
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
        ),
      },
      {
        text: t(
          "Tap the person's name in your chat list. To start a new chat, tap the new chat button and choose a contact.",
          "चैट की सूची में उस व्यक्ति के नाम पर दबाइए। नई चैट के लिए नई चैट वाला बटन दबाकर नाम चुनिए।",
          "Chat list mein us vyakti ke naam par tap kijiye. Nayi chat ke liye new chat wala button dabakar contact chuniye.",
        ),
        illustration: 'chat',
      },
      {
        text: t(
          "Tap the 'Message' box at the bottom. The keyboard will open.",
          "नीचे 'Message' वाले खाने पर दबाइए। कीबोर्ड खुल जाएगा।",
          "Neeche 'Message' wale box par tap kijiye. Keyboard khul jaayega.",
        ),
      },
      {
        text: t(
          "Type your message.",
          "अपना संदेश लिखिए।",
          "Apna message likhiye.",
        ),
        tip: t(
          "Many keyboards have a microphone button. Tap it and speak, and your words are typed for you.",
          "कई कीबोर्ड में माइक का बटन होता है। उसे दबाकर बोलिए, आपकी बात अपने आप लिख जाएगी।",
          "Kai keyboards mein mic ka button hota hai. Use dabakar boliye, aapki baat apne aap type ho jaayegi.",
        ),
      },
      {
        text: t(
          "Tap the green send arrow to send it.",
          "भेजने के लिए हरे तीर वाला बटन दबाइए।",
          "Bhejne ke liye hare teer wala button dabaiye.",
        ),
      },
      {
        text: t(
          "Look at the ticks next to your message. One grey tick means sent, two grey ticks mean delivered, and two blue ticks mean read.",
          "संदेश के पास के निशान देखिए। एक स्लेटी टिक यानी भेजा गया, दो स्लेटी टिक यानी पहुँच गया, और दो नीले टिक यानी पढ़ लिया गया।",
          "Message ke paas ke ticks dekhiye. Ek grey tick matlab bhej diya, do grey tick matlab pahunch gaya, aur do neele tick matlab padh liya gaya.",
        ),
      },
    ],
    practice: t(
      "Send a short good morning message to a family member on WhatsApp. Later, check if the ticks have turned blue.",
      "WhatsApp पर परिवार के किसी सदस्य को छोटा सा सुप्रभात संदेश भेजिए। बाद में देखिए कि टिक नीले हुए या नहीं।",
      "WhatsApp par parivaar ke kisi sadasya ko chhota sa good morning message bhejiye. Baad mein dekhiye ki ticks neele hue ya nahi.",
    ),
    quiz: [
      {
        question: t(
          "What do two blue ticks mean?",
          "दो नीले टिक का क्या मतलब है?",
          "Do neele tick ka kya matlab hai?",
        ),
        options: [
          t("The message was not sent", "संदेश नहीं गया", "Message nahi gaya"),
          t("The message has been read", "संदेश पढ़ लिया गया", "Message padh liya gaya"),
          t("The message was deleted", "संदेश मिटा दिया गया", "Message delete ho gaya"),
        ],
        correctIndex: 1,
        explanation: t(
          "Two blue ticks show that the other person has opened and read your message.",
          "दो नीले टिक बताते हैं कि सामने वाले ने आपका संदेश खोलकर पढ़ लिया है।",
          "Do neele tick batate hain ki saamne wale ne aapka message kholkar padh liya hai.",
        ),
      },
      {
        question: t(
          "After typing a message, what do you tap to send it?",
          "संदेश लिखने के बाद भेजने के लिए क्या दबाते हैं?",
          "Message likhne ke baad bhejne ke liye kya dabaate hain?",
        ),
        options: [
          t("The green send arrow", "हरे तीर वाला बटन", "Hare teer wala button"),
          t("The Home button", "होम बटन", "Home button"),
          t("The power button", "फ़ोन बंद करने वाला बटन", "Power button"),
        ],
        correctIndex: 0,
        explanation: t(
          "The green arrow next to the message box sends your message.",
          "संदेश वाले खाने के पास का हरा तीर संदेश भेजता है।",
          "Message box ke paas ka hara teer message bhejta hai.",
        ),
      },
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    id: 'm2-voice-notes',
    moduleId: 'whatsapp',
    title: t("Sending voice notes", "आवाज़ वाला संदेश भेजना", "Voice note bhejna"),
    intro: t(
      "If typing is hard, you can simply speak and send your voice as a message.",
      "अगर लिखना मुश्किल लगे, तो आप बोलकर अपनी आवाज़ संदेश के रूप में भेज सकते हैं।",
      "Agar type karna mushkil lage, to aap bol kar apni awaaz message ki tarah bhej sakte hain.",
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
        ),
      },
      {
        text: t(
          "Find the microphone button at the bottom right.",
          "नीचे दाईं ओर माइक वाला बटन ढूँढिए।",
          "Neeche daayi taraf mic wala button dhoondhiye.",
        ),
        illustration: 'voice-note',
      },
      {
        text: t(
          "Press and hold the microphone button, and speak clearly.",
          "माइक वाले बटन को दबाकर रखिए और साफ़-साफ़ बोलिए।",
          "Mic wale button ko dabakar rakhiye aur saaf-saaf boliye.",
        ),
        tip: t(
          "For a long message, slide your finger up to the lock symbol. Then you can let go and keep speaking.",
          "लंबे संदेश के लिए उंगली को ऊपर ताले के निशान तक सरकाइए। फिर उंगली हटाकर भी बोलते रह सकते हैं।",
          "Lambe message ke liye ungli ko upar taale ke nishaan tak sarkaiye. Phir ungli hata kar bhi bolte reh sakte hain.",
        ),
      },
      {
        text: t(
          "Lift your finger when you finish. The voice note is sent.",
          "बात पूरी होने पर उंगली हटा लीजिए। आवाज़ वाला संदेश चला जाएगा।",
          "Baat poori hone par ungli hata lijiye. Voice note chala jaayega.",
        ),
        tip: t(
          "Made a mistake? While holding, slide your finger to the left to cancel.",
          "गलती हो गई? दबाए रखते हुए उंगली बाईं ओर सरकाइए, संदेश रद्द हो जाएगा।",
          "Galti ho gayi? Dabaye rakhte hue ungli baayi taraf sarkaiye, message cancel ho jaayega.",
        ),
      },
      {
        text: t(
          "To listen to a voice note you received, tap the play button next to it.",
          "आए हुए आवाज़ वाले संदेश को सुनने के लिए उसके पास का प्ले बटन दबाइए।",
          "Aaye hue voice note ko sunne ke liye uske paas ka play button dabaiye.",
        ),
      },
    ],
    practice: t(
      "Send a short voice note to a family member saying how your day was. Then ask them to send one back and play it.",
      "परिवार के किसी सदस्य को आवाज़ वाला छोटा संदेश भेजिए कि आपका दिन कैसा रहा। फिर उनसे भी एक भेजने को कहिए और उसे सुनिए।",
      "Parivaar ke kisi sadasya ko chhota voice note bhejiye ki aapka din kaisa raha. Phir unse bhi ek bhejne ko kahiye aur use suniye.",
    ),
    quiz: [
      {
        question: t(
          "How do you record a voice note?",
          "आवाज़ वाला संदेश कैसे रिकॉर्ड करते हैं?",
          "Voice note kaise record karte hain?",
        ),
        options: [
          t("Press and hold the microphone button", "माइक बटन को दबाकर रखते हैं", "Mic button ko dabakar rakhte hain"),
          t("Tap the camera button", "कैमरा बटन दबाते हैं", "Camera button dabaate hain"),
          t("Shake the phone", "फ़ोन हिलाते हैं", "Phone hilaate hain"),
        ],
        correctIndex: 0,
        explanation: t(
          "Keep holding the microphone button while you speak, then let go to send.",
          "बोलते समय माइक बटन दबाए रखिए, फिर भेजने के लिए उंगली हटा लीजिए।",
          "Bolte samay mic button dabaye rakhiye, phir bhejne ke liye ungli hata lijiye.",
        ),
      },
      {
        question: t(
          "You started recording by mistake. How can you cancel it?",
          "गलती से रिकॉर्डिंग शुरू हो गई। इसे कैसे रद्द करें?",
          "Galti se recording shuru ho gayi. Ise cancel kaise karein?",
        ),
        options: [
          t("Lift your finger quickly", "जल्दी से उंगली हटा लें", "Jaldi se ungli hata lein"),
          t("Slide your finger to the left", "उंगली को बाईं ओर सरकाएँ", "Ungli ko baayi taraf sarkaayein"),
          t("Switch off the phone", "फ़ोन बंद कर दें", "Phone band kar dein"),
        ],
        correctIndex: 1,
        explanation: t(
          "Lifting your finger sends the note. Sliding left cancels it.",
          "उंगली हटाने से संदेश चला जाता है। बाईं ओर सरकाने से रद्द हो जाता है।",
          "Ungli hataane se message chala jaata hai. Baayi taraf sarkaane se cancel ho jaata hai.",
        ),
      },
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    id: 'm2-video-calls',
    moduleId: 'whatsapp',
    title: t("Making video calls", "वीडियो कॉल करना", "Video call karna"),
    intro: t(
      "With a video call you can see and talk to your loved ones, even if they live far away.",
      "वीडियो कॉल से आप अपनों को देखकर बात कर सकते हैं, चाहे वे कितनी भी दूर रहते हों।",
      "Video call se aap apno ko dekh kar baat kar sakte hain, chahe woh kitni bhi door rehte hon.",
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
        ),
      },
      {
        text: t(
          "Tap the video camera button at the top of the chat.",
          "चैट के ऊपर वीडियो कैमरा वाला बटन दबाइए।",
          "Chat ke upar video camera wala button dabaiye.",
        ),
        illustration: 'video-call',
      },
      {
        text: t(
          "Hold the phone in front of your face and wait for the other person to answer.",
          "फ़ोन को अपने चेहरे के सामने रखिए और सामने वाले के कॉल उठाने का इंतज़ार कीजिए।",
          "Phone ko apne chehre ke saamne rakhiye aur saamne wale ke call uthaane ka intezaar kijiye.",
        ),
        tip: t(
          "Sit in a well-lit place so they can see you clearly. Wi-Fi gives a smoother call.",
          "रोशनी वाली जगह बैठिए ताकि आप साफ़ दिखें। Wi-Fi पर कॉल ज़्यादा अच्छी चलती है।",
          "Roshni wali jagah baithiye taaki aap saaf dikhein. Wi-Fi par call zyada achhi chalti hai.",
        ),
      },
      {
        text: t(
          "During the call, tap the screen to see the buttons. You can turn the camera around or mute your voice.",
          "कॉल के दौरान बटन देखने के लिए स्क्रीन छूइए। आप कैमरा घुमा सकते हैं या अपनी आवाज़ बंद कर सकते हैं।",
          "Call ke dauraan buttons dekhne ke liye screen touch kijiye. Aap camera ghuma sakte hain ya apni awaaz mute kar sakte hain.",
        ),
      },
      {
        text: t(
          "Tap the red button to end the call.",
          "कॉल खत्म करने के लिए लाल बटन दबाइए।",
          "Call khatam karne ke liye laal button dabaiye.",
        ),
        tip: t(
          "Do not accept video calls from unknown numbers. Some fraudsters use them to trick people.",
          "अनजान नंबर से आई वीडियो कॉल न उठाएँ। कुछ ठग इनसे लोगों को फँसाते हैं।",
          "Anjaan number se aayi video call na uthaayein. Kuch thag inse logon ko phansaate hain.",
        ),
        illustration: 'warning',
      },
    ],
    practice: t(
      "Make a WhatsApp video call to a grandchild or relative. During the call, switch to the back camera to show them your room, then end the call.",
      "पोते-पोती या किसी रिश्तेदार को WhatsApp वीडियो कॉल कीजिए। कॉल के दौरान पीछे वाला कैमरा चालू करके उन्हें अपना कमरा दिखाइए, फिर कॉल खत्म कीजिए।",
      "Pote-poti ya kisi rishtedaar ko WhatsApp video call kijiye. Call ke dauraan back camera chalu karke unhe apna kamra dikhaiye, phir call khatam kijiye.",
    ),
    quiz: [
      {
        question: t(
          "Which button starts a video call in a chat?",
          "चैट में वीडियो कॉल किस बटन से शुरू होती है?",
          "Chat mein video call kis button se shuru hoti hai?",
        ),
        options: [
          t("The microphone button", "माइक वाला बटन", "Mic wala button"),
          t("The video camera button at the top", "ऊपर वाला वीडियो कैमरा बटन", "Upar wala video camera button"),
          t("The paperclip button", "पिन (अटैच) वाला बटन", "Paperclip (attach) wala button"),
        ],
        correctIndex: 1,
        explanation: t(
          "The video camera button at the top of the chat starts a video call.",
          "चैट के ऊपर का वीडियो कैमरा बटन वीडियो कॉल शुरू करता है।",
          "Chat ke upar ka video camera button video call shuru karta hai.",
        ),
      },
      {
        question: t(
          "A video call comes from a number you do not know. What is safest?",
          "किसी अनजान नंबर से वीडियो कॉल आती है। सबसे सुरक्षित क्या है?",
          "Kisi anjaan number se video call aati hai. Sabse safe kya hai?",
        ),
        options: [
          t("Answer it quickly", "जल्दी से उठा लें", "Jaldi se utha lein"),
          t("Do not answer it", "न उठाएँ", "Na uthaayein"),
          t("Answer and share your details", "उठाकर अपनी जानकारी बता दें", "Utha kar apni details bata dein"),
        ],
        correctIndex: 1,
        explanation: t(
          "Unknown video calls can be used for scams. If it is important, the person can send a message first.",
          "अनजान वीडियो कॉल से धोखा हो सकता है। ज़रूरी बात हो तो वह व्यक्ति पहले संदेश भेज सकता है।",
          "Anjaan video call se dhokha ho sakta hai. Zaroori baat ho to woh vyakti pehle message bhej sakta hai.",
        ),
      },
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    id: 'm2-share-photos',
    moduleId: 'whatsapp',
    title: t("Sharing photographs", "फ़ोटो भेजना", "Photo bhejna"),
    intro: t(
      "You can send photos from your phone to anyone on WhatsApp in a few taps.",
      "आप कुछ ही बार दबाकर अपने फ़ोन की फ़ोटो WhatsApp पर किसी को भी भेज सकते हैं।",
      "Aap kuch hi taps mein apne phone ki photo WhatsApp par kisi ko bhi bhej sakte hain.",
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
        ),
      },
      {
        text: t(
          "Tap the paperclip button next to the message box. On iPhone, tap the plus (+) button.",
          "संदेश वाले खाने के पास पिन (अटैच) वाला बटन दबाइए। iPhone में प्लस (+) बटन दबाइए।",
          "Message box ke paas paperclip (attach) wala button dabaiye. iPhone mein plus (+) button dabaiye.",
        ),
      },
      {
        text: t(
          "Tap Gallery (on iPhone, Photos).",
          "Gallery पर दबाइए (iPhone में Photos)।",
          "Gallery par tap kijiye (iPhone mein Photos).",
        ),
        illustration: 'photo-share',
      },
      {
        text: t(
          "Tap the photo you want to send. You can tap more than one.",
          "जो फ़ोटो भेजनी है उस पर दबाइए। आप एक से ज़्यादा भी चुन सकते हैं।",
          "Jo photo bhejni hai us par tap kijiye. Aap ek se zyada bhi chun sakte hain.",
        ),
      },
      {
        text: t(
          "If you like, type a few words as a caption. Then tap the green send arrow.",
          "चाहें तो फ़ोटो के साथ कुछ शब्द लिखिए। फिर हरे तीर वाला बटन दबाइए।",
          "Chahein to photo ke saath kuch shabd likhiye. Phir hare teer wala button dabaiye.",
        ),
        tip: t(
          "Before sending, check you are in the right chat. A sent photo can be deleted for everyone only for a short time.",
          "भेजने से पहले देख लीजिए कि चैट सही व्यक्ति की है। भेजी गई फ़ोटो सबके लिए सिर्फ़ थोड़े समय तक ही मिटाई जा सकती है।",
          "Bhejne se pehle dekh lijiye ki chat sahi vyakti ki hai. Bheji gayi photo sabke liye sirf thode samay tak hi delete ki ja sakti hai.",
        ),
      },
    ],
    practice: t(
      "Send a photo of your garden, a festival or your grandchild to a family member on WhatsApp, with a short caption.",
      "अपने बगीचे, किसी त्योहार या पोते-पोती की फ़ोटो छोटे से संदेश के साथ WhatsApp पर परिवार के किसी सदस्य को भेजिए।",
      "Apne bageeche, kisi tyohaar ya pote-poti ki photo chhote se caption ke saath WhatsApp par parivaar ke kisi sadasya ko bhejiye.",
    ),
    quiz: [
      {
        question: t(
          "Which button do you tap in a chat to attach a photo on Android?",
          "Android में चैट में फ़ोटो जोड़ने के लिए कौन-सा बटन दबाते हैं?",
          "Android mein chat mein photo jodne ke liye kaun sa button dabaate hain?",
        ),
        options: [
          t("The paperclip button", "पिन (अटैच) वाला बटन", "Paperclip (attach) wala button"),
          t("The video call button", "वीडियो कॉल बटन", "Video call button"),
          t("The back button", "पीछे वाला बटन", "Back button"),
        ],
        correctIndex: 0,
        explanation: t(
          "The paperclip button opens options like Gallery, Camera and Document.",
          "पिन (अटैच) वाला बटन Gallery, Camera और Document जैसे विकल्प खोलता है।",
          "Paperclip button Gallery, Camera aur Document jaise options kholta hai.",
        ),
      },
      {
        question: t(
          "What should you check before tapping send?",
          "भेजने से पहले क्या देख लेना चाहिए?",
          "Bhejne se pehle kya dekh lena chahiye?",
        ),
        options: [
          t("The battery level", "बैटरी कितनी है", "Battery kitni hai"),
          t("That you are in the right person's chat", "कि चैट सही व्यक्ति की है", "Ki chat sahi vyakti ki hai"),
          t("The time", "समय", "Time"),
        ],
        correctIndex: 1,
        explanation: t(
          "Photos are personal. Make sure they go to the right person.",
          "फ़ोटो निजी होती हैं। पक्का कीजिए कि वे सही व्यक्ति को जाएँ।",
          "Photos personal hoti hain. Pakka kijiye ki woh sahi vyakti ko jaayein.",
        ),
      },
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    id: 'm2-share-documents',
    moduleId: 'whatsapp',
    title: t("Sharing documents", "कागज़ात (डॉक्यूमेंट) भेजना", "Document bhejna"),
    intro: t(
      "You can send files like PDF reports, bills or forms on WhatsApp. Share personal papers only with people you trust.",
      "आप WhatsApp पर PDF रिपोर्ट, बिल या फ़ॉर्म जैसी फ़ाइलें भेज सकते हैं। निजी कागज़ सिर्फ़ भरोसेमंद लोगों को ही भेजें।",
      "Aap WhatsApp par PDF report, bill ya form jaisi files bhej sakte hain. Personal kaagaz sirf bharosemand logon ko hi bhejein.",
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
        ),
      },
      {
        text: t(
          "Tap the paperclip button (on iPhone, the plus button).",
          "पिन (अटैच) वाला बटन दबाइए (iPhone में प्लस बटन)।",
          "Paperclip (attach) wala button dabaiye (iPhone mein plus button).",
        ),
      },
      {
        text: t(
          "Tap Document.",
          "Document पर दबाइए।",
          "Document par tap kijiye.",
        ),
        illustration: 'document',
      },
      {
        text: t(
          "Find the file in the list and tap it. Recent files are usually shown at the top.",
          "सूची में फ़ाइल ढूँढकर उस पर दबाइए। हाल की फ़ाइलें अक्सर सबसे ऊपर दिखती हैं।",
          "List mein file dhoondh kar us par tap kijiye. Recent files aksar sabse upar dikhti hain.",
        ),
        tip: t(
          "Downloaded files are often in the 'Downloads' folder.",
          "डाउनलोड की गई फ़ाइलें अक्सर 'Downloads' फ़ोल्डर में होती हैं।",
          "Download ki gayi files aksar 'Downloads' folder mein hoti hain.",
        ),
      },
      {
        text: t(
          "Check the file name, then tap Send.",
          "फ़ाइल का नाम जाँचिए, फिर Send दबाइए।",
          "File ka naam check kijiye, phir Send dabaiye.",
        ),
      },
      {
        text: t(
          "Never send copies of your Aadhaar, PAN, bank passbook or cheque to unknown people, even if they say they are from a bank or office.",
          "अपने आधार, PAN, बैंक पासबुक या चेक की कॉपी किसी अनजान को कभी न भेजें, चाहे वह खुद को बैंक या दफ़्तर का बताए।",
          "Apne Aadhaar, PAN, bank passbook ya cheque ki copy kisi anjaan ko kabhi na bhejein, chahe woh khud ko bank ya daftar ka bataaye.",
        ),
        tip: t(
          "Also, do not open files from unknown numbers. They can be harmful.",
          "अनजान नंबर से आई फ़ाइलें भी न खोलें। वे नुकसानदायक हो सकती हैं।",
          "Anjaan number se aayi files bhi na kholein. Woh nuksaandeh ho sakti hain.",
        ),
        illustration: 'warning',
      },
    ],
    practice: t(
      "Ask a family member to send you a PDF, such as a medical report. Then send the same PDF back to them using the Document option.",
      "परिवार के किसी सदस्य से कोई PDF मँगवाइए, जैसे मेडिकल रिपोर्ट। फिर Document वाले विकल्प से वही PDF उन्हें वापस भेजिए।",
      "Parivaar ke kisi sadasya se koi PDF mangwaiye, jaise medical report. Phir Document wale option se wahi PDF unhe wapas bhejiye.",
    ),
    quiz: [
      {
        question: t(
          "After tapping the paperclip button, which option sends a PDF file?",
          "पिन (अटैच) बटन दबाने के बाद PDF फ़ाइल किस विकल्प से भेजते हैं?",
          "Paperclip button dabaane ke baad PDF file kis option se bhejte hain?",
        ),
        options: [
          t("Camera", "Camera", "Camera"),
          t("Document", "Document", "Document"),
          t("Location", "Location", "Location"),
        ],
        correctIndex: 1,
        explanation: t(
          "The Document option lets you choose files like PDFs from your phone.",
          "Document विकल्प से आप फ़ोन में रखी PDF जैसी फ़ाइलें चुन सकते हैं।",
          "Document option se aap phone mein rakhi PDF jaisi files chun sakte hain.",
        ),
      },
      {
        question: t(
          "An unknown caller says he is from your bank and asks for a photo of your Aadhaar card on WhatsApp. What should you do?",
          "एक अनजान व्यक्ति खुद को आपके बैंक का बताकर WhatsApp पर आधार कार्ड की फ़ोटो माँगता है। आपको क्या करना चाहिए?",
          "Ek anjaan vyakti khud ko aapke bank ka bata kar WhatsApp par Aadhaar card ki photo maangta hai. Aapko kya karna chahiye?",
        ),
        options: [
          t("Send it, since it is the bank", "भेज दें, बैंक है तो", "Bhej dein, bank hai to"),
          t("Do not send it. Visit or call your bank yourself.", "न भेजें। खुद बैंक जाएँ या बैंक को फ़ोन करें।", "Na bhejein. Khud bank jaayein ya bank ko phone karein."),
          t("Send only the back side", "सिर्फ़ पीछे वाला हिस्सा भेज दें", "Sirf peeche wala hissa bhej dein"),
        ],
        correctIndex: 1,
        explanation: t(
          "Fraudsters pretend to be bank staff. Check directly with your bank branch or its official number.",
          "ठग बैंक वाले बनकर बात करते हैं। सीधे अपनी बैंक शाखा या बैंक के असली नंबर से पता कीजिए।",
          "Thag bank wale bankar baat karte hain. Seedhe apni bank branch ya bank ke asli number se pata kijiye.",
        ),
      },
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    id: 'm2-privacy',
    moduleId: 'whatsapp',
    title: t("Privacy settings", "प्राइवेसी सेटिंग्स", "Privacy settings"),
    intro: t(
      "Privacy settings decide who can see your photo and details on WhatsApp. Keeping them limited to your contacts keeps you safer.",
      "प्राइवेसी सेटिंग्स तय करती हैं कि WhatsApp पर आपकी फ़ोटो और जानकारी कौन देख सकता है। इन्हें सिर्फ़ अपने कॉन्टैक्ट्स तक रखना ज़्यादा सुरक्षित है।",
      "Privacy settings tay karti hain ki WhatsApp par aapki photo aur jaankari kaun dekh sakta hai. Inhe sirf apne contacts tak rakhna zyada safe hai.",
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
        ),
      },
      {
        text: t(
          "Tap Privacy.",
          "Privacy पर दबाइए।",
          "Privacy par tap kijiye.",
        ),
        illustration: 'privacy',
      },
      {
        text: t(
          "Tap 'Profile photo' and choose 'My contacts'. Now strangers cannot see your photo.",
          "'Profile photo' पर दबाइए और 'My contacts' चुनिए। अब अनजान लोग आपकी फ़ोटो नहीं देख पाएँगे।",
          "'Profile photo' par tap kijiye aur 'My contacts' chuniye. Ab anjaan log aapki photo nahi dekh paayenge.",
        ),
      },
      {
        text: t(
          "Do the same for 'Last seen and online' and 'About'.",
          "'Last seen and online' और 'About' के लिए भी यही कीजिए।",
          "'Last seen and online' aur 'About' ke liye bhi yahi kijiye.",
        ),
      },
      {
        text: t(
          "Tap Groups and choose 'My contacts', so strangers cannot add you to groups.",
          "Groups पर दबाइए और 'My contacts' चुनिए, ताकि अनजान लोग आपको ग्रुप में न जोड़ सकें।",
          "Groups par tap kijiye aur 'My contacts' chuniye, taaki anjaan log aapko group mein na jod sakein.",
        ),
      },
      {
        text: t(
          "Tap Calls and turn on 'Silence unknown callers', so calls from unknown numbers do not ring.",
          "Calls पर दबाइए और 'Silence unknown callers' चालू कीजिए, ताकि अनजान नंबर की कॉल पर घंटी न बजे।",
          "Calls par tap kijiye aur 'Silence unknown callers' on kijiye, taaki anjaan number ki call par ghanti na baje.",
        ),
        tip: t(
          "For extra safety, also turn on 'Two-step verification' under Settings, then Account. Never share its PIN with anyone.",
          "और सुरक्षा के लिए Settings में Account के अंदर 'Two-step verification' भी चालू करें। इसका PIN किसी को न बताएँ।",
          "Aur suraksha ke liye Settings mein Account ke andar 'Two-step verification' bhi on karein. Iska PIN kisi ko na bataayein.",
        ),
        illustration: 'shield',
      },
    ],
    practice: t(
      "Open WhatsApp Privacy settings and set your Profile photo, Last seen and Groups to 'My contacts'.",
      "WhatsApp की Privacy सेटिंग्स खोलिए और Profile photo, Last seen और Groups को 'My contacts' पर कीजिए।",
      "WhatsApp ki Privacy settings kholiye aur Profile photo, Last seen aur Groups ko 'My contacts' par kijiye.",
    ),
    quiz: [
      {
        question: t(
          "Who should be able to see your profile photo?",
          "आपकी प्रोफ़ाइल फ़ोटो कौन देख सके, यह कैसा रखना बेहतर है?",
          "Aapki profile photo kaun dekh sake, yeh kaisa rakhna behtar hai?",
        ),
        options: [
          t("Everyone", "Everyone (सभी)", "Everyone (sab log)"),
          t("My contacts", "My contacts (मेरे कॉन्टैक्ट्स)", "My contacts (mere contacts)"),
          t("It does not matter", "कोई फ़र्क नहीं पड़ता", "Koi fark nahi padta"),
        ],
        correctIndex: 1,
        explanation: t(
          "With 'My contacts', only people you have saved can see your photo. Strangers cannot misuse it.",
          "'My contacts' रखने पर सिर्फ़ आपके सेव किए लोग फ़ोटो देख सकते हैं। अनजान लोग उसका गलत इस्तेमाल नहीं कर पाते।",
          "'My contacts' rakhne par sirf aapke save kiye log photo dekh sakte hain. Anjaan log uska galat istemaal nahi kar paate.",
        ),
      },
      {
        question: t(
          "Strangers keep adding you to groups. Which setting helps?",
          "अनजान लोग आपको बार-बार ग्रुप में जोड़ते हैं। कौन-सी सेटिंग मदद करेगी?",
          "Anjaan log aapko baar-baar group mein jodte hain. Kaun si setting madad karegi?",
        ),
        options: [
          t("Privacy, then Groups, then 'My contacts'", "Privacy में Groups, फिर 'My contacts'", "Privacy mein Groups, phir 'My contacts'"),
          t("Changing the text size", "अक्षरों का आकार बदलना", "Text size badalna"),
          t("Turning off Wi-Fi", "Wi-Fi बंद करना", "Wi-Fi band karna"),
        ],
        correctIndex: 0,
        explanation: t(
          "This setting allows only your saved contacts to add you to groups.",
          "इस सेटिंग से सिर्फ़ आपके सेव किए कॉन्टैक्ट्स ही आपको ग्रुप में जोड़ पाएँगे।",
          "Is setting se sirf aapke save kiye contacts hi aapko group mein jod paayenge.",
        ),
      },
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    id: 'm2-block-contacts',
    moduleId: 'whatsapp',
    title: t("Blocking suspicious contacts", "संदिग्ध नंबर ब्लॉक करना", "Shakki number block karna"),
    intro: t(
      "If an unknown number sends strange messages, asks for money or sends links, you can block it. A blocked number cannot message or call you on WhatsApp.",
      "अगर कोई अनजान नंबर अजीब संदेश, पैसे की माँग या लिंक भेजे, तो आप उसे ब्लॉक कर सकते हैं। ब्लॉक किया नंबर आपको WhatsApp पर न संदेश भेज सकता है, न कॉल कर सकता है।",
      "Agar koi anjaan number ajeeb message, paise ki maang ya link bheje, to aap use block kar sakte hain. Block kiya number aapko WhatsApp par na message bhej sakta hai, na call kar sakta hai.",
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
        ),
        illustration: 'warning',
      },
      {
        text: t(
          "Tap the number or name at the top of the chat.",
          "चैट के ऊपर नंबर या नाम पर दबाइए।",
          "Chat ke upar number ya naam par tap kijiye.",
        ),
        tip: t(
          "For a new unknown number, WhatsApp often shows 'Block' and 'Report' buttons right inside the chat.",
          "नए अनजान नंबर की चैट में WhatsApp अक्सर सीधे 'Block' और 'Report' बटन दिखा देता है।",
          "Naye anjaan number ki chat mein WhatsApp aksar seedhe 'Block' aur 'Report' button dikha deta hai.",
        ),
      },
      {
        text: t(
          "Scroll down and tap Block.",
          "नीचे स्क्रॉल कीजिए और Block पर दबाइए।",
          "Neeche scroll kijiye aur Block par tap kijiye.",
        ),
        illustration: 'block',
      },
      {
        text: t(
          "Tap Block again to confirm. You can also choose Report to tell WhatsApp about it.",
          "पक्का करने के लिए फिर से Block दबाइए। WhatsApp को बताने के लिए आप Report भी चुन सकते हैं।",
          "Pakka karne ke liye phir se Block dabaiye. WhatsApp ko batane ke liye aap Report bhi chun sakte hain.",
        ),
        tip: t(
          "The other person is not told that you blocked them.",
          "सामने वाले को यह नहीं बताया जाता कि आपने उसे ब्लॉक किया है।",
          "Saamne wale ko yeh nahi bataya jaata ki aapne use block kiya hai.",
        ),
      },
      {
        text: t(
          "To see or undo blocked numbers, go to Settings, then Privacy, then 'Blocked contacts'.",
          "ब्लॉक किए नंबर देखने या हटाने के लिए Settings, फिर Privacy, फिर 'Blocked contacts' में जाइए।",
          "Block kiye number dekhne ya unblock karne ke liye Settings, phir Privacy, phir 'Blocked contacts' mein jaiye.",
        ),
      },
    ],
    practice: t(
      "Open WhatsApp Settings, then Privacy, then 'Blocked contacts' and see where this list is. If you have a spam chat, block and report that number.",
      "WhatsApp में Settings, फिर Privacy, फिर 'Blocked contacts' खोलकर देखिए कि यह सूची कहाँ है। अगर कोई फ़र्ज़ी चैट है, तो उस नंबर को ब्लॉक और रिपोर्ट कीजिए।",
      "WhatsApp mein Settings, phir Privacy, phir 'Blocked contacts' kholkar dekhiye ki yeh list kahan hai. Agar koi fake chat hai, to us number ko block aur report kijiye.",
    ),
    quiz: [
      {
        question: t(
          "An unknown number sends you a link saying you have won a prize. What should you do?",
          "एक अनजान नंबर से लिंक आता है कि आपने इनाम जीता है। आपको क्या करना चाहिए?",
          "Ek anjaan number se link aata hai ki aapne inaam jeeta hai. Aapko kya karna chahiye?",
        ),
        options: [
          t("Open the link to claim the prize", "इनाम लेने के लिए लिंक खोलें", "Inaam lene ke liye link kholein"),
          t("Do not open it. Block and report the number.", "लिंक न खोलें। नंबर को ब्लॉक और रिपोर्ट करें।", "Link na kholein. Number ko block aur report karein."),
          t("Send it to your friends", "दोस्तों को भेज दें", "Doston ko bhej dein"),
        ],
        correctIndex: 1,
        explanation: t(
          "Prize messages from unknown numbers are a common trick. Blocking stops them from contacting you again.",
          "अनजान नंबर से इनाम वाले संदेश एक आम धोखा हैं। ब्लॉक करने से वे दोबारा संपर्क नहीं कर पाते।",
          "Anjaan number se inaam wale message ek aam dhokha hain. Block karne se woh dobara contact nahi kar paate.",
        ),
      },
      {
        question: t(
          "Does the blocked person get a message that you blocked them?",
          "क्या ब्लॉक किए गए व्यक्ति को पता चलता है कि आपने उसे ब्लॉक किया?",
          "Kya block kiye gaye vyakti ko pata chalta hai ki aapne use block kiya?",
        ),
        options: [
          t("Yes, WhatsApp tells them", "हाँ, WhatsApp उसे बता देता है", "Haan, WhatsApp use bata deta hai"),
          t("No, WhatsApp does not tell them", "नहीं, WhatsApp उसे नहीं बताता", "Nahi, WhatsApp use nahi batata"),
          t("Only if they call", "सिर्फ़ अगर वह कॉल करे", "Sirf agar woh call kare"),
        ],
        correctIndex: 1,
        explanation: t(
          "WhatsApp does not send any alert when you block someone.",
          "किसी को ब्लॉक करने पर WhatsApp उसे कोई सूचना नहीं भेजता।",
          "Kisi ko block karne par WhatsApp use koi suchna nahi bhejta.",
        ),
      },
    ],
  },
];
