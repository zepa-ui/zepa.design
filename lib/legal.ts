/**
 * Single source of truth for the legal / policy pages and the pricing page.
 *
 * Dodo Payments' website review checks that the site shows what is sold, the
 * prices, Terms, Privacy, Refund & Cancellation policy and a contact route.
 * Every value marked TODO must be filled in before this ships —
 * lib/legal.test.ts fails while any TODO remains, so CI blocks the merge.
 *
 * The details here must match what was submitted to Dodo exactly
 * (name, email, address, prices).
 */

export const LEGAL = {
  brand: "Zepa",
  productName: "Zepa UI",
  siteUrl: "https://zepa.design",
  domain: "zepa.design",

  /** Legal name of the person/entity that operates Zepa (as verified with Dodo). */
  operatorName: "Shaik Sameer",
  /** Dodo account type is "individual"; change wording once the LLP exists. */
  operatorType: "an individual sole operator",

  /** Public support inbox shown on every policy page. */
  supportEmail: "support@zepa.design",
  /** Postal address used for the Dodo verification (city + state + country at minimum). */
  postalAddress: "Vijayawada, Andhra Pradesh, India",
  /** Country whose law governs the Terms, and the courts with jurisdiction. */
  governingLaw: "India",
  jurisdictionCity: "Vijayawada",

  /** Shown at the top of every policy page. Update when the text changes. */
  effectiveDate: "26 December 2026",

  /** Refund window for subscriptions, in days. Keep in sync with Dodo settings. */
  refundWindowDays: 7,
  /** First reply time promised on the contact page, in business days. */
  responseDays: 2,

  merchantOfRecord: "Dodo Payments",
} as const

/** Links shown in the footer and at the top of every policy page. */
export const POLICY_LINKS = [
  { href: "/pricing", label: "Pricing" },
  { href: "/terms", label: "Terms of Service" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/refund-policy", label: "Refund & Cancellation" },
  { href: "/cookies", label: "Cookie Policy" },
  { href: "/license", label: "License" },
  { href: "/contact", label: "Contact" },
] as const

/**
 * Plans shown on /pricing. Prices are in USD. Dodo shows local currency and
 * adds the applicable tax at checkout.
 */
export const PLANS = {
  free: {
    name: "Free",
    price: "$0",
    period: "forever",
  },
  pro: {
    name: "Pro",
    priceMonthly: "$15",
    priceYearly: "$99",
    installsPerMonth: "40",
  },
  premium: {
    name: "Premium",
    priceMonthly: "$25",
    priceYearly: "$229",
    installsPerMonth: "200",
  },
  templates: {
    name: "Templates",
    priceFrom: "$49",
  },
} as const
