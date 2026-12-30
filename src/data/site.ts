// Everything that changes from one trade business to the next lives here.
// Trade-specific content (services, gallery, reviews, FAQs, wording) is in plumbing.ts and hvac.ts.

export const site = {
  name: 'Redcrest Plumbing & Air',
  short: 'Redcrest',
  line: 'Plumbing & Air',
  city: 'Lincoln',
  region: 'NE',
  founded: 2009,
  hvacSince: 2014,
  phone: '(402) XXX-XXXX',
  // Lets tap-to-call open the dialer in demos. 555-0100 to 555-0199 is reserved for fiction, so it reaches no one.
  phoneHref: 'tel:+14025550142',
  email: 'office@redcrest.example',
  street: '100 Sample Street',
  zip: '68508',
  officeHours: 'Monday to Friday, 7:30 to 5:30',
  rating: 4.9,
  reviewCount: 212,
};

export const nav = [
  { href: '/emergency/', label: 'Emergency' },
  { href: '/services/', label: 'Services' },
  { href: '/gallery/', label: 'Our work' },
  { href: '/reviews/', label: 'Reviews' },
  { href: '/about/', label: 'About' },
  { href: '/contact/', label: 'Contact' },
];
export const subnav = [
  { href: '/commercial/', label: 'Commercial' },
  { href: '/areas/', label: 'Towns we serve' },
  { href: '/financing/', label: 'Financing' },
  { href: '/faq/', label: 'Questions' },
];

// Shown on the rating plate. All numbers are placeholders for a fictional company.
export const licenses = [
  { label: 'Lincoln master plumber', value: 'Sample 00000' },
  { label: 'Lincoln mechanical', value: 'Sample 00000' },
  { label: 'Nebraska contractor', value: 'Sample 00000' },
  { label: 'Refrigerant, all techs', value: 'EPA 608' },
];
export const warranties = [
  { label: 'Our labor on installs', value: '2 years' },
  { label: 'Our labor on repairs', value: '1 year' },
  { label: 'Drains we clear', value: '60 days' },
  { label: 'Parts and equipment', value: 'Maker’s warranty' },
];

// Example terms only. A live site would show its lender's real offer here.
export const finance = { apr: 9.99, amounts: [2500, 7500, 15000], terms: [24, 60, 84] };

// Star counts across both trades; they add up to site.reviewCount and average site.rating.
export const breakdown = [
  { stars: 5, count: 196 },
  { stars: 4, count: 11 },
  { stars: 3, count: 3 },
  { stars: 2, count: 1 },
  { stars: 1, count: 1 },
];
