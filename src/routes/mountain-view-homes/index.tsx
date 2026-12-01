import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { RealScoutStickyWidget } from "~/components/real-estate/RealScoutStickyWidget";
import { OfficeListingsBelowHero } from "~/components/community/OfficeListingsBelowHero";
import { InteriorHero } from "~/components/community/InteriorHero";
import { CommunityFacts } from "~/components/community/CommunityFacts";

export const head: DocumentHead = {
  title: "Mountain View Homes Las Vegas | Red Rock & Spring Mountains - Dr. Jan Duffy",
  meta: [
    {
      name: "description",
      content: "Find mountain view homes in Las Vegas with Red Rock Canyon and Spring Mountains vistas. Premium listings in Summerlin, Henderson, and Northwest Las Vegas. Call (702) 789-6561.",
    },
    {
      name: "robots",
      content: "index, follow",
    },
    {
      property: "og:title",
      content: "Mountain View Homes Las Vegas | Red Rock & Spring Mountains",
    },
    {
      property: "og:description",
      content: "Find mountain view homes in Las Vegas with Red Rock Canyon and Spring Mountains vistas in Summerlin, Henderson, and Northwest Las Vegas.",
    },
    {
      property: "og:type",
      content: "website",
    },
    {
      property: "og:url",
      content: "https://heritagestonebridge.com/mountain-view-homes",
    },
    {
      name: "twitter:card",
      content: "summary_large_image",
    },
    {
      name: "twitter:title",
      content: "Mountain View Homes Las Vegas | Red Rock & Spring Mountains",
    },
    {
      name: "twitter:description",
      content: "Find mountain view homes in Las Vegas with Red Rock Canyon and Spring Mountains vistas in Summerlin, Henderson, and Northwest Las Vegas.",
    },
  ],
};

export default component$(() => {


  return (
    <>
      {/* Hero Section */}
      <InteriorHero
        title="Mountain View Homes"
        lede="Red Rock and Spring Mountains views across Summerlin West. Call (702) 789-6561 to tour."
      />
      <OfficeListingsBelowHero />
      <CommunityFacts />

      {/* AI Mountain Content */}
      

      {/* Mountain View Homes Listings Widget */}



      {/* RealScout Sticky Widget */}
      <RealScoutStickyWidget
        agentEncodedId="QWdlbnQtMjI1MDUw"
        title="Mountain View Homes"
        subtitle="Call (702) 789-6561"
        priceMin="500000"
        priceMax="2500000"
      />
    </>
  );
});
