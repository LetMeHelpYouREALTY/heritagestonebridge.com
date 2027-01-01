import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { NapBlock } from "~/components/nap/NapBlock";
import { business } from "~/config/business";
import { OfficeListingsBelowHero } from "~/components/community/OfficeListingsBelowHero";

export const head: DocumentHead = {
  title: `Privacy Policy | Heritage Stonebridge`,
  meta: [
    {
      name: "description",
      content: `Privacy policy for ${business.name}. Contact ${business.telephoneDisplay}.`,
    },
  ],
};

export default component$(() => {
  return (
    <>
    <article class="max-w-3xl mx-auto px-4 pt-16">
      <h1 class="text-4xl font-bold text-hsb-dark mb-6">Privacy Policy</h1>
    </article>
    <OfficeListingsBelowHero />
    <article class="max-w-3xl mx-auto px-4 pb-16">
      <p class="text-hsb-muted mb-8">
        {business.name} respects your privacy. This page describes how we handle contact
        information submitted through heritagestonebridge.com.
      </p>
      <NapBlock />
      <div class="prose prose-gray mt-8 space-y-4 text-hsb-text">
        <p>
          Information you send through this website — including name, phone, email, and property
          questions — is used to respond to your real estate inquiry. We do not sell your contact
          information.
        </p>
        <p>
          Questions about this policy: call{" "}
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
