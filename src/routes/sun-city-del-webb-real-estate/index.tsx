import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { InteriorHero } from "~/components/community/InteriorHero";
import { OfficeListingsBelowHero } from "~/components/community/OfficeListingsBelowHero";
import { RealScoutStickyWidget } from "~/components/real-estate/RealScoutStickyWidget";

const pageTitle = "Sun City and Del Webb Homes, Las Vegas";
const description =
  "Compare all eight Del Webb 55+ communities in the Las Vegas valley by city, home count, and years built. Call Dr. Jan Duffy: (702) 789-6561.";

export const head: DocumentHead = {
  title: `${pageTitle} | Dr. Jan Duffy`,
  meta: [
    { name: "description", content: description },
    { property: "og:title", content: pageTitle },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { property: "og:url", content: "https://heritagestonebridge.com/sun-city-del-webb-real-estate/" },
  ],
};

export default component$(() => {
  return (
    <>
      <InteriorHero title="Sun City and Del Webb Homes in Las Vegas" lede="Del Webb built eight 55+ communities in the Las Vegas valley. Compare them by city, size, and age." />
      <OfficeListingsBelowHero />

      <section class="bg-white py-16">
        <div class="mx-auto max-w-5xl px-4">
          <h2 class="font-display text-3xl text-hsb-dark">What is the difference between Sun City and Del Webb?</h2>
          <p class="mt-4 max-w-3xl text-lg leading-relaxed text-hsb-text">Del Webb is the builder. Sun City is the name it used for its largest communities. Solera is the name it used for smaller ones. All eight below are age-qualified 55+ communities.</p>
        </div>
      </section>

      <section class="bg-hsb-cream py-16">
        <div class="mx-auto max-w-5xl px-4">
          <h2 class="font-display text-3xl text-hsb-dark">Eight Del Webb communities</h2>
          <div class="mt-8 grid gap-6 md:grid-cols-2">
            <article class="rounded-2xl bg-white p-6 shadow-sm">
              <h3 class="font-display text-xl text-hsb-dark">Sun City Summerlin</h3>
              <p class="mt-1 text-sm text-hsb-muted">Las Vegas · built 1989 to 1999</p>
              <p class="mt-3 text-hsb-text">7,779 homes, four clubhouses, and three 18-hole golf courses.</p>
            </article>
            <article class="rounded-2xl bg-white p-6 shadow-sm">
              <h3 class="font-display text-xl text-hsb-dark">Sun City Anthem</h3>
              <p class="mt-1 text-sm text-hsb-muted">Henderson · built 1998 to 2008</p>
              <p class="mt-3 text-hsb-text">7,144 homes, with the Revere Golf Club nearby.</p>
            </article>
            <article class="rounded-2xl bg-white p-6 shadow-sm">
              <h3 class="font-display text-xl text-hsb-dark">Sun City MacDonald Ranch</h3>
              <p class="mt-1 text-sm text-hsb-muted">Henderson · built 1996 to 2001</p>
              <p class="mt-3 text-hsb-text">2,513 homes, a 36,000-square-foot clubhouse, and an executive golf course.</p>
            </article>
            <article class="rounded-2xl bg-white p-6 shadow-sm">
              <h3 class="font-display text-xl text-hsb-dark">Sun City Aliante</h3>
              <p class="mt-1 text-sm text-hsb-muted">North Las Vegas · built 2003 to 2008</p>
              <p class="mt-3 text-hsb-text">2,028 homes around the Aliante Golf Club.</p>
            </article>
            <article class="rounded-2xl bg-white p-6 shadow-sm">
              <h3 class="font-display text-xl text-hsb-dark">Solera at Anthem</h3>
              <p class="mt-1 text-sm text-hsb-muted">Henderson · built 2003 to 2008</p>
              <p class="mt-3 text-hsb-text">1,822 homes with their own clubhouse in the Anthem area.</p>
            </article>
            <article class="rounded-2xl bg-white p-6 shadow-sm">
              <h3 class="font-display text-xl text-hsb-dark">Solera at Stallion Mountain</h3>
              <p class="mt-1 text-sm text-hsb-muted">Las Vegas · built 2005 to 2014</p>
              <p class="mt-3 text-hsb-text">838 homes with a 10,000-square-foot clubhouse.</p>
            </article>
            <article class="rounded-2xl bg-white p-6 shadow-sm">
              <h3 class="font-display text-xl text-hsb-dark">Del Webb at Lake Las Vegas</h3>
              <p class="mt-1 text-sm text-hsb-muted">Henderson · started 2019</p>
              <p class="mt-3 text-hsb-text">464 homes planned, from 1,579 to 2,736 square feet.</p>
            </article>
            <article class="rounded-2xl bg-white p-6 shadow-sm">
              <h3 class="font-display text-xl text-hsb-dark">Del Webb at North Ranch</h3>
              <p class="mt-1 text-sm text-hsb-muted">North Las Vegas · started 2020</p>
              <p class="mt-3 text-hsb-text">394 homes planned, from 1,285 to 2,010 square feet.</p>
            </article>
          </div>
          <p class="mt-6 text-sm text-hsb-muted">
            Home counts from{" "}
            <a class="underline" href="https://viewvegasnow.com/blog/del-webb-communities-las-vegas-2026" target="_blank" rel="noopener">ViewVegasNow, citing 55places profiles</a>, read January 1, 2027.
          </p>
        </div>
      </section>

      <section class="bg-white py-16">
        <div class="mx-auto max-w-5xl px-4">
          <h2 class="font-display text-3xl text-hsb-dark">How to compare them</h2>
          <ul class="mt-6 list-disc space-y-3 pl-5 text-hsb-text">
            <li>Resale or new: six of the eight are resale only. Ask Del Webb about new homes at the other two.</li>
            <li>Size: a larger community usually has more clubs and recreation centers.</li>
            <li>Dues: ask for the current amount and what it covers.</li>
            <li>Golf: ask whether the course is public and what a round costs.</li>
            <li>Location: drive to your doctor, grocery store, and airport before you decide.</li>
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
        title="55+ listings"
        subtitle="Call (702) 789-6561"
        priceMin="300000"
        priceMax="2000000"
      />
    </>
  );
});
