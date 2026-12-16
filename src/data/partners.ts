export interface PartnerConfig {
  key: string;
  name: string;
  category: 'banking' | 'telecom' | 'insurance' | 'housing' | 'german' | 'utilities' | 'tax';
  badge?: string;
  summary: string;
  ctaLabel: string;
  officialUrl: string;
  affiliateUrl: string;
}

/**
 * Centralized affiliate & partner registry.
 * Paste an approved tracking URL into `affiliateUrl` to automatically enable
 * `rel="sponsored nofollow noopener"` and GA4 `outbound_partner_click` tracking.
 */
export const PARTNERS: Record<string, PartnerConfig> = {
  wise: {
    key: 'wise',
    name: 'Wise Multi-Currency Account',
    category: 'banking',
    badge: 'Best for FX Transfers',
    summary: 'Mid-market exchange rates and multi-currency EUR/USD/GBP/CHF balances before you open a local Austrian AT-IBAN.',
    ctaLabel: 'Visit Wise',
    officialUrl: 'https://wise.com/',
    affiliateUrl: ''
  },
  n26: {
    key: 'n26',
    name: 'N26 Standard',
    category: 'banking',
    badge: 'Best Before Arrival',
    summary: '€0/month digital account with 100% English app and DE-IBAN—open online before your Meldezettel arrives.',
    ctaLabel: 'Visit N26',
    officialUrl: 'https://n26.com/en-at/plans',
    affiliateUrl: ''
  },
  safetywing: {
    key: 'safetywing',
    name: 'SafetyWing Nomad Insurance',
    category: 'insurance',
    badge: 'Arrival Bridge Cover',
    summary: 'Flexible month-to-month medical travel cover for arrival transition periods before Austrian ÖGK/SVS activates.',
    ctaLabel: 'Check SafetyWing',
    officialUrl: 'https://safetywing.com/',
    affiliateUrl: ''
  },
  cigna: {
    key: 'cigna',
    name: 'Cigna Global Health',
    category: 'insurance',
    badge: 'Comprehensive Expat',
    summary: 'International private health insurance suited for non-EU visa filings and self-sufficient residence tracks.',
    ctaLabel: 'Compare Cigna Global',
    officialUrl: 'https://www.cignaglobal.com/',
    affiliateUrl: ''
  },
  feather_insurance: {
    key: 'feather_insurance',
    name: 'Feather Expat Insurance',
    category: 'insurance',
    badge: 'English Support',
    summary: 'Digital expat health, liability, and household insurance with straightforward English onboarding.',
    ctaLabel: 'Visit Feather',
    officialUrl: 'https://feather-insurance.com/',
    affiliateUrl: ''
  },
  spotahome: {
    key: 'spotahome',
    name: 'Spotahome Vienna',
    category: 'housing',
    badge: 'Verified Mid-Term Flats',
    summary: 'Book furnished mid-term apartments online before landing; always confirm Meldezettel support before booking.',
    ctaLabel: 'Browse Spotahome',
    officialUrl: 'https://www.spotahome.com/vienna',
    affiliateUrl: ''
  },
  housinganywhere: {
    key: 'housinganywhere',
    name: 'HousingAnywhere Austria',
    category: 'housing',
    badge: 'Student & Expat Rooms',
    summary: 'Mid-term rooms and furnished studios across Vienna, Graz, and Salzburg with tenant booking protection.',
    ctaLabel: 'Browse HousingAnywhere',
    officialUrl: 'https://housinganywhere.com/s/Vienna--Austria',
    affiliateUrl: ''
  },
  preply_german: {
    key: 'preply_german',
    name: 'Preply 1-on-1 German Tutors',
    category: 'german',
    badge: 'Flexible Speaking',
    summary: 'Book private Austrian and German native tutors online for A1–C1 exam prep or workplace fluency.',
    ctaLabel: 'Find German Tutors',
    officialUrl: 'https://preply.com/en/online/german-tutors',
    affiliateUrl: ''
  },
  airalo: {
    key: 'airalo',
    name: 'Airalo Austria eSIM',
    category: 'telecom',
    badge: 'Instant Airport Data',
    summary: 'Land with immediate 4G/5G mobile data before picking up a local HoT or spusu prepaid Austrian SIM.',
    ctaLabel: 'View Austria eSIM',
    officialUrl: 'https://www.airalo.com/austria-esim',
    affiliateUrl: ''
  }
};

export function resolvePartnerHref(p: PartnerConfig): { href: string; rel: string; isAffiliate: boolean } {
  const isAffiliate = Boolean(p.affiliateUrl);
  return {
    href: isAffiliate ? p.affiliateUrl : p.officialUrl,
    rel: isAffiliate ? 'sponsored nofollow noopener' : 'nofollow noopener',
    isAffiliate
  };
}
