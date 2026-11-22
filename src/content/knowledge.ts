import type { KnowledgeEntry, L10n } from '../types/content';

/** Small helper to keep the three languages together. */
const t = (en: string, hi: string, hinglish: string): L10n => ({ en, hi, hinglish });

export const knowledgeBase: KnowledgeEntry[] = [
  {
    id: 'kb-whatsapp-photo',
    keywords: [
      'photo', 'picture', 'image', 'send photo', 'share photo', 'whatsapp photo',
      'bhejna', 'bhejo', 'bheje', 'tasveer', 'tasvir', 'photo kaise bheje', 'photo bhejna',
      'फोटो', 'फ़ोटो', 'तस्वीर', 'भेजना', 'भेजें', 'फोटो भेजना',
    ],
    answer: t(
      'Sure! You can send a photo on WhatsApp in a few taps.',
      'ज़रूर! WhatsApp पर फ़ोटो कुछ ही टैप में भेज सकते हैं।',
      'Bilkul! Main aapko step by step samjhata hoon, WhatsApp par photo bhejna bahut aasaan hai.',
    ),
    steps: [
      t('Open WhatsApp and tap the chat of the person.', 'WhatsApp खोलें और उस व्यक्ति की चैट पर टैप करें।', 'WhatsApp kholein aur us vyakti ki chat par tap karein.'),
      t('Tap the paper-clip or + icon next to the typing box.', 'टाइप करने वाले बॉक्स के पास पेपर-क्लिप या + आइकन पर टैप करें।', 'Type karne wale box ke paas paper-clip ya + icon par tap karein.'),
      t('Tap "Gallery" (or "Photos & videos").', '"Gallery" (या "Photos & videos") पर टैप करें।', '"Gallery" (ya "Photos & videos") par tap karein.'),
      t('Tap the photo you want to send.', 'जो फ़ोटो भेजनी है उस पर टैप करें।', 'Jo photo bhejni hai us par tap karein.'),
      t('Tap the green send arrow.', 'हरे रंग के send तीर पर टैप करें।', 'Hare rang ke send arrow par tap karein.'),
    ],
    relatedLessonId: 'm2-share-photos',
  },
  {
    id: 'kb-voice-note',
    keywords: [
      'voice note', 'voice message', 'audio', 'record', 'mic', 'awaaz', 'awaz', 'bolkar',
      'voice bhejna', 'recording', 'आवाज़', 'आवाज', 'वॉइस', 'रिकॉर्ड', 'बोलकर',
    ],
    answer: t(
      'You can speak your message instead of typing it.',
      'आप टाइप करने की बजाय बोलकर मैसेज भेज सकते हैं।',
      'Aap type karne ki bajaye bolkar message bhej sakte hain.',
    ),
    steps: [
      t('Open the WhatsApp chat of the person.', 'उस व्यक्ति की WhatsApp चैट खोलें।', 'Us vyakti ki WhatsApp chat kholein.'),
      t('Press and hold the green microphone button.', 'हरे माइक बटन को दबाकर रखें।', 'Hare mic button ko dabaa kar rakhein.'),
      t('Speak your message while holding.', 'दबाए रखते हुए अपनी बात बोलें।', 'Dabaaye rakhte hue apni baat bolein.'),
      t('Lift your finger to send it.', 'भेजने के लिए उंगली हटा लें।', 'Bhejne ke liye ungli hata lein.'),
    ],
    safetyNote: t(
      'To cancel while recording, slide your finger to the left.',
      'रिकॉर्डिंग रद्द करनी हो तो उंगली बाईं ओर खिसकाएँ।',
      'Recording cancel karni ho to ungli left side khiskayein.',
    ),
    relatedLessonId: 'm2-voice-notes',
  },
  {
    id: 'kb-video-call',
    keywords: [
      'video call', 'video', 'face call', 'call karna', 'video call kaise', 'chehra dekhna',
      'वीडियो कॉल', 'वीडियो', 'कॉल',
    ],
    answer: t(
      'You can see your family on a WhatsApp video call.',
      'WhatsApp वीडियो कॉल पर आप अपने परिवार को देख सकते हैं।',
      'WhatsApp video call par aap apni family ko dekh sakte hain.',
    ),
    steps: [
      t('Open WhatsApp and tap the chat of the person.', 'WhatsApp खोलें और उस व्यक्ति की चैट पर टैप करें।', 'WhatsApp kholein aur us vyakti ki chat par tap karein.'),
      t('Tap the video camera icon at the top.', 'ऊपर वीडियो कैमरा आइकन पर टैप करें।', 'Upar video camera icon par tap karein.'),
      t('Wait for them to answer.', 'उनके जवाब देने का इंतज़ार करें।', 'Unke jawab dene ka intezaar karein.'),
      t('Tap the red button to end the call.', 'कॉल खत्म करने के लिए लाल बटन दबाएँ।', 'Call khatam karne ke liye laal button dabayein.'),
    ],
    safetyNote: t(
      'Do not pick up video calls from unknown numbers.',
      'अनजान नंबर से आई वीडियो कॉल न उठाएँ।',
      'Anjaan number se aayi video call na uthayein.',
    ),
    relatedLessonId: 'm2-video-calls',
  },
  {
    id: 'kb-internet-not-working',
    keywords: [
      'internet', 'net', 'data', 'mobile data', 'no internet', 'not working', 'slow',
      'net nahi', 'net nahi chal raha', 'chal nahi', 'nahi chal raha', 'net band',
      'इंटरनेट', 'नेट', 'डेटा', 'नेट नहीं', 'चल नहीं',
    ],
    answer: t(
      'Let us check a few simple things one by one.',
      'चलिए, कुछ आसान चीज़ें एक-एक करके जाँचते हैं।',
      'Chaliye, kuch aasaan cheezein ek-ek karke check karte hain.',
    ),
    steps: [
      t('Swipe down from the top of the screen.', 'स्क्रीन के ऊपर से नीचे की ओर स्वाइप करें।', 'Screen ke upar se neeche ki taraf swipe karein.'),
      t('Check that "Mobile data" is turned on.', 'देखें कि "Mobile data" चालू है।', 'Dekhein ki "Mobile data" chalu hai.'),
      t('Check that "Airplane mode" is turned off.', 'देखें कि "Airplane mode" बंद है।', 'Dekhein ki "Airplane mode" band hai.'),
      t('If you are at home, check that Wi-Fi is on and connected.', 'घर पर हैं तो देखें कि Wi-Fi चालू और जुड़ा हुआ है।', 'Ghar par hain to dekhein ki Wi-Fi chalu aur connected hai.'),
      t('Check if your data pack has balance left.', 'जाँचें कि आपके डेटा पैक में बैलेंस बचा है या नहीं।', 'Check karein ki aapke data pack mein balance bacha hai ya nahi.'),
      t('Restart the phone if it still does not work.', 'फिर भी न चले तो फ़ोन को restart करें।', 'Phir bhi na chale to phone ko restart karein.'),
    ],
  },
  {
    id: 'kb-text-size',
    keywords: [
      'text size', 'font', 'font size', 'big letters', 'bigger text', 'small letters', 'cannot read',
      'akshar bade', 'bade akshar', 'chhota likha', 'padh nahi', 'font bada',
      'अक्षर', 'बड़े अक्षर', 'फ़ॉन्ट', 'फॉन्ट', 'छोटा',
    ],
    answer: t(
      'You can make the letters on your phone bigger and easier to read.',
      'आप अपने फ़ोन के अक्षर बड़े और पढ़ने में आसान कर सकते हैं।',
      'Aap apne phone ke akshar bade aur padhne mein aasaan kar sakte hain.',
    ),
    steps: [
      t('Open "Settings" on your phone.', 'फ़ोन में "Settings" खोलें।', 'Phone mein "Settings" kholein.'),
      t('Tap "Display".', '"Display" पर टैप करें।', '"Display" par tap karein.'),
      t('Tap "Font size" (or "Font size and style").', '"Font size" (या "Font size and style") पर टैप करें।', '"Font size" (ya "Font size and style") par tap karein.'),
      t('Move the slider to the right to make text bigger.', 'अक्षर बड़े करने के लिए slider को दाईं ओर खिसकाएँ।', 'Akshar bade karne ke liye slider ko right side khiskayein.'),
    ],
    relatedLessonId: 'm1-text-size',
  },
  {
    id: 'kb-save-contact',
    keywords: [
      'save contact', 'save number', 'add contact', 'new contact', 'contact',
      'number save', 'number save karna', 'naam save',
      'नंबर सेव', 'संपर्क', 'कॉन्टैक्ट', 'नंबर',
    ],
    answer: t(
      'Saving a number lets you see who is calling.',
      'नंबर सेव करने से पता चलता है कि कौन कॉल कर रहा है।',
      'Number save karne se pata chalta hai ki kaun call kar raha hai.',
    ),
    steps: [
      t('Open the "Contacts" or "Phone" app.', '"Contacts" या "Phone" ऐप खोलें।', '"Contacts" ya "Phone" app kholein.'),
      t('Tap the + (Add) button.', '+ (Add) बटन पर टैप करें।', '+ (Add) button par tap karein.'),
      t('Type the person\'s name.', 'व्यक्ति का नाम टाइप करें।', 'Vyakti ka naam type karein.'),
      t('Type the phone number.', 'फ़ोन नंबर टाइप करें।', 'Phone number type karein.'),
      t('Tap "Save".', '"Save" पर टैप करें।', '"Save" par tap karein.'),
    ],
    relatedLessonId: 'm1-save-contacts',
  },
  {
    id: 'kb-wifi',
    keywords: [
      'wifi', 'wi-fi', 'wireless', 'connect wifi', 'router', 'wifi password',
      'wifi jodna', 'wifi connect', 'wifi kaise',
      'वाईफाई', 'वाई-फाई', 'वाईफ़ाई',
    ],
    answer: t(
      'Wi-Fi lets you use the internet at home without using your mobile data.',
      'Wi-Fi से घर पर मोबाइल डेटा खर्च किए बिना इंटरनेट चलता है।',
      'Wi-Fi se ghar par mobile data kharch kiye bina internet chalta hai.',
    ),
    steps: [
      t('Open "Settings".', '"Settings" खोलें।', '"Settings" kholein.'),
      t('Tap "Wi-Fi" (or "Network & internet").', '"Wi-Fi" (या "Network & internet") पर टैप करें।', '"Wi-Fi" (ya "Network & internet") par tap karein.'),
      t('Turn Wi-Fi on.', 'Wi-Fi चालू करें।', 'Wi-Fi chalu karein.'),
      t('Tap your home Wi-Fi name.', 'अपने घर के Wi-Fi के नाम पर टैप करें।', 'Apne ghar ke Wi-Fi ke naam par tap karein.'),
      t('Type the Wi-Fi password and tap "Connect".', 'Wi-Fi पासवर्ड टाइप करें और "Connect" दबाएँ।', 'Wi-Fi password type karein aur "Connect" dabayein.'),
    ],
    safetyNote: t(
      'Avoid using bank apps on free public Wi-Fi.',
      'मुफ़्त पब्लिक Wi-Fi पर बैंक ऐप इस्तेमाल न करें।',
      'Free public Wi-Fi par bank app use na karein.',
    ),
    relatedLessonId: 'm1-wifi',
  },
  {
    id: 'kb-take-photo',
    keywords: [
      'camera', 'take photo', 'click photo', 'selfie', 'photo kheenchna', 'photo khichna',
      'photo lena', 'photo kaise le', 'कैमरा', 'फोटो खींचना', 'फ़ोटो लेना', 'सेल्फी',
    ],
    answer: t(
      'Taking a photo with your phone camera is easy.',
      'फ़ोन के कैमरे से फ़ोटो लेना आसान है।',
      'Phone ke camera se photo lena aasaan hai.',
    ),
    steps: [
      t('Open the "Camera" app.', '"Camera" ऐप खोलें।', '"Camera" app kholein.'),
      t('Point the phone at what you want to capture.', 'जिसकी फ़ोटो लेनी है, फ़ोन उसकी ओर करें।', 'Jiski photo leni hai, phone uski taraf karein.'),
      t('Hold the phone steady.', 'फ़ोन को स्थिर रखें।', 'Phone ko sthir rakhein.'),
      t('Tap the big round button.', 'बड़े गोल बटन पर टैप करें।', 'Bade gol button par tap karein.'),
      t('Open "Gallery" to see your photo.', 'फ़ोटो देखने के लिए "Gallery" खोलें।', 'Photo dekhne ke liye "Gallery" kholein.'),
    ],
  },
  {
    id: 'kb-install-app',
    keywords: [
      'install', 'app', 'download', 'play store', 'new app', 'app dalna', 'app kaise dale',
      'app download', 'ऐप', 'डाउनलोड', 'इंस्टॉल', 'प्ले स्टोर',
    ],
    answer: t(
      'Install apps only from the Google Play Store.',
      'ऐप सिर्फ़ Google Play Store से install करें।',
      'App sirf Google Play Store se install karein.',
    ),
    steps: [
      t('Open the "Play Store" app.', '"Play Store" ऐप खोलें।', '"Play Store" app kholein.'),
      t('Tap the search bar and type the app name.', 'सर्च बार पर टैप करके ऐप का नाम टाइप करें।', 'Search bar par tap karke app ka naam type karein.'),
      t('Check the app maker\'s name is the official company.', 'जाँचें कि ऐप बनाने वाली कंपनी का नाम असली है।', 'Check karein ki app banane wali company ka naam asli hai.'),
      t('Tap "Install".', '"Install" पर टैप करें।', '"Install" par tap karein.'),
      t('Tap "Open" when it finishes.', 'पूरा होने पर "Open" पर टैप करें।', 'Poora hone par "Open" par tap karein.'),
    ],
    safetyNote: t(
      'Never install an app from a link sent in SMS or WhatsApp, or because a caller asked you to.',
      'SMS या WhatsApp पर आए लिंक से, या किसी कॉलर के कहने पर, कभी ऐप install न करें।',
      'SMS ya WhatsApp par aaye link se, ya kisi caller ke kehne par, kabhi app install na karein.',
    ),
  },
  {
    id: 'kb-what-is-upi',
    keywords: [
      'upi', 'what is upi', 'google pay', 'gpay', 'phonepe', 'paytm', 'bhim', 'online payment',
      'paise bhejna', 'payment', 'upi kya hai', 'यूपीआई', 'पेमेंट', 'पैसे भेजना',
    ],
    answer: t(
      'UPI lets you send money from your bank account using your phone, any time. Apps like BHIM, Google Pay and PhonePe use UPI.',
      'UPI से आप फ़ोन से कभी भी अपने बैंक खाते से पैसे भेज सकते हैं। BHIM, Google Pay और PhonePe जैसे ऐप UPI इस्तेमाल करते हैं।',
      'UPI se aap phone se kabhi bhi apne bank account se paise bhej sakte hain. BHIM, Google Pay aur PhonePe jaise app UPI use karte hain.',
    ),
    safetyNote: t(
      'Your UPI PIN is only for sending money. You never need it to receive money.',
      'UPI PIN सिर्फ़ पैसे भेजने के लिए है। पैसे पाने के लिए इसकी ज़रूरत नहीं होती।',
      'UPI PIN sirf paise bhejne ke liye hai. Paise paane ke liye iski zaroorat nahi hoti.',
    ),
    relatedLessonId: 'm3-upi-basics',
  },
  {
    id: 'kb-scan-qr',
    keywords: [
      'qr', 'qr code', 'scan', 'scan and pay', 'shop payment', 'scan karna', 'scan kaise',
      'dukaan', 'क्यूआर', 'स्कैन', 'दुकान',
    ],
    answer: t(
      'You scan a QR code only to pay someone, like a shopkeeper.',
      'QR code सिर्फ़ किसी को पैसे देने के लिए स्कैन किया जाता है, जैसे दुकानदार को।',
      'QR code sirf kisi ko paise dene ke liye scan kiya jaata hai, jaise dukaandaar ko.',
    ),
    steps: [
      t('Open your UPI app.', 'अपना UPI ऐप खोलें।', 'Apna UPI app kholein.'),
      t('Tap "Scan" or "Scan QR".', '"Scan" या "Scan QR" पर टैप करें।', '"Scan" ya "Scan QR" par tap karein.'),
      t('Point the camera at the shop\'s QR code.', 'कैमरा दुकान के QR code की ओर करें।', 'Camera dukaan ke QR code ki taraf karein.'),
      t('Check the name shown matches the shop.', 'देखें कि दिखाया गया नाम दुकान का ही है।', 'Dekhein ki dikhaya gaya naam dukaan ka hi hai.'),
      t('Type the amount.', 'रकम टाइप करें।', 'Rakam type karein.'),
      t('Enter your UPI PIN to pay.', 'पैसे देने के लिए UPI PIN डालें।', 'Paise dene ke liye UPI PIN daalein.'),
    ],
    safetyNote: t(
      'Never scan a QR code to "receive" money. That is a scam.',
      'पैसे "पाने" के लिए कभी QR स्कैन न करें। यह ठगी है।',
      'Paise "paane" ke liye kabhi QR scan na karein. Yeh thagi hai.',
    ),
    relatedLessonId: 'm3-upi-basics',
  },
  {
    id: 'kb-otp-pin-request',
    keywords: [
      'otp', 'pin', 'password', 'cvv', 'asking otp', 'otp maang', 'otp bata', 'otp batana',
      'pin maang', 'code', 'ओटीपी', 'पिन', 'पासवर्ड', 'कोड',
    ],
    answer: t(
      'Do not share it. No bank, company or government office will ever ask for your OTP or PIN.',
      'इसे न बताएँ। कोई भी बैंक, कंपनी या सरकारी दफ़्तर कभी आपका OTP या PIN नहीं माँगता।',
      'Ise na batayein. Koi bhi bank, company ya sarkari daftar kabhi aapka OTP ya PIN nahi maangta.',
    ),
    steps: [
      t('Do not read out the code.', 'कोड पढ़कर न बताएँ।', 'Code padhkar na batayein.'),
      t('End the call or stop replying.', 'कॉल काटें या जवाब देना बंद करें।', 'Call kaatein ya jawab dena band karein.'),
      t('Block the number.', 'नंबर ब्लॉक करें।', 'Number block karein.'),
      t('If you already shared it, call your bank and 1930 right away.', 'अगर बता चुके हैं, तो तुरंत बैंक और 1930 पर कॉल करें।', 'Agar bata chuke hain, to turant bank aur 1930 par call karein.'),
    ],
    relatedLessonId: 'm5-fake-calls',
  },
  {
    id: 'kb-fake-bank-call',
    keywords: [
      'bank call', 'fake call', 'kyc', 'card block', 'account block', 'bank se call',
      'bank wala', 'kyc update', 'बैंक कॉल', 'बैंक', 'केवाईसी', 'नकली कॉल',
    ],
    answer: t(
      'This may be a fake call. Real banks never ask for OTP, PIN, CVV or passwords on the phone.',
      'यह नकली कॉल हो सकती है। असली बैंक कभी फ़ोन पर OTP, PIN, CVV या पासवर्ड नहीं माँगते।',
      'Yeh nakli call ho sakti hai. Asli bank kabhi phone par OTP, PIN, CVV ya password nahi maangte.',
    ),
    steps: [
      t('Hang up the call.', 'कॉल काट दें।', 'Call kaat dein.'),
      t('Find your bank\'s number on your passbook or card.', 'पासबुक या कार्ड पर बैंक का नंबर देखें।', 'Passbook ya card par bank ka number dekhein.'),
      t('Call that number yourself to check.', 'जाँचने के लिए खुद उस नंबर पर कॉल करें।', 'Check karne ke liye khud us number par call karein.'),
    ],
    relatedLessonId: 'm5-fake-calls',
  },
  {
    id: 'kb-suspicious-link',
    keywords: [
      'link', 'suspicious link', 'fake link', 'click', 'website', 'sms link', 'phishing',
      'link aaya', 'link khola', 'link par click', 'लिंक', 'वेबसाइट', 'संदिग्ध',
    ],
    answer: t(
      'Do not open links in unexpected messages. They can lead to fake websites.',
      'अचानक आए मैसेज के लिंक न खोलें। वे नकली वेबसाइट पर ले जा सकते हैं।',
      'Achanak aaye message ke link na kholein. Woh nakli website par le ja sakte hain.',
    ),
    steps: [
      t('Do not tap the link.', 'लिंक पर टैप न करें।', 'Link par tap na karein.'),
      t('Check who sent it.', 'देखें कि किसने भेजा है।', 'Dekhein ki kisne bheja hai.'),
      t('Open the official app or type the official website yourself instead.', 'उसकी जगह official ऐप खोलें या official वेबसाइट खुद टाइप करें।', 'Uski jagah official app kholein ya official website khud type karein.'),
      t('Delete the message.', 'मैसेज डिलीट करें।', 'Message delete karein.'),
    ],
    safetyNote: t(
      'If you typed any details on a link, call your bank and 1930 right away.',
      'अगर किसी लिंक पर जानकारी भर दी है, तो तुरंत बैंक और 1930 पर कॉल करें।',
      'Agar kisi link par jaankari bhar di hai, to turant bank aur 1930 par call karein.',
    ),
    relatedLessonId: 'm5-suspicious-links',
  },
  {
    id: 'kb-digital-arrest',
    keywords: [
      'digital arrest', 'arrest', 'police call', 'cbi', 'customs', 'parcel', 'video call police',
      'giraftaar', 'giraftar', 'police wala', 'डिजिटल अरेस्ट', 'गिरफ़्तार', 'गिरफ्तार', 'पुलिस',
    ],
    answer: t(
      'There is no such thing as "digital arrest". Police never arrest anyone over a video call or ask for money to close a case.',
      '"डिजिटल अरेस्ट" जैसा कुछ नहीं होता। पुलिस कभी वीडियो कॉल पर गिरफ़्तार नहीं करती और केस बंद करने के लिए पैसे नहीं माँगती।',
      '"Digital arrest" jaisa kuch nahi hota. Police kabhi video call par giraftaar nahi karti aur case band karne ke liye paise nahi maangti.',
    ),
    steps: [
      t('End the call right away.', 'तुरंत कॉल काटें।', 'Turant call kaatein.'),
      t('Do not send any money.', 'कोई पैसा न भेजें।', 'Koi paisa na bhejein.'),
      t('Tell a family member.', 'परिवार के किसी सदस्य को बताएँ।', 'Family ke kisi member ko batayein.'),
      t('Report it on 1930 or cybercrime.gov.in.', '1930 या cybercrime.gov.in पर शिकायत करें।', '1930 ya cybercrime.gov.in par shikayat karein.'),
    ],
  },
  {
    id: 'kb-report-fraud',
    keywords: [
      'fraud', 'scam', 'lost money', 'money gone', 'cheated', 'report', 'complaint', 'cyber crime',
      'thagi', 'thag', 'dhokha', 'paise gaye', 'paise kat gaye', 'shikayat', '1930',
      'ठगी', 'धोखा', 'पैसे गए', 'शिकायत', 'फ्रॉड',
    ],
    answer: t(
      'Act quickly. Reporting fast gives the best chance to stop the money, though recovery is not guaranteed.',
      'जल्दी कदम उठाएँ। जल्दी शिकायत करने से पैसे रुकने की सबसे अच्छी संभावना रहती है, हालाँकि वापसी पक्की नहीं होती।',
      'Jaldi kadam uthayein. Jaldi shikayat karne se paise rukne ki sabse achhi sambhavna rehti hai, halaanki wapasi pakki nahi hoti.',
    ),
    steps: [
      t('Call the National Cyber Crime Helpline 1930.', 'राष्ट्रीय साइबर क्राइम हेल्पलाइन 1930 पर कॉल करें।', 'National Cyber Crime Helpline 1930 par call karein.'),
      t('Or file a complaint at cybercrime.gov.in.', 'या cybercrime.gov.in पर शिकायत दर्ज करें।', 'Ya cybercrime.gov.in par shikayat darj karein.'),
      t('Call your bank on the number on your passbook or card.', 'पासबुक या कार्ड पर लिखे नंबर से बैंक को कॉल करें।', 'Passbook ya card par likhe number se bank ko call karein.'),
      t('Keep screenshots of messages and the transaction details.', 'मैसेज के screenshot और लेन-देन की जानकारी संभालकर रखें।', 'Message ke screenshot aur len-den ki jaankari sambhaal kar rakhein.'),
    ],
    safetyNote: t(
      'Beware of anyone who promises to "recover" your money for a fee. That is another scam.',
      'जो फ़ीस लेकर पैसे "वापस दिलाने" का वादा करे, उससे सावधान रहें। वह भी ठगी है।',
      'Jo fees lekar paise "wapas dilane" ka vaada kare, usse saavdhaan rahein. Woh bhi thagi hai.',
    ),
  },
  {
    id: 'kb-digilocker',
    keywords: [
      'digilocker', 'digi locker', 'documents', 'aadhaar copy', 'driving licence', 'certificate',
      'kagaz', 'dastavez', 'डिजीलॉकर', 'डिजिलॉकर', 'दस्तावेज़', 'कागज़',
    ],
    answer: t(
      'DigiLocker is the official government app to keep digital copies of documents like Aadhaar and driving licence.',
      'DigiLocker सरकार का official ऐप है जिसमें आधार और ड्राइविंग लाइसेंस जैसे दस्तावेज़ों की डिजिटल कॉपी रखी जाती है।',
      'DigiLocker sarkar ka official app hai jismein Aadhaar aur driving licence jaise documents ki digital copy rakhi jaati hai.',
    ),
    steps: [
      t('Install "DigiLocker" from the Play Store.', 'Play Store से "DigiLocker" install करें।', 'Play Store se "DigiLocker" install karein.'),
      t('Sign up with your mobile number.', 'अपने मोबाइल नंबर से sign up करें।', 'Apne mobile number se sign up karein.'),
      t('Link your Aadhaar when asked.', 'माँगे जाने पर अपना आधार जोड़ें।', 'Maange jaane par apna Aadhaar jodein.'),
      t('Tap "Issued Documents" to see your documents.', 'अपने दस्तावेज़ देखने के लिए "Issued Documents" पर टैप करें।', 'Apne documents dekhne ke liye "Issued Documents" par tap karein.'),
    ],
    safetyNote: t(
      'Type the OTP only inside the DigiLocker app yourself. Never tell it to anyone.',
      'OTP सिर्फ़ DigiLocker ऐप में खुद डालें। किसी को न बताएँ।',
      'OTP sirf DigiLocker app mein khud daalein. Kisi ko na batayein.',
    ),
    relatedLessonId: 'm4-digilocker',
  },
  {
    id: 'kb-umang',
    keywords: [
      'umang', 'government app', 'sarkari app', 'epf', 'pf', 'gas booking', 'sarkari seva',
      'उमंग', 'सरकारी ऐप', 'सरकारी सेवा',
    ],
    answer: t(
      'UMANG is an official government app that brings many services, like EPF and pension, into one place.',
      'UMANG सरकार का official ऐप है जिसमें EPF और पेंशन जैसी कई सेवाएँ एक जगह मिलती हैं।',
      'UMANG sarkar ka official app hai jismein EPF aur pension jaisi kai sevayein ek jagah milti hain.',
    ),
    steps: [
      t('Install "UMANG" from the Play Store.', 'Play Store से "UMANG" install करें।', 'Play Store se "UMANG" install karein.'),
      t('Register with your mobile number.', 'अपने मोबाइल नंबर से register करें।', 'Apne mobile number se register karein.'),
      t('Search for the service you need.', 'जो सेवा चाहिए उसे खोजें।', 'Jo seva chahiye use khojein.'),
    ],
    relatedLessonId: 'm4-umang',
  },
  {
    id: 'kb-life-certificate',
    keywords: [
      'pension', 'life certificate', 'jeevan pramaan', 'jeevan praman', 'jeevit praman',
      'pension certificate', 'pensioner', 'पेंशन', 'जीवन प्रमाण', 'जीवित प्रमाण पत्र',
    ],
    answer: t(
      'Pensioners can give their life certificate digitally through Jeevan Pramaan, using Aadhaar. Most pensioners submit it in November each year.',
      'पेंशनभोगी आधार से Jeevan Pramaan के ज़रिए डिजिटल जीवन प्रमाण पत्र दे सकते हैं। ज़्यादातर पेंशनभोगी इसे हर साल नवंबर में जमा करते हैं।',
      'Pensioners Aadhaar se Jeevan Pramaan ke zariye digital life certificate de sakte hain. Zyadatar pensioners ise har saal November mein jama karte hain.',
    ),
    steps: [
      t('Keep your Aadhaar number and pension details (PPO number) ready.', 'आधार नंबर और पेंशन की जानकारी (PPO नंबर) तैयार रखें।', 'Aadhaar number aur pension ki jaankari (PPO number) taiyaar rakhein.'),
      t('Use the Jeevan Pramaan face authentication app, or visit your bank, post office or Common Service Centre.', 'Jeevan Pramaan face authentication ऐप इस्तेमाल करें, या बैंक, डाकघर या कॉमन सर्विस सेंटर जाएँ।', 'Jeevan Pramaan face authentication app use karein, ya bank, post office ya Common Service Centre jaayein.'),
      t('Complete the Aadhaar check with your face or fingerprint.', 'चेहरे या उंगली के निशान से आधार जाँच पूरी करें।', 'Chehre ya ungli ke nishaan se Aadhaar check poori karein.'),
      t('Save the Jeevan Pramaan ID you receive by SMS.', 'SMS से मिली Jeevan Pramaan ID संभालकर रखें।', 'SMS se mili Jeevan Pramaan ID sambhaal kar rakhein.'),
    ],
    safetyNote: t(
      'Use only jeevanpramaan.gov.in or your bank. No official will call asking for your OTP for this.',
      'सिर्फ़ jeevanpramaan.gov.in या अपने बैंक का ही इस्तेमाल करें। इसके लिए कोई अधिकारी फ़ोन पर OTP नहीं माँगेगा।',
      'Sirf jeevanpramaan.gov.in ya apne bank ka hi use karein. Iske liye koi adhikari phone par OTP nahi maangega.',
    ),
  },
  {
    id: 'kb-google-maps',
    keywords: [
      'map', 'maps', 'google maps', 'directions', 'route', 'rasta', 'raasta', 'kaise jaye',
      'location', 'address', 'नक्शा', 'मैप', 'रास्ता', 'पता',
    ],
    answer: t(
      'Google Maps can show you the way to any place.',
      'Google Maps आपको किसी भी जगह का रास्ता दिखा सकता है।',
      'Google Maps aapko kisi bhi jagah ka raasta dikha sakta hai.',
    ),
    steps: [
      t('Open the "Maps" app.', '"Maps" ऐप खोलें।', '"Maps" app kholein.'),
      t('Tap the search bar at the top.', 'ऊपर सर्च बार पर टैप करें।', 'Upar search bar par tap karein.'),
      t('Type the place name, like "Roorkee Railway Station".', 'जगह का नाम टाइप करें, जैसे "Roorkee Railway Station"।', 'Jagah ka naam type karein, jaise "Roorkee Railway Station".'),
      t('Tap "Directions".', '"Directions" पर टैप करें।', '"Directions" par tap karein.'),
      t('Choose car, bike or walking, then tap "Start".', 'कार, बाइक या पैदल चुनें, फिर "Start" दबाएँ।', 'Car, bike ya paidal chunein, phir "Start" dabayein.'),
    ],
    relatedLessonId: 'm6-google-maps',
  },
  {
    id: 'kb-storage-full',
    keywords: [
      'storage', 'storage full', 'memory full', 'space', 'phone full', 'jagah nahi', 'memory bhar',
      'phone slow', 'स्टोरेज', 'मेमोरी', 'जगह नहीं', 'जगह',
    ],
    answer: t(
      'You can free up space by removing old videos, forwards and apps you do not use.',
      'पुराने वीडियो, forward किए मैसेज और बिना काम के ऐप हटाकर जगह बना सकते हैं।',
      'Purane video, forward kiye message aur bina kaam ke app hata kar jagah bana sakte hain.',
    ),
    steps: [
      t('Open "Settings" and tap "Storage" to see what is using space.', '"Settings" खोलें और "Storage" पर टैप करके देखें कि जगह किसने ली है।', '"Settings" kholein aur "Storage" par tap karke dekhein ki jagah kisne li hai.'),
      t('In WhatsApp, go to Settings, then "Storage and data", then "Manage storage".', 'WhatsApp में Settings, फिर "Storage and data", फिर "Manage storage" पर जाएँ।', 'WhatsApp mein Settings, phir "Storage and data", phir "Manage storage" par jaayein.'),
      t('Delete large forwarded videos you do not need.', 'जिन बड़े forward वीडियो की ज़रूरत नहीं, उन्हें डिलीट करें।', 'Jin bade forward video ki zaroorat nahi, unhein delete karein.'),
      t('Uninstall apps you never use.', 'जो ऐप कभी इस्तेमाल नहीं करते, उन्हें uninstall करें।', 'Jo app kabhi use nahi karte, unhein uninstall karein.'),
    ],
    safetyNote: t(
      'Ask family to back up important photos before deleting anything.',
      'कुछ भी डिलीट करने से पहले ज़रूरी फ़ोटो का backup परिवार से करवा लें।',
      'Kuch bhi delete karne se pehle zaroori photo ka backup family se karwa lein.',
    ),
  },
  {
    id: 'kb-battery',
    keywords: [
      'battery', 'charge', 'charging', 'battery low', 'battery saver', 'battery khatam',
      'charge nahi', 'charge karna bhool', 'बैटरी', 'चार्ज', 'चार्जिंग',
    ],
    answer: t(
      'Battery Saver helps your phone last longer when the charge is low.',
      'चार्ज कम होने पर Battery Saver से फ़ोन ज़्यादा देर चलता है।',
      'Charge kam hone par Battery Saver se phone zyada der chalta hai.',
    ),
    steps: [
      t('Swipe down from the top of the screen.', 'स्क्रीन के ऊपर से नीचे स्वाइप करें।', 'Screen ke upar se neeche swipe karein.'),
      t('Tap "Battery Saver" (or "Power saving") to turn it on.', 'चालू करने के लिए "Battery Saver" (या "Power saving") पर टैप करें।', 'Chalu karne ke liye "Battery Saver" (ya "Power saving") par tap karein.'),
      t('Lower the screen brightness.', 'स्क्रीन की रोशनी कम करें।', 'Screen ki roshni kam karein.'),
      t('Turn off Wi-Fi and location when not needed.', 'ज़रूरत न हो तो Wi-Fi और location बंद करें।', 'Zaroorat na ho to Wi-Fi aur location band karein.'),
      t('Charge the phone as soon as you can.', 'जितनी जल्दी हो सके फ़ोन चार्ज करें।', 'Jitni jaldi ho sake phone charge karein.'),
    ],
    safetyNote: t(
      'Use the phone\'s own charger and avoid charging it under a pillow.',
      'फ़ोन का अपना चार्जर इस्तेमाल करें और तकिये के नीचे चार्ज न करें।',
      'Phone ka apna charger use karein aur takiye ke neeche charge na karein.',
    ),
  },
  {
    id: 'kb-block-contact',
    keywords: [
      'block', 'block number', 'block contact', 'unknown number', 'spam', 'pareshan', 'tang',
      'block karna', 'block kaise', 'ब्लॉक', 'अनजान नंबर', 'परेशान',
    ],
    answer: t(
      'Blocking stops a person from calling or messaging you on WhatsApp.',
      'ब्लॉक करने से वह व्यक्ति WhatsApp पर आपको कॉल या मैसेज नहीं कर पाता।',
      'Block karne se woh vyakti WhatsApp par aapko call ya message nahi kar paata.',
    ),
    steps: [
      t('Open the WhatsApp chat of that number.', 'उस नंबर की WhatsApp चैट खोलें।', 'Us number ki WhatsApp chat kholein.'),
      t('Tap the three dots at the top right.', 'ऊपर दाईं ओर तीन बिंदुओं पर टैप करें।', 'Upar right side teen dots par tap karein.'),
      t('Tap "More", then "Block".', '"More" पर, फिर "Block" पर टैप करें।', '"More" par, phir "Block" par tap karein.'),
      t('Tap "Block" again to confirm.', 'पक्का करने के लिए फिर से "Block" दबाएँ।', 'Pakka karne ke liye phir se "Block" dabayein.'),
    ],
    safetyNote: t(
      'You can also choose "Report" to tell WhatsApp about scam messages.',
      'ठगी वाले मैसेज के बारे में WhatsApp को बताने के लिए "Report" भी चुन सकते हैं।',
      'Thagi wale message ke baare mein WhatsApp ko batane ke liye "Report" bhi chun sakte hain.',
    ),
    relatedLessonId: 'm2-block-contacts',
  },
];
