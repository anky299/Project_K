// DEMO DATA — replace with the teacher's approved portrait, biography,
// credentials and verified teaching totals before publishing a real profile.
import { bi } from './site'
export const instructor = {
  label: bi('Meet your teacher', 'अपनी शिक्षिका से मिलें'),
  heading: bi("Hi, I'm Khusi.", 'नमस्ते, मैं खुशी हूँ।'),
  headingAccent: {
    en: { before: "Hi, I'm ", accent: 'Khusi', after: '.', style: 'highlight' },
    hi: { before: 'नमस्ते, मैं ', accent: 'खुशी', after: ' हूँ।', style: 'highlight' },
  },
  portrait: '/images/khusi-portrait.jpg',
  portraitAlt: bi(
    'Khusi sitting cross-legged on a woven mat in the morning light.',
    'सुबह की धूप में बुनी हुई चटाई पर पालथी लगाकर बैठी खुशी।',
  ),
  seal: bi(
    'YOGA TEACHER · JALANDHAR · ONLINE & OFFLINE · ',
    'योग शिक्षिका · जालंधर · ऑनलाइन और ऑफ़लाइन · ',
  ),
  caption: bi(
    'It began with ten minutes on a borrowed mat.',
    'शुरुआत उधार की चटाई पर दस मिनट से हुई।',
  ),
  chapters: [
    {
      tag: bi('Age 19', 'उम्र १९'),
      title: bi('At nineteen', 'उन्नीस बरस की उम्र में'),
      text: bi(
        'After a long evening of studying, my back ached when I stood up. A friend lent me her mat. The next morning I unrolled it beside my bed and spent ten minutes finding a stretch that felt good.',
        'एक शाम देर तक पढ़ने के बाद जब मैं उठी, तो मेरी कमर दुख रही थी। एक सहेली ने अपनी चटाई दी। अगली सुबह मैंने उसे बिस्तर के पास बिछाया और दस मिनट ऐसे खिंचाव तलाशे जिनसे आराम मिले।',
      ),
    },
    {
      tag: bi('Age 21 · Teacher training', 'उम्र २१ · शिक्षक प्रशिक्षण'),
      title: bi('Learning', 'सीखने के दिन'),
      text: bi(
        'During my teacher training, I watched the same pose feel entirely different for two people. That stayed with me. After my 200-hour certification, I studied therapeutic yoga to learn when a chair, a folded blanket or a gentler movement might help.',
        'प्रशिक्षण के दौरान मैंने देखा कि एक ही आसन दो लोगों को कितना अलग महसूस हो सकता है। यह बात मेरे मन में रह गई। दो सौ घंटे का प्रशिक्षण पूरा करके मैंने चिकित्सीय योग सीखा, ताकि अभ्यास को हर व्यक्ति के अनुकूल बना सकूँ।',
      ),
    },
    {
      tag: bi('Age 27 · Jalandhar & online', 'उम्र २७ · जालंधर और ऑनलाइन'),
      title: bi('Today', 'आज'),
      text: bi(
        'Whether we meet online or here in Jalandhar, I start by asking how you slept. We work with the energy you bring that day. I like to send you home with one small practice you can make your own.',
        'चाहे हम ऑनलाइन मिलें या जालंधर में, मेरा पहला सवाल होता है कि आपकी नींद कैसी रही। उस दिन जितनी ऊर्जा हो, हम उसी हिसाब से अभ्यास करते हैं। मेरी कोशिश है कि एक छोटा अभ्यास आप अपने साथ ले जाएँ।',
      ),
    },
  ],
  quote: bi(
    'Your practice should meet you where you are.',
    'आप जैसे हैं, अभ्यास की शुरुआत वहीं से हो।',
  ),
  credentialsHeading: bi('Training & experience', 'प्रशिक्षण और अनुभव'),
  credentials: [
    bi('RYT-200 Certified', 'आरवाईटी-२०० प्रमाणित'),
    bi('5+ Years Teaching', '५+ वर्ष का शिक्षण'),
    bi('Therapeutic Yoga Training', 'चिकित्सीय योग प्रशिक्षण'),
    bi('Prenatal Certified', 'गर्भावस्था योग प्रमाणित'),
  ],
  badgeDescriptions: [
    bi(
      'Completed 200 hours of foundational yoga teacher training.',
      'योग शिक्षण का दो सौ घंटे का बुनियादी प्रशिक्षण पूरा किया।',
    ),
    bi(
      'Five years of guiding group and individual practice.',
      'समूह और व्यक्तिगत अभ्यास सिखाने का पाँच साल का अनुभव।',
    ),
    bi(
      'Trained to adapt movement to individual needs.',
      'हर व्यक्ति की ज़रूरत के अनुसार आसन ढालने का प्रशिक्षण।',
    ),
    bi(
      'Specialist training in yoga during pregnancy.',
      'गर्भावस्था के दौरान योग सिखाने का विशेष प्रशिक्षण।',
    ),
  ],
  counters: [
    [5, bi('years teaching', 'वर्ष का शिक्षण')],
    [180, bi('students guided', 'साधकों का मार्गदर्शन')],
    [650, bi('classes taught', 'कक्षाएँ')],
  ],
  approach: bi('How I teach', 'मैं कैसे सिखाती हूँ'),
  principles: [
    bi('Gentle, never forced', 'सहज अभ्यास, बिना ज़ोर के'),
    bi('Your body, your pace', 'आपका शरीर, आपकी गति'),
    bi('Small steps, real change', 'छोटे कदम, सच्चा बदलाव'),
  ],
  closing: bi('Come say hi.', 'आइए, बात करें।'),
  chat: bi('Chat with Khusi on WhatsApp', 'वॉट्सऐप पर खुशी से बात करें'),
  trial: bi('Book free trial', 'निःशुल्क ट्रायल बुक करें'),
}
