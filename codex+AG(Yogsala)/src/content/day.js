// DEMO DATA — replace with real details
import { bi, scenes } from './site.js'

const details = [
  [
    'Dawn',
    'भोर',
    'Start small.',
    'छोटी शुरुआत।',
    'Gentle movement can ease morning stiffness.',
    'सहज गति सुबह की जकड़न कम कर सकती है।',
  ],
  [
    'Focus',
    'एकाग्रता',
    'Uncurl a little.',
    'ज़रा खुलकर बैठें।',
    'A slow twist gives tired shoulders a break.',
    'धीमा मोड़ थके कंधों को विराम देता है।',
  ],
  [
    'Lull',
    'सुस्ती',
    'One slow breath.',
    'एक सहज साँस।',
    'An easy breath gives your attention a place to rest.',
    'सहज साँस ध्यान को एक जगह टिकने देती है।',
  ],
  [
    'Unwind',
    'विश्राम',
    'Leave the day here.',
    'दिन को यहीं छोड़ें।',
    'A supported fold invites your back to soften.',
    'सहारे के साथ झुकने से पीठ को आराम मिल सकता है।',
  ],
  [
    'Stillness',
    'शांति',
    'Let the floor hold you.',
    'धरती का सहारा लें।',
    'A guided body scan can help you settle for sleep.',
    'शरीर पर धीरे-धीरे ध्यान ले जाना नींद की तैयारी में सहायक है।',
  ],
]
export const moments = scenes.map((scene, i) => {
  const [m, h, n, nh, b, bh] = details[i]
  return {
    ...scene,
    mood: bi(m, h),
    note: bi(n, nh),
    benefit: bi(b, bh),
    message: bi(
      `My ${scene.time.en} moment on your website felt familiar. Could I try ${scene.practice.en} with you?`,
      `आपकी वेबसाइट पर ${scene.time.hi} वाला अनुभव अपना सा लगा। क्या मैं आपके साथ ${scene.practice.hi} का अभ्यास कर सकती/सकता हूँ?`,
    ),
  }
})
export const dayText = {
  helps: bi('What helps:', 'सहायक अभ्यास:'),
  try: bi('Try this with me', 'मेरे साथ आज़माएँ'),
  moments: bi('moments', 'पल'),
  prev: bi('Previous moment', 'पिछला पल'),
  next: bi('Next moment', 'अगला पल'),
  explore: bi('Explore the practice', 'अभ्यास का अनुभव लें'),
  story: bi('Daily yoga timeline', 'दिनभर के योग की समयरेखा'),
  chooseMoment: bi('Timeline moments', 'समयरेखा के पल'),
}
