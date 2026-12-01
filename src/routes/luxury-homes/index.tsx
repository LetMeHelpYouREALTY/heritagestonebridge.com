import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { RealScoutStickyWidget } from "~/components/real-estate/RealScoutStickyWidget";
import { OfficeListingsBelowHero } from "~/components/community/OfficeListingsBelowHero";
import { InteriorHero } from "~/components/community/InteriorHero";
import { CommunityFacts } from "~/components/community/CommunityFacts";

export const head: DocumentHead = {
  title: "Premium Homes Las Vegas | Heritage at Stonebridge - Dr. Jan Duffy",
  meta: [
    {
      name: "description",
      content: "Browse premium homes in Las Vegas with high-end finishes and resort amenities in Summerlin, Henderson, and Red Rock Canyon. Dr. Jan Duffy at (702) 789-6561.",
    },
    {
      name: "robots",
      content: "index, follow",
    },
    {
      property: "og:title",
      content: "Premium Homes Las Vegas | Heritage at Stonebridge",
    },
    {
      property: "og:description",
      content: "Browse premium homes in Las Vegas with high-end finishes and resort amenities in Summerlin, Henderson, and Red Rock Canyon.",
    },
    {
      property: "og:type",
      content: "website",
    },
    {
      property: "og:url",
      content: "https://heritagestonebridge.com/luxury-homes",
    },
    {
      name: "twitter:card",
      content: "summary_large_image",
    },
    {
      name: "twitter:title",
      content: "Premium Homes Las Vegas | Heritage at Stonebridge",
    },
    {
      name: "twitter:description",
      content: "Browse premium homes in Las Vegas with high-end finishes and resort amenities in Summerlin, Henderson, and Red Rock Canyon.",
    },
  ],
};

export default component$(() => {


  return (
    <>
      {/* Hero Section */}
      <InteriorHero
        title="Premium Homes"
        lede="High-end finishes and resort amenities in Summerlin West. Call (702) 789-6561."
      />
      <OfficeListingsBelowHero />
      <CommunityFacts />

      {/* AI Luxury Content */}
      

      {/* Luxury Homes Listings Widget */}



      {/* RealScout Sticky Widget */}
      <RealScoutStickyWidget
        agentEncodedId="QWdlbnQtMjI1MDUw"
        title="Premium Homes"
        subtitle="Call (702) 789-6561"
        priceMin="800000"
        priceMax="5000000"
      />
    </>
  );
});
