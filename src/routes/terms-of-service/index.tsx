import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { NapBlock } from "~/components/nap/NapBlock";
import { business } from "~/config/business";
import { OfficeListingsBelowHero } from "~/components/community/OfficeListingsBelowHero";

export const head: DocumentHead = {
  title: `Terms of Service | Heritage Stonebridge`,
  meta: [
    {
      name: "description",
      content: `Terms of service for ${business.name}. Contact ${business.telephoneDisplay}.`,
    },
  ],
};

export default component$(() => {
  return (
    <>
    <article class="max-w-3xl mx-auto px-4 pt-16">
      <h1 class="text-4xl font-bold text-hsb-dark mb-6">Terms of Service</h1>
    </article>
    <OfficeListingsBelowHero />
    <article class="max-w-3xl mx-auto px-4 pb-16">
      <p class="text-hsb-muted mb-8">
        Use of heritagestonebridge.com is subject to these terms. Real estate services are provided
        by Dr. Jan Duffy with {business.broker}.
      </p>
      <NapBlock />
      <div class="mt-8 space-y-4 text-hsb-text">
        <p>
          Listings, prices, and availability change. Confirm current information before making a
          decision. Nevada Real Estate License #{business.license}.
        </p>
        <p>
          Contact:{" "}
          <a href={business.telephoneHref} class="text-hsb-primary hover:underline">
            {business.telephoneDisplay}
          </a>
          .
        </p>
      </div>
    </article>
    </>
  );
});
