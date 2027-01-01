import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { PRICE_LINE } from "~/config/market";
import { RealScoutStickyWidget } from "~/components/real-estate/RealScoutStickyWidget";
import { OfficeListingsBelowHero } from "~/components/community/OfficeListingsBelowHero";
import { InteriorHero } from "~/components/community/InteriorHero";

export const head: DocumentHead = {
  title: "55+ Communities in Las Vegas for Sale | Active Adult Homes Available - Dr. Jan Duffy",
  meta: [
    {
      name: "description",
      content: "Browse 55+ communities in Las Vegas for sale with current listings, pricing, and availability. Expert guidance for active adult home buyers. Call (702) 789-6561.",
    },
    {
      name: "robots",
      content: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1",
    },
    {
      name: "canonical",
      content: "https://heritagestonebridge.com/55-plus-communities-las-vegas-for-sale",
    },
    {
      name: "content-type",
      content: "service-page",
    },
    {
      name: "audience",
      content: "adults-55-plus, home-buyers",
    },
    {
      name: "location",
      content: "Las Vegas, Nevada, USA",
    },
    {
      property: "og:title",
      content: "55+ Communities in Las Vegas for Sale | Active Adult Homes Available",
    },
    {
      property: "og:description",
      content: "Browse 55+ communities in Las Vegas for sale with current listings, pricing, and availability.",
    },
    {
      property: "og:type",
      content: "website",
    },
    {
      property: "og:url",
      content: "https://heritagestonebridge.com/55-plus-communities-las-vegas-for-sale",
    },
    {
      name: "twitter:card",
      content: "summary_large_image",
    },
    {
      name: "twitter:title",
      content: "55+ Communities in Las Vegas for Sale | Active Adult Homes Available",
    },
    {
      name: "twitter:description",
      content: "Browse 55+ communities in Las Vegas for sale with current listings, pricing, and availability.",
    },
  ],
};

export default component$(() => {
  // Inject comprehensive schema markup for 55+ communities for sale
  return (
    <>
      {/* Hero Section */}
      <InteriorHero
        title="55+ Communities in Las Vegas for Sale"
        lede="Browse current listings of active adult communities with available homes, pricing, and detailed information"
      />
      <OfficeListingsBelowHero />

      {/* Current Market Overview */}
      <section class="py-16 bg-white">
        <div class="max-w-7xl mx-auto px-4">
          <div class="text-center mb-12">
            <h2 class="font-display text-3xl text-hsb-dark mb-4">Current 55+ Community Market</h2>
            <p class="text-lg text-hsb-text max-w-3xl mx-auto">
              Las Vegas offers a diverse selection of 55+ communities with homes currently available for sale across various price ranges and locations.
            </p>
          </div>
          
          <div class="grid md:grid-cols-3 gap-8 mb-12">
            <div class="bg-white p-6 rounded-lg shadow-lg text-center">
              <h3 class="font-display text-xl text-hsb-dark mb-3">New Construction</h3>
              <p class="text-hsb-muted">Heritage at Stonebridge and other new developments with modern amenities and contemporary designs</p>
            </div>
            <div class="bg-white p-6 rounded-lg shadow-lg text-center">
              <h3 class="font-display text-xl text-hsb-dark mb-3">Resale Market</h3>
              <p class="text-hsb-muted">Communities like Sun City Summerlin with mature amenities and proven track records</p>
            </div>
            <div class="bg-white p-6 rounded-lg shadow-lg text-center">
              <h3 class="font-display text-xl text-hsb-dark mb-3">Luxury Options</h3>
              <p class="text-hsb-muted">High-end communities including Regency at Summerlin and Siena</p>
            </div>
          </div>
        </div>
      </section>

      {/* Available Communities */}
      <section class="py-16 bg-hsb-cream">
        <div class="max-w-7xl mx-auto px-4">
          <div class="text-center mb-12">
            <h2 class="font-display text-3xl text-hsb-dark mb-4">Communities with Homes Currently Available</h2>
            <p class="text-lg text-hsb-text max-w-3xl mx-auto">
              Explore 55+ communities in Las Vegas that currently have homes for sale, from new construction to resale options.
            </p>
          </div>
          
          <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div class="bg-white p-6 rounded-lg shadow-lg">
              <h3 class="font-display text-xl text-hsb-dark mb-3">Heritage at Stonebridge</h3>
              <p class="text-hsb-muted mb-4">Single-story Lennar resale homes in a guard-gated 55+ community</p>
              <ul class="list-disc pl-5 space-y-2 text-hsb-muted mb-4">
                <li>Three home collections available</li>
                <li>{PRICE_LINE}</li>
                <li>Resort-style amenities</li>
                <li>Red Rock Canyon views</li>
                <li>Gated community</li>
                <li>Smart home technology</li>
              </ul>
              <div class="text-lg font-bold text-hsb-primary mb-4">Resale homes</div>
              <a href="/homes-for-sale-stonebridge-summerlin/" class="text-hsb-primary hover:text-hsb-primary-dark font-semibold">View Available Homes →</a>
            </div>
            
            <div class="bg-white p-6 rounded-lg shadow-lg">
              <h3 class="font-display text-xl text-hsb-dark mb-3">Sun City Summerlin</h3>
              <p class="text-hsb-muted mb-4">Resale homes and mature amenities</p>
              <ul class="list-disc pl-5 space-y-2 text-hsb-muted mb-4">
                <li>Multiple golf courses</li>
                <li>Recreation centers</li>
                <li>Active social scene</li>
                <li>Mature landscaping</li>
                <li>Resale homes</li>
              </ul>
              <div class="text-lg font-bold text-hsb-primary mb-4">Resale Homes Available</div>
              <a href="/sun-city-del-webb-real-estate/" class="text-hsb-primary hover:text-hsb-primary-dark font-semibold">View Resale Homes →</a>
            </div>
            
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
              <h3 class="font-display text-xl text-hsb-dark mb-3">Del Webb Communities</h3>
              <p class="text-hsb-muted mb-4">Multiple Del Webb communities with homes available across Las Vegas</p>
              <ul class="list-disc pl-5 space-y-2 text-hsb-muted mb-4">
                <li>Long track record</li>
                <li>Quality construction</li>
                <li>Active lifestyle focus</li>
                <li>Social activities</li>
                <li>Maintenance-free living</li>
                <li>Various price points</li>
              </ul>
              <div class="text-lg font-bold text-hsb-primary mb-4">Multiple Communities Available</div>
              <a href="/sun-city-del-webb-real-estate/" class="text-hsb-primary hover:text-hsb-primary-dark font-semibold">View Del Webb Homes →</a>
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
          </div>
        </div>
      </section>

      {/* Buying Process */}
      <section class="py-16 bg-white">
        <div class="max-w-7xl mx-auto px-4">
          <div class="text-center mb-12">
            <h2 class="font-display text-3xl text-hsb-dark mb-4">How to Buy in a 55+ Community</h2>
            <p class="text-lg text-hsb-text max-w-3xl mx-auto">
              Understanding the buying process for 55+ communities helps ensure a smooth transaction and successful purchase.
            </p>
          </div>
          
          <div class="grid md:grid-cols-2 gap-8 mb-12">
            <div class="bg-hsb-sand p-8 rounded-lg">
              <h3 class="font-display text-2xl text-hsb-dark mb-4">Pre-Purchase Steps</h3>
              <ul class="space-y-3 text-hsb-text mb-6">
                <li class="flex items-center">
                  <span class="w-2 h-2 bg-hsb-primary rounded-full mr-3"></span>
                  Research communities and amenities
                </li>
                <li class="flex items-center">
                  <span class="w-2 h-2 bg-hsb-primary rounded-full mr-3"></span>
                  Get pre-approved for financing
                </li>
                <li class="flex items-center">
                  <span class="w-2 h-2 bg-hsb-primary rounded-full mr-3"></span>
                  Visit communities and model homes
                </li>
                <li class="flex items-center">
                  <span class="w-2 h-2 bg-hsb-primary rounded-full mr-3"></span>
                  Review HOA documents and fees
                </li>
              </ul>
            </div>
            
            <div class="bg-hsb-sand p-8 rounded-lg">
              <h3 class="font-display text-2xl text-hsb-dark mb-4">Purchase Process</h3>
              <ul class="space-y-3 text-hsb-text mb-6">
                <li class="flex items-center">
                  <span class="w-2 h-2 bg-hsb-primary rounded-full mr-3"></span>
                  Make an offer and negotiate terms
                </li>
                <li class="flex items-center">
                  <span class="w-2 h-2 bg-hsb-primary rounded-full mr-3"></span>
                  Complete inspections and appraisals
                </li>
                <li class="flex items-center">
                  <span class="w-2 h-2 bg-hsb-primary rounded-full mr-3"></span>
                  Finalize financing and closing
                </li>
                <li class="flex items-center">
                  <span class="w-2 h-2 bg-hsb-primary rounded-full mr-3"></span>
                  Move in and enjoy your new home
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
          <h2 class="text-3xl font-bold text-white mb-4">Ready to Find Your Perfect 55+ Community?</h2>
          <p class="text-lg text-hsb-sand mb-8 max-w-2xl mx-auto">
            Let Dr. Jan Duffy help you find the ideal 55+ community in Las Vegas with homes currently available for sale.
          </p>
          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="https://drjanduffy.realscout.com/onboarding" target="_blank" rel="noopener" class="bg-white text-hsb-dark px-8 py-4 rounded-lg font-semibold text-lg hover:bg-hsb-sand transition-colors shadow-lg inline-block text-center">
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
        title="55+ Communities for Sale"
        subtitle="Call (702) 789-6561"
        priceMin="300000"
        priceMax="2000000"
      />
    </>
  );
});
