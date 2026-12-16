/**
 * LiveInAustria Centralized Partner & Affiliate Link Configuration
 * ----------------------------------------------------------------
 * Leave `affiliateUrl` empty ("") to send readers directly to the official URL
 * without sponsored markup. Once approved by an affiliate program, paste your
 * tracking URL into `affiliateUrl`: main.js automatically updates matching
 * `[data-partner-key]` links and adds `rel="sponsored nofollow noopener"`.
 */
window.LIA_PARTNERS = {
  // Banking & international transfers
  wise: {
    name: "Wise",
    category: "banking",
    officialUrl: "https://wise.com/",
    affiliateUrl: ""
  },
  n26: {
    name: "N26 Austria",
    category: "banking",
    officialUrl: "https://n26.com/en-at/plans",
    affiliateUrl: ""
  },
  revolut: {
    name: "Revolut Austria",
    category: "banking",
    officialUrl: "https://www.revolut.com/en-AT/",
    affiliateUrl: ""
  },
  bank_austria: {
    name: "Bank Austria Online-Konto",
    category: "banking",
    officialUrl: "https://www.bankaustria.at/en/online-account.jsp",
    affiliateUrl: ""
  },
  easybank: {
    name: "easybank easy gratis",
    category: "banking",
    officialUrl: "https://www.easybank.at/easybank/konto/easy-gratis",
    affiliateUrl: ""
  },
  bawag: {
    name: "BAWAG Online Konto",
    category: "banking",
    officialUrl: "https://www.bawag.at/bawag/privatkunden/konto-karte",
    affiliateUrl: ""
  },
  erste_sparkasse: {
    name: "Erste Bank / Sparkasse",
    category: "banking",
    officialUrl: "https://www.sparkasse.at/erstebank/privatkunden/konto-karten",
    affiliateUrl: ""
  },

  // SIM cards, eSIM & home internet
  airalo: {
    name: "Airalo Austria eSIM",
    category: "telecom",
    officialUrl: "https://www.airalo.com/austria-esim",
    affiliateUrl: ""
  },
  hot_mobile: {
    name: "HoT Mobile",
    category: "telecom",
    officialUrl: "https://www.hot.at/tarife.html",
    affiliateUrl: ""
  },
  spusu: {
    name: "spusu Austria",
    category: "telecom",
    officialUrl: "https://www.spusu.at/tarife",
    affiliateUrl: ""
  },
  magenta_mobile: {
    name: "Magenta KLAX",
    category: "telecom",
    officialUrl: "https://www.magenta.at/handytarife/wertkarte",
    affiliateUrl: ""
  },
  yesss: {
    name: "yesss!",
    category: "telecom",
    officialUrl: "https://www.yesss.at/tarife",
    affiliateUrl: ""
  },
  a1_internet: {
    name: "A1 Home Internet",
    category: "telecom",
    officialUrl: "https://www.a1.net/internet/internet-zuhause",
    affiliateUrl: ""
  },
  magenta_internet: {
    name: "Magenta Home Internet",
    category: "telecom",
    officialUrl: "https://www.magenta.at/internet/internettarife",
    affiliateUrl: ""
  },
  drei_internet: {
    name: "Drei Home Internet",
    category: "telecom",
    officialUrl: "https://www.drei.at/de/shop/internet/",
    affiliateUrl: ""
  },

  // Insurance, housing, German courses, utilities & tax tools
  safetywing: {
    name: "SafetyWing Nomad Essential",
    category: "insurance",
    officialUrl: "https://safetywing.com/nomad-insurance",
    affiliateUrl: "https://safetywing.com/nomad-insurance?selectedPlan=NOMAD_INSURANCE_ESSENTIAL&referenceID=26659294&utm_source=26659294&utm_medium=Ambassador"
  },
  safetywing_complete: {
    name: "SafetyWing Nomad Complete",
    category: "insurance",
    officialUrl: "https://explore.safetywing.com/nomad-insurance-complete",
    affiliateUrl: "https://explore.safetywing.com/nomad-insurance-complete?selectedPlan=NOMAD_INSURANCE_COMPLETE&referenceID=26659294&utm_source=26659294&utm_medium=Ambassador"
  },
  feather_insurance: {
    name: "Feather Expat Insurance",
    category: "insurance",
    officialUrl: "https://feather-insurance.com/",
    affiliateUrl: ""
  },
  durchblicker_insurance: {
    name: "Durchblicker Household Insurance",
    category: "insurance",
    officialUrl: "https://durchblicker.at/haushaltsversicherung",
    affiliateUrl: ""
  },
  durchblicker_electricity: {
    name: "Durchblicker Electricity",
    category: "utilities",
    officialUrl: "https://durchblicker.at/strom",
    affiliateUrl: ""
  },
  housinganywhere: {
    name: "HousingAnywhere Vienna",
    category: "housing",
    officialUrl: "https://housinganywhere.com/s/Vienna--Austria",
    affiliateUrl: "https://housinganywhere.pxf.io/c/8468420/4023077/51702"
  },
  preply_german: {
    name: "Preply German Tutors",
    category: "german",
    officialUrl: "https://preply.com/en/online/german-tutors",
    affiliateUrl: ""
  },
  lingoda_german: {
    name: "Lingoda Online German",
    category: "german",
    officialUrl: "https://www.lingoda.com/en/german/",
    affiliateUrl: ""
  },
  taxefy: {
    name: "Taxefy Austria Tax Return",
    category: "tax",
    officialUrl: "https://www.taxefy.at/",
    affiliateUrl: ""
  }
};
