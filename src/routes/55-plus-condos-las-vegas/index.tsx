import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { InteriorHero } from "~/components/community/InteriorHero";
import { OfficeListingsBelowHero } from "~/components/community/OfficeListingsBelowHero";
import { RealScoutStickyWidget } from "~/components/real-estate/RealScoutStickyWidget";

const pageTitle = "55+ Condos in Las Vegas";
const description =
  "Compare 55+ condos and attached homes in Las Vegas: Terra Bella, Silver Canyon, Trilogy, Siena, and Sun City Summerlin. Call Dr. Jan Duffy: (702) 789-6561.";

export const head: DocumentHead = {
  title: `${pageTitle} | Dr. Jan Duffy`,
  meta: [
    { name: "description", content: description },
    { property: "og:title", content: pageTitle },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { property: "og:url", content: "https://heritagestonebridge.com/55-plus-condos-las-vegas/" },
  ],
};

export default component$(() => {
  return (
    <>
      <InteriorHero title="55+ Condos in Las Vegas" lede="Compare age-qualified communities with condos, villas, or attached homes across the Las Vegas valley." />
      <OfficeListingsBelowHero />

      <section class="bg-white py-16">
        <div class="mx-auto max-w-5xl px-4">
          <h2 class="font-display text-3xl text-hsb-dark">Where are the 55+ condos in Las Vegas?</h2>
          <p class="mt-4 max-w-3xl text-lg leading-relaxed text-hsb-text">Terra Bella at Anthem and Silver Canyon are 55+ condominium communities. Trilogy in Summerlin has attached homes. Sun City Summerlin and Siena mix attached homes with detached houses. Strip high-rises are a separate search.</p>
        </div>
      </section>

      <section class="bg-hsb-cream py-16">
        <div class="mx-auto max-w-5xl px-4">
          <h2 class="font-display text-3xl text-hsb-dark">Communities to compare</h2>
          <div class="mt-8 grid gap-6 md:grid-cols-2">
            <article class="rounded-2xl bg-white p-6 shadow-sm">
              <h3 class="font-display text-xl text-hsb-dark">Terra Bella at Anthem</h3>
              <p class="mt-1 text-sm text-hsb-muted">Henderson</p>
              <p class="mt-3 text-hsb-text">A 55+ condominium community with elevator access and attached garages.</p>
            </article>
            <article class="rounded-2xl bg-white p-6 shadow-sm">
              <h3 class="font-display text-xl text-hsb-dark">Silver Canyon</h3>
              <p class="mt-1 text-sm text-hsb-muted">Las Vegas</p>
              <p class="mt-3 text-hsb-text">A gated 55+ community of 133 condos, built mainly in the late 1990s.</p>
            </article>
            <article class="rounded-2xl bg-white p-6 shadow-sm">
              <h3 class="font-display text-xl text-hsb-dark">Trilogy in Summerlin</h3>
              <p class="mt-1 text-sm text-hsb-muted">Summerlin</p>
              <p class="mt-3 text-hsb-text">354 attached homes behind a staffed gate, with a clubhouse, pool, and pickleball.</p>
            </article>
            <article class="rounded-2xl bg-white p-6 shadow-sm">
              <h3 class="font-display text-xl text-hsb-dark">Siena</h3>
              <p class="mt-1 text-sm text-hsb-muted">Summerlin South</p>
              <p class="mt-3 text-hsb-text">A guard-gated 55+ community of 2,001 single-family homes and villas.</p>
            </article>
            <article class="rounded-2xl bg-white p-6 shadow-sm">
              <h3 class="font-display text-xl text-hsb-dark">Sun City Summerlin</h3>
              <p class="mt-1 text-sm text-hsb-muted">Las Vegas</p>
              <p class="mt-3 text-hsb-text">7,781 homes, including attached homes, with three golf courses.</p>
            </article>
          </div>
          <p class="mt-6 text-sm text-hsb-muted">
            Home counts from{" "}
            <a class="underline" href="https://www.retirebetternow.com/blog/las-vegas-55-communities-complete-guide/" target="_blank" rel="noopener">the RetireBetterNow 55+ guide</a>, read January 1, 2027.
          </p>
        </div>
      </section>

      <section class="bg-white py-16">
        <div class="mx-auto max-w-5xl px-4">
          <h2 class="font-display text-3xl text-hsb-dark">What to check before you buy</h2>
          <ul class="mt-6 list-disc space-y-3 pl-5 text-hsb-text">
            <li>Read the age rule in the governing documents for the exact unit.</li>
            <li>Ask what the monthly dues cover, including roof, exterior, and insurance.</li>
            <li>Ask for the reserve study and any planned special assessment (a one-time HOA charge).</li>
            <li>Ask your lender whether the condo project qualifies for your loan.</li>
            <li>Heritage at Stonebridge has detached homes, not condos.</li>
          </ul>
          <p class="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="tel:702-789-6561" class="rounded-full bg-hsb-primary px-6 py-3 text-center font-medium text-white hover:bg-hsb-primary-dark">
              Call (702) 789-6561
            </a>
            <a href="/heritage-at-stonebridge-homes-for-sale/" class="rounded-full border border-hsb-primary px-6 py-3 text-center font-medium text-hsb-primary hover:bg-hsb-cream">
              See Heritage at Stonebridge homes
            </a>
          </p>
        </div>
      </section>

      <RealScoutStickyWidget
        agentEncodedId="QWdlbnQtMjI1MDUw"
        title="Condo and attached listings"
        subtitle="Call (702) 789-6561"
        propertyTypes="MF"
        priceMin="200000"
        priceMax="1000000"
      />
    </>
  );
});
