// DEMO DATA — replace with real details
import { bi } from './site'
const captions = [
  ['Morning stretch', 'सुबह का खिंचाव'],
  ['A quiet seat', 'शांत बैठक'],
  ['Sun salutations', 'सूर्य नमस्कार'],
  ['Breathing space', 'साँसों का विराम'],
  ['A steady balance', 'स्थिर संतुलन'],
  ['Time to unwind', 'विश्राम का पल'],
  ['A gentle twist', 'सहज मोड़'],
  ['Evening practice', 'शाम का अभ्यास'],
]
export const gallery = [
  {
    src: '/images/practice-1.svg',
    caption: bi(...captions[0]),
    alt: bi(
      'Seated side stretch in morning light',
      'सुबह के प्रकाश में बैठकर पार्श्व खिंचाव',
    ),
  },
  {
    src: '/images/practice-2.svg',
    caption: bi(...captions[1]),
    alt: bi(
      'A seated figure resting hands on knees',
      'घुटनों पर हाथ रखकर बैठा साधक',
    ),
  },
  {
    src: '/images/practice-3.svg',
    caption: bi(...captions[2]),
    alt: bi(
      'A yoga practitioner reaching both arms overhead',
      'दोनों हाथ ऊपर उठाए योग साधक',
    ),
  },
  {
    src: '/images/practice-4.svg',
    caption: bi(...captions[3]),
    alt: bi(
      'A seated breathing practice in an open landscape',
      'खुले स्थान में बैठकर श्वास का अभ्यास',
    ),
  },
  {
    src: '/images/practice-5.svg',
    caption: bi(...captions[4]),
    alt: bi('One-legged standing balance', 'एक पैर पर खड़ा संतुलन'),
  },
  {
    src: '/images/practice-6.svg',
    caption: bi(...captions[5]),
    alt: bi('A relaxed stretch with arms open', 'हाथ फैलाकर सहज खिंचाव'),
  },
  {
    src: '/images/practice-7.svg',
    caption: bi(...captions[6]),
    alt: bi(
      'A seated twist against a warm landscape',
      'धूप भरे दृश्य में बैठकर शरीर को मोड़ना',
    ),
  },
  {
    src: '/images/practice-8.svg',
    caption: bi(...captions[7]),
    alt: bi('An evening seated stretch at sunset', 'सूर्यास्त के समय बैठकर खिंचाव'),
  },
]
