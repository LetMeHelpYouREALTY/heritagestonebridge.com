import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { CampaignHero } from "~/components/community/CampaignHero";
import { ContactStrip } from "~/components/community/ContactStrip";
import { OfficeListingsBelowHero } from "~/components/community/OfficeListingsBelowHero";
import { QuestionList } from "~/components/community/QuestionList";
import { business } from "~/config/business";
import { MarketTable } from "~/components/community/MarketTable";
import { LVR_STATS_URL, PRICE_ANSWER } from "~/config/market";

export default component$(() => {
  return (
    <>
      <CampaignHero
        eyebrow="Las Vegas valley · November 2026"
        title="Las Vegas market and Heritage at Stonebridge"
        lede={"The median price of an existing single-family home in Southern Nevada was $476,000 in November 2026, down 2.7% from a year earlier."}
      >
        <a
          href={business.telephoneHref}
          class="rounded-full bg-hsb-primary px-6 py-3 text-center font-medium text-white hover:bg-hsb-primary-dark"
        >
          Call {business.telephoneDisplay}
        </a>
        <a
          href={business.smsHref}
          class="rounded-full border border-white px-6 py-3 text-center font-medium text-white hover:bg-white hover:text-hsb-dark"
        >
          Text a question
        </a>
      </CampaignHero>
      <OfficeListingsBelowHero />

      <section class="bg-hsb-cream py-16">
        <div class="mx-auto max-w-5xl px-4">
          <h2 class="font-display text-3xl text-hsb-dark">Las Vegas valley, November 2026</h2>
          <ul class="mt-6 list-disc space-y-3 pl-5 text-hsb-text"><li>Median single-family sold price: $476,000.</li><li>Existing single-family homes sold: 1,299, down 15.5% from a year earlier.</li><li>Single-family homes listed without an offer: 7,753, up 10.2% from a year earlier.</li></ul><p class="mt-4 max-w-3xl leading-relaxed text-hsb-text">Source: <a class="underline" href={LVR_STATS_URL}>Las Vegas REALTORS® November 2026 report</a>. It covers existing homes sold through the local MLS.</p>
        </div>
      </section>
      <section class="bg-white py-16">
        <div class="mx-auto max-w-5xl px-4">
          <h2 class="font-display text-3xl text-hsb-dark">Heritage at Stonebridge</h2>
          <p class="mt-4 max-w-3xl leading-relaxed text-hsb-text">{PRICE_ANSWER}</p><MarketTable /><p class="mt-4 max-w-3xl leading-relaxed text-hsb-text">The valley median is not a price guide for this community. Use sales of the same size inside Heritage at Stonebridge.</p>
        </div>
      </section>
      <section class="bg-hsb-cream py-16">
        <div class="mx-auto max-w-5xl px-4">
          <h2 class="font-display text-3xl text-hsb-dark">Next pages</h2>
          <ul class="mt-6 list-disc space-y-3 pl-5 text-hsb-text"><li><a class="underline" href="/market-reports/">Heritage at Stonebridge market report</a></li><li><a class="underline" href="/stonebridge-summerlin-price/">Stonebridge Summerlin prices</a></li><li><a class="underline" href="/sell-heritage-at-stonebridge/">Sell in Heritage at Stonebridge</a></li></ul>
        </div>
      </section>
      <ContactStrip />
    </>
  );
});

const description =
  "Las Vegas single-family median: $476,000 in November 2026. Heritage at Stonebridge median: $527,500 across ten late-2026 sales. Call (702) 789-6561.";

export const head: DocumentHead = {
  title: "Las Vegas Market vs. Heritage at Stonebridge | Dr. Jan Duffy",
  meta: [
    { name: "description", content: description },
    { property: "og:title", content: "Las Vegas market and Heritage at Stonebridge" },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { property: "og:url", content: "https://heritagestonebridge.com/market-analysis/" },
  ],
};
