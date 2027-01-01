import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { CampaignHero } from "~/components/community/CampaignHero";
import { ContactStrip } from "~/components/community/ContactStrip";
import { OfficeListingsBelowHero } from "~/components/community/OfficeListingsBelowHero";
import { QuestionList } from "~/components/community/QuestionList";
import { business } from "~/config/business";
import { faqJsonLd } from "~/config/community";
import { MarketTable } from "~/components/community/MarketTable";
import { MASTER_DUES_ANSWER, PRICE_ANSWER } from "~/config/market";

const faqs = [
  {
    question: "Is all of Stonebridge a 55+ community?",
    answer:
      "No. Stonebridge is a village in Summerlin West with several neighborhoods. Heritage at Stonebridge is its guard-gated 55+ neighborhood.",
  },
  {
    question: "What home sizes are in Heritage at Stonebridge?",
    answer:
      "Lennar built nine single-story plans. Cromwell runs 1,232 to 1,422 square feet, Stirling 1,747 to 2,236, and Evander 2,515 to 2,873.",
  },
  { question: "What do Heritage at Stonebridge homes sell for?", answer: PRICE_ANSWER },
  { question: "What are the association fees?", answer: MASTER_DUES_ANSWER },
] as const;

export default component$(() => {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={faqJsonLd(faqs)} />
      <CampaignHero
        eyebrow="Stonebridge village · Summerlin West 89138"
        title="Homes for sale in Stonebridge, Summerlin"
        lede={"Stonebridge is a Summerlin West village with several neighborhoods. Heritage at Stonebridge is the guard-gated 55+ one, with 421 single-story Lennar homes."}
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
          <h2 class="font-display text-3xl text-hsb-dark">Start with the right neighborhood</h2>
          <p class="mt-4 max-w-3xl leading-relaxed text-hsb-text">Stonebridge listings mix different builders, gates, and association fees. Confirm the subdivision on each listing before you compare prices.</p><ul class="mt-6 list-disc space-y-3 pl-5 text-hsb-text"><li>Heritage at Stonebridge: 55+, staffed gate, single-story homes, private clubhouse.</li><li>Other Stonebridge neighborhoods: no Heritage clubhouse access, with their own rules and fees.</li></ul>
        </div>
      </section>
      <section class="bg-white py-16">
        <div class="mx-auto max-w-5xl px-4">
          <h2 class="font-display text-3xl text-hsb-dark">Heritage at Stonebridge sold prices</h2>
          <MarketTable />
        </div>
      </section>
      <section class="bg-hsb-cream py-16">
        <div class="mx-auto max-w-5xl px-4">
          <h2 class="font-display text-3xl text-hsb-dark">Keep looking</h2>
          <ul class="mt-6 list-disc space-y-3 pl-5 text-hsb-text"><li><a class="underline" href="/heritage-at-stonebridge-homes-for-sale/">Heritage at Stonebridge homes for sale</a></li><li><a class="underline" href="/floor-plans/">Floor plans</a></li><li><a class="underline" href="/hoa-fees/">HOA fees</a></li><li><a class="underline" href="/stonebridge-park/">Stonebridge Park</a></li></ul>
        </div>
      </section>
      <section class="bg-hsb-sand py-16">
        <div class="mx-auto max-w-5xl px-4">
          <h2 class="font-display text-3xl text-hsb-dark">Questions</h2>
          <QuestionList items={faqs} />
        </div>
      </section>
      <ContactStrip />
    </>
  );
});

const description =
  "Homes for sale in Stonebridge, Summerlin West 89138. See how guard-gated Heritage at Stonebridge differs from the rest of the village. Call (702) 789-6561.";

export const head: DocumentHead = {
  title: "Homes for Sale in Stonebridge, Summerlin | Dr. Jan Duffy",
  meta: [
    { name: "description", content: description },
    { property: "og:title", content: "Homes for sale in Stonebridge, Summerlin" },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { property: "og:url", content: "https://heritagestonebridge.com/homes-for-sale-stonebridge-summerlin/" },
  ],
};
