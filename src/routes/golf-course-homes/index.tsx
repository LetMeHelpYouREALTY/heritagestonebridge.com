import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { RealScoutStickyWidget } from "~/components/real-estate/RealScoutStickyWidget";
import { OfficeListingsBelowHero } from "~/components/community/OfficeListingsBelowHero";
import { InteriorHero } from "~/components/community/InteriorHero";
import { CommunityFacts } from "~/components/community/CommunityFacts";

export const head: DocumentHead = {
  title: "Golf Course Homes Las Vegas | Fairway Views & Resort Amenities - Dr. Jan Duffy",
  meta: [
    {
      name: "description",
      content: "Find golf course homes in Las Vegas with fairway views and resort amenities in Summerlin, Henderson, and Red Rock Canyon. Call Dr. Jan Duffy at (702) 789-6561.",
    },
    {
      name: "robots",
      content: "index, follow",
    },
    {
      property: "og:title",
      content: "Golf Course Homes Las Vegas | Fairway Views & Resort Amenities",
    },
    {
      property: "og:description",
      content: "Find golf course homes in Las Vegas with fairway views and resort amenities in Summerlin, Henderson, and Red Rock Canyon.",
    },
    {
      property: "og:type",
      content: "website",
    },
    {
      property: "og:url",
      content: "https://heritagestonebridge.com/golf-course-homes",
    },
    {
      name: "twitter:card",
      content: "summary_large_image",
    },
    {
      name: "twitter:title",
      content: "Golf Course Homes Las Vegas | Fairway Views & Resort Amenities",
    },
    {
      name: "twitter:description",
      content: "Find golf course homes in Las Vegas with fairway views and resort amenities in Summerlin, Henderson, and Red Rock Canyon.",
    },
  ],
};

export default component$(() => {


  return (
    <>
      {/* Hero Section */}
      <InteriorHero
        title="Golf Course Homes"
        lede="Fairway views and resort amenities across Summerlin and Henderson. Call (702) 789-6561."
      />
      <OfficeListingsBelowHero />
      <CommunityFacts />

      {/* AI Golf Content */}
      

      {/* Golf Course Homes Listings Widget */}



      {/* RealScout Sticky Widget */}
      <RealScoutStickyWidget
        agentEncodedId="QWdlbnQtMjI1MDUw"
        title="Golf Course Homes"
        subtitle="Call (702) 789-6561"
        priceMin="600000"
        priceMax="3000000"
      />
    </>
  );
});
