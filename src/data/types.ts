// Shapes shared by plumbing.ts and hvac.ts.
export type Service = {
  id: string;
  name: string;
  /** 'hot' = urgent, leads with a phone call. 'cold' = planned, leads with a quote. */
  line: 'hot' | 'cold';
  short: string;
  body: string;
  includes: string[];
  scene: string;
};
/** `scene` is an illustration in components/Scene.astro. Set `photo` to use a real image instead. */
export type Job = { scene: string; photo?: string; title: string; place: string; cat: string; note: string; service: string };
export type Review = { name: string; when: string; stars: number; topic: string; text: string; reply?: string };
export type Trade = {
  key: 'plumbing' | 'hvac';
  label: string;
  /** URL prefix. Plumbing is the default and sits at the root. */
  path: '' | '/hvac';
  noun: string;
  hero: { title: string; text: string };
  hotTitle: string;
  coldTitle: string;
  servicesIntro: string;
  galleryIntro: string;
  services: Service[];
  jobCats: string[];
  jobs: Job[];
  topics: string[];
  reviews: Review[];
  /** One extra quote-form question that only makes sense for this trade. */
  question: { name: string; label: string; options: string[] };
  placeholder: string;
};
