import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { RealScoutStickyWidget } from "~/components/real-estate/RealScoutStickyWidget";
import { OfficeListingsBelowHero } from "~/components/community/OfficeListingsBelowHero";
import { InteriorHero } from "~/components/community/InteriorHero";
import { CommunityFacts } from "~/components/community/CommunityFacts";

export const head: DocumentHead = {
  title: "Gated Communities Las Vegas | Staffed-Gate Premium Homes - Dr. Jan Duffy",
  meta: [
    {
      name: "description",
      content: "Explore gated communities in Las Vegas with staffed gates, clubhouse amenities, and premium finishes. Guidance for Summerlin, Henderson, and Red Rock Canyon. Call (702) 789-6561.",
    },
    {
      name: "robots",
      content: "index, follow",
    },
    {
      property: "og:title",
      content: "Gated Communities Las Vegas | Staffed-Gate Premium Homes",
    },
    {
      property: "og:description",
      content: "Explore gated communities in Las Vegas with staffed gates, clubhouse amenities, and premium finishes in Summerlin, Henderson, and Red Rock Canyon.",
    },
    {
      property: "og:type",
      content: "website",
    },
    {
      property: "og:url",
      content: "https://heritagestonebridge.com/gated-communities",
    },
    {
      name: "twitter:card",
      content: "summary_large_image",
    },
    {
      name: "twitter:title",
      content: "Gated Communities Las Vegas | Staffed-Gate Premium Homes",
    },
    {
      name: "twitter:description",
      content: "Explore gated communities in Las Vegas with staffed gates, clubhouse amenities, and premium finishes in Summerlin, Henderson, and Red Rock Canyon.",
    },
  ],
};

export default component$(() => {


  return (
    <>
      {/* Hero Section */}
      <InteriorHero
        title="Gated Communities"
        lede="Staffed-gate communities with clubhouse amenities and premium finishes. Call (702) 789-6561."
      />
      <OfficeListingsBelowHero />
      <CommunityFacts />

      {/* AI Gated Content */}
      

      {/* Gated Communities Listings Widget */}



      {/* RealScout Sticky Widget */}
      <RealScoutStickyWidget
        agentEncodedId="QWdlbnQtMjI1MDUw"
        title="Gated Communities"
        subtitle="Call (702) 789-6561"
        priceMin="500000"
        priceMax="2000000"
      />
    </>
  );
});
