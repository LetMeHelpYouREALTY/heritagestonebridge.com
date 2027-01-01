import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { CampaignHero } from "~/components/community/CampaignHero";
import { ContactStrip } from "~/components/community/ContactStrip";
import { OfficeListingsBelowHero } from "~/components/community/OfficeListingsBelowHero";
import { QuestionList } from "~/components/community/QuestionList";
import { business } from "~/config/business";
import { faqJsonLd } from "~/config/community";
import { MarketTable } from "~/components/community/MarketTable";
import { PRICE_ANSWER, marketQuestions } from "~/config/market";

export default component$(() => {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={faqJsonLd(marketQuestions)} />
      <CampaignHero
        eyebrow="Heritage at Stonebridge · 89138"
        title="Heritage at Stonebridge market report"
        lede={PRICE_ANSWER}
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
          <h2 class="font-display text-3xl text-hsb-dark">Sold prices by home size</h2>
          <MarketTable /><p class="mt-4 max-w-3xl leading-relaxed text-hsb-text">Ten sales is a small sample. One unusual lot or view can move a median.</p>
        </div>
      </section>
      <section class="bg-white py-16">
        <div class="mx-auto max-w-5xl px-4">
          <h2 class="font-display text-3xl text-hsb-dark">What the numbers mean</h2>
          <ul class="mt-6 list-disc space-y-3 pl-5 text-hsb-text"><li>Buying: compare homes of the same size first. Then adjust for lot, view, and condition.</li><li>Selling: two of the six smaller homes were first listed at $545,000 or more. They closed at $500,000 or less.</li><li>Both: ask for the first list price, not only the last one. Price cuts can hide behind a strong final ratio.</li></ul>
        </div>
      </section>
      <section class="bg-hsb-cream py-16">
        <div class="mx-auto max-w-5xl px-4">
          <h2 class="font-display text-3xl text-hsb-dark">Related pages</h2>
          <ul class="mt-6 list-disc space-y-3 pl-5 text-hsb-text"><li><a class="underline" href="/sell-heritage-at-stonebridge/">Sell a home in Heritage at Stonebridge</a></li><li><a class="underline" href="/hoa-fees/">Heritage at Stonebridge HOA fees</a></li><li><a class="underline" href="/floor-plans/">Nine Lennar floor plans</a></li><li><a class="underline" href="/market-analysis/">How Heritage compares with the Las Vegas valley</a></li></ul>
        </div>
      </section>
      <section class="bg-hsb-sand py-16">
        <div class="mx-auto max-w-5xl px-4">
          <h2 class="font-display text-3xl text-hsb-dark">Questions</h2>
          <QuestionList items={marketQuestions} />
        </div>
      </section>
      <ContactStrip />
    </>
  );
});

const description =
  "Heritage at Stonebridge home prices: ten closed sales from Oct 15 to Dec 8, 2026, median $527,500. See sold prices by floor plan size. Call (702) 789-6561.";

export const head: DocumentHead = {
  title: "Heritage at Stonebridge Home Prices, Jan 2027 | Dr. Jan Duffy",
  meta: [
    { name: "description", content: description },
    { property: "og:title", content: "Heritage at Stonebridge market report" },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { property: "og:url", content: "https://heritagestonebridge.com/market-reports/" },
  ],
};
