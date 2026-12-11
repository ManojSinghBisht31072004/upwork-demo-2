import type { Testimonial } from '@/types';

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'sarah-m',
    quote:
      "Absolutely delicious! The jerk chicken was incredible. Can't wait for the next pop-up!",
    author: 'Sarah M.',
    context: 'Sample Guest Review · Riverside Pop-Up',
    rating: 5,
    avatar: '/images/customer-sarah.jpg',
    isDemo: true,
  },
  {
    id: 'marcus-t',
    quote:
      'Crispiest buttermilk fried chicken paired with coconut rice and peas—an unmatched combo in the city.',
    author: 'Marcus T.',
    context: 'Sample Guest Review · Brooklyn Courtyard',
    rating: 5,
    avatar: '/images/customer-sarah.jpg',
    isDemo: true,
  },
  {
    id: 'elena-r',
    quote:
      'Ordered online for pickup at the night market and skipped the whole line. The baked mac and sorrel tea were unforgettable.',
    author: 'Elena R.',
    context: 'Sample Guest Review · Online Pre-Order',
    rating: 5,
    avatar: '/images/customer-sarah.jpg',
    isDemo: true,
  },
];
