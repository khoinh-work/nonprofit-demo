import food from '../assets/photos/food-support.jpg';
import tutoring from '../assets/photos/tutoring.jpg';
import senior from '../assets/photos/senior-care.jpg';
import jobs from '../assets/photos/job-skills.jpg';
import garden from '../assets/photos/garden.jpg';
import clothing from '../assets/photos/clothing.jpg';

export const org = {
  name: 'Lantern Bridge Community Fund',
  short: 'Lantern Bridge',
  email: 'hello@lanternbridge.example',
  phone: '(555) 010-0142',
  address: ['214 Ferry Street, Suite 3', 'Eastbank, NK 00214'],
  hours: 'Monday to Friday, 9am – 5pm',
};

export const nav = [
  { href: '/about/', label: 'About' },
  { href: '/programs/', label: 'Programs' },
  { href: '/get-involved/', label: 'Get involved' },
  { href: '/contact/', label: 'Contact' },
];

export const stats = [
  { value: 1200, label: 'families supported last year' },
  { value: 85, label: 'volunteers carrying a light' },
  { value: 14, label: 'programs across the east side' },
];

// All figures are illustrative: the organization is fictional.
export const programs = [
  {
    slug: 'food-support',
    name: 'Food Support',
    summary: 'Weekly grocery boxes and a walk-in pantry stocked with fresh produce from local growers. No forms, no questions at the door.',
    figure: '640 households fed each month',
    when: 'Pantry open Tuesday, Thursday and Saturday',
    photo: food,
    alt: 'Two volunteers packing cardboard boxes with vegetables, milk and canned food',
    position: 'center 8%',
  },
  {
    slug: 'tutoring',
    name: 'After-School Tutoring',
    summary: 'Homework help and reading circles, four afternoons a week, with a warm snack and a quiet table.',
    figure: '210 students this term',
    when: 'Monday to Thursday, 3:30 – 6pm',
    photo: tutoring,
    alt: 'An adult guiding a child’s hand as they write in a notebook',
    position: 'center',
  },
  {
    slug: 'senior-care',
    name: 'Senior Care Visits',
    summary: 'Friendly check-ins, rides to appointments, and small home repairs for older neighbors living alone.',
    figure: '130 seniors visited weekly',
    when: 'Visits scheduled around each neighbor',
    photo: senior,
    alt: 'A visitor sitting beside an older woman on a sofa at home',
    position: 'center 25%',
  },
  {
    slug: 'job-skills',
    name: 'Job Skills Workshops',
    summary: 'Résumé clinics, interview practice, and computer basics, taught in small groups by working professionals.',
    figure: '95 adults trained this year',
    when: 'Six-week courses, evenings and Saturdays',
    photo: jobs,
    alt: 'An instructor helping adults working on laptops in a classroom',
    position: 'center 30%',
  },
  {
    slug: 'community-garden',
    name: 'Community Garden',
    summary: 'Forty raised beds behind the old ferry depot. Neighbors grow food together, and a third of the harvest stocks the pantry.',
    figure: '70 growers, 2,400 lb harvested',
    when: 'Open dawn to dusk, March to November',
    photo: garden,
    alt: 'Gloved hands planting lettuce seedlings in dark soil',
    position: 'center 60%',
  },
  {
    slug: 'clothing-closet',
    name: 'Winter Clothing Closet',
    summary: 'Coats, boots, and blankets, cleaned and sorted by volunteers and free to anyone who walks in.',
    figure: '380 coats given last winter',
    when: 'October to March, Saturdays 10am – 2pm',
    photo: clothing,
    alt: 'Two volunteers sorting donated clothes into boxes in a bright room',
    position: 'center 25%',
  },
];

// Fictional people. Avatars are drawn from design tokens, not photographs.
export const team = [
  { name: 'Marisol Okafor', role: 'Executive Director', bio: 'Grew up four blocks from the pantry she now runs.', skin: 'clay', hair: 'night', shirt: 'primary', style: 'bun' },
  { name: 'Tobias Renner', role: 'Programs Lead', bio: 'Former shop teacher; builds the garden beds himself.', skin: 'peach', hair: 'wood', shirt: 'leaf', style: 'short' },
  { name: 'Anh Delacroix', role: 'Volunteer Coordinator', bio: 'Knows all 85 volunteers by name, and most of their dogs.', skin: 'peach', hair: 'ink', shirt: 'ember', style: 'bob' },
  { name: 'Samuel Adeyemi', role: 'Community Partnerships', bio: 'Connects the fund with schools, clinics, and local shops.', skin: 'wood', hair: 'night', shirt: 'steel', style: 'flat' },
];

export const gifts = [
  { amount: 25, provides: 'a week of after-school snacks for 10 students' },
  { amount: 50, provides: 'a full grocery box for two families' },
  { amount: 100, provides: 'a month of rides to appointments for three seniors' },
];
