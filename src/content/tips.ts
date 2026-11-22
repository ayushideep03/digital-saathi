import type { SafetyTip } from '../types/content';

export const safetyTips: SafetyTip[] = [
  {
    id: 'tip-upi-pin',
    text: {
      en: 'Your UPI PIN is only for sending money. You never need it to receive money.',
      hi: 'आपका UPI PIN सिर्फ़ पैसे भेजने के लिए है। पैसे पाने के लिए इसकी कभी ज़रूरत नहीं होती।',
      hinglish: 'Aapka UPI PIN sirf paise bhejne ke liye hai. Paise paane ke liye iski kabhi zaroorat nahi hoti.',
      ur: 'آپ کا یو پی آئی پن صرف پیسے بھیجنے کے لیے ہے۔ پیسے لینے کے لیے اس کی کبھی ضرورت نہیں ہوتی۔',
      gbm: 'तुमरु यूपीआई पिन बस पैसा भेजणा कु च। पैसा लीणा कु येकि कबि जरूरत नी होंदि।',
    },
  },
  {
    id: 'tip-bank-otp',
    text: {
      en: 'Banks never ask for your OTP, PIN or password on a call.',
      hi: 'बैंक कभी फ़ोन पर आपका OTP, PIN या पासवर्ड नहीं माँगते।',
      hinglish: 'Bank kabhi phone par aapka OTP, PIN ya password nahi maangte.',
      ur: 'بینک کبھی فون پر آپ کا او ٹی پی، پن یا پاس ورڈ نہیں مانگتا۔',
      gbm: 'बैंक कबि बि फोन पर तुमरु ओटीपी, पिन या पासवर्ड नी मांगदु।',
    },
  },
  {
    id: 'tip-digital-arrest',
    text: {
      en: 'Police never arrest anyone over a video call.',
      hi: 'पुलिस कभी किसी को वीडियो कॉल पर गिरफ़्तार नहीं करती।',
      hinglish: 'Police kabhi kisi ko video call par giraftaar nahi karti.',
      ur: 'پولیس کبھی ویڈیو کال پر کسی کو گرفتار نہیں کرتی۔',
      gbm: 'पुलिस कबि वीडियो कॉल पर कै थैं गिरफ्तार नी करदि।',
    },
  },
  {
    id: 'tip-report-1930',
    text: {
      en: 'Report cyber fraud quickly: call 1930 or visit cybercrime.gov.in.',
      hi: 'साइबर ठगी की शिकायत जल्दी करें: 1930 पर कॉल करें या cybercrime.gov.in पर जाएँ।',
      hinglish: 'Cyber thagi ki shikayat jaldi karein: 1930 par call karein ya cybercrime.gov.in par jaayein.',
      ur: 'سائبر فراڈ کی شکایت جلدی کریں: 1930 پر فون کریں یا cybercrime.gov.in پر جائیں۔',
      gbm: 'साइबर ठगी कि शिकायत जल्दी करा: 1930 पर फोन करा या cybercrime.gov.in खोला।',
    },
  },
  {
    id: 'tip-play-store',
    text: {
      en: 'Install apps only from the Google Play Store, never from links sent in messages.',
      hi: 'ऐप सिर्फ़ Google Play Store से install करें, मैसेज में आए लिंक से कभी नहीं।',
      hinglish: 'App sirf Google Play Store se install karein, message mein aaye link se kabhi nahi.',
      ur: 'ایپ صرف گوگل پلے اسٹور سے انسٹال کریں، میسج میں آئے لنک سے کبھی نہیں۔',
      gbm: 'ऐप बस गूगल प्ले स्टोर बटि डाळा, मैसेज मा अयां लिंक बटि कबि नी।',
    },
  },
  {
    id: 'tip-gov-in',
    text: {
      en: 'Official government websites end in .gov.in. Check the address before you type anything.',
      hi: 'सरकारी वेबसाइट का पता .gov.in पर खत्म होता है। कुछ भी भरने से पहले पता जाँच लें।',
      hinglish: 'Sarkari website ka pata .gov.in par khatam hota hai. Kuch bhi bharne se pehle pata check kar lein.',
      ur: 'سرکاری ویب سائٹ .gov.in پر ختم ہوتی ہے۔ کچھ بھی لکھنے سے پہلے پتہ دیکھ لیں۔',
      gbm: 'सरकारी वेबसाइट .gov.in पर खतम होंदि। कुछ बि लिखण से पैलि पता देखा।',
    },
  },
  {
    id: 'tip-otp-never-share',
    text: {
      en: 'Never share an OTP with anyone, even someone who says they are from your bank.',
      hi: 'OTP किसी को न बताएँ, चाहे वह खुद को बैंक वाला बताए।',
      hinglish: 'OTP kisi ko na batayein, chahe woh khud ko bank wala bataye.',
      ur: 'او ٹی پی کسی کو نہ بتائیں، اسے بھی نہیں جو خود کو بینک والا کہے۔',
      gbm: 'ओटीपी कबि कै थैं नी बतावा, वे थैं बि ना जु अफु थैं बैंक कु बतौ।',
    },
  },
  {
    id: 'tip-screen-share',
    text: {
      en: 'Never install a screen-sharing app because a caller asked you to.',
      hi: 'किसी कॉलर के कहने पर कभी screen-sharing ऐप install न करें।',
      hinglish: 'Kisi caller ke kehne par kabhi screen-sharing app install na karein.',
      ur: 'فون کرنے والے کے کہنے پر کبھی اسکرین شیئرنگ ایپ انسٹال نہ کریں۔',
      gbm: 'फोन करण वळा का ब्वलण पर कबि स्क्रीन शेयरिंग ऐप नी डाळा।',
    },
  },
  {
    id: 'tip-verify-relative',
    text: {
      en: 'A relative asking for money from a new number? Call their old number first.',
      hi: 'नए नंबर से कोई रिश्तेदार पैसे माँगे? पहले उसके पुराने नंबर पर कॉल करें।',
      hinglish: 'Naye number se koi rishtedaar paise maange? Pehle uske purane number par call karein.',
      ur: 'کوئی رشتہ دار نئے نمبر سے پیسے مانگ رہا ہے؟ پہلے اس کے پرانے نمبر پر فون کریں۔',
      gbm: 'क्वी रिश्तेदार नया नंबर बटि पैसा मांगणु च? पैलि वेका पुराणा नंबर पर फोन करा।',
    },
  },
  {
    id: 'tip-no-fee-prize',
    text: {
      en: 'A real prize or job never asks you to pay a fee first.',
      hi: 'असली इनाम या नौकरी के लिए कभी पहले फ़ीस नहीं देनी पड़ती।',
      hinglish: 'Asli inaam ya naukri ke liye kabhi pehle fees nahi deni padti.',
      ur: 'اصلی انعام یا نوکری کبھی پہلے فیس نہیں مانگتی۔',
      gbm: 'असली इनाम या नौकरी कबि पैलि फीस नी मांगदि।',
    },
  },
  {
    id: 'tip-official-helpline',
    text: {
      en: 'Take customer care numbers only from the official app, website or your bill.',
      hi: 'कस्टमर केयर नंबर सिर्फ़ official ऐप, वेबसाइट या अपने बिल से लें।',
      hinglish: 'Customer care number sirf official app, website ya apne bill se lein.',
      ur: 'کسٹمر کیئر نمبر صرف آفیشل ایپ، ویب سائٹ یا اپنے بل سے لیں۔',
      gbm: 'कस्टमर केयर नंबर बस असली ऐप, वेबसाइट या अपणा बिल बटि ल्यावा।',
    },
  },
  {
    id: 'tip-pause-urgency',
    text: {
      en: 'If a message makes you scared or rushed, stop and talk to family before acting.',
      hi: 'कोई मैसेज डराए या जल्दी करने को कहे, तो रुकें और पहले परिवार से बात करें।',
      hinglish: 'Koi message daraaye ya jaldi karne ko kahe, to rukein aur pehle family se baat karein.',
      ur: 'اگر کوئی میسج آپ کو ڈرائے یا جلدی کروائے، تو رکیں اور کچھ کرنے سے پہلے گھر والوں سے بات کریں۔',
      gbm: 'जु क्वी मैसेज तुम थैं डरौ या जल्दबाजी करौ, त रुका अर कुछ करण से पैलि घौर वळौं से बात करा।',
    },
  },
  {
    id: 'tip-screen-lock',
    text: {
      en: 'Keep a screen lock on your phone and do not share it with strangers.',
      hi: 'अपने फ़ोन पर screen lock लगाकर रखें और इसे अनजान लोगों को न बताएँ।',
      hinglish: 'Apne phone par screen lock laga kar rakhein aur ise anjaan logon ko na batayein.',
      ur: 'اپنے فون پر اسکرین لاک لگا کر رکھیں اور اسے اجنبیوں کو نہ بتائیں۔',
      gbm: 'अपणा फोन पर स्क्रीन लॉक लगैक रखा अर वे थैं अनजाण लोगूं थैं नी बतावा।',
    },
  },
  {
    id: 'tip-whatsapp-2step',
    text: {
      en: 'Turn on two-step verification in WhatsApp settings to protect your account.',
      hi: 'अपने खाते की सुरक्षा के लिए WhatsApp settings में two-step verification चालू करें।',
      hinglish: 'Apne account ki suraksha ke liye WhatsApp settings mein two-step verification chalu karein.',
      ur: 'اپنے اکاؤنٹ کی حفاظت کے لیے واٹس ایپ سیٹنگز میں ٹو اسٹیپ ویریفیکیشن چالو کریں۔',
      gbm: 'अपणा खाता कि हिफाजत कु वाट्सऐप सेटिंग मा टू-स्टेप वेरिफिकेशन चालू करा।',
    },
  },
];
