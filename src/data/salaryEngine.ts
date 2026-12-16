export interface SalaryCalcResult {
  year: '2026' | '2027';
  isMarginal: boolean;
  monthlyGross: number;
  annualGross: number;
  regularMonthlySv: number;
  regularMonthlyTax: number;
  regularMonthlyNet: number;
  szSingleNet: number;
  annualSv: number;
  annualTax: number;
  annualNet: number;
  effectiveDeductionPct: number;
  marginalBracketPct: number;
}

export interface SalaryBracketProfile {
  annualGross: number;
  slug: string;
  tierLabel: string;
  typicalRoles: string;
  viennaLifestyleNote: string;
  regionalLifestyleNote: string;
}

export function calculateAustrianSalaryExact(
  monthlyGrossInput: number,
  year: '2026' | '2027' = '2026',
  state: 'standard' | 'vienna' = 'standard'
): SalaryCalcResult {
  const gross = Math.max(0, Number(monthlyGrossInput) || 0);
  const cfg = year === '2027'
    ? {
        year: '2027' as const,
        geringfuegig: 551.1,
        hbgMonthly: 7410,
        hbgSzAnnual: 14820,
        vab: 508,
        brackets: [
          [13846, 0.0],
          [22491, 0.2],
          [37285, 0.3],
          [71960, 0.4],
          [107236, 0.48],
          [1000000, 0.5],
          [Infinity, 0.55]
        ] as Array<[number, number]>,
        avRate: (g: number) => (g <= 2327 ? 0.01 : g <= 2539 ? 0.02 : 0.0295)
      }
    : {
        year: '2026' as const,
        geringfuegig: 551.1,
        hbgMonthly: 6930,
        hbgSzAnnual: 13860,
        vab: 496,
        brackets: [
          [13539, 0.0],
          [21992, 0.2],
          [36458, 0.3],
          [70365, 0.4],
          [104859, 0.48],
          [1000000, 0.5],
          [Infinity, 0.55]
        ] as Array<[number, number]>,
        avRate: (g: number) => (g <= 2225 ? 0.0 : g <= 2427 ? 0.01 : g <= 2630 ? 0.02 : 0.0295)
      };

  const isMarginal = gross <= cfg.geringfuegig;
  const wbfRate = state === 'vienna' ? 0.0075 : 0.005;
  const regularSvBase = Math.min(gross, cfg.hbgMonthly);
  const regularSvRate = isMarginal ? 0 : 0.0387 + 0.1025 + cfg.avRate(gross) + 0.005 + wbfRate;
  const regularMonthlySv = regularSvBase * regularSvRate;

  const annualTaxableRegular = Math.max(0, (gross - regularMonthlySv) * 12 - (isMarginal ? 0 : 132));
  let annualRegularTax = 0;
  let prevLimit = 0;
  let marginalBracketPct = 0;

  for (const [limit, rate] of cfg.brackets) {
    if (annualTaxableRegular > prevLimit) {
      const slice = Math.min(annualTaxableRegular, limit) - prevLimit;
      annualRegularTax += slice * rate;
      marginalBracketPct = Math.round(rate * 100);
      prevLimit = limit;
    }
  }
  annualRegularTax = Math.max(0, annualRegularTax - cfg.vab);
  const regularMonthlyTax = annualRegularTax / 12;
  const regularMonthlyNet = Math.max(0, gross - regularMonthlySv - regularMonthlyTax);

  const szAnnualGross = gross * 2;
  const szSvBase = Math.min(szAnnualGross, cfg.hbgSzAnnual);
  const szSvRate = isMarginal ? 0 : 0.0387 + 0.1025 + cfg.avRate(gross);
  const szAnnualSv = szSvBase * szSvRate;
  const szTaxable = Math.max(0, szAnnualGross - szAnnualSv);
  let szAnnualTax = 0;
  if (szTaxable > 2615) {
    const aboveFree = Math.max(0, szTaxable - 620);
    const at6 = Math.min(aboveFree, 24380);
    const at27 = Math.min(Math.max(0, aboveFree - 24380), 25000);
    const at3575 = Math.min(Math.max(0, aboveFree - 49380), 33333);
    const at50 = Math.max(0, aboveFree - 82713);
    szAnnualTax = at6 * 0.06 + at27 * 0.27 + at3575 * 0.3575 + at50 * 0.5;
  }
  const szAnnualNet = Math.max(0, szAnnualGross - szAnnualSv - szAnnualTax);
  const szSingleNet = szAnnualNet / 2;

  const annualGross = gross * 14;
  const annualSv = regularMonthlySv * 12 + szAnnualSv;
  const annualTax = annualRegularTax + szAnnualTax;
  const annualNet = regularMonthlyNet * 12 + szAnnualNet;
  const effectiveDeductionPct = annualGross > 0 ? ((annualGross - annualNet) / annualGross) * 100 : 0;

  return {
    year: cfg.year,
    isMarginal,
    monthlyGross: gross,
    annualGross,
    regularMonthlySv,
    regularMonthlyTax,
    regularMonthlyNet,
    szSingleNet,
    annualSv,
    annualTax,
    annualNet,
    effectiveDeductionPct,
    marginalBracketPct
  };
}

export function fmtEur(n: number): string {
  return '€' + Math.round(n).toLocaleString('en-US');
}

export const SALARY_BRACKETS: SalaryBracketProfile[] = [
  { annualGross: 28000, slug: '28000-euro-salary-austria', tierLabel: 'Entry-Level / Part-Time', typicalRoles: 'Retail, hospitality, entry-level admin, or 25–30h part-time roles under standard collective agreements (KV).', viennaLifestyleNote: 'Tight for a solo Vienna flat; most residents at this bracket share a WG (€520–€680/mo) or qualify for subsidized housing.', regionalLifestyleNote: 'Workable for a single person in Graz or Linz with a modest studio or shared flat and public transit pass.' },
  { annualGross: 30000, slug: '30000-euro-salary-austria', tierLabel: 'Entry-Level Full-Time', typicalRoles: 'Junior hospitality, customer support, office administration, or entry-level logistics.', viennaLifestyleNote: 'Covers shared living comfortably or a compact outer-district studio (€750–€900/mo), leaving modest savings mainly from your 13th/14th bonuses.', regionalLifestyleNote: 'Comfortable entry-level budget in Graz, Linz, or Klagenfurt where 1-bed rents stay below €850/mo.' },
  { annualGross: 32000, slug: '32000-euro-salary-austria', tierLabel: 'Early-Career Full-Time', typicalRoles: 'Junior operations, bilingual customer service, retail supervision, and junior lab technicians.', viennaLifestyleNote: 'Allows a solo outer-district 1-bedroom (~€850–€980 warm) while using June & November bonuses to cover annual travel and reserves.', regionalLifestyleNote: 'Solid solo living standard in Graz or Linz with room for a regional transit pass and regular dining out.' },
  { annualGross: 35000, slug: '35000-euro-salary-austria', tierLabel: 'Graduate / Junior Specialist', typicalRoles: 'Junior marketing, accounting assistants, tourism managers, and entry-level trade specialists.', viennaLifestyleNote: 'Practical solo living in Vienna districts 10, 11, 15, 20, 21, or 22; keep warm rent around €950/mo to stay under 45% of regular monthly net.', regionalLifestyleNote: 'Very comfortable solo lifestyle in Graz or Linz; moderate in pricier western cities like Innsbruck or Salzburg.' },
  { annualGross: 38000, slug: '38000-euro-salary-austria', tierLabel: 'Junior Professional', typicalRoles: 'Junior analysts, QA engineers, HR coordinators, and qualified skilled tradespeople.', viennaLifestyleNote: 'Supports an independent 1-bedroom apartment in Vienna with a steady €250–€400 monthly savings margin plus both holiday bonuses.', regionalLifestyleNote: 'Comfortable across Graz, Linz, and Salzburg suburbs, with room for car ownership if commuting outside city centers.' },
  { annualGross: 40000, slug: '40000-euro-salary-austria', tierLabel: 'Solid Mid-Junior', typicalRoles: 'Junior software developers, project coordinators, supply chain analysts, and university researchers (pre-doc).', viennaLifestyleNote: 'A key benchmark for newcomers: comfortably covers a €1,000–€1,150 Vienna 1-bedroom, Wiener Linien pass, groceries, and travel.', regionalLifestyleNote: 'Strong purchasing power in Styria and Upper Austria; comfortable solo budget even in Innsbruck or Salzburg.' },
  { annualGross: 42000, slug: '42000-euro-salary-austria', tierLabel: 'Lower-Mid Career', typicalRoles: 'Mid-junior IT support, corporate finance associates, UX juniors, and skilled manufacturing technicians.', viennaLifestyleNote: 'Leaves healthy monthly breathing room in well-connected Vienna districts (2nd, 3rd, 5th, 12th, 15th) plus ~€5,500 combined net bonuses.', regionalLifestyleNote: 'Comfortable solo or dual-income household base across all Austrian federal states.' },
  { annualGross: 45000, slug: '45000-euro-salary-austria', tierLabel: 'Austrian Full-Time Median Range', typicalRoles: 'Account managers, mid-level marketers, software developers (1–2 yrs), and nursing specialists.', viennaLifestyleNote: 'Close to Austria’s full-time median. Supports a modern 1-bedroom in Vienna, full lifestyle spending, and consistent monthly investing.', regionalLifestyleNote: 'Very comfortable across Austria; easily covers a 2-bedroom apartment in Graz or Linz.' },
  { annualGross: 48000, slug: '48000-euro-salary-austria', tierLabel: 'Established Specialist', typicalRoles: 'Mid-level software engineers, business analysts, B2B sales reps, and qualified electrical/mechanical engineers.', viennaLifestyleNote: 'Qualifies cleanly for the Red-White-Red Card Key Worker salary floor (check annual ASVG indexation) and affords inner-outer Vienna districts.', regionalLifestyleNote: 'High day-to-day comfort in Graz, Linz, Salzburg, or Innsbruck with strong annual savings.' },
  { annualGross: 50000, slug: '50000-euro-salary-austria', tierLabel: 'Mid-Level Professional', typicalRoles: 'Software engineers, financial controllers, product designers, and international operations leads.', viennaLifestyleNote: 'Popular expat benchmark: regular monthly net easily covers a €1,150–€1,300 Vienna flat, dining, hobbies, and €600+ monthly savings.', regionalLifestyleNote: 'Upper-comfortable solo income in all regional capitals; solid single-earner base for a couple in Graz or Linz.' },
  { annualGross: 52000, slug: '52000-euro-salary-austria', tierLabel: 'Mid-Level Tech & Finance', typicalRoles: 'Full-stack developers, data analysts, corporate tax associates, and pharma/biotech specialists.', viennaLifestyleNote: 'Comfortably supports central Vienna neighborhoods (2nd, 3rd, 4th, 6th, 7th, 9th) without stretching rent past 38% of regular net.', regionalLifestyleNote: 'Allows spacious 2-bedroom living plus alpine weekends and strong annual net bonus accumulation.' },
  { annualGross: 55000, slug: '55000-euro-salary-austria', tierLabel: 'Experienced Specialist', typicalRoles: 'Mid-senior developers, project managers, EU Blue Card candidates, and industrial engineers.', viennaLifestyleNote: 'Above typical EU Blue Card salary thresholds (confirm exact annual Statistik Austria floor). High quality of life in Vienna.', regionalLifestyleNote: 'Very strong income outside Vienna; easily supports a family when paired with a second part-time or full-time income.' },
  { annualGross: 58000, slug: '58000-euro-salary-austria', tierLabel: 'Senior-Track Specialist', typicalRoles: 'Senior business analysts, DevOps engineers, corporate legal counsel (junior-mid), and sales managers.', viennaLifestyleNote: 'Affords renovated Altbau apartments in popular districts (7th, 8th, 9th, 18th) while preserving strong monthly & bonus savings.', regionalLifestyleNote: 'Top-quartile regional earner in Styria, Upper Austria, Carinthia, and Tyrol.' },
  { annualGross: 60000, slug: '60000-euro-salary-austria', tierLabel: 'Senior Individual Contributor', typicalRoles: 'Senior software engineers, product managers, senior controllers, and international consulting associates.', viennaLifestyleNote: 'One of Vienna’s most searched expat offers: ~€3,100+ regular monthly net plus ~€3,600+ each in June and November.', regionalLifestyleNote: 'High-comfort lifestyle anywhere in Austria, including central Salzburg and Innsbruck.' },
  { annualGross: 65000, slug: '65000-euro-salary-austria', tierLabel: 'Senior Tech / Management Track', typicalRoles: 'Senior backend/cloud engineers, team leads, senior finance managers, and pharma clinical leads.', viennaLifestyleNote: 'Supports a 2-bedroom Vienna flat comfortably for a couple or small family, with €1,000+ monthly savings capacity.', regionalLifestyleNote: 'Affluent regional living standard with budget for private supplementary health cover, skiing, and international travel.' },
  { annualGross: 70000, slug: '70000-euro-salary-austria', tierLabel: 'Senior Lead / Principal Track', typicalRoles: 'Engineering team leads, senior product managers, management consultants, and R&D leads.', viennaLifestyleNote: 'Well above Austria’s top-15% employee threshold. Affords prime inner-ring or leafy 18th/19th district living effortlessly.', regionalLifestyleNote: 'Exceptional purchasing power in Graz, Linz, Salzburg, or Innsbruck with substantial investable surplus.' },
  { annualGross: 75000, slug: '75000-euro-salary-austria', tierLabel: 'Lead / Department Specialist', typicalRoles: 'Staff engineers, senior corporate counsel, regional sales directors, and senior medical/pharma specialists.', viennaLifestyleNote: 'Handles Vienna family expenses (2–3 bed flat, childcare, travel) on a single income while still banking over €9,000 from 13th/14th pay.', regionalLifestyleNote: 'Upper-tier lifestyle across all 9 federal states with easy mortgage serviceability.' },
  { annualGross: 80000, slug: '80000-euro-salary-austria', tierLabel: 'Senior Manager / Staff Engineer', typicalRoles: 'Engineering managers, staff software architects, senior M&A/banking roles, and commercial directors.', viennaLifestyleNote: 'Approaching Austria’s monthly social-security cap (Höchstbeitragsgrundlage), meaning deductions moderate on raises above ~€97k.', regionalLifestyleNote: 'Top-decile household earner outside Vienna; supports detached housing or luxury city flats easily.' },
  { annualGross: 85000, slug: '85000-euro-salary-austria', tierLabel: 'Head of Function / Principal', typicalRoles: 'Heads of Product, Principal Engineers, Senior Medical Doctors, and Finance Directors.', viennaLifestyleNote: 'Comfortably sustains a single-earner family in central or green-belt Vienna (13th, 18th, 19th districts) with significant wealth building.', regionalLifestyleNote: 'High-net disposable income across Austria with minimal budget friction.' },
  { annualGross: 90000, slug: '90000-euro-salary-austria', tierLabel: 'Director / Principal Track', typicalRoles: 'Software architects, regional directors, senior private-equity/banking roles, and biotech directors.', viennaLifestyleNote: 'Strong executive-track take-home pay; note that above the 40% bracket, work-related deductions (Pendlerpauschale, Familienbonus Plus) deliver extra value.', regionalLifestyleNote: 'Top-5% Austrian employee income with abundant margin for private schooling or property acquisition.' },
  { annualGross: 95000, slug: '95000-euro-salary-austria', tierLabel: 'Senior Director / Executive', typicalRoles: 'VPs of Engineering, Senior Corporate Directors, and Principal Consultants.', viennaLifestyleNote: 'Right around the 2026 monthly ASVG social-security ceiling (€6,930/mo × 14 = €97,020/yr), capping employee SV contributions.', regionalLifestyleNote: 'Elite disposable income in every Austrian region with full public healthcare and pension credits maxed out.' },
  { annualGross: 100000, slug: '100000-euro-salary-austria', tierLabel: 'Six-Figure Executive / Principal', typicalRoles: 'VPs, Managing Directors (Geschäftsführer), Principal Staff Engineers, and Senior Investment Leads.', viennaLifestyleNote: 'Crosses Austria’s 2026 SV contribution ceiling, so every extra euro above €97,020 pays zero employee social security (only income tax).', regionalLifestyleNote: 'Top-tier Austrian compensation supporting premium Vienna, Salzburg, or Tyrol real estate and high annual savings.' },
  { annualGross: 105000, slug: '105000-euro-salary-austria', tierLabel: 'Executive / VP Tier', typicalRoles: 'VPs, Country Managers, Senior Legal Partners (salaried), and Regional Operations Heads.', viennaLifestyleNote: 'High net monthly cash flow plus €10,000+ combined net 13th/14th payments; maximize tax optimization via FinanzOnline & Familienbonus Plus.', regionalLifestyleNote: 'Top-3% national salary tier with capped social security and maximum statutory pension accrual.' },
  { annualGross: 110000, slug: '110000-euro-salary-austria', tierLabel: 'Senior Executive / C-Suite', typicalRoles: 'CTOs, CFOs, Managing Directors, and international headquarters executives in Vienna.', viennaLifestyleNote: 'Provides complete lifestyle flexibility in Vienna (1st, 4th, 13th, 19th districts), private supplementary insurance, and substantial investment flow.', regionalLifestyleNote: 'Executive purchasing power nationwide; consider Austrian tax advisor (Steuerberater) review for stock options/RSUs.' },
  { annualGross: 120000, slug: '120000-euro-salary-austria', tierLabel: 'C-Suite / Managing Director', typicalRoles: 'Managing Directors, C-level executives, senior corporate partners, and top international tech leadership.', viennaLifestyleNote: 'Well above Austria’s 2026 & 2027 social-security caps; review stock-option/RSU taxation and double-taxation treaties with an Austrian Steuerberater.', regionalLifestyleNote: 'Top-2% Austrian employee compensation with capped SV contributions and high net bonus retention.' }
];
