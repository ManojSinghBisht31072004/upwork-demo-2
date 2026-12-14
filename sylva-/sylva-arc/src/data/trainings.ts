import { TrainingProgram } from '@/types/archery';

export const TRAINING_PROGRAMS: TrainingProgram[] = [
  {
    id: 'woodland-intro',
    title: {
      uk: 'Перша стріла в лісі',
      en: 'First Arrow in the Woods',
    },
    subtitle: {
      uk: 'Вступне заняття для початківців',
      en: 'Introductory Session for Beginners',
    },
    description: {
      uk: 'Знайомство з дерев’яним традиційним луком, безпечною поставою, диханням та першими інстинктивними пострілами по солом’яних мішенях серед лісу.',
      en: 'An unhurried introduction to traditional wooden bows, natural stance, breathwork, and your first instinctive shots at woven straw targets under the forest canopy.',
    },
    schedule: {
      uk: 'Орієнтовно: вихідні дні (розклад уточнюється)',
      en: 'Tentative: Weekends (schedule to be confirmed)',
    },
    duration: {
      uk: 'Орієнтовно 90 хв',
      en: 'Approx. 90 min',
    },
    price: {
      uk: 'Вартість уточнюється (шаблон)',
      en: 'Pricing TBD (placeholder)',
    },
    equipmentIncluded: {
      uk: 'Лук, стріли та захисна рукавиця надаються',
      en: 'Wooden bow, arrows & leather glove provided',
    },
    featured: true,
  },
  {
    id: 'instinctive-practice',
    title: {
      uk: 'Коло інстинктивної стрільби',
      en: 'Instinctive Woodland Practice',
    },
    subtitle: {
      uk: 'Регулярні групові тренування',
      en: 'Regular Group Training',
    },
    description: {
      uk: 'Поглиблення техніки без прицілів, робота на змінних дистанціях серед дерев і схилів, розвиток стабільності випуску та внутрішньої тиші.',
      en: 'Refining barebow instinctive release without modern sights, reading natural forest terrain across varied distances, and cultivating calm consistency.',
    },
    schedule: {
      uk: 'Орієнтовно: 2 рази на тиждень (уточнюється)',
      en: 'Tentative: Twice weekly (to be confirmed)',
    },
    duration: {
      uk: 'Орієнтовно 120 хв',
      en: 'Approx. 120 min',
    },
    price: {
      uk: 'Абонемент уточнюється (шаблон)',
      en: 'Membership TBD (placeholder)',
    },
    equipmentIncluded: {
      uk: 'Клубний реманент або власний лук',
      en: 'Club gear available or bring your own bow',
    },
  },
  {
    id: 'private-mentorship',
    title: {
      uk: 'Індивідуальне наставництво',
      en: 'Private Mentorship',
    },
    subtitle: {
      uk: 'Персональна робота з майстром',
      en: 'One-on-One Woodland Coaching',
    },
    description: {
      uk: 'Зосереджене заняття віч-на-віч: корекція прикладки, підбір сили натягу та дерев’яних стріл, або спокійне знайомство у власному ритмі.',
      en: 'Dedicated one-on-one session tailored to your draw length, anchor refinement, wooden arrow matching, and unhurried personal pacing.',
    },
    schedule: {
      uk: 'За попередньою домовленістю',
      en: 'By prior arrangement',
    },
    duration: {
      uk: 'Орієнтовно 60–90 хв',
      en: 'Approx. 60–90 min',
    },
    price: {
      uk: 'Вартість уточнюється (шаблон)',
      en: 'Pricing TBD (placeholder)',
    },
    equipmentIncluded: {
      uk: 'Повний підбір спорядження на сесію',
      en: 'Tailored traditional equipment set included',
    },
  },
  {
    id: 'forest-gathering',
    title: {
      uk: 'Лісовий вихід і польова стежка',
      en: 'Forest Trail & Club Gathering',
    },
    subtitle: {
      uk: 'Спільні події вихідного дня',
      en: 'Outdoor Community Events',
    },
    description: {
      uk: 'Сезонні прогулянки маршрутом із лісовими мішенями, знайомство з ремеслом оперення стріл, вогнище, чай із трав і спілкування біля лісової галявини.',
      en: 'Seasonal woodland walks along field target trails, feather-fletching demonstrations, warm herbal tea, and unhurried fellowship around the glade.',
    },
    schedule: {
      uk: 'Сезонні анонси в Telegram (шаблон)',
      en: 'Seasonal announcements via Telegram (placeholder)',
    },
    duration: {
      uk: 'Пів дня на природі',
      en: 'Half-day woodland gathering',
    },
    price: {
      uk: 'Умови участі уточнюються',
      en: 'Participation terms TBD',
    },
    equipmentIncluded: {
      uk: 'Відкрито для гостей та учасників клубу',
      en: 'Open to club members and welcomed guests',
    },
  },
];
