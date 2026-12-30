// Everything that changes from one trade business to the next lives here.
// Trade-specific content (services, gallery, reviews, hero copy) is in plumbing.ts and hvac.ts.

export const site = {
  name: 'Redcrest Plumbing & Air',
  short: 'Redcrest',
  line: 'Plumbing & Air',
  city: 'Lincoln',
  region: 'NE',
  founded: 2009,
  phone: '(402) 555-0142',
  phoneHref: 'tel:+14025550142',
  email: 'hello@redcrest.example',
  street: '100 Sample Street',
  zip: '68508',
  license: 'Sample license no. 00000',
  officeHours: 'Monday to Friday, 7:30 am to 5:30 pm',
  rating: 4.9,
  reviewCount: 212,
};

export const nav = [
  { href: '/services/', label: 'Services' },
  { href: '/gallery/', label: 'Gallery' },
  { href: '/reviews/', label: 'Reviews' },
  { href: '/about/', label: 'About' },
  { href: '/contact/', label: 'Contact' },
];

export const towns = ['Lincoln', 'Waverly', 'Hickman', 'Seward', 'Eagle', 'Bennet', 'Roca', 'Malcolm', 'Denton', 'Firth'];

// Star counts across both trades; they add up to site.reviewCount and average site.rating.
export const breakdown = [
  { stars: 5, count: 196 },
  { stars: 4, count: 11 },
  { stars: 3, count: 3 },
  { stars: 2, count: 1 },
  { stars: 1, count: 1 },
];
