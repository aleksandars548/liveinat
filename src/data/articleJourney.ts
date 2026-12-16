export interface JourneyStep {
  slug: string;
  label: string;
}

export const CORE_JOURNEY: JourneyStep[] = [
  { slug: 'moving-to-austria-checklist', label: 'Moving to Austria Checklist' },
  { slug: 'residence-permits-austria', label: 'Residence Permits & Visas' },
  { slug: 'red-white-red-card-austria', label: 'Red-White-Red Card Points' },
  { slug: 'first-week-in-austria', label: 'First Week in Austria' },
  { slug: 'meldezettel-austria', label: 'Meldezettel Registration (3-Day Rule)' },
  { slug: 'anmeldebescheinigung-austria', label: 'Anmeldebescheinigung (EU 4-Month Rule)' },
  { slug: 'id-austria-guide', label: 'ID Austria Digital Identity Setup' },
  { slug: 'renting-in-austria', label: 'Renting & Housing Contracts' },
  { slug: 'apartment-vienna', label: 'Finding an Apartment in Vienna' },
  { slug: 'health-insurance-austria', label: 'Health Insurance (ÖGK & SVS)' },
  { slug: 'e-card-austria', label: 'Austrian e-card & Photo Rules' },
  { slug: 'bank-account-austria-foreigners', label: 'Opening an Austrian Bank Account' },
  { slug: 'sim-card-internet-austria', label: 'SIM Cards & Home Internet' },
  { slug: 'jobs-in-austria-foreigners', label: 'Finding a Job in Austria' },
  { slug: 'taxes-austria-newcomers', label: 'Austrian Taxes for Newcomers' },
  { slug: 'finanzonline-austria', label: 'FinanzOnline Setup & Tax Refunds' },
  { slug: 'orf-beitrag-austria', label: 'ORF-Beitrag Household Fee' },
  { slug: 'klimaticket-public-transport-austria', label: 'KlimaTicket & Public Transport' },
  { slug: 'german-courses-austria', label: 'German Courses & ÖIF Funding' },
  { slug: 'permanent-residence-citizenship-austria', label: 'Permanent Residence & Citizenship' }
];

export function getJourneyNeighbors(slug: string): { prev: JourneyStep | null; next: JourneyStep | null } {
  const idx = CORE_JOURNEY.findIndex((item) => item.slug === slug);
  if (idx === -1) {
    return {
      prev: { slug: 'meldezettel-austria', label: 'Meldezettel Registration' },
      next: { slug: 'health-insurance-austria', label: 'Health Insurance & e-card' }
    };
  }
  return {
    prev: idx > 0 ? CORE_JOURNEY[idx - 1] : null,
    next: idx < CORE_JOURNEY.length - 1 ? CORE_JOURNEY[idx + 1] : null
  };
}

export function getContextualPartnerKey(slug: string): string {
  if (/bank|salary|tax|finanz|cost-of-living|pension|freelanc|moving-to-austria-from-/i.test(slug)) return 'wise';
  if (/visa|permit|red-white-red|ma35|student|citizenship/i.test(slug)) return 'safetywing_complete';
  if (/health|e-card|doctor|family/i.test(slug)) return 'safetywing';
  if (/rent|apartment|vienna-districts|housing|first-week/i.test(slug)) return 'housinganywhere';
  if (/german/i.test(slug)) return 'preply_german';
  if (/sim-card|apps|klimaticket/i.test(slug)) return 'airalo';
  return 'n26';
}
