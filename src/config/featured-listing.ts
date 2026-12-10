/**
 * Featured Heritage resale: 894 Heritage Bend Drive.
 * Facts from GLVAR via the RealScout listing, checked October 8, 2026.
 * Closed November 20, 2026 at $510,000 (GLVAR IDX, MLS 2825123), re-checked December 10, 2026.
 * openHouses is empty while sold; the card and page hide the open-house blocks and Event JSON-LD.
 */
const PHOTO_BASE =
  "https://d1buiexcd5gara.cloudfront.net/property_photos/glvartrestle/001/192/632/982";

const photoAlt =
  "894 Heritage Bend Drive in Heritage at Stonebridge, Summerlin West, Las Vegas 89138";

export const featuredListing = {
  path: "/new-listing-heritage-at-stonebridge/",
  status: "Sold",
  priceDisplay: "Sold for $510,000",
  price: 539888,
  soldPrice: 510000,
  soldDate: "2026-11-20",
  plan: "Lennar Claremont",
  beds: 2,
  baths: 2,
  sqft: "1,234",
  lotSqft: "5,227",
  yearBuilt: 2025,
  mlsNumber: "2825123",
  listDate: "2026-10-06",
  checkedOn: "December 10, 2026",
  sourceName: "Greater Las Vegas Association of Realtors (GLVAR)",
  listingBrokerage: "Berkshire Hathaway HomeServices Nevada Properties",
  realscoutUrl:
    "https://drjanduffy.realscout.com/homesearch/listings/p-894-heritage-bend-drive-las-vegas-89138-glvartrestle-177",
  virtualTourUrl: "https://www.propertypanorama.com/instaview/las/2825123",
  street: "894 Heritage Bend Drive",
  city: "Las Vegas",
  region: "NV",
  postalCode: "89138",
  associationName: "Heritage Heights",
  associationFeeMonthly: 350,
  associationFeeTotalMonthly: 419,
  taxAnnualAmount: 1557,
  summary:
    "One-story Lennar Claremont plan with an open great room, an island kitchen, and a walk-in primary closet. The owner added a front-entry sitting area, a paver patio, custom decorative gates, wall-to-wall garage cabinets, and custom closet shelving.",
  photos: [
    {
      src: `${PHOTO_BASE}/e14fa7aa382184aba629d9dfb0e5949bab01d1de`,
      alt: `Covered front patio and entry at ${photoAlt}`,
    },
    {
      src: `${PHOTO_BASE}/fa54161ac3329f063ec92e8f1056d726977c6961`,
      alt: photoAlt,
    },
    {
      src: `${PHOTO_BASE}/c0517048327f3d5d65af7c109aa85867ada79514`,
      alt: photoAlt,
    },
    {
      src: `${PHOTO_BASE}/1bbe3e8eeddd24cf87b9e6234706d84e472795a3`,
      alt: photoAlt,
    },
    {
      src: `${PHOTO_BASE}/08229214051f82f67f72124bb18a3f637dcc70b9`,
      alt: photoAlt,
    },
  ],
  openHouses: [] as { label: string; time: string; start: string; end: string }[],
} as const;

export const featuredListingFaqs = [
  {
    question: "Is 894 Heritage Bend Drive still for sale?",
    answer:
      "No. It closed on November 20, 2026, for $510,000 after listing at $539,888 on October 8 (GLVAR, MLS 2825123). Thinking about selling a Claremont or another Heritage plan? Call or text (702) 789-6561 for a price based on this sale.",
  },
  {
    question: "What are the association fees for 894 Heritage Bend Drive?",
    answer:
      "GLVAR lists a $350 monthly association fee and a $419 monthly association fee total for Heritage Heights. Confirm the current assessment in the resale package before you write an offer.",
  },
  {
    question: "What floor plan is 894 Heritage Bend Drive?",
    answer:
      "It is the Lennar Claremont plan: one story, 2 bedrooms, 2 baths, and 1,234 square feet on a 5,227 square foot lot, built in 2025. MLS 2825123. Listed at $539,888; closed November 20, 2026, at $510,000.",
  },
] as const;
