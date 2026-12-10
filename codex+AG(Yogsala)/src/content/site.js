// DEMO DATA — replace with real details
export const bi = (en, hi) => ({ en, hi })
export const WHATSAPP_NUMBER = '91XXXXXXXXXX'
export const site = {
  brand: bi('Yogsala by Khusi', 'Yogsala by Khusi'),
  address: bi('Model Town, Jalandhar, Punjab', 'मॉडल टाउन, जालंधर, पंजाब'),
  hours: bi(
    'Monday–Saturday · 7 am–7 pm IST',
    'सोमवार–शनिवार · सुबह ७ से शाम ७ बजे',
  ),
  intentions: [
    bi('Less back pain', 'कमर दर्द में राहत'),
    bi('Better sleep', 'बेहतर नींद'),
    bi('Lose weight steadily', 'धीरे-धीरे वजन घटाना'),
    bi('Calm my mind', 'मन शांत करना'),
    bi('Just curious', 'बस जानना चाहती/चाहता हूँ'),
  ],
  replyTime: bi(
    'Khusi usually replies within a few hours',
    'खुशी आमतौर पर कुछ घंटों में जवाब देती हैं',
  ),
  phone: '+91XXXXXXXXXX',
  email: 'khusi@example.com',
  instagram: 'https://www.instagram.com/yogsalabykhusi/',
  youtube: 'https://www.youtube.com/@yogsalabykhusi',
  maps: 'https://www.google.com/maps/search/?api=1&query=Jalandhar%2C+Punjab',
  domain: 'https://example.com',
  city: bi('Jalandhar, Punjab', 'जालंधर, पंजाब'),
  portrait: '/images/khusi.webp',
  heroSmall: '/images/morning-practice-small.webp',
  heroImage: '/images/morning-practice.webp',
  photoAlt: bi(
    'Illustrative portrait of a yoga teacher stretching in the morning light',
    'सुबह की धूप में खिंचाव का अभ्यास करती योग शिक्षिका का उदाहरण चित्र',
  ),
  audio: '/audio/ambient.mp3',
  title: bi('Yoga that fits your life.', 'योग जो आपके जीवन में ढले।'),
  tagline: bi('Gentle, personal, and real.', 'सहज, व्यक्तिगत और सच्चा।'),
  heroLead: bi(
    'Join me for mindful movement, deeper breaths, and a little more ease in your everyday life.',
    'सहज गति, गहरी साँसें और रोज़मर्रा के जीवन में थोड़ा और सुकून पाने के लिए मेरे साथ अभ्यास करें।',
  ),
  eyebrow: bi('Personal yoga coaching', 'व्यक्तिगत योग प्रशिक्षण'),
  signature: bi('by Khusi', 'by Khusi'),
  nav: [
    ['home', 'Home', 'मुखपृष्ठ'],
    ['why', 'Why yoga', 'योग क्यों'],
    ['khusi', 'Meet Khusi', 'खुशी से मिलें'],
    ['programs', 'Programs', 'कार्यक्रम'],
    ['faq', 'FAQs', 'सवाल'],
    ['gallery', 'Gallery', 'झलकियाँ'],
  ].map(([id, en, hi]) => ({ id, label: bi(en, hi) })),
  trust: [
    bi('1-on-1 & small batches', 'निजी व छोटे समूह'),
    bi('Online & offline', 'ऑनलाइन व प्रत्यक्ष'),
    bi('Beginner friendly', 'शुरुआत के अनुकूल'),
  ],
  disclaimer: bi(
    'Yoga complements, but does not replace, medical care. Please consult your doctor for any medical condition, injury, or pregnancy.',
    'योग चिकित्सा देखभाल का पूरक है। किसी बीमारी, चोट या गर्भावस्था में अभ्यास से पहले अपने डॉक्टर से सलाह लें।',
  ),
}
export const scenes = [
  [
    '7 AM',
    'सुबह ७ बजे',
    'A slow start',
    'सुबह की अकड़न',
    'Even sitting up can feel like a stretch on a stiff morning.',
    'अकड़न भरी सुबह में उठकर बैठने में भी खिंचाव महसूस होता है।',
    'Surya Namaskar',
    'सूर्य नमस्कार',
    'sun',
  ],
  [
    '11 AM',
    'सुबह ११ बजे',
    'At your desk',
    'कुर्सी पर लंबा समय',
    'Your shoulders have crept up to your ears again.',
    'कंधों और कमर में बैठने की थकान जमा हो गई है।',
    'Seated twists & Cat–Cow',
    'बैठकर मोड़ और मार्जरी आसन',
    'desk',
  ],
  [
    '3 PM',
    'दोपहर ३ बजे',
    'The afternoon dip',
    'दोपहर की थकान',
    'When attention wanders, come back to one breath.',
    'जब ध्यान भटके, एक साँस पर लौटें।',
    'Pranayama',
    'प्राणायाम',
    'wind',
  ],
  [
    '8 PM',
    'रात ८ बजे',
    'Bring less home',
    'तनाव को विदा करें',
    'Your bag is down, but your shoulders still carry the day.',
    'बैग रख दिया है, पर दिनभर का तनाव अब भी कंधों में है।',
    'Forward folds & Yin',
    'आगे झुकना और यिन योग',
    'leaf',
  ],
  [
    '11 PM',
    'रात ११ बजे',
    'Ease into sleep',
    'नींद की ओर',
    'You’re in bed, but your thoughts are still at work.',
    'बिस्तर पर लेटकर भी मन दिनभर की बातों में उलझा है।',
    'Yoga Nidra',
    'योग निद्रा',
    'moon',
  ],
].map(([a, b, c, d, e, f, g, h, art]) => ({
  time: bi(a, b),
  title: bi(c, d),
  line: bi(e, f),
  practice: bi(g, h),
  art,
}))
export const everyone = bi(
  'Beginners · Women · Seniors · Working professionals · Students · Kids · Pregnancy',
  'शुरुआती साधक · महिलाएँ · वरिष्ठजन · पेशेवर · विद्यार्थी · बच्चे · गर्भवती महिलाएँ',
)
export const reasons = [
  bi(
    'Stress — a quiet pause can help you unwind.',
    'तनाव — शांत विराम मन को सहज बनाने में मदद कर सकता है।',
  ),
  bi(
    'Sleep — a gentle routine gives the day a softer ending.',
    'नींद — सहज दिनचर्या रात को आराम का संकेत देती है।',
  ),
  bi(
    'Posture and pain — comfortable movement may ease stiffness.',
    'मुद्रा और दर्द — सहज गति अकड़न कम करने में मदद कर सकती है।',
  ),
  bi(
    'Energy — a short stretch can refresh a tired afternoon.',
    'ऊर्जा — थोड़ा खिंचाव थकी दोपहर में ताज़गी ला सकता है।',
  ),
]
