import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { PRICE_LINE } from "~/config/market";
import { RealScoutStickyWidget } from "~/components/real-estate/RealScoutStickyWidget";
import { OfficeListingsBelowHero } from "~/components/community/OfficeListingsBelowHero";
import { InteriorHero } from "~/components/community/InteriorHero";

export const head: DocumentHead = {
  title: "Best 55+ Communities in Las Vegas, Compared | Dr. Jan Duffy",
  meta: [
    {
      name: "description",
      content: "Compare 55+ communities in Las Vegas by location, home size, and amenities with Dr. Jan Duffy. Call (702) 789-6561.",
    },
    {
      name: "robots",
      content: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1",
    },
    {
      name: "canonical",
      content: "https://heritagestonebridge.com/best-55-plus-communities-las-vegas",
    },
    {
      name: "content-type",
      content: "service-page",
    },
    {
      name: "audience",
      content: "adults-55-plus, luxury-buyers",
    },
    {
      name: "location",
      content: "Las Vegas, Nevada, USA",
    },
    {
      property: "og:title",
      content: "Best 55+ Communities in Las Vegas, Compared",
    },
    {
      property: "og:description",
      content: "Compare 55+ communities in Las Vegas by location, home size, and amenities.",
    },
    {
      property: "og:type",
      content: "website",
    },
    {
      property: "og:url",
      content: "https://heritagestonebridge.com/best-55-plus-communities-las-vegas",
    },
    {
      name: "twitter:card",
      content: "summary_large_image",
    },
    {
      name: "twitter:title",
      content: "Best 55+ Communities in Las Vegas, Compared",
    },
    {
      name: "twitter:description",
      content: "Compare 55+ communities in Las Vegas by location, home size, and amenities.",
    },
  ],
};

export default component$(() => {
  // Inject comprehensive schema markup for best 55+ communities
  return (
    <>
      {/* Hero Section */}
      <InteriorHero
        title="Best 55+ Communities in Las Vegas"
        lede="Compare Las Vegas 55+ communities by location, home size, and amenities"
      />
      <OfficeListingsBelowHero />

      {/* Ranking Criteria */}
      <section class="py-16 bg-white">
        <div class="max-w-7xl mx-auto px-4">
          <div class="text-center mb-12">
            <h2 class="font-display text-3xl text-hsb-dark mb-4">How We Rank the Best 55+ Communities</h2>
            <p class="text-lg text-hsb-text max-w-3xl mx-auto">
              Our comprehensive evaluation considers amenities, location, value, lifestyle, and resident satisfaction to identify Las Vegas's premier active adult communities.
            </p>
          </div>
          
          <div class="grid md:grid-cols-3 gap-8 mb-12">
            <div class="bg-white p-6 rounded-lg shadow-lg text-center">
              <h3 class="font-display text-xl text-hsb-dark mb-3">Amenities & Facilities</h3>
              <p class="text-hsb-muted">Quality and variety of recreational facilities, clubhouses, fitness centers, and social spaces</p>
            </div>
            <div class="bg-white p-6 rounded-lg shadow-lg text-center">
              <h3 class="font-display text-xl text-hsb-dark mb-3">Location & Access</h3>
              <p class="text-hsb-muted">Proximity to shopping, dining, healthcare, entertainment, and transportation</p>
            </div>
            <div class="bg-white p-6 rounded-lg shadow-lg text-center">
              <h3 class="font-display text-xl text-hsb-dark mb-3">Value & Investment</h3>
              <p class="text-hsb-muted">Price-to-value ratio, HOA fees, resale potential, and overall cost of living</p>
            </div>
          </div>
        </div>
      </section>

      {/* Communities */}
      <section class="py-16 bg-hsb-cream">
        <div class="max-w-7xl mx-auto px-4">
          <div class="text-center mb-12">
            <h2 class="font-display text-3xl text-hsb-dark mb-4">55+ Communities in Las Vegas</h2>
            <p class="text-lg text-hsb-text max-w-3xl mx-auto">
              Three Summerlin options that differ by size, age, and setting. They are not ranked.
            </p>
          </div>
          
          <div class="space-y-8">
            {/* Heritage at Stonebridge */}
            <div class="bg-white p-8 rounded-lg shadow-lg">
              <div class="flex items-center mb-6">
                <h3 class="font-display text-2xl text-hsb-dark">Heritage at Stonebridge</h3>
              </div>
              <div class="grid md:grid-cols-2 gap-8">
                <div>
                  <p class="text-hsb-muted mb-4">Lennar-built 55+ community in Summerlin with Everything's Included® features and stunning Red Rock Canyon views.</p>
                  <ul class="list-disc pl-5 space-y-2 text-hsb-muted mb-4">
                    <li>Three home collections (Cromwell, Stirling, Evander)</li>
                    <li>8,000 sq ft clubhouse with fitness center</li>
                    <li>Resort-style pool & heated lap pool</li>
                    <li>Pickleball & bocce courts</li>
                    <li>Gated community with RV parking</li>
                    <li>Smart home technology included</li>
                  </ul>
                  <div class="text-lg font-bold text-hsb-primary mb-4">{PRICE_LINE}</div>
                </div>
                <div class="bg-hsb-sand p-6 rounded-lg">
                  <h4 class="text-lg font-bold text-hsb-dark mb-3">Why buyers look here</h4>
                  <ul class="list-disc pl-5 space-y-2 text-hsb-text">
                    <li>Homes built from 2022 to 2025</li>
                    <li>Prime Summerlin location</li>
                    <li>Red Rock Canyon views</li>
                    <li>Lennar Everything's Included®</li>
                  </ul>
                </div>
              </div>
              <a href="/homes-for-sale-stonebridge-summerlin/" class="text-hsb-primary hover:text-hsb-primary-dark font-semibold">View Heritage at Stonebridge Homes →</a>
            </div>

            {/* Sun City Summerlin */}
            <div class="bg-white p-8 rounded-lg shadow-lg">
              <div class="flex items-center mb-6">
                <h3 class="font-display text-2xl text-hsb-dark">Sun City Summerlin</h3>
              </div>
              <div class="grid md:grid-cols-2 gap-8">
                <div>
                  <p class="text-hsb-muted mb-4">The largest 55+ community in the valley, with 7,781 homes.</p>
                  <ul class="list-disc pl-5 space-y-2 text-hsb-muted mb-4">
                    <li>Multiple golf courses</li>
                    <li>Recreation centers and pools</li>
                    <li>Extensive social clubs</li>
                    <li>Mature landscaping</li>
                    <li>Resale homes</li>
                  </ul>
                  <div class="text-lg font-bold text-hsb-primary mb-4">Ask for current sold prices</div>
                </div>
                <div class="bg-hsb-sand p-6 rounded-lg">
                  <h4 class="text-lg font-bold text-hsb-dark mb-3">What stands out at Sun City Summerlin</h4>
                  <ul class="list-disc pl-5 space-y-2 text-hsb-text">
                    <li>Long track record</li>
                    <li>Multiple golf courses</li>
                    <li>Extensive amenities</li>
                    <li>Active social scene</li>
                    <li>Prime Summerlin location</li>
                    <li>Resale homes in many sizes</li>
                  </ul>
                </div>
              </div>
              <a href="/sun-city-del-webb-real-estate/" class="text-hsb-primary hover:text-hsb-primary-dark font-semibold">View Sun City Summerlin Homes →</a>
            </div>

            {/* Regency at Summerlin */}
            <div class="bg-white p-8 rounded-lg shadow-lg">
              <div class="flex items-center mb-6">
                <h3 class="font-display text-2xl text-hsb-dark">Regency at Summerlin</h3>
              </div>
              <div class="grid md:grid-cols-2 gap-8">
                <div>
                  <p class="text-hsb-muted mb-4">Guard-gated 55+ community by Toll Brothers in The Cliffs village.</p>
                  <ul class="list-disc pl-5 space-y-2 text-hsb-muted mb-4">
                    <li>About 450 single-story homes</li>
                    <li>Clubhouse of about 22,000 sq ft</li>
                    <li>Pool and spa</li>
                    <li>Pickleball, tennis, and bocce</li>
                  </ul>
                  <div class="text-lg font-bold text-hsb-primary mb-4">Ask for current sold prices</div>
                </div>
                <div class="bg-hsb-sand p-6 rounded-lg">
                  <h4 class="text-lg font-bold text-hsb-dark mb-3">What stands out at Regency</h4>
                  <ul class="list-disc pl-5 space-y-2 text-hsb-text">
                    <li>Newer single-story homes</li>
                    <li>Guard-gated entry</li>
                    <li>Smaller than Sun City Summerlin</li>
                  </ul>
                </div>
              </div>
              <a href="/summerlin-homes/" class="text-hsb-primary hover:text-hsb-primary-dark font-semibold">View Regency at Summerlin Homes →</a>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Guide */}
      <section class="py-16 bg-white">
        <div class="max-w-7xl mx-auto px-4">
          <div class="text-center mb-12">
            <h2 class="font-display text-3xl text-hsb-dark mb-4">Community Comparison Guide</h2>
            <p class="text-lg text-hsb-text max-w-3xl mx-auto">
              Compare the top 55+ communities based on key factors to find the perfect match for your lifestyle and budget.
            </p>
          </div>
          
          <div class="overflow-x-auto">
            <table class="w-full bg-white rounded-lg shadow-lg">
              <thead class="bg-hsb-sand">
                <tr>
                  <th class="px-6 py-4 text-left font-bold text-hsb-dark">Community</th>
                  <th class="px-6 py-4 text-left font-bold text-hsb-dark">Price Range</th>
                  <th class="px-6 py-4 text-left font-bold text-hsb-dark">Amenities</th>
                  <th class="px-6 py-4 text-left font-bold text-hsb-dark">Location</th>
                  <th class="px-6 py-4 text-left font-bold text-hsb-dark">Why consider it</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-gray-200">
                <tr>
                  <td class="px-6 py-4 font-semibold text-hsb-dark">Heritage at Stonebridge</td>
                  <td class="px-6 py-4 text-hsb-muted">{PRICE_LINE}</td>
                  <td class="px-6 py-4 text-hsb-muted">Resort-style pool, clubhouse, courts</td>
                  <td class="px-6 py-4 text-hsb-muted">Summerlin West</td>
                  <td class="px-6 py-4 text-hsb-muted">Buyers who want a newer single-story home</td>
                </tr>
                <tr>
                  <td class="px-6 py-4 font-semibold text-hsb-dark">Sun City Summerlin</td>
                  <td class="px-6 py-4 text-hsb-muted">Ask for current sold prices</td>
                  <td class="px-6 py-4 text-hsb-muted">Golf courses, recreation centers</td>
                  <td class="px-6 py-4 text-hsb-muted">Summerlin</td>
                  <td class="px-6 py-4 text-hsb-muted">Golf and a wide choice of resales</td>
                </tr>
                <tr>
                  <td class="px-6 py-4 font-semibold text-hsb-dark">Regency at Summerlin</td>
                  <td class="px-6 py-4 text-hsb-muted">Ask for current sold prices</td>
                  <td class="px-6 py-4 text-hsb-muted">Clubhouse, pool, pickleball, tennis</td>
                  <td class="px-6 py-4 text-hsb-muted">Summerlin</td>
                  <td class="px-6 py-4 text-hsb-muted">Newer single-story homes</td>
                </tr>
                <tr>
                  <td class="px-6 py-4 font-semibold text-hsb-dark">Siena</td>
                  <td class="px-6 py-4 text-hsb-muted">Ask for current sold prices</td>
                  <td class="px-6 py-4 text-hsb-muted">Fitness center, pools, public golf</td>
                  <td class="px-6 py-4 text-hsb-muted">Summerlin</td>
                  <td class="px-6 py-4 text-hsb-muted">Golf inside a gated community</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* RealScout Widgets */}

      {/* Call to Action */}
      <section class="bg-hsb-dark py-16">
        <div class="max-w-7xl mx-auto px-4 text-center">
          <h2 class="text-3xl font-bold text-white mb-4">Ready to Find Your Perfect 55+ Community?</h2>
          <p class="text-lg text-hsb-sand mb-8 max-w-2xl mx-auto">
            Let Dr. Jan Duffy help you choose from the best 55+ communities in Las Vegas based on your lifestyle, budget, and preferences.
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
        title="Best 55+ Communities"
        subtitle="Call (702) 789-6561"
        priceMin="400000"
        priceMax="2000000"
      />
    </>
  );
});
