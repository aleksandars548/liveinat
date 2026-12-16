export interface PlanStep {
  tag: string;
  title: string;
  desc: string;
  href: string;
  cta: string;
}

export const PLAN_ROUTER_CITIES = [
  { value: 'vienna', label: 'Vienna (Wien)', office: 'MA 62 / MA 35', url: '/cities/vienna.html' },
  { value: 'graz', label: 'Graz (Styria)', office: 'Magistrat Graz', url: '/cities/graz.html' },
  { value: 'salzburg', label: 'Salzburg', office: 'Magistrat Salzburg', url: '/cities/salzburg.html' },
  { value: 'innsbruck', label: 'Innsbruck (Tyrol)', office: 'Magistrat Innsbruck', url: '/cities/innsbruck.html' },
  { value: 'linz', label: 'Linz (Upper Austria)', office: 'Magistrat Linz', url: '/cities/linz.html' }
] as const;

export const DEFAULT_PLAN_STEPS: PlanStep[] = [
  {
    tag: 'Step 1 · Months 1–4',
    title: 'Anmeldebescheinigung (EU)',
    desc: 'Apply within 4 months of arrival at MA 62 / MA 35 with passport, Meldezettel, and proof of work, study, or funds.',
    href: '/articles/anmeldebescheinigung-austria.html',
    cta: 'Read EU certificate guide'
  },
  {
    tag: 'Step 2 · Days 1–3 (€0)',
    title: 'Meldezettel Registration',
    desc: 'Mandatory for every resident within 3 days of moving in. Requires landlord signature and passport at MA 62 / MA 35.',
    href: '/articles/meldezettel-austria.html',
    cta: 'See Meldezettel checklist'
  },
  {
    tag: 'Step 3 · Week 1',
    title: 'Salary, ÖGK & Bank Account',
    desc: 'Verify your 14-salary net offer, confirm employer ÖGK registration, and open an Austrian AT-IBAN account.',
    href: '/comparisons/bank-accounts-austria.html',
    cta: 'Compare Austrian banks'
  },
  {
    tag: 'Step 4 · Local setup',
    title: 'Vienna Local City Guide',
    desc: 'Districts, typical rents, local transport passes, registration offices, and newcomer essentials in Vienna.',
    href: '/cities/vienna.html',
    cta: 'Explore Vienna guide'
  }
];
