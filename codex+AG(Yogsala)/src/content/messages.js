// DEMO DATA — replace with real details
import { bi } from './site.js'
export const messages = {
  general: bi(
    'Hi Khusi, I found Yogsala on the web and would like to know more about your yoga classes.',
    'नमस्ते खुशी, मैंने आपकी वेबसाइट देखी और आपकी योग कक्षाओं के बारे में जानना चाहती/चाहता हूँ।',
  ),
  why: bi(
    'Hi Khusi, how can I fit a short yoga practice into my day?',
    'नमस्ते खुशी, रोज़मर्रा में छोटा योग अभ्यास कैसे शामिल करूँ?',
  ),
  khusi: bi(
    'Hi Khusi, I read your story and would love to practise with you.',
    'नमस्ते खुशी, आपका परिचय पढ़ा। आपके साथ योग सीखना है।',
  ),
  programs: bi(
    'Hi Khusi, could you help me choose a program?',
    'नमस्ते खुशी, क्या आप कार्यक्रम चुनने में मेरी मदद करेंगी?',
  ),
  gallery: bi(
    'Hi Khusi, I saw the practice gallery. Can we discuss a class?',
    'नमस्ते खुशी, अभ्यास की झलकियाँ देखीं। क्या हम कक्षा के बारे में बात कर सकते हैं?',
  ),
  contact: bi(
    'Hi Khusi, I’d like to get in touch about joining a class.',
    'नमस्ते खुशी, कक्षा में शामिल होने के बारे में बात करनी है।',
  ),
  intention: bi(
    'I’d like to start practising yoga.',
    'मैं योग अभ्यास शुरू करना चाहती/चाहता हूँ।',
  ),
  intentGoal: bi('My intention: {goal}', 'मेरा संकल्प: {goal}'),
  hi: bi('Hi Khusi,', 'नमस्ते खुशी,'),
  name: bi('I’m {name}.', 'मेरा नाम {name} है।'),
  trial: bi(
    'I’d like to book a free trial class.',
    'मुझे निःशुल्क पहली कक्षा बुक करनी है।',
  ),
  booking: bi('I’d like to book {program}.', 'मुझे {program} बुक करना है।'),
  defaultProgram: bi('a class', 'एक कक्षा'),
  when: bi('Preferred time: ', 'पसंदीदा समय: '),
  note: bi('Note: ', 'संदेश: '),
  confirm: bi('Please confirm availability.', 'कृपया उपलब्धता की पुष्टि करें।'),
  chat: bi(
    'I’m interested in {program}. Can we chat about it?',
    'मुझे {program} में रुचि है। क्या हम इस पर बात कर सकते हैं?',
  ),
  faq: bi('I have a question', 'मेरा एक प्रश्न है'),
  ask: bi(
    'Can I ask you a question about your classes?',
    'क्या मैं आपकी कक्षाओं के बारे में एक प्रश्न पूछ सकती/सकता हूँ?',
  ),
}
