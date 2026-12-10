import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { CalendlyStrip } from "~/components/calendly/CalendlyStrip";
import { RealScoutStickyWidget } from "~/components/real-estate/RealScoutStickyWidget";
import { AgentPortrait } from "~/components/community/AgentPortrait";
import { CommunityGallery } from "~/components/community/CommunityGallery";
import { FeaturedListingCard } from "~/components/community/FeaturedListingCard";
import { OfficeListingsBelowHero } from "~/components/community/OfficeListingsBelowHero";
import { business } from "~/config/business";
import {
  DEFAULT_OG_IMAGE,
  community,
  communityPhoto,
  HERO_IMAGE,
  faqJsonLd,
} from "~/config/community";

const homeFaqs = [
  {
    question: "Where is Heritage at Stonebridge?",
    answer:
      "Heritage at Stonebridge is a guard-gated 55+ Lennar community in Summerlin West, Las Vegas, ZIP 89138. Dr. Jan Duffy helps buyers and sellers with tours and MLS listings tied to this neighborhood.",
  },
  {
    question: "How many homes are in the community?",
    answer: `The community site lists ${community.homes} single-story Lennar homes with a staffed gate and an on-site clubhouse.`,
  },
  {
    question: "Is Heritage at Stonebridge part of Summerlin?",
    answer:
      "Yes. It sits in the village of Stonebridge, in the Summerlin West part of the Summerlin master plan.",
  },
  {
    question: "How close is Heritage to Red Rock Canyon and Downtown Summerlin?",
    answer:
      "Both are nearby. Red Rock Canyon National Conservation Area, Downtown Summerlin, and the Summerlin Library are the stops buyers ask about first.",
  },
  {
    question: "What is life like inside the gates?",
    answer:
      "Residents use a staffed gatehouse, not a shared code. The clubhouse area includes pools, fitness, pickleball, bocce, and walking paths within the neighborhood.",
  },
  {
    question: "How do I start with Dr. Jan Duffy?",
    answer: `Call or text ${business.telephoneDisplay}. Dr. Jan Duffy, licensed since 2008, works with buyers and sellers inside Heritage at Stonebridge. Office hours: ${business.hoursDisplay}.`,
  },
] as const;

const homeFaqScript = faqJsonLd(homeFaqs);
export default component$(() => {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={homeFaqScript} />
      <section class="relative isolate flex min-h-[640px] items-end overflow-hidden bg-hsb-dark text-white md:min-h-[86vh]">
        <img
          src={HERO_IMAGE.mobile}
          srcset={HERO_IMAGE.srcset}
          sizes="100vw"
          alt={communityPhoto("clubhouse-exterior").alt}
          width={800}
          height={450}
          fetchPriority="high"
          class="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div class="absolute inset-0 -z-10 bg-gradient-to-t from-hsb-dark via-hsb-dark/60 to-hsb-dark/10" />
        <div class="absolute inset-0 -z-10 hidden bg-gradient-to-r from-hsb-dark/70 via-hsb-dark/20 to-transparent md:block" />
        <div class="mx-auto w-full max-w-7xl px-5 pb-16 pt-32 md:px-8 md:pb-24">
          <div class="flex items-center gap-4">
            <span class="h-px w-10 bg-hsb-accent-light" aria-hidden="true" />
            <p class="text-xs font-medium uppercase tracking-[0.2em] text-hsb-sand md:tracking-[0.28em]">
              Summerlin West · Las Vegas, NV 89138
            </p>
          </div>
          <h1 class="mt-6 max-w-4xl font-display text-5xl leading-[1.02] tracking-tight md:text-7xl lg:text-8xl">
            Heritage at Stonebridge
          </h1>
          <p class="mt-6 max-w-xl text-lg font-normal leading-relaxed text-white/85 md:text-xl">
            Heritage at Stonebridge is in the village of Stonebridge, Summerlin West, Las Vegas, NV
            89138. It has 421 guard-gated, age-qualified 55+ homes.
          </p>
          <div class="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <a
              href="/buy-heritage-at-stonebridge/"
              class="inline-flex min-h-12 items-center justify-center bg-white px-8 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-hsb-dark transition-colors hover:bg-hsb-sand"
            >
              Buy in Heritage
            </a>
            <a
              href="/sell-heritage-at-stonebridge/"
              class="inline-flex min-h-12 items-center justify-center border border-white/70 px-8 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:border-white hover:bg-white hover:text-hsb-dark"
            >
              Sell in Heritage
            </a>
            <a
              href={business.telephoneHref}
              class="inline-flex min-h-12 items-center justify-center gap-2 px-2 py-4 text-base font-medium text-white underline decoration-hsb-accent-light decoration-1 underline-offset-8 hover:decoration-white sm:ml-2"
            >
              Call {business.telephoneDisplay}
            </a>
          </div>
        </div>
      </section>
      <FeaturedListingCard />
      <OfficeListingsBelowHero />

      <section class="bg-hsb-cream py-20 md:py-28">
        <div class="mx-auto grid max-w-7xl gap-12 px-4 lg:grid-cols-[1.1fr_0.9fr] lg:items-start lg:gap-20">
          <div>
            <p class="text-sm font-semibold uppercase tracking-[0.15em] text-hsb-accent">
              About the business
            </p>
            <h2 class="mt-4 font-display text-4xl leading-tight text-hsb-dark md:text-5xl">{business.name}</h2>
            <p class="mt-8 max-w-2xl text-lg leading-8 text-hsb-text">{business.description}</p>
          </div>
          <aside class="border border-hsb-border bg-white p-8 md:p-10">
            <AgentPortrait size="lg" />
            <p class="mt-6 text-sm uppercase tracking-[0.14em] text-hsb-muted">{business.category}</p>
            <p class="mt-1 text-sm text-hsb-muted">{business.additionalCategory}</p>
            <p class="mt-6 text-hsb-text">Service area: Las Vegas, NV 89138 and Summerlin West</p>
            <p class="mt-4 text-hsb-text">{business.hoursDisplay}</p>
            <p class="mt-6 text-sm text-hsb-muted">
              Wheelchair accessible parking lot. Wheelchair accessible entrance.
            </p>
            <div class="mt-6 flex flex-col gap-3">
              <a
                href={business.telephoneHref}
                class="rounded-full bg-hsb-primary px-6 py-3 text-center font-semibold text-white hover:bg-hsb-primary-dark"
              >
                Call {business.telephoneDisplay}
              </a>
              <a
                href={business.smsHref}
                class="rounded-full border border-hsb-border px-6 py-3 text-center font-semibold text-hsb-primary hover:bg-hsb-sand"
              >
                Text {business.telephoneDisplay}
              </a>
            </div>
          </aside>
        </div>
      </section>

      <section class="bg-white py-20 md:py-28">
        <div class="mx-auto max-w-7xl px-4">
          <div class="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p class="text-sm font-semibold uppercase tracking-[0.15em] text-hsb-accent">
                Inside the gate
              </p>
              <h2 class="mt-4 font-display text-4xl leading-tight text-hsb-dark md:text-5xl">The clubhouse and grounds</h2>
            </div>
            <div class="flex flex-wrap gap-4 text-sm font-semibold">
              <a class="text-hsb-primary underline" href="/amenities/">
                Clubhouse amenities
              </a>
              <a class="text-hsb-primary underline" href="/nearby/">
                Restaurants, parks, and parking nearby
              </a>
            </div>
          </div>
          <CommunityGallery />
        </div>
      </section>

      {/* Why Choose Heritage Section */}
      <section class="border-t border-hsb-border bg-hsb-cream py-20 md:py-28">
        <div class="mx-auto max-w-7xl px-4">
          <div class="max-w-2xl">
            <p class="text-sm font-semibold uppercase tracking-[0.15em] text-hsb-accent">
              The community
            </p>
            <h2 class="mt-4 font-display text-4xl leading-tight text-hsb-dark md:text-5xl">
              Why Choose Heritage at Stonebridge?
            </h2>
            <p class="mt-6 text-lg text-hsb-text">421 Lennar homes and a staffed gate.</p>
          </div>
          <div class="mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-12">
            <div class="border-t border-hsb-accent-light pt-6">
              <h3 class="font-display text-2xl leading-snug text-hsb-dark">Three Home Collections</h3>
              <p class="mt-3 leading-7 text-hsb-muted">Cromwell (1,232-1,422 sq ft), Stirling (1,747-2,236 sq ft), and Evander (2,515-2,873 sq ft)</p>
            </div>
            <div class="border-t border-hsb-accent-light pt-6">
              <h3 class="font-display text-2xl leading-snug text-hsb-dark">Lennar Everything's Included</h3>
              <p class="mt-3 leading-7 text-hsb-muted">Popular features and upgrades included at no extra cost</p>
            </div>
            <div class="border-t border-hsb-accent-light pt-6">
              <h3 class="font-display text-2xl leading-snug text-hsb-dark">Red Rock Canyon Views</h3>
              <p class="mt-3 leading-7 text-hsb-muted">Stunning mountain backdrop with easy access to outdoor recreation</p>
            </div>
            <div class="border-t border-hsb-accent-light pt-6">
              <h3 class="font-display text-2xl leading-snug text-hsb-dark">Today's prices</h3>
              <p class="mt-3 leading-7 text-hsb-muted">List prices change with the MLS. Call (702) 789-6561 for the homes on the market now.</p>
            </div>
          </div>
        </div>
      </section>

      <section class="bg-white py-20 md:py-28">
        <div class="mx-auto grid max-w-7xl gap-12 px-4 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <p class="text-sm font-semibold uppercase tracking-[0.15em] text-hsb-accent">
              Questions
            </p>
            <h2 class="mt-4 font-display text-4xl leading-tight text-hsb-dark md:text-5xl">
              Heritage at Stonebridge questions
            </h2>
            <p class="mt-6 max-w-md text-lg text-hsb-text">
              Straight answers about buying, selling, and living in this Summerlin West 55+ community.
            </p>
          </div>
          <div class="divide-y divide-hsb-border border-y border-hsb-border">
            {homeFaqs.map((item) => (
              <article key={item.question} class="py-8">
                <h3 class="font-display text-2xl leading-snug text-hsb-dark">{item.question}</h3>
                <p class="mt-3 leading-7 text-hsb-text">{item.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section class="bg-hsb-dark py-24 md:py-32">
        <div class="max-w-7xl mx-auto px-5 text-center md:px-8">
          <h2 class="font-display text-4xl text-white mb-6 md:text-6xl">Tour Heritage at Stonebridge</h2>
          <p class="text-lg text-hsb-sand mb-10 max-w-2xl mx-auto">
            421 homes. Staffed gate. Pick a time to tour, or call (702) 789-6561.
          </p>
          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/buy-heritage-at-stonebridge/"
              class="bg-white text-hsb-dark px-8 py-4 text-sm font-semibold uppercase tracking-[0.18em] hover:bg-hsb-sand transition-colors inline-block text-center"
            >
              Buy a home
            </a>
            <a
              href="tel:+17027896561"
              class="border border-white/70 text-white px-8 py-4 text-sm font-semibold uppercase tracking-[0.18em] hover:bg-white hover:text-hsb-dark transition-colors inline-block text-center"
            >
              Call (702) 789-6561
            </a>
          </div>
          <CalendlyStrip dark />
        </div>
      </section>

      <RealScoutStickyWidget
                agentEncodedId="QWdlbnQtMjI1MDUw"
                title="Featured Listings"
                subtitle="Call (702) 789-6561"
                priceMin="600000"
                priceMax="900000"
              />
    </>
  );
});

export const head: DocumentHead = {
  title: "Heritage at Stonebridge | Village of Stonebridge, Summerlin West",
  meta: [
    {
      name: "description",
      content:
        "Heritage at Stonebridge is in the village of Stonebridge, Summerlin West, Las Vegas, NV 89138. 421 guard-gated, age-qualified 55+ Lennar homes. Call (702) 789-6561.",
    },
    // Enhanced Meta Tags for AI & Search Engine Understanding
    {
      name: "robots",
      content: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1",
    },
    {
      name: "googlebot",
      content: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1",
    },
    {
      name: "bingbot",
      content: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1",
    },
    // Canonical URL
    {
      name: "canonical",
      content: "https://heritagestonebridge.com/",
    },
    // AI-Friendly Content Tags
    {
      name: "content-type",
      content: "real-estate-community",
    },
    {
      name: "audience",
      content: "adults-55-plus",
    },
    {
      name: "location",
      content: "Las Vegas, Nevada, USA",
    },
    {
      name: "community-type",
      content: "age-qualified-55-plus",
    },
    // Open Graph for social sharing
    {
      property: "og:title",
      content: "Heritage at Stonebridge | Village of Stonebridge, Summerlin West",
    },
    {
      property: "og:description",
      content:
        "Heritage at Stonebridge is in the village of Stonebridge, Summerlin West, Las Vegas, NV 89138. 421 guard-gated, age-qualified 55+ Lennar homes. Call (702) 789-6561.",
    },
    {
      property: "og:image",
      content: DEFAULT_OG_IMAGE,
    },
    {
      property: "og:image:width",
      content: "1920",
    },
    {
      property: "og:image:height",
      content: "1080",
    },
    {
      property: "og:type",
      content: "website",
    },
    {
      property: "og:url",
      content: "https://heritagestonebridge.com",
    },
    {
      property: "og:site_name",
      content: business.name,
    },
    {
      property: "og:locale",
      content: "en_US",
    },
    // Local SEO
    {
      name: "geo.region",
      content: "US-NV",
    },
    {
      name: "geo.placename",
      content: "Las Vegas, Nevada",
    },
    {
      name: "geo.position",
      content: `${business.geo.latitude};${business.geo.longitude}`,
    },
    {
      name: "twitter:card",
      content: "summary_large_image",
    },
    {
      name: "twitter:site",
      content: "@heritage_stonebridge",
    },
    {
      name: "twitter:image",
      content: DEFAULT_OG_IMAGE,
    },
    {
      name: "twitter:title",
      content: "Heritage at Stonebridge | Village of Stonebridge, Summerlin West",
    },
    {
      name: "twitter:description",
      content:
        "Heritage at Stonebridge is in the village of Stonebridge, Summerlin West, Las Vegas, NV 89138. 421 guard-gated, age-qualified 55+ Lennar homes. Call (702) 789-6561.",
    },
    {
      name: "author",
      content: "Dr. Jan Duffy",
    },
    {
      name: "viewport",
      content: "width=device-width, initial-scale=1.0",
    },
  ],
  links: [
    {
      rel: "canonical",
      href: "https://heritagestonebridge.com",
    },
    {
      rel: "preload",
      as: "image",
      href: HERO_IMAGE.mobile,
      imagesrcset: HERO_IMAGE.srcset,
      imagesizes: "100vw",
    },
  ],
};
