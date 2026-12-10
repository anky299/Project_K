// DEMO DATA — replace with real details
import { bi } from './site'
const topics = [
  'start',
  'health',
  'start',
  'classes',
  'classes',
  'wellness',
  'wellness',
  'health',
  'classes',
  'start',
]
export const faqs = [
  [
    'Can I start as a complete beginner?',
    'क्या मैं बिल्कुल शुरुआत कर सकती हूँ?',
    'Yes. I’ll guide you from your first breath and offer a comfortable version of each pose.',
    'हाँ। मैं पहली साँस से आपका साथ दूँगी और हर आसन का सहज विकल्प बताऊँगी।',
  ],
  [
    'What if I have back pain or a health concern?',
    'कमर दर्द या स्वास्थ्य समस्या हो तो क्या करें?',
    'Please speak with your doctor first. Share any guidance with me so we can discuss suitable options.',
    'पहले अपने डॉक्टर से सलाह लें। उनकी सलाह मुझे बताएँ ताकि हम उचित विकल्पों पर बात कर सकें।',
  ],
  [
    'What should I wear or bring?',
    'क्या पहनूँ और क्या साथ लाऊँ?',
    'Wear clothes you can move in. Keep a mat, water, and a folded towel nearby.',
    'आरामदायक कपड़े पहनें। एक चटाई, पानी और तह किया हुआ तौलिया पास रखें।',
  ],
  [
    'How are online and offline classes different?',
    'ऑनलाइन और प्रत्यक्ष कक्षा में क्या अंतर है?',
    'Online, we meet on Zoom or Google Meet. In Jalandhar, we practise together in person. Both include personal guidance.',
    'ऑनलाइन हम ज़ूम या गूगल मीट पर मिलते हैं। जालंधर में हम साथ बैठकर अभ्यास करते हैं। दोनों में व्यक्तिगत मार्गदर्शन मिलता है।',
  ],
  [
    'How does the free trial work?',
    'निःशुल्क पहली कक्षा कैसे होती है?',
    'We spend 30 minutes discussing your goals and trying a gentle practice. Message me to agree on a time.',
    'हम ३० मिनट आपके लक्ष्यों पर बात करते हैं और हल्का अभ्यास करते हैं। समय तय करने के लिए मुझे संदेश भेजें।',
  ],
  [
    'How often should I practise?',
    'सप्ताह में कितने दिन अभ्यास करूँ?',
    'We can start with two short sessions a week and adjust around your energy and routine.',
    'हम सप्ताह में दो छोटे अभ्यास से शुरुआत कर सकते हैं और आपकी सुविधा के अनुसार बदलाव कर सकते हैं।',
  ],
  [
    'Can yoga help with weight loss?',
    'क्या योग वजन घटाने में सहायक है?',
    'Regular movement can support your activity goals. I focus on sustainable habits and progress at your pace.',
    'नियमित गति आपके सक्रिय रहने के लक्ष्य में सहायक हो सकती है। मेरा ध्यान टिकाऊ आदतों और आपकी सहज गति पर रहता है।',
  ],
  [
    'Do you teach pregnancy yoga and seniors?',
    'क्या आप गर्भवती महिलाओं और वरिष्ठजनों को सिखाती हैं?',
    'Yes. I offer adapted practices. Get your doctor’s approval before prenatal yoga, or if you have a medical condition.',
    'हाँ। मैं अभ्यास को आपकी ज़रूरत के अनुसार ढालती हूँ। गर्भावस्था या किसी बीमारी में पहले डॉक्टर की अनुमति लें।',
  ],
  [
    'What if I miss a class?',
    'कक्षा छूट जाए तो क्या होगा?',
    'Message me when you can. I’ll check what other sessions are available that week.',
    'जब संभव हो मुझे संदेश दें। मैं उस सप्ताह उपलब्ध दूसरी कक्षाओं की जानकारी दूँगी।',
  ],
  [
    'How do I get started?',
    'शुरुआत कैसे करूँ?',
    'Pick the free trial or send me a message. Message me on WhatsApp for fees and batch details.',
    'निःशुल्क पहली कक्षा चुनें या मुझे संदेश भेजें। शुल्क और समूह की जानकारी के लिए व्हाट्सऐप पर संपर्क करें।',
  ],
].map(([a, b, c, d], i) => ({
  topic: topics[i],
  illustration: { 0: 'sun', 5: 'twist' }[i],
  q: bi(a, b),
  a: bi(c, d),
}))
