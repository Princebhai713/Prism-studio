/**
 * Localization configuration for supported markets.
 * Mapping country codes to currency symbols, dial codes, and localized budget ranges.
 */

export interface BudgetRangeOption {
  label: string;
  value: string;
}

export interface LocalizationConfig {
  code: string;
  countryName: string;
  shortLabel: string;
  currencySymbol: string;
  currencyCode: string;
  phoneCode: string;
  phonePlaceholder: string;
  budgetRanges: BudgetRangeOption[];
}

export const LOCALIZATION_DATA: Record<string, LocalizationConfig> = {
  IN: {
    code: "IN",
    countryName: "India",
    shortLabel: "IN",
    currencySymbol: "₹",
    currencyCode: "INR",
    phoneCode: "+91",
    phonePlaceholder: "86018 25502",
    budgetRanges: [
      { label: "₹14,999 – ₹34,999 (Starter)", value: "₹14,999 - ₹34,999 (Starter)" },
      { label: "₹35,000 – ₹75,000 (Growth)", value: "₹35,000 - ₹75,000 (Growth)" },
      { label: "₹75,000 – ₹2,50,000 (SaaS / Scale)", value: "₹75,000 - ₹2,50,000 (SaaS / Scale)" },
      { label: "₹2,50,000+ (Enterprise)", value: "₹2,50,000+ (Enterprise)" },
    ],
  },
  AE: {
    code: "AE",
    countryName: "United Arab Emirates",
    shortLabel: "AE",
    currencySymbol: "AED ",
    currencyCode: "AED",
    phoneCode: "+971",
    phonePlaceholder: "50 123 4567",
    budgetRanges: [
      { label: "AED 5,500 – 12,800 (Launch)", value: "AED 5,500 - 12,800 (Launch)" },
      { label: "AED 12,800 – 29,500 (Growth)", value: "AED 12,800 - 29,500 (Growth)" },
      { label: "AED 29,500 – 75,000 (SaaS / Scale)", value: "AED 29,500 - 75,000 (SaaS / Scale)" },
      { label: "AED 75,000+ (Enterprise)", value: "AED 75,000+ (Enterprise)" },
    ],
  },
  US: {
    code: "US",
    countryName: "United States",
    shortLabel: "US",
    currencySymbol: "$",
    currencyCode: "USD",
    phoneCode: "+1",
    phonePlaceholder: "415 555 0198",
    budgetRanges: [
      { label: "$1,500 – $3,500 (Launch)", value: "$1,500 - $3,500 (Launch)" },
      { label: "$3,500 – $8,000 (Growth)", value: "$3,500 - $8,000 (Growth)" },
      { label: "$8,000 – $20,000 (SaaS / Scale)", value: "$8,000 - $20,000 (SaaS / Scale)" },
      { label: "$20,000+ (Enterprise)", value: "$20,000+ (Enterprise)" },
    ],
  },
  GB: {
    code: "GB",
    countryName: "United Kingdom",
    shortLabel: "GB",
    currencySymbol: "£",
    currencyCode: "GBP",
    phoneCode: "+44",
    phonePlaceholder: "7700 900123",
    budgetRanges: [
      { label: "£1,200 – £2,800 (Launch)", value: "£1,200 - £2,800 (Launch)" },
      { label: "£2,800 – £6,500 (Growth)", value: "£2,800 - £6,500 (Growth)" },
      { label: "£6,500 – £16,000 (SaaS / Scale)", value: "£6,500 - £16,000 (SaaS / Scale)" },
      { label: "£16,000+ (Enterprise)", value: "£16,000+ (Enterprise)" },
    ],
  },
  EU: {
    code: "EU",
    countryName: "European Union",
    shortLabel: "EU",
    currencySymbol: "€",
    currencyCode: "EUR",
    phoneCode: "+49",
    phonePlaceholder: "151 23456789",
    budgetRanges: [
      { label: "€1,400 – €3,200 (Launch)", value: "€1,400 - €3,200 (Launch)" },
      { label: "€3,200 – €7,500 (Growth)", value: "€3,200 - €7,500 (Growth)" },
      { label: "€7,500 – €18,500 (SaaS / Scale)", value: "€7,500 - €18,500 (SaaS / Scale)" },
      { label: "€18,500+ (Enterprise)", value: "€18,500+ (Enterprise)" },
    ],
  },
};

export const LOCALIZATION_LIST: LocalizationConfig[] = [
  LOCALIZATION_DATA.IN,
  LOCALIZATION_DATA.AE,
  LOCALIZATION_DATA.US,
  LOCALIZATION_DATA.GB,
  LOCALIZATION_DATA.EU,
];

export const DEFAULT_LOCALIZATION: LocalizationConfig = LOCALIZATION_DATA.US;

/**
 * Returns localization data based on country code.
 */
export function getLocalization(countryCode: string | null | undefined): LocalizationConfig {
  if (!countryCode) return DEFAULT_LOCALIZATION;
  const code = countryCode.toUpperCase();
  return LOCALIZATION_DATA[code] || DEFAULT_LOCALIZATION;
}
