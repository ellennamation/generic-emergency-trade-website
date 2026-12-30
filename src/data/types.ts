// Shapes shared by plumbing.ts and hvac.ts. `photo` is a file name in src/assets/photos.
export type Service = {
  id: string;
  name: string;
  /** 'hot' = urgent, leads with a phone call. 'cold' = planned, leads with a quote. */
  line: 'hot' | 'cold';
  short: string;
  body: string;
  includes: string[];
  photo: string;
};
export type Job = { id: string; photo: string; title: string; place: string; cat: string; note: string; service: string };
export type Review = { name: string; when: string; stars: number; topic: string; text: string; reply?: string };
export type Emergency = { id: string; title: string; steps: { do: string; why: string }[]; dont: string };
export type QA = { q: string; a: string };
export type Trade = {
  key: 'plumbing' | 'hvac';
  label: string;
  /** URL prefix. Plumbing is the default and sits at the root. */
  path: '' | '/hvac';
  hero: { title: string; text: string };
  seo: string;
  servicesTitle: string;
  servicesIntro: string;
  galleryIntro: string;
  services: Service[];
  jobCats: string[];
  jobs: Job[];
  topics: string[];
  reviews: Review[];
  emergencyIntro: string;
  emergencies: Emergency[];
  faqs: QA[];
  commercial: { intro: string; photo: string; second: string; work: { name: string; text: string }[] };
  /** One extra quote-form question that only makes sense for this trade. */
  question: { name: string; label: string; options: string[] };
  placeholder: string;
};
