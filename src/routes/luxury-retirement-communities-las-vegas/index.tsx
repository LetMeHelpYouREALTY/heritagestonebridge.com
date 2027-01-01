import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { PRICE_LINE } from "~/config/market";
import { RealScoutStickyWidget } from "~/components/real-estate/RealScoutStickyWidget";
import { OfficeListingsBelowHero } from "~/components/community/OfficeListingsBelowHero";
import { InteriorHero } from "~/components/community/InteriorHero";

export const head: DocumentHead = {
  title: "Luxury Retirement Communities in Las Vegas | Premium Active Adult Living - Dr. Jan Duffy",
  meta: [
    {
      name: "description",
      content: "Compare Las Vegas 55+ communities with larger homes, clubhouses, and golf nearby. Call Dr. Jan Duffy: (702) 789-6561.",
    },
    {
      name: "robots",
      content: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1",
    },
    {
      name: "canonical",
      content: "https://heritagestonebridge.com/luxury-retirement-communities-las-vegas",
    },
    {
      name: "content-type",
      content: "service-page",
    },
    {
      name: "audience",
      content: "adults-55-plus, luxury-buyers, high-net-worth",
    },
    {
      name: "location",
      content: "Las Vegas, Nevada, USA",
    },
    {
      property: "og:title",
      content: "Luxury Retirement Communities in Las Vegas | Premium Active Adult Living",
    },
    {
      property: "og:description",
      content: "Compare Las Vegas 55+ communities with larger homes, clubhouses, and golf nearby. Call Dr. Jan Duffy: (702) 789-6561.",
    },
    {
      property: "og:type",
      content: "website",
    },
    {
      property: "og:url",
      content: "https://heritagestonebridge.com/luxury-retirement-communities-las-vegas",
    },
    {
      name: "twitter:card",
      content: "summary_large_image",
    },
    {
      name: "twitter:title",
      content: "Luxury Retirement Communities in Las Vegas | Premium Active Adult Living",
    },
    {
      name: "twitter:description",
      content: "Compare Las Vegas 55+ communities with larger homes, clubhouses, and golf nearby. Call Dr. Jan Duffy: (702) 789-6561.",
    },
  ],
};

export default component$(() => {
  // Inject comprehensive schema markup for luxury retirement communities
  return (
    <>
      {/* Hero Section */}
      <InteriorHero
        title="Luxury Retirement Communities in Las Vegas"
        lede="Experience the pinnacle of active adult living with premium amenities, concierge services, and unparalleled luxury"
      />
      <OfficeListingsBelowHero />

      {/* Luxury Features */}
      <section class="py-16 bg-white">
        <div class="max-w-7xl mx-auto px-4">
          <div class="text-center mb-12">
            <h2 class="font-display text-3xl text-hsb-dark mb-4">What Defines Luxury Retirement Living?</h2>
            <p class="text-lg text-hsb-text max-w-3xl mx-auto">
              Luxury retirement communities offer the highest level of amenities, services, and lifestyle options to compare.
            </p>
          </div>
          
          <div class="grid md:grid-cols-3 gap-8 mb-12">
            <div class="bg-white p-6 rounded-lg shadow-lg text-center">
              <h3 class="font-display text-xl text-hsb-dark mb-3">Concierge Services</h3>
              <p class="text-hsb-muted">Personalized assistance with reservations, travel planning, event coordination, and daily conveniences</p>
            </div>
            <div class="bg-white p-6 rounded-lg shadow-lg text-center">
              <h3 class="font-display text-xl text-hsb-dark mb-3">Premium Amenities</h3>
              <p class="text-hsb-muted">Private golf courses, spa facilities, gourmet dining, wine cellars, theaters, and limited social spaces</p>
            </div>
            <div class="bg-white p-6 rounded-lg shadow-lg text-center">
              <h3 class="font-display text-xl text-hsb-dark mb-3">Custom Homes</h3>
              <p class="text-hsb-muted">Architectural excellence, high-end finishes, smart home technology, and personalized design options</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Luxury Communities */}
      <section class="py-16 bg-hsb-cream">
        <div class="max-w-7xl mx-auto px-4">
          <div class="text-center mb-12">
            <h2 class="font-display text-3xl text-hsb-dark mb-4">Premier Luxury Retirement Communities</h2>
            <p class="text-lg text-hsb-text max-w-3xl mx-auto">
              Discover Las Vegas's most limited active adult communities offering unparalleled luxury and service.
            </p>
          </div>
          
          <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div class="bg-white p-6 rounded-lg shadow-lg">
              <h3 class="font-display text-xl text-hsb-dark mb-3">Regency at Summerlin</h3>
              <p class="text-hsb-muted mb-4">Guard-gated 55+ community by Toll Brothers in The Cliffs village.</p>
              <ul class="list-disc pl-5 space-y-2 text-hsb-muted mb-4">
                <li>About 450 single-story homes</li>
                <li>Clubhouse of about 22,000 sq ft</li>
                <li>Pool, spa, pickleball, tennis, and bocce</li>
              </ul>
              <p class="text-lg font-bold text-hsb-primary">Ask for current sold prices</p>
            </div>
            
            <div class="bg-white p-6 rounded-lg shadow-lg">
              <h3 class="font-display text-xl text-hsb-dark mb-3">Siena</h3>
              <p class="text-hsb-muted mb-4">Guard-gated 55+ community in Summerlin South.</p>
              <ul class="list-disc pl-5 space-y-2 text-hsb-muted mb-4">
                <li>2,001 single-family homes and villas</li>
                <li>16,000 sq ft health and fitness center</li>
                <li>Public 18-hole Siena Golf Club</li>
              </ul>
              <p class="text-lg font-bold text-hsb-primary">Ask for current sold prices</p>
            </div>
            
            <div class="bg-white p-6 rounded-lg shadow-lg">
              <h3 class="font-display text-xl text-hsb-dark mb-3">Trilogy in Summerlin</h3>
              <p class="text-hsb-muted mb-4">55+ community of attached homes by Shea Homes, started in 2017.</p>
              <ul class="list-disc pl-5 space-y-2 text-hsb-muted mb-4">
                <li>354 attached homes</li>
                <li>Outlook Club with pool and fitness</li>
                <li>Pickleball, bocce, and a dog park</li>
              </ul>
              <p class="text-lg font-bold text-hsb-primary">Ask for current sold prices</p>
            </div>
            
            <div class="bg-white p-6 rounded-lg shadow-lg">
              <h3 class="font-display text-xl text-hsb-dark mb-3">Heritage at Stonebridge</h3>
              <p class="text-hsb-muted mb-4">Single-story Lennar homes, opened in 2021, with a private clubhouse.</p>
              <ul class="list-disc pl-5 space-y-2 text-hsb-muted mb-4">
                <li>Single-story resale homes</li>
                <li>Everything's Included®</li>
                <li>Smart home technology</li>
                <li>Resort-style amenities</li>
                <li>Red Rock Canyon views</li>
                <li>Gated community</li>
              </ul>
              <div class="text-lg font-bold text-hsb-primary mb-4">{PRICE_LINE}</div>
              <a href="/homes-for-sale-stonebridge-summerlin/" class="text-hsb-primary hover:text-hsb-primary-dark font-semibold">View Stonebridge Homes →</a>
            </div>
            
            <div class="bg-white p-6 rounded-lg shadow-lg">
              <h3 class="font-display text-xl text-hsb-dark mb-3">Del Webb at Lake Las Vegas</h3>
              <p class="text-hsb-muted mb-4">Del Webb 55+ community in Henderson, started in 2019.</p>
              <ul class="list-disc pl-5 space-y-2 text-hsb-muted mb-4">
                <li>464 homes planned</li>
                <li>1,579 to 2,736 sq ft</li>
                <li>Clubhouse, pool, tennis, and pickleball</li>
              </ul>
              <p class="text-lg font-bold text-hsb-primary">Ask for current sold prices</p>
            </div>
            
            <div class="bg-white p-6 rounded-lg shadow-lg">
              <h3 class="font-display text-xl text-hsb-dark mb-3">Sun City Anthem</h3>
              <p class="text-hsb-muted mb-4">Del Webb 55+ community in the south Henderson hills.</p>
              <ul class="list-disc pl-5 space-y-2 text-hsb-muted mb-4">
                <li>7,144 homes built 1998 to 2008</li>
                <li>Several recreation centers</li>
                <li>Revere Golf Club nearby</li>
              </ul>
              <p class="text-lg font-bold text-hsb-primary">Ask for current sold prices</p>
            </div>
          </div>
        </div>
      </section>

      {/* Luxury Lifestyle Services */}
      <section class="py-16 bg-white">
        <div class="max-w-7xl mx-auto px-4">
          <div class="text-center mb-12">
            <h2 class="font-display text-3xl text-hsb-dark mb-4">Luxury Lifestyle Services</h2>
            <p class="text-lg text-hsb-text max-w-3xl mx-auto">
              Experience the highest level of service and convenience with personalized amenities designed for residents.
            </p>
          </div>
          
          <div class="grid md:grid-cols-2 gap-8 mb-12">
            <div class="bg-hsb-sand p-8 rounded-lg">
              <h3 class="font-display text-2xl text-hsb-dark mb-4">Services to Ask About</h3>
              <ul class="space-y-3 text-hsb-text mb-6">
                <li class="flex items-center">
                  <span class="w-2 h-2 bg-hsb-primary rounded-full mr-3"></span>
                  Restaurant reservations and event planning
                </li>
                <li class="flex items-center">
                  <span class="w-2 h-2 bg-hsb-primary rounded-full mr-3"></span>
                  Travel coordination and transportation
                </li>
                <li class="flex items-center">
                  <span class="w-2 h-2 bg-hsb-primary rounded-full mr-3"></span>
                  Personal shopping and delivery services
                </li>
                <li class="flex items-center">
                  <span class="w-2 h-2 bg-hsb-primary rounded-full mr-3"></span>
                  Home maintenance and housekeeping
                </li>
              </ul>
            </div>
            
            <div class="bg-hsb-sand p-8 rounded-lg">
              <h3 class="font-display text-2xl text-hsb-dark mb-4">Amenities to Compare</h3>
              <ul class="space-y-3 text-hsb-text mb-6">
                <li class="flex items-center">
                  <span class="w-2 h-2 bg-hsb-primary rounded-full mr-3"></span>
                  Private golf courses and tennis courts
                </li>
                <li class="flex items-center">
                  <span class="w-2 h-2 bg-hsb-primary rounded-full mr-3"></span>
                  Spa facilities and wellness centers
                </li>
                <li class="flex items-center">
                  <span class="w-2 h-2 bg-hsb-primary rounded-full mr-3"></span>
                  Gourmet dining and wine cellars
                </li>
                <li class="flex items-center">
                  <span class="w-2 h-2 bg-hsb-primary rounded-full mr-3"></span>
                  Private theaters and entertainment spaces
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* RealScout Widgets */}

      {/* Call to Action */}
      <section class="bg-hsb-dark py-16">
        <div class="max-w-7xl mx-auto px-4 text-center">
          <h2 class="text-3xl font-bold text-white mb-4">Ready to Experience Luxury Retirement Living?</h2>
          <p class="text-lg text-hsb-sand mb-8 max-w-2xl mx-auto">
            Let Dr. Jan Duffy help you discover Las Vegas's most limited luxury retirement communities with premium amenities and concierge services.
          </p>
          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="https://drjanduffy.realscout.com/onboarding" target="_blank" rel="noopener" class="bg-white text-hsb-primary px-8 py-4 rounded-lg font-semibold text-lg hover:bg-hsb-sand transition-colors shadow-lg inline-block text-center">
              Start Your Search
            </a>
            <a href="tel:702-789-6561" class="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-hsb-primary-dark transition-colors shadow-lg inline-block text-center">
              Call (702) 789-6561
            </a>
          </div>
        </div>
      </section>

      {/* RealScout Sticky Widget */}
      <RealScoutStickyWidget
        agentEncodedId="QWdlbnQtMjI1MDUw"
        title="Luxury Retirement Communities"
        subtitle="Call (702) 789-6561"
        priceMin="800000"
        priceMax="5000000"
      />
    </>
  );
});
