import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { RealScoutStickyWidget } from "~/components/real-estate/RealScoutStickyWidget";
import { OfficeListingsBelowHero } from "~/components/community/OfficeListingsBelowHero";
import { InteriorHero } from "~/components/community/InteriorHero";
import { CommunityFacts } from "~/components/community/CommunityFacts";

export const head: DocumentHead = {
  title: "Las Vegas Neighborhood Insights | Dr. Jan Duffy",
  meta: [
    {
      name: "description",
      content: "Compare Las Vegas neighborhoods by location, home size, and amenities with Dr. Jan Duffy. Call (702) 789-6561.",
    },
    {
      name: "robots",
      content: "index, follow",
    },
    {
      property: "og:title",
      content: "Las Vegas Neighborhood Insights",
    },
    {
      property: "og:description",
      content: "Compare Las Vegas neighborhoods by location, home size, and amenities.",
    },
    {
      property: "og:type",
      content: "website",
    },
    {
      property: "og:url",
      content: "https://heritagestonebridge.com/neighborhood-insights",
    },
    {
      name: "twitter:card",
      content: "summary_large_image",
    },
    {
      name: "twitter:title",
      content: "Las Vegas Neighborhood Insights",
    },
    {
      name: "twitter:description",
      content: "Compare Las Vegas neighborhoods by location, home size, and amenities.",
    },
  ],
};

export default component$(() => {


  return (
    <>
      {/* Hero Section */}
      <InteriorHero
        title="Las Vegas Neighborhood Insights"
        lede="Discover Las Vegas communities through advanced market intelligence"
      />
      <OfficeListingsBelowHero />
      <CommunityFacts />

      {/* AI Insights Content */}
      

      {/* RealScout Sticky Widget */}
      <RealScoutStickyWidget
        agentEncodedId="QWdlbnQtMjI1MDUw"
        title="Neighborhood Insights"
        subtitle="Call 702-789-6561"
        priceMin="300000"
        priceMax="2000000"
      />
    </>
  );
});
