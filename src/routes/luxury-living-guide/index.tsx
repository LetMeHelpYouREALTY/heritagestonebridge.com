import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { RealScoutStickyWidget } from "~/components/real-estate/RealScoutStickyWidget";
import { OfficeListingsBelowHero } from "~/components/community/OfficeListingsBelowHero";
import { InteriorHero } from "~/components/community/InteriorHero";
import { CommunityFacts } from "~/components/community/CommunityFacts";

export const head: DocumentHead = {
  title: "Premium Living Guide Las Vegas | 55+ Communities - Dr. Jan Duffy",
  meta: [
    {
      name: "description",
      content: "Guide to premium 55+ living in Las Vegas: clubhouse amenities, staffed-gate communities, and active adult options in Summerlin and Henderson. Call (702) 789-6561.",
    },
    {
      name: "robots",
      content: "index, follow",
    },
    {
      property: "og:title",
      content: "Premium Living Guide Las Vegas | 55+ Communities",
    },
    {
      property: "og:description",
      content: "Guide to premium 55+ living in Las Vegas with clubhouse amenities and staffed-gate communities in Summerlin and Henderson.",
    },
    {
      property: "og:type",
      content: "website",
    },
    {
      property: "og:url",
      content: "https://heritagestonebridge.com/luxury-living-guide",
    },
    {
      name: "twitter:card",
      content: "summary_large_image",
    },
    {
      name: "twitter:title",
      content: "Premium Living Guide Las Vegas | 55+ Communities",
    },
    {
      name: "twitter:description",
      content: "Guide to premium 55+ living in Las Vegas with clubhouse amenities and staffed-gate communities in Summerlin and Henderson.",
    },
  ],
};

export default component$(() => {


  return (
    <>
      {/* Hero Section */}
      <InteriorHero
        title="Premium Living Guide"
        lede="55+ communities with clubhouse amenities in Summerlin and Henderson. Call (702) 789-6561."
      />
      <OfficeListingsBelowHero />
      <CommunityFacts />

      {/* Luxury Guide Content */}
      

      {/* RealScout Sticky Widget */}
      <RealScoutStickyWidget
        agentEncodedId="QWdlbnQtMjI1MDUw"
        title="Premium Living Guide"
        subtitle="Call (702) 789-6561"
        priceMin="600000"
        priceMax="3000000"
      />
    </>
  );
});
