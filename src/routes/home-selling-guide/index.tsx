import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { RealScoutStickyWidget } from "~/components/real-estate/RealScoutStickyWidget";
import { OfficeListingsBelowHero } from "~/components/community/OfficeListingsBelowHero";
import { InteriorHero } from "~/components/community/InteriorHero";
import { CommunityFacts } from "~/components/community/CommunityFacts";
import { faqJsonLd } from "~/config/community";

export const head: DocumentHead = {
  title: "Home Selling Guide Las Vegas | Expert Tips - Dr. Jan Duffy",
  meta: [
    {
      name: "description",
      content: "Complete home selling guide for Las Vegas real estate. Expert tips on pricing, staging, marketing, and closing. Maximize your home's value with Dr. Jan Duffy's proven strategies.",
    },
    {
      name: "robots",
      content: "index, follow",
    },
    {
      property: "og:title",
      content: "Home Selling Guide Las Vegas | Expert Tips",
    },
    {
      property: "og:description",
      content: "Complete home selling guide for Las Vegas real estate with expert tips on pricing, staging, and marketing.",
    },
    {
      property: "og:type",
      content: "website",
    },
    {
      property: "og:url",
      content: "https://heritagestonebridge.com/home-selling-guide",
    },
    {
      name: "twitter:card",
      content: "summary_large_image",
    },
    {
      name: "twitter:title",
      content: "Home Selling Guide Las Vegas | Expert Tips",
    },
    {
      name: "twitter:description",
      content: "Complete home selling guide for Las Vegas real estate with expert tips on pricing, staging, and marketing.",
    },
  ],
};


const sellingFaqs = [
  {
    question: "How do I determine the right price for my home?",
    answer:
      "Dr. Jan Duffy provides comprehensive market analysis including comparable sales, current market conditions, and property-specific factors to determine the optimal listing price for your home.",
  },
  {
    question: "What should I do to prepare my home for sale?",
    answer:
      "Preparing your home for sale includes decluttering, deep cleaning, minor repairs, professional staging, and enhancing curb appeal. Dr. Jan Duffy provides detailed guidance for each step.",
  },
  {
    question: "How long does it typically take to sell a home in Las Vegas?",
    answer:
      "Time on market depends on price, condition, and season. In October 2026, 72.4% of existing single-family homes in Southern Nevada sold within 60 days (Las Vegas REALTORS®, Nov. 6, 2026). Dr. Jan Duffy pulls current numbers for homes like yours before setting a price.",
  },
  {
    question: "What marketing strategies do you use to sell homes?",
    answer:
      "Dr. Jan Duffy uses a comprehensive marketing approach including MLS listings, professional photography, virtual tours, social media marketing, and targeted advertising to reach qualified buyers.",
  },
] as const;

const sellingFaqScript = faqJsonLd(sellingFaqs);

export default component$(() => {


  return (
    <>
      {/* Hero Section */}
      <InteriorHero
        title="Home Selling Guide"
        lede="Expert strategies to maximize your home's value and sell quickly"
      />
      <OfficeListingsBelowHero />
      <CommunityFacts />

      {/* AI Selling Content */}
      

      {/* Visible FAQ + matching FAQPage JSON-LD */}
      <section class="mx-auto max-w-4xl px-4 py-12">
        <h2 class="mb-6 text-3xl font-bold text-gray-900">Home selling questions</h2>
        <div class="space-y-4">
          {sellingFaqs.map((faq) => (
            <details key={faq.question} class="rounded-lg border border-gray-200 bg-white p-4">
              <summary class="cursor-pointer font-semibold text-gray-900">{faq.question}</summary>
              <p class="mt-3 text-gray-700">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={sellingFaqScript} />

      {/* RealScout Sticky Widget */}
      <RealScoutStickyWidget
        agentEncodedId="QWdlbnQtMjI1MDUw"
        title="Home Selling Guide"
        subtitle="Call 702-789-6561"
        priceMin="300000"
        priceMax="2000000"
      />
    </>
  );
});
