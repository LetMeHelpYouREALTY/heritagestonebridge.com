import type { QA } from "~/config/questions";

/**
 * Dated Heritage at Stonebridge market facts. One source for every page that prints a price.
 * Heritage figures: ten closings from October 15 to December 8, 2026, read January 1, 2027
 * from a public MLS-fed page, not a direct MLS export. Verify in the MLS, then re-pull monthly.
 * https://www.battlebornrealestate.com/heritage-at-stonebridge-home-values/
 * Valley figures: Las Vegas REALTORS November 2026 statistics.
 * Master dues: Summerlin West Community Association ratified 2027 budget.
 */
export const MARKET_UPDATED = "January 1, 2027";
export const MARKET_UPDATED_ISO = "2027-01-01";
export const MARKET_PERIOD = "October 15 to December 8, 2026";

export const LVR_STATS_URL =
  "https://members.lasvegasrealtor.com/statistics/pdf/2026-11-GLVAR-Article.pdf";
export const MASTER_BUDGET_URL =
  "https://www.summerlink.com/wp-content/uploads/2026/10/Homeowner-West-Ratified-Budget-2027.pdf";

export const marketRows = [
  { size: "1,232 to 1,237 sq ft", sales: 6, range: "$485,000 to $545,000", median: "$505,000" },
  { size: "1,421 sq ft", sales: 2, range: "$605,000 to $625,000", median: "Too few sales" },
  { size: "1,952 sq ft", sales: 2, range: "$810,000 to $820,000", median: "Too few sales" },
] as const;

export const PRICE_ANSWER = `Ten Heritage at Stonebridge homes closed from ${MARKET_PERIOD}, at $485,000 to $820,000. The median was $527,500. Homes of 1,232 to 1,237 square feet had a $505,000 median across six sales.`;

/** Short line for community cards. */
export const PRICE_LINE = "Recent sales: $485,000 to $820,000 (Oct 15 to Dec 8, 2026)";

export const MASTER_DUES_ANSWER =
  "The Summerlin West Community Association assessment is $78 a month per home for 2027. Heritage at Stonebridge charges its own dues on top of that.";

export const marketQuestions: ReadonlyArray<QA> = [
  { question: "What do homes in Heritage at Stonebridge sell for?", answer: PRICE_ANSWER },
  {
    question: "How much does floor plan size change the price?",
    answer:
      "A lot. In the same ten sales, 1,421 square foot homes closed at $605,000 to $625,000. Homes of 1,952 square feet closed at $810,000 to $820,000. Compare a home only with the same size, then adjust for lot, view, and condition.",
  },
  {
    question: "How long do Heritage at Stonebridge homes take to sell?",
    answer:
      "It varied from 4 to 175 days among the eight sales that reported a count. Relisting can restart the MLS day counter, so ask for the full listing history.",
  },
  {
    question: "Can you still buy a new home from Lennar in Heritage at Stonebridge?",
    answer:
      "Plan on a resale. The homes sold here in late 2026 were resales, built from 2022 to 2025. Ask Lennar directly if you want to confirm that no builder home remains.",
  },
];
