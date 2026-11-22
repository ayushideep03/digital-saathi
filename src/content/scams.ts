import type { L10n, ScamExplainer } from '../types/content';

/** Shared "if you are targeted" guidance, reused by every scam explainer. */
const REPORT_1930: L10n = {
  en: 'Call the National Cyber Crime Helpline 1930 or report at cybercrime.gov.in as soon as possible.',
  hi: 'जितनी जल्दी हो सके, राष्ट्रीय साइबर क्राइम हेल्पलाइन 1930 पर कॉल करें या cybercrime.gov.in पर शिकायत करें।',
  hinglish: 'Jitni jaldi ho sake, National Cyber Crime Helpline 1930 par call karein ya cybercrime.gov.in par report karein.',
};

const CALL_BANK: L10n = {
  en: 'Contact your bank using the number on your passbook, card or official website, and ask them to block your card or account if needed.',
  hi: 'अपनी पासबुक, कार्ड या बैंक की official website पर दिए नंबर से बैंक को फ़ोन करें, और ज़रूरत हो तो कार्ड या खाता ब्लॉक करवाएँ।',
  hinglish: 'Apni passbook, card ya bank ki official website par diye number se bank ko call karein, aur zaroorat ho to card ya account block karwayein.',
};

export const scamExplainers: ScamExplainer[] = [
  {
    id: 'upi',
    title: {
      en: 'UPI payment scams',
      hi: 'UPI पेमेंट ठगी',
      hinglish: 'UPI payment thagi',
    },
    summary: {
      en: 'Scammers trick you into entering your UPI PIN, which sends money out of your account.',
      hi: 'ठग आपसे UPI PIN डलवाते हैं, जिससे आपके खाते से पैसे चले जाते हैं।',
      hinglish: 'Thag aapse UPI PIN dalwate hain, jisse aapke account se paise chale jaate hain.',
    },
    howItWorks: {
      en: 'The scammer says they want to send you money, for example for something you are selling. They send a "collect request" or QR code instead. When you enter your PIN, money leaves your account.',
      hi: 'ठग कहता है कि वह आपको पैसे भेजना चाहता है, जैसे आपके बेचे गए सामान के लिए। पर वह "collect request" या QR code भेजता है। आप PIN डालते हैं तो पैसे आपके खाते से निकल जाते हैं।',
      hinglish: 'Thag kehta hai ki woh aapko paise bhejna chahta hai, jaise aapke beche gaye saamaan ke liye. Par woh "collect request" ya QR code bhejta hai. Aap PIN daalte hain to paise aapke account se nikal jaate hain.',
    },
    warningSigns: [
      {
        en: 'You are asked to enter your PIN to "receive" money.',
        hi: 'पैसे "पाने" के लिए PIN डालने को कहा जाता है।',
        hinglish: 'Paise "paane" ke liye PIN daalne ko kaha jaata hai.',
      },
      {
        en: 'A stranger sends a payment request you did not expect.',
        hi: 'कोई अनजान व्यक्ति अचानक पेमेंट request भेजता है।',
        hinglish: 'Koi anjaan vyakti achanak payment request bhejta hai.',
      },
      {
        en: 'Someone asks you to scan a QR code to get money.',
        hi: 'कोई कहता है कि पैसे पाने के लिए QR code scan करें।',
        hinglish: 'Koi kehta hai ki paise paane ke liye QR code scan karein.',
      },
      {
        en: 'The person keeps rushing you to finish quickly.',
        hi: 'सामने वाला बार-बार जल्दी करने को कहता है।',
        hinglish: 'Saamne wala baar-baar jaldi karne ko kehta hai.',
      },
    ],
    staySafe: [
      {
        en: 'Remember: the UPI PIN is only for sending money, never for receiving.',
        hi: 'याद रखें: UPI PIN सिर्फ़ पैसे भेजने के लिए है, पाने के लिए कभी नहीं।',
        hinglish: 'Yaad rakhein: UPI PIN sirf paise bhejne ke liye hai, paane ke liye kabhi nahi.',
      },
      {
        en: 'Read every screen carefully before you type your PIN.',
        hi: 'PIN डालने से पहले हर स्क्रीन ध्यान से पढ़ें।',
        hinglish: 'PIN daalne se pehle har screen dhyan se padhein.',
      },
      {
        en: 'Decline payment requests from people you do not know.',
        hi: 'अनजान लोगों की पेमेंट request को decline करें।',
        hinglish: 'Anjaan logon ki payment request ko decline karein.',
      },
      {
        en: 'Never share your UPI PIN with anyone, not even family on the phone.',
        hi: 'अपना UPI PIN किसी को न बताएँ, फ़ोन पर परिवार वालों को भी नहीं।',
        hinglish: 'Apna UPI PIN kisi ko na batayein, phone par family walon ko bhi nahi.',
      },
    ],
    ifTargeted: [
      {
        en: 'Stop the conversation and do not approve any more requests.',
        hi: 'बातचीत तुरंत बंद करें और कोई और request approve न करें।',
        hinglish: 'Baatcheet turant band karein aur koi aur request approve na karein.',
      },
      REPORT_1930,
      CALL_BANK,
    ],
    example: {
      en: 'Fictional example: "Namaste ji, I am Ramesh, I want to buy your old sofa. I have sent Rs 5,000. Please enter your PIN to accept the money." (from 98XXXXXX10)',
      hi: 'काल्पनिक उदाहरण: "नमस्ते जी, मैं रमेश हूँ, आपका पुराना सोफ़ा खरीदना चाहता हूँ। मैंने 5,000 रुपये भेजे हैं। पैसे लेने के लिए अपना PIN डालिए।" (98XXXXXX10 से)',
      hinglish: 'Kalpanik udaharan: "Namaste ji, main Ramesh hoon, aapka purana sofa khareedna chahta hoon. Maine 5,000 rupaye bheje hain. Paise lene ke liye apna PIN daaliye." (98XXXXXX10 se)',
    },
  },
  {
    id: 'otp',
    title: {
      en: 'OTP sharing scams',
      hi: 'OTP बताने वाली ठगी',
      hinglish: 'OTP share karwane wali thagi',
    },
    summary: {
      en: 'Scammers ask for the one-time password (OTP) sent to your phone to take over your account.',
      hi: 'ठग आपके फ़ोन पर आया OTP माँगकर आपके खाते पर कब्ज़ा कर लेते हैं।',
      hinglish: 'Thag aapke phone par aaya OTP maangkar aapke account par kabza kar lete hain.',
    },
    howItWorks: {
      en: 'An OTP is like a one-time key to your bank, UPI or WhatsApp account. The scammer gives a reason, like a refund or a delivery, and asks you to read out the code. With it, they can approve payments or log in as you.',
      hi: 'OTP आपके बैंक, UPI या WhatsApp खाते की एक बार चलने वाली चाबी जैसा है। ठग कोई बहाना बनाता है, जैसे refund या delivery, और कोड पूछता है। इससे वह पेमेंट कर सकता है या आपके नाम से login कर सकता है।',
      hinglish: 'OTP aapke bank, UPI ya WhatsApp account ki ek baar chalne wali chaabi jaisa hai. Thag koi bahana banata hai, jaise refund ya delivery, aur code poochta hai. Isse woh payment kar sakta hai ya aapke naam se login kar sakta hai.',
    },
    warningSigns: [
      {
        en: 'Anyone asks you to read out or forward an OTP.',
        hi: 'कोई भी आपसे OTP पढ़कर बताने या forward करने को कहे।',
        hinglish: 'Koi bhi aapse OTP padhkar batane ya forward karne ko kahe.',
      },
      {
        en: 'You get an OTP you did not ask for.',
        hi: 'बिना माँगे आपके फ़ोन पर OTP आए।',
        hinglish: 'Bina maange aapke phone par OTP aaye.',
      },
      {
        en: 'The caller says your account will be blocked unless you share it.',
        hi: 'कॉल करने वाला कहे कि OTP नहीं बताया तो खाता बंद हो जाएगा।',
        hinglish: 'Call karne wala kahe ki OTP nahi bataya to account band ho jayega.',
      },
    ],
    staySafe: [
      {
        en: 'Never share an OTP with anyone, even if they say they are from your bank.',
        hi: 'OTP किसी को न बताएँ, चाहे वह खुद को बैंक वाला बताए।',
        hinglish: 'OTP kisi ko na batayein, chahe woh khud ko bank wala bataye.',
      },
      {
        en: 'Read the full OTP message. It often says what the code is for.',
        hi: 'पूरा OTP मैसेज पढ़ें। उसमें अक्सर लिखा होता है कि कोड किस काम का है।',
        hinglish: 'Poora OTP message padhein. Usmein aksar likha hota hai ki code kis kaam ka hai.',
      },
      {
        en: 'Turn on two-step verification in WhatsApp.',
        hi: 'WhatsApp में two-step verification चालू करें।',
        hinglish: 'WhatsApp mein two-step verification chalu karein.',
      },
    ],
    ifTargeted: [
      {
        en: 'Hang up and do not share any more codes.',
        hi: 'फ़ोन काट दें और कोई और कोड न बताएँ।',
        hinglish: 'Phone kaat dein aur koi aur code na batayein.',
      },
      REPORT_1930,
      CALL_BANK,
    ],
    example: {
      en: 'Fictional example: "Sir, this is Suresh from your courier company. Your parcel is stuck. Please tell me the 6-digit code just sent to your phone." (from 98XXXXXX10)',
      hi: 'काल्पनिक उदाहरण: "सर, मैं कूरियर कंपनी से सुरेश बोल रहा हूँ। आपका पार्सल अटका है। अभी आपके फ़ोन पर आया 6 अंकों का कोड बताइए।" (98XXXXXX10 से)',
      hinglish: 'Kalpanik udaharan: "Sir, main courier company se Suresh bol raha hoon. Aapka parcel atka hai. Abhi aapke phone par aaya 6 digit ka code bataiye." (98XXXXXX10 se)',
    },
  },
  {
    id: 'bank-call',
    title: {
      en: 'Fake bank calls',
      hi: 'नकली बैंक कॉल',
      hinglish: 'Nakli bank call',
    },
    summary: {
      en: 'A caller pretends to be from your bank to get your card, PIN or OTP details.',
      hi: 'कोई खुद को बैंक का कर्मचारी बताकर आपके कार्ड, PIN या OTP की जानकारी माँगता है।',
      hinglish: 'Koi khud ko bank ka karmachari batakar aapke card, PIN ya OTP ki jaankari maangta hai.',
    },
    howItWorks: {
      en: 'The caller sounds official and may know your name. They say your KYC has expired or your card will be blocked. They then ask for private details or ask you to install an app.',
      hi: 'कॉल करने वाला official लगता है और आपका नाम भी जान सकता है। वह कहता है कि आपका KYC खत्म हो गया है या कार्ड ब्लॉक हो जाएगा। फिर वह निजी जानकारी माँगता है या कोई ऐप डलवाता है।',
      hinglish: 'Call karne wala official lagta hai aur aapka naam bhi jaan sakta hai. Woh kehta hai ki aapka KYC khatam ho gaya hai ya card block ho jayega. Phir woh private jaankari maangta hai ya koi app dalwata hai.',
    },
    warningSigns: [
      {
        en: 'The caller asks for your OTP, PIN, CVV or password.',
        hi: 'कॉल करने वाला OTP, PIN, CVV या पासवर्ड माँगे।',
        hinglish: 'Call karne wala OTP, PIN, CVV ya password maange.',
      },
      {
        en: 'You are threatened that your account will close today.',
        hi: 'धमकी दी जाए कि आज ही खाता बंद हो जाएगा।',
        hinglish: 'Dhamki di jaaye ki aaj hi account band ho jayega.',
      },
      {
        en: 'You are asked to install an app or click a link.',
        hi: 'कोई ऐप install करने या लिंक पर क्लिक करने को कहा जाए।',
        hinglish: 'Koi app install karne ya link par click karne ko kaha jaaye.',
      },
    ],
    staySafe: [
      {
        en: 'Banks never ask for your OTP, PIN or password on a call.',
        hi: 'बैंक कभी भी फ़ोन पर OTP, PIN या पासवर्ड नहीं माँगता।',
        hinglish: 'Bank kabhi bhi phone par OTP, PIN ya password nahi maangta.',
      },
      {
        en: 'Hang up and call the bank yourself using the number on your card.',
        hi: 'फ़ोन काटें और कार्ड पर लिखे नंबर से खुद बैंक को कॉल करें।',
        hinglish: 'Phone kaatein aur card par likhe number se khud bank ko call karein.',
      },
      {
        en: 'For KYC, visit your bank branch in person.',
        hi: 'KYC के लिए खुद बैंक शाखा जाएँ।',
        hinglish: 'KYC ke liye khud bank branch jaayein.',
      },
    ],
    ifTargeted: [
      {
        en: 'End the call and do not call that number back.',
        hi: 'कॉल काटें और उस नंबर पर वापस कॉल न करें।',
        hinglish: 'Call kaatein aur us number par wapas call na karein.',
      },
      REPORT_1930,
      CALL_BANK,
    ],
    example: {
      en: 'Fictional example: "Hello, I am Mr. Verma from Sample Bank head office. Your KYC is pending and your account will be blocked in 2 hours. Tell me your card number to update it." (from 98XXXXXX10)',
      hi: 'काल्पनिक उदाहरण: "हैलो, मैं सैंपल बैंक हेड ऑफ़िस से वर्मा बोल रहा हूँ। आपका KYC बाकी है, 2 घंटे में खाता ब्लॉक हो जाएगा। अपडेट के लिए कार्ड नंबर बताइए।" (98XXXXXX10 से)',
      hinglish: 'Kalpanik udaharan: "Hello, main Sample Bank head office se Verma bol raha hoon. Aapka KYC baaki hai, 2 ghante mein account block ho jayega. Update ke liye card number bataiye." (98XXXXXX10 se)',
    },
  },
  {
    id: 'phishing',
    title: {
      en: 'Fake links (phishing)',
      hi: 'नकली लिंक (फ़िशिंग)',
      hinglish: 'Nakli link (phishing)',
    },
    summary: {
      en: 'A message with a link takes you to a fake website that steals your details.',
      hi: 'मैसेज में आया लिंक आपको नकली वेबसाइट पर ले जाता है जो आपकी जानकारी चुरा लेती है।',
      hinglish: 'Message mein aaya link aapko nakli website par le jaata hai jo aapki jaankari chura leti hai.',
    },
    howItWorks: {
      en: 'You get an SMS, WhatsApp or email that looks like it is from a bank, electricity board or government office. The link opens a page that looks real. Anything you type there goes to the scammer.',
      hi: 'आपको SMS, WhatsApp या ईमेल आता है जो बैंक, बिजली विभाग या सरकारी दफ़्तर का लगता है। लिंक एक असली जैसा पेज खोलता है। वहाँ जो भी आप भरते हैं, वह ठग के पास जाता है।',
      hinglish: 'Aapko SMS, WhatsApp ya email aata hai jo bank, bijli vibhag ya sarkari daftar ka lagta hai. Link ek asli jaisa page kholta hai. Wahan jo bhi aap bharte hain, woh thag ke paas jaata hai.',
    },
    warningSigns: [
      {
        en: 'The message creates fear, like "electricity will be cut tonight".',
        hi: 'मैसेज डर पैदा करे, जैसे "आज रात बिजली कट जाएगी"।',
        hinglish: 'Message darr paida kare, jaise "aaj raat bijli kat jayegi".',
      },
      {
        en: 'The web address has odd spellings or extra words.',
        hi: 'वेबसाइट के पते में अजीब स्पेलिंग या फ़ालतू शब्द हों।',
        hinglish: 'Website ke pate mein ajeeb spelling ya faltu shabd hon.',
      },
      {
        en: 'A "government" link does not end in .gov.in.',
        hi: '"सरकारी" लिंक .gov.in पर खत्म न हो।',
        hinglish: '"Sarkari" link .gov.in par khatam na ho.',
      },
    ],
    staySafe: [
      {
        en: 'Do not click links in unexpected messages.',
        hi: 'अचानक आए मैसेज के लिंक पर क्लिक न करें।',
        hinglish: 'Achanak aaye message ke link par click na karein.',
      },
      {
        en: 'Type the official website address yourself or use the official app.',
        hi: 'official वेबसाइट का पता खुद टाइप करें या official ऐप इस्तेमाल करें।',
        hinglish: 'Official website ka pata khud type karein ya official app use karein.',
      },
      {
        en: 'Check that government websites end in .gov.in.',
        hi: 'जाँचें कि सरकारी वेबसाइट .gov.in पर खत्म होती है।',
        hinglish: 'Check karein ki sarkari website .gov.in par khatam hoti hai.',
      },
    ],
    ifTargeted: [
      {
        en: 'Close the page and do not type anything more.',
        hi: 'पेज बंद करें और आगे कुछ भी न भरें।',
        hinglish: 'Page band karein aur aage kuch bhi na bharein.',
      },
      REPORT_1930,
      CALL_BANK,
    ],
    example: {
      en: 'Fictional example: "Dear customer, your electricity will be disconnected tonight. Update your bill now: http://bijli-update.example.invalid"',
      hi: 'काल्पनिक उदाहरण: "प्रिय ग्राहक, आज रात आपकी बिजली काट दी जाएगी। अभी बिल अपडेट करें: http://bijli-update.example.invalid"',
      hinglish: 'Kalpanik udaharan: "Priya grahak, aaj raat aapki bijli kaat di jayegi. Abhi bill update karein: http://bijli-update.example.invalid"',
    },
  },
  {
    id: 'whatsapp-impersonation',
    title: {
      en: 'Fake relative or friend on WhatsApp',
      hi: 'WhatsApp पर नकली रिश्तेदार या दोस्त',
      hinglish: 'WhatsApp par nakli rishtedaar ya dost',
    },
    summary: {
      en: 'A scammer pretends to be a family member or friend and asks for urgent money.',
      hi: 'ठग परिवार के सदस्य या दोस्त बनकर तुरंत पैसे माँगता है।',
      hinglish: 'Thag family member ya dost bankar turant paise maangta hai.',
    },
    howItWorks: {
      en: 'The message comes from a new number, often with a family photo copied from social media. The person says they are in trouble and cannot talk. They ask you to send money quickly to a new account.',
      hi: 'मैसेज नए नंबर से आता है, अक्सर सोशल मीडिया से ली गई परिवार की फ़ोटो के साथ। वह कहता है कि मुसीबत में है और बात नहीं कर सकता। फिर जल्दी से किसी नए खाते में पैसे भेजने को कहता है।',
      hinglish: 'Message naye number se aata hai, aksar social media se li gayi family photo ke saath. Woh kehta hai ki musibat mein hai aur baat nahi kar sakta. Phir jaldi se kisi naye account mein paise bhejne ko kehta hai.',
    },
    warningSigns: [
      {
        en: 'A new number says "this is my new number".',
        hi: 'नया नंबर कहे "यह मेरा नया नंबर है"।',
        hinglish: 'Naya number kahe "yeh mera naya number hai".',
      },
      {
        en: 'They refuse to talk on a normal call.',
        hi: 'वह सामान्य कॉल पर बात करने से मना करे।',
        hinglish: 'Woh normal call par baat karne se mana kare.',
      },
      {
        en: 'They ask you to keep it secret from other family members.',
        hi: 'वह कहे कि परिवार के बाकी लोगों को न बताएँ।',
        hinglish: 'Woh kahe ki family ke baaki logon ko na batayein.',
      },
    ],
    staySafe: [
      {
        en: 'Call the person on their old, saved number before sending anything.',
        hi: 'कुछ भी भेजने से पहले उस व्यक्ति के पुराने सेव नंबर पर कॉल करें।',
        hinglish: 'Kuch bhi bhejne se pehle us vyakti ke purane saved number par call karein.',
      },
      {
        en: 'Ask a question only the real person would know.',
        hi: 'ऐसा सवाल पूछें जिसका जवाब सिर्फ़ असली व्यक्ति जानता हो।',
        hinglish: 'Aisa sawaal poochhein jiska jawab sirf asli vyakti jaanta ho.',
      },
      {
        en: 'Talk to another family member before acting.',
        hi: 'कुछ करने से पहले परिवार के किसी और सदस्य से बात करें।',
        hinglish: 'Kuch karne se pehle family ke kisi aur member se baat karein.',
      },
    ],
    ifTargeted: [
      {
        en: 'Stop replying and block the number.',
        hi: 'जवाब देना बंद करें और नंबर ब्लॉक करें।',
        hinglish: 'Jawab dena band karein aur number block karein.',
      },
      REPORT_1930,
      CALL_BANK,
    ],
    example: {
      en: 'Fictional example: "Mama ji, this is Rohit. My phone broke, this is my new number. I am in hospital, please send Rs 20,000 to this account urgently. Do not tell Mummy." (from 98XXXXXX10)',
      hi: 'काल्पनिक उदाहरण: "मामा जी, मैं रोहित। मेरा फ़ोन टूट गया, यह नया नंबर है। मैं अस्पताल में हूँ, इस खाते में तुरंत 20,000 रुपये भेज दीजिए। मम्मी को मत बताना।" (98XXXXXX10 से)',
      hinglish: 'Kalpanik udaharan: "Mama ji, main Rohit. Mera phone toot gaya, yeh naya number hai. Main hospital mein hoon, is account mein turant 20,000 rupaye bhej dijiye. Mummy ko mat batana." (98XXXXXX10 se)',
    },
  },
  {
    id: 'job',
    title: {
      en: 'Fake job and task offers',
      hi: 'नकली नौकरी और टास्क ऑफ़र',
      hinglish: 'Nakli naukri aur task offer',
    },
    summary: {
      en: 'Easy work-from-home offers that end with you paying money instead of earning it.',
      hi: 'घर बैठे आसान काम के ऑफ़र, जिनमें कमाने की बजाय आपको ही पैसे देने पड़ते हैं।',
      hinglish: 'Ghar baithe aasaan kaam ke offer, jinmein kamane ki bajaye aapko hi paise dene padte hain.',
    },
    howItWorks: {
      en: 'You are offered money for simple tasks like liking videos or rating hotels. A small amount may be paid first to win your trust. Then you are asked to pay a "registration fee" or "deposit" to earn more, and that money is lost.',
      hi: 'आपको वीडियो लाइक करने या होटल को रेटिंग देने जैसे आसान काम के पैसे ऑफ़र होते हैं। भरोसा जीतने के लिए पहले थोड़े पैसे दिए भी जा सकते हैं। फिर ज़्यादा कमाने के लिए "registration fee" या "deposit" माँगा जाता है, और वह पैसा डूब जाता है।',
      hinglish: 'Aapko video like karne ya hotel ko rating dene jaise aasaan kaam ke paise offer hote hain. Bharosa jeetne ke liye pehle thode paise diye bhi ja sakte hain. Phir zyada kamane ke liye "registration fee" ya "deposit" maanga jaata hai, aur woh paisa doob jaata hai.',
    },
    warningSigns: [
      {
        en: 'Very high pay for very little work.',
        hi: 'बहुत कम काम के लिए बहुत ज़्यादा पैसे।',
        hinglish: 'Bahut kam kaam ke liye bahut zyada paise.',
      },
      {
        en: 'You must pay a fee to start the job.',
        hi: 'काम शुरू करने के लिए फ़ीस देनी पड़े।',
        hinglish: 'Kaam shuru karne ke liye fees deni pade.',
      },
      {
        en: 'No interview, no office address, only WhatsApp or Telegram chat.',
        hi: 'न इंटरव्यू, न दफ़्तर का पता, सिर्फ़ WhatsApp या Telegram पर बात।',
        hinglish: 'Na interview, na office ka pata, sirf WhatsApp ya Telegram par baat.',
      },
    ],
    staySafe: [
      {
        en: 'A real employer never asks you to pay to get a job.',
        hi: 'असली नौकरी देने वाला कभी नौकरी के लिए पैसे नहीं माँगता।',
        hinglish: 'Asli naukri dene wala kabhi naukri ke liye paise nahi maangta.',
      },
      {
        en: 'Do not join unknown groups that promise daily earnings.',
        hi: 'रोज़ कमाई का वादा करने वाले अनजान ग्रुप में न जुड़ें।',
        hinglish: 'Roz kamai ka vaada karne wale anjaan group mein na judein.',
      },
      {
        en: 'Discuss any offer with a family member first.',
        hi: 'किसी भी ऑफ़र पर पहले परिवार से बात करें।',
        hinglish: 'Kisi bhi offer par pehle family se baat karein.',
      },
    ],
    ifTargeted: [
      {
        en: 'Stop paying and leave the group or chat.',
        hi: 'पैसे देना बंद करें और ग्रुप या चैट छोड़ दें।',
        hinglish: 'Paise dena band karein aur group ya chat chhod dein.',
      },
      REPORT_1930,
      CALL_BANK,
    ],
    example: {
      en: 'Fictional example: "Earn Rs 3,000 daily from home! Just like YouTube videos. Pay Rs 999 registration to start. Join: http://easy-earn.example.invalid" (from Priya, 98XXXXXX10)',
      hi: 'काल्पनिक उदाहरण: "घर बैठे रोज़ 3,000 रुपये कमाएँ! बस YouTube वीडियो लाइक करें। शुरू करने के लिए 999 रुपये registration दें। जुड़ें: http://easy-earn.example.invalid" (प्रिया, 98XXXXXX10 से)',
      hinglish: 'Kalpanik udaharan: "Ghar baithe roz 3,000 rupaye kamayein! Bas YouTube video like karein. Shuru karne ke liye 999 rupaye registration dein. Judein: http://easy-earn.example.invalid" (Priya, 98XXXXXX10 se)',
    },
  },
  {
    id: 'digital-arrest',
    title: {
      en: '"Digital arrest" scams',
      hi: '"डिजिटल अरेस्ट" ठगी',
      hinglish: '"Digital arrest" thagi',
    },
    summary: {
      en: 'Fake police or officials threaten you on a video call and demand money.',
      hi: 'नकली पुलिस या अफ़सर वीडियो कॉल पर डराकर पैसे माँगते हैं।',
      hinglish: 'Nakli police ya afsar video call par daraakar paise maangte hain.',
    },
    howItWorks: {
      en: 'A caller claims a parcel or bank account in your name is linked to a crime. They move to a video call, sometimes in uniform, and say you are under "digital arrest". They keep you scared and alone, then demand money to "clear your name".',
      hi: 'कॉल करने वाला कहता है कि आपके नाम का पार्सल या खाता किसी अपराध से जुड़ा है। फिर वीडियो कॉल पर, कभी-कभी वर्दी में, कहता है कि आप "डिजिटल अरेस्ट" में हैं। वह आपको डराकर अकेला रखता है और "नाम साफ़ करने" के लिए पैसे माँगता है।',
      hinglish: 'Call karne wala kehta hai ki aapke naam ka parcel ya account kisi crime se juda hai. Phir video call par, kabhi-kabhi vardi mein, kehta hai ki aap "digital arrest" mein hain. Woh aapko daraakar akela rakhta hai aur "naam saaf karne" ke liye paise maangta hai.',
    },
    warningSigns: [
      {
        en: 'Someone says you are "arrested" over a phone or video call.',
        hi: 'कोई फ़ोन या वीडियो कॉल पर कहे कि आप "गिरफ़्तार" हैं।',
        hinglish: 'Koi phone ya video call par kahe ki aap "giraftaar" hain.',
      },
      {
        en: 'You are told not to tell anyone or end the call.',
        hi: 'कहा जाए कि किसी को न बताएँ और कॉल न काटें।',
        hinglish: 'Kaha jaaye ki kisi ko na batayein aur call na kaatein.',
      },
      {
        en: 'You are asked to transfer money for "verification".',
        hi: '"जाँच" के नाम पर पैसे ट्रांसफ़र करने को कहा जाए।',
        hinglish: '"Jaanch" ke naam par paise transfer karne ko kaha jaaye.',
      },
    ],
    staySafe: [
      {
        en: 'Police never arrest anyone over a video call. There is no such thing as "digital arrest".',
        hi: 'पुलिस कभी वीडियो कॉल पर गिरफ़्तार नहीं करती। "डिजिटल अरेस्ट" जैसा कुछ नहीं होता।',
        hinglish: 'Police kabhi video call par giraftaar nahi karti. "Digital arrest" jaisa kuch nahi hota.',
      },
      {
        en: 'Hang up and tell a family member right away.',
        hi: 'फ़ोन काटें और तुरंत परिवार को बताएँ।',
        hinglish: 'Phone kaatein aur turant family ko batayein.',
      },
      {
        en: 'If worried, visit your local police station in person.',
        hi: 'चिंता हो तो खुद पास के पुलिस थाने जाएँ।',
        hinglish: 'Chinta ho to khud paas ke police thane jaayein.',
      },
    ],
    ifTargeted: [
      {
        en: 'End the call immediately and do not send any money.',
        hi: 'तुरंत कॉल काटें और कोई पैसा न भेजें।',
        hinglish: 'Turant call kaatein aur koi paisa na bhejein.',
      },
      REPORT_1930,
      CALL_BANK,
    ],
    example: {
      en: 'Fictional example: "This is Inspector Sharma. A parcel with illegal items was booked in your name. You are under digital arrest. Stay on video call and do not tell your family." (from 98XXXXXX10)',
      hi: 'काल्पनिक उदाहरण: "मैं इंस्पेक्टर शर्मा बोल रहा हूँ। आपके नाम से गैरकानूनी सामान वाला पार्सल बुक हुआ है। आप डिजिटल अरेस्ट में हैं। वीडियो कॉल पर रहिए और परिवार को मत बताइए।" (98XXXXXX10 से)',
      hinglish: 'Kalpanik udaharan: "Main Inspector Sharma bol raha hoon. Aapke naam se gair-kanooni saamaan wala parcel book hua hai. Aap digital arrest mein hain. Video call par rahiye aur family ko mat bataiye." (98XXXXXX10 se)',
    },
  },
  {
    id: 'customer-care',
    title: {
      en: 'Fake customer care numbers',
      hi: 'नकली कस्टमर केयर नंबर',
      hinglish: 'Nakli customer care number',
    },
    summary: {
      en: 'Fake helpline numbers found online lead you to scammers who take control of your phone.',
      hi: 'इंटरनेट पर मिले नकली हेल्पलाइन नंबर आपको ठगों तक पहुँचाते हैं जो आपके फ़ोन पर कब्ज़ा कर लेते हैं।',
      hinglish: 'Internet par mile nakli helpline number aapko thagon tak pahunchate hain jo aapke phone par kabza kar lete hain.',
    },
    howItWorks: {
      en: 'Scammers put fake "customer care" numbers on search results and social media. When you call for help with a refund or problem, they ask you to install a screen-sharing app. Then they can see your screen and your bank details.',
      hi: 'ठग सर्च रिज़ल्ट और सोशल मीडिया पर नकली "कस्टमर केयर" नंबर डाल देते हैं। जब आप refund या किसी समस्या के लिए कॉल करते हैं, तो वे screen-sharing ऐप डलवाते हैं। फिर वे आपकी स्क्रीन और बैंक की जानकारी देख सकते हैं।',
      hinglish: 'Thag search result aur social media par nakli "customer care" number daal dete hain. Jab aap refund ya kisi problem ke liye call karte hain, to woh screen-sharing app dalwate hain. Phir woh aapki screen aur bank ki jaankari dekh sakte hain.',
    },
    warningSigns: [
      {
        en: 'The "helpline" asks you to install an app like a remote or screen-sharing app.',
        hi: '"हेल्पलाइन" कोई remote या screen-sharing ऐप डलवाए।',
        hinglish: '"Helpline" koi remote ya screen-sharing app dalwaye.',
      },
      {
        en: 'They ask you to pay a small fee to get a refund.',
        hi: 'refund पाने के लिए छोटी फ़ीस माँगी जाए।',
        hinglish: 'Refund paane ke liye chhoti fees maangi jaaye.',
      },
      {
        en: 'The number is a regular mobile number, not an official helpline.',
        hi: 'नंबर कोई आम मोबाइल नंबर हो, official हेल्पलाइन नहीं।',
        hinglish: 'Number koi aam mobile number ho, official helpline nahi.',
      },
    ],
    staySafe: [
      {
        en: 'Get helpline numbers only from the official app, website or your bill.',
        hi: 'हेल्पलाइन नंबर सिर्फ़ official ऐप, वेबसाइट या बिल से लें।',
        hinglish: 'Helpline number sirf official app, website ya bill se lein.',
      },
      {
        en: 'Never install an app because a caller told you to.',
        hi: 'किसी कॉलर के कहने पर कोई ऐप install न करें।',
        hinglish: 'Kisi caller ke kehne par koi app install na karein.',
      },
      {
        en: 'Refunds never need your PIN or OTP.',
        hi: 'refund के लिए कभी PIN या OTP नहीं चाहिए होता।',
        hinglish: 'Refund ke liye kabhi PIN ya OTP nahi chahiye hota.',
      },
    ],
    ifTargeted: [
      {
        en: 'Hang up, turn on airplane mode and uninstall any app they made you install.',
        hi: 'फ़ोन काटें, airplane mode चालू करें और उनके कहने पर डाला गया ऐप हटा दें।',
        hinglish: 'Phone kaatein, airplane mode chalu karein aur unke kehne par daala gaya app hata dein.',
      },
      REPORT_1930,
      CALL_BANK,
    ],
    example: {
      en: 'Fictional example: "Thank you for calling Sample Shop customer care. To process your refund, please install the Quick Help app and tell me the code on screen." (from 98XXXXXX10)',
      hi: 'काल्पनिक उदाहरण: "सैंपल शॉप कस्टमर केयर में कॉल करने के लिए धन्यवाद। refund के लिए Quick Help ऐप install करें और स्क्रीन पर दिख रहा कोड बताएँ।" (98XXXXXX10 से)',
      hinglish: 'Kalpanik udaharan: "Sample Shop customer care mein call karne ke liye dhanyavaad. Refund ke liye Quick Help app install karein aur screen par dikh raha code batayein." (98XXXXXX10 se)',
    },
  },
  {
    id: 'investment',
    title: {
      en: 'Fake investment schemes',
      hi: 'नकली निवेश योजनाएँ',
      hinglish: 'Nakli investment scheme',
    },
    summary: {
      en: 'Promises of high, guaranteed returns on shares, crypto or schemes that are fake.',
      hi: 'शेयर, क्रिप्टो या स्कीम में ऊँचे और पक्के मुनाफ़े के झूठे वादे।',
      hinglish: 'Share, crypto ya scheme mein oonche aur pakke munafe ke jhoothe vaade.',
    },
    howItWorks: {
      en: 'You are added to a group where people share big "profits". You are asked to invest through an app or website. The app may show growing profits, but you cannot withdraw the money.',
      hi: 'आपको एक ग्रुप में जोड़ा जाता है जहाँ लोग बड़े "मुनाफ़े" दिखाते हैं। फिर किसी ऐप या वेबसाइट से निवेश करने को कहा जाता है। ऐप में मुनाफ़ा बढ़ता दिख सकता है, पर पैसे निकाल नहीं पाते।',
      hinglish: 'Aapko ek group mein joda jaata hai jahan log bade "munafe" dikhate hain. Phir kisi app ya website se invest karne ko kaha jaata hai. App mein munafa badhta dikh sakta hai, par paise nikaal nahi paate.',
    },
    warningSigns: [
      {
        en: '"Guaranteed" or "double your money" returns.',
        hi: '"पक्का मुनाफ़ा" या "पैसा डबल" जैसे वादे।',
        hinglish: '"Pakka munafa" ya "paisa double" jaise vaade.',
      },
      {
        en: 'Pressure to invest quickly before the "offer ends".',
        hi: '"ऑफ़र खत्म होने" से पहले जल्दी निवेश करने का दबाव।',
        hinglish: '"Offer khatam hone" se pehle jaldi invest karne ka dabav.',
      },
      {
        en: 'The app is not from a known, registered company.',
        hi: 'ऐप किसी जानी-मानी, रजिस्टर्ड कंपनी का न हो।',
        hinglish: 'App kisi jaani-maani, registered company ka na ho.',
      },
    ],
    staySafe: [
      {
        en: 'No real investment can guarantee high returns.',
        hi: 'कोई भी असली निवेश ऊँचे मुनाफ़े की गारंटी नहीं दे सकता।',
        hinglish: 'Koi bhi asli investment oonche munafe ki guarantee nahi de sakta.',
      },
      {
        en: 'Invest only through your bank, post office or a SEBI-registered advisor.',
        hi: 'निवेश सिर्फ़ अपने बैंक, डाकघर या SEBI-registered सलाहकार से करें।',
        hinglish: 'Invest sirf apne bank, post office ya SEBI-registered advisor se karein.',
      },
      {
        en: 'Ignore tips from strangers in WhatsApp or Telegram groups.',
        hi: 'WhatsApp या Telegram ग्रुप में अनजान लोगों की टिप्स पर ध्यान न दें।',
        hinglish: 'WhatsApp ya Telegram group mein anjaan logon ki tips par dhyan na dein.',
      },
    ],
    ifTargeted: [
      {
        en: 'Stop sending money, even if they ask for a "fee" to withdraw.',
        hi: 'पैसे भेजना बंद करें, भले ही वे निकालने के लिए "फ़ीस" माँगें।',
        hinglish: 'Paise bhejna band karein, bhale hi woh nikaalne ke liye "fees" maangein.',
      },
      REPORT_1930,
      CALL_BANK,
    ],
    example: {
      en: 'Fictional example: "Join our VIP Stock Club! Members earned 40% in one week. Guaranteed profit. Invest now: http://vip-stocks.example.invalid" (from Anil, 98XXXXXX10)',
      hi: 'काल्पनिक उदाहरण: "हमारे VIP Stock Club से जुड़ें! सदस्यों ने एक हफ़्ते में 40% कमाया। पक्का मुनाफ़ा। अभी निवेश करें: http://vip-stocks.example.invalid" (अनिल, 98XXXXXX10 से)',
      hinglish: 'Kalpanik udaharan: "Hamare VIP Stock Club se judein! Members ne ek hafte mein 40% kamaya. Pakka munafa. Abhi invest karein: http://vip-stocks.example.invalid" (Anil, 98XXXXXX10 se)',
    },
  },
  {
    id: 'lottery',
    title: {
      en: 'Fake lottery and prize messages',
      hi: 'नकली लॉटरी और इनाम वाले मैसेज',
      hinglish: 'Nakli lottery aur inaam wale message',
    },
    summary: {
      en: 'You are told you won a prize, but must pay a fee to claim it.',
      hi: 'कहा जाता है कि आपने इनाम जीता है, पर उसे लेने के लिए फ़ीस देनी होगी।',
      hinglish: 'Kaha jaata hai ki aapne inaam jeeta hai, par use lene ke liye fees deni hogi.',
    },
    howItWorks: {
      en: 'A message says you won a lottery, car or cash prize, often using a famous company name. To claim it, you are asked for a "tax" or "processing fee", or your bank details. The prize never comes.',
      hi: 'मैसेज में कहा जाता है कि आपने लॉटरी, कार या नकद इनाम जीता है, अक्सर किसी मशहूर कंपनी के नाम से। इनाम लेने के लिए "टैक्स" या "processing fee", या बैंक की जानकारी माँगी जाती है। इनाम कभी नहीं आता।',
      hinglish: 'Message mein kaha jaata hai ki aapne lottery, car ya cash inaam jeeta hai, aksar kisi mashhoor company ke naam se. Inaam lene ke liye "tax" ya "processing fee", ya bank ki jaankari maangi jaati hai. Inaam kabhi nahi aata.',
    },
    warningSigns: [
      {
        en: 'You won a contest you never entered.',
        hi: 'ऐसी प्रतियोगिता जीती जिसमें आपने हिस्सा ही नहीं लिया।',
        hinglish: 'Aisi competition jeeti jismein aapne hissa hi nahi liya.',
      },
      {
        en: 'You must pay money to receive the prize.',
        hi: 'इनाम पाने के लिए पैसे देने हों।',
        hinglish: 'Inaam paane ke liye paise dene hon.',
      },
      {
        en: 'The message has spelling mistakes and a strange link.',
        hi: 'मैसेज में स्पेलिंग की गलतियाँ और अजीब लिंक हो।',
        hinglish: 'Message mein spelling ki galtiyan aur ajeeb link ho.',
      },
    ],
    staySafe: [
      {
        en: 'If you did not enter, you did not win.',
        hi: 'अगर आपने हिस्सा नहीं लिया, तो आप जीते भी नहीं।',
        hinglish: 'Agar aapne hissa nahi liya, to aap jeete bhi nahi.',
      },
      {
        en: 'Never pay to receive a prize.',
        hi: 'इनाम पाने के लिए कभी पैसे न दें।',
        hinglish: 'Inaam paane ke liye kabhi paise na dein.',
      },
      {
        en: 'Delete the message and block the sender.',
        hi: 'मैसेज डिलीट करें और भेजने वाले को ब्लॉक करें।',
        hinglish: 'Message delete karein aur bhejne wale ko block karein.',
      },
    ],
    ifTargeted: [
      {
        en: 'Stop replying and do not pay any fee.',
        hi: 'जवाब देना बंद करें और कोई फ़ीस न दें।',
        hinglish: 'Jawab dena band karein aur koi fees na dein.',
      },
      REPORT_1930,
      CALL_BANK,
    ],
    example: {
      en: 'Fictional example: "Congratulations! Your number won Rs 25 lakh in the Lucky Draw. Pay Rs 4,500 tax to claim: http://lucky-prize.example.invalid" (from Kavita, 98XXXXXX10)',
      hi: 'काल्पनिक उदाहरण: "बधाई हो! आपके नंबर ने लकी ड्रॉ में 25 लाख रुपये जीते हैं। इनाम लेने के लिए 4,500 रुपये टैक्स दें: http://lucky-prize.example.invalid" (कविता, 98XXXXXX10 से)',
      hinglish: 'Kalpanik udaharan: "Badhai ho! Aapke number ne Lucky Draw mein 25 lakh rupaye jeete hain. Inaam lene ke liye 4,500 rupaye tax dein: http://lucky-prize.example.invalid" (Kavita, 98XXXXXX10 se)',
    },
  },
];
