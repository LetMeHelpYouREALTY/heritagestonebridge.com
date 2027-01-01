import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { CampaignHero } from "~/components/community/CampaignHero";
import { ContactStrip } from "~/components/community/ContactStrip";
import { OfficeListingsBelowHero } from "~/components/community/OfficeListingsBelowHero";
import { QuestionList } from "~/components/community/QuestionList";
import { business } from "~/config/business";
import { community, faqJsonLd } from "~/config/community";
import { MarketTable } from "~/components/community/MarketTable";
import { MASTER_DUES_ANSWER, PRICE_ANSWER } from "~/config/market";
import { ageQuestions, amenityQuestions } from "~/config/questions";

const faqs = [
  ageQuestions[0],
  { question: "What do homes cost at Heritage at Stonebridge?", answer: PRICE_ANSWER },
  { question: "What are the association fees?", answer: MASTER_DUES_ANSWER },
  amenityQuestions[0],
];

export default component$(() => {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={faqJsonLd(faqs)} />
      <CampaignHero
        eyebrow="Summerlin West · 89138"
        title="55+ communities near Red Rock Canyon"
        lede={"Heritage at Stonebridge is a guard-gated 55+ community in Summerlin West, near Red Rock Canyon. It has 421 single-story Lennar homes."}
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
          <h2 class="font-display text-3xl text-hsb-dark">Heritage at Stonebridge at a glance</h2>
          <ul class="mt-6 list-disc space-y-3 pl-5 text-hsb-text"><li>Location: village of Stonebridge, Summerlin West, 89138.</li><li>Homes: {community.homes} single-story homes in nine Lennar plans.</li><li>Sizes: 1,232 to 2,873 square feet.</li><li>Clubhouse: fitness center, pools, spa, pickleball, and bocce.</li><li>Entry: staffed gate with visitor check-in.</li></ul>
        </div>
      </section>
      <section class="bg-white py-16">
        <div class="mx-auto max-w-5xl px-4">
          <h2 class="font-display text-3xl text-hsb-dark">Recent sold prices</h2>
          <MarketTable />
        </div>
      </section>
      <section class="bg-hsb-cream py-16">
        <div class="mx-auto max-w-5xl px-4">
          <h2 class="font-display text-3xl text-hsb-dark">Compare before you tour</h2>
          <p class="mt-4 max-w-3xl leading-relaxed text-hsb-text">Heritage has no golf course in its published amenity list. If golf on site matters, compare Sun City Summerlin and Siena.</p><ul class="mt-6 list-disc space-y-3 pl-5 text-hsb-text"><li><a class="underline" href="/community-comparison/">Compare Summerlin 55+ communities</a></li><li><a class="underline" href="/amenities/">Clubhouse and amenities</a></li><li><a class="underline" href="/nearby/">What is nearby</a></li></ul>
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
  "Heritage at Stonebridge is a guard-gated 55+ community near Red Rock Canyon with 421 single-story homes. See sizes and sold prices. Call (702) 789-6561.";

export const head: DocumentHead = {
  title: "55+ Communities Near Red Rock Canyon | Dr. Jan Duffy",
  meta: [
    { name: "description", content: description },
    { property: "og:title", content: "55+ communities near Red Rock Canyon" },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { property: "og:url", content: "https://heritagestonebridge.com/55-plus-communities-red-rock-canyon/" },
  ],
};
