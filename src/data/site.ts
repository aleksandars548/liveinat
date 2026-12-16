export interface NavLink {
  label: string;
  href: string;
}

export interface NavGroup {
  label: string;
  items: NavLink[];
}

export const SITE = {
  name: 'LiveInAustria',
  alternateName: 'Live in Austria',
  tagline: 'Independent Austrian Relocation Guide',
  url: 'https://liveinaustria.com',
  ogImage: 'https://liveinaustria.com/assets/img/live-in-austria-og.jpg',
  themeColor: '#B81D24',
  ga4Id: 'G-CCPTVZJSXR',
  adsenseClient: 'ca-pub-3315778921859949',
  gscVerification: 'Dl3tQFBiXrqVylnR7GN4rndZBT_5wpr-WqEf46DelD0',
  impactVerification: '065af9b7-f2bb-4dd7-a559-4023d0f2d034',
  verifiedDate: '16 December 2026',
  verifiedMonth: 'Dec 2026',
  author: {
    name: 'Austria Relocation Desk',
    initials: 'ARD',
    policyUrl: '/editorial-policy.html'
  }
} as const;

export const CITY_IMAGES = {
  heroVienna: { src: '/images/hero-vienna.webp', width: 1024, height: 682, alt: 'Vienna State Opera and classic Ringstraße architecture in daylight' },
  vienna: { src: '/images/city-vienna.webp', width: 1024, height: 752, alt: 'Belvedere Palace and gardens in Vienna, Austria' },
  graz: { src: '/images/city-graz.webp', width: 682, height: 1024, alt: 'Graz Uhrturm clock tower overlooking historic rooftops in Styria' },
  salzburg: { src: '/images/city-salzburg.webp', width: 1024, height: 682, alt: 'Hohensalzburg Fortress overlooking Salzburg Old Town and the Salzach river' },
  innsbruck: { src: '/images/city-innsbruck.webp', width: 1024, height: 682, alt: 'Colorful historic facades along the Inn River with alpine peaks in Innsbruck' },
  linz: { src: '/images/city-linz.webp', width: 768, height: 1024, alt: 'Modern suspension bridge over the Danube river at dawn in Linz, Austria' }
} as const;

export const NAV_GROUPS: NavGroup[] = [
  {
    label: 'Visas & Admin',
    items: [
      { label: 'Register your address (Meldezettel)', href: '/articles/meldezettel-austria.html' },
      { label: 'Meldezettel form helper', href: '/meldezettel-form-helper.html' },
      { label: 'German letter generator', href: '/austria-letter-generator.html' },
      { label: 'Anmeldebescheinigung (EU)', href: '/articles/anmeldebescheinigung-austria.html' },
      { label: 'Red-White-Red Card & points', href: '/articles/red-white-red-card-austria.html' },
      { label: 'ID Austria setup', href: '/articles/id-austria-guide.html' },
      { label: 'Residence permits & visas', href: '/articles/residence-permits-austria.html' },
      { label: 'Permanent residence & citizenship', href: '/articles/permanent-residence-citizenship-austria.html' },
      { label: "Driver's license exchange", href: '/articles/drivers-license-exchange-austria.html' }
    ]
  },
  {
    label: 'Housing & Cities',
    items: [
      { label: 'Living in Austria hub', href: '/living-in-austria.html' },
      { label: 'Renting & housing rights', href: '/articles/renting-in-austria.html' },
      { label: 'Short-term arrival apartments', href: '/comparisons/short-term-apartments-austria.html' },
      { label: 'Household insurance (Haushaltsversicherung)', href: '/comparisons/household-insurance-austria.html' },
      { label: 'Finding an apartment in Vienna', href: '/articles/apartment-vienna.html' },
      { label: 'Vienna city guide', href: '/cities/vienna.html' },
      { label: 'All 23 Vienna districts (1010–1230)', href: '/cities/vienna-districts.html' },
      { label: 'Graz city guide', href: '/cities/graz.html' },
      { label: 'Salzburg city guide', href: '/cities/salzburg.html' },
      { label: 'Innsbruck city guide', href: '/cities/innsbruck.html' },
      { label: 'Linz city guide', href: '/cities/linz.html' },
      { label: 'Cost of living & ORF-Beitrag', href: '/articles/cost-of-living-austria.html' }
    ]
  },
  {
    label: 'Work & Money',
    items: [
      { label: 'Austria salary calculator (2026/27)', href: '/articles/salary-calculator-austria.html' },
      { label: 'Net salary tables (€28k–€120k)', href: '/salaries.html' },
      { label: 'Finding a job in Austria', href: '/articles/jobs-in-austria-foreigners.html' },
      { label: 'English-speaking jobs in Vienna', href: '/articles/english-speaking-jobs-vienna.html' },
      { label: 'Taxes & FinanzOnline', href: '/articles/taxes-austria-newcomers.html' },
      { label: 'Freelancing & SVS (EPU)', href: '/articles/freelancing-self-employment-austria.html' },
      { label: 'Health insurance & e-card', href: '/articles/health-insurance-austria.html' },
      { label: 'Private & visa health insurance', href: '/comparisons/private-health-insurance-austria.html' },
      { label: 'Compare bank accounts', href: '/comparisons/bank-accounts-austria.html' },
      { label: 'Compare SIM & home internet', href: '/comparisons/sim-cards-austria.html' },
      { label: 'Compare electricity (E-Control)', href: '/comparisons/electricity-austria.html' }
    ]
  }
];

export const ORIGIN_CORRIDORS: NavLink[] = [
  { label: 'USA', href: '/articles/moving-to-austria-from-usa.html' },
  { label: 'UK', href: '/articles/moving-to-austria-from-uk.html' },
  { label: 'Germany', href: '/articles/moving-to-austria-from-germany.html' },
  { label: 'India', href: '/articles/moving-to-austria-from-india.html' },
  { label: 'Canada', href: '/articles/moving-to-austria-from-canada.html' },
  { label: 'Australia', href: '/articles/moving-to-austria-from-australia.html' },
  { label: 'Switzerland', href: '/articles/moving-to-austria-from-switzerland.html' },
  { label: 'Italy', href: '/articles/moving-to-austria-from-italy.html' },
  { label: 'Croatia', href: '/articles/moving-to-austria-from-croatia.html' },
  { label: 'South Africa', href: '/articles/moving-to-austria-from-south-africa.html' },
  { label: 'Serbia', href: '/articles/moving-to-austria-from-serbia.html' },
  { label: 'Philippines', href: '/articles/moving-to-austria-from-philippines.html' }
];
