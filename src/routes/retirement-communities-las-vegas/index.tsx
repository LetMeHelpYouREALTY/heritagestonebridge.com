import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { PRICE_LINE } from "~/config/market";
import { RealScoutStickyWidget } from "~/components/real-estate/RealScoutStickyWidget";
import { OfficeListingsBelowHero } from "~/components/community/OfficeListingsBelowHero";
import { InteriorHero } from "~/components/community/InteriorHero";

export const head: DocumentHead = {
  title: "Retirement Communities Las Vegas | Dr. Jan Duffy | Las Vegas Real Estate Expert",
  meta: [
    {
      name: "description",
      content: "Discover premier retirement communities in Las Vegas. Expert guidance from Dr. Jan Duffy on 55+ communities, active adult living, and maintenance-free retirement. Call (702) 789-6561.",
    },
    {
      name: "robots",
      content: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1",
    },
    {
      name: "canonical",
      content: "https://heritagestonebridge.com/retirement-communities-las-vegas",
    },
    {
      name: "content-type",
      content: "service-page",
    },
    {
      name: "audience",
      content: "adults-55-plus, retirement-buyers",
    },
    {
      name: "location",
      content: "Las Vegas, Nevada, USA",
    },
    {
      property: "og:title",
      content: "Retirement Communities Las Vegas | Dr. Jan Duffy | Las Vegas Real Estate Expert",
    },
    {
      property: "og:description",
      content: "Discover premier retirement communities in Las Vegas. Expert guidance from Dr. Jan Duffy on 55+ communities, active adult living, and maintenance-free retirement.",
    },
    {
      property: "og:type",
      content: "website",
    },
    {
      property: "og:url",
      content: "https://heritagestonebridge.com/retirement-communities-las-vegas",
    },
    {
      name: "twitter:card",
      content: "summary_large_image",
    },
    {
      name: "twitter:title",
      content: "Retirement Communities Las Vegas | Dr. Jan Duffy | Las Vegas Real Estate Expert",
    },
    {
      name: "twitter:description",
      content: "Discover premier retirement communities in Las Vegas. Expert guidance from Dr. Jan Duffy on 55+ communities, active adult living, and maintenance-free retirement.",
    },
  ],
};

export default component$(() => {
  // Inject comprehensive schema markup for retirement communities
  return (
    <>
      {/* Hero Section */}
      <InteriorHero
        title="Retirement Communities Las Vegas"
        lede="Discover premier 55+ retirement communities with resort amenities, maintenance-free living, and active adult lifestyles"
      />
      <OfficeListingsBelowHero />

      {/* Las Vegas Retirement Advantage */}
      <section class="py-16 bg-white">
        <div class="max-w-7xl mx-auto px-4">
          <div class="text-center mb-12">
            <h2 class="font-display text-3xl text-hsb-dark mb-4">Why Choose Las Vegas for Retirement?</h2>
            <p class="text-lg text-hsb-text max-w-3xl mx-auto">
              Compare Las Vegas 55+ communities by location, home size, dues, and amenities.
            </p>
          </div>
          
          <div class="grid md:grid-cols-3 gap-8 mb-12">
            <div class="bg-white p-6 rounded-lg shadow-lg text-center">
              <h3 class="font-display text-xl text-hsb-dark mb-3">No State Income Tax</h3>
              <p class="text-hsb-muted">Keep more of your retirement income with Nevada's tax-friendly environment</p>
            </div>
            <div class="bg-white p-6 rounded-lg shadow-lg text-center">
              <h3 class="font-display text-xl text-hsb-dark mb-3">Year-Round Sunshine</h3>
              <p class="text-hsb-muted">Enjoy 300+ days of sunshine with mild winters and perfect outdoor weather</p>
            </div>
            <div class="bg-white p-6 rounded-lg shadow-lg text-center">
              <h3 class="font-display text-xl text-hsb-dark mb-3">World-Class Amenities</h3>
              <p class="text-hsb-muted">Access to entertainment, dining, healthcare, and recreational activities</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Retirement Communities */}
      <section class="py-16 bg-hsb-cream">
        <div class="max-w-7xl mx-auto px-4">
          <div class="text-center mb-12">
            <h2 class="font-display text-3xl text-hsb-dark mb-4">Premier Retirement Communities in Las Vegas</h2>
            <p class="text-lg text-hsb-text max-w-3xl mx-auto">
              Explore Las Vegas's finest retirement communities, each offering unique amenities and lifestyle options to compare.
            </p>
          </div>
          
          <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div class="bg-white p-6 rounded-lg shadow-lg">
              <h3 class="font-display text-xl text-hsb-dark mb-3">Heritage at Stonebridge</h3>
              <p class="text-hsb-muted mb-4">Lennar-built 55+ community with Everything's Included® features and resort amenities</p>
              <ul class="list-disc pl-5 space-y-2 text-hsb-muted mb-4">
                <li>Three home collections</li>
                <li>8,000 sq ft clubhouse</li>
                <li>Resort-style pool</li>
                <li>Pickleball & bocce courts</li>
                <li>Red Rock Canyon views</li>
                <li>Gated community</li>
              </ul>
              <div class="text-lg font-bold text-hsb-primary mb-4">{PRICE_LINE}</div>
              <a href="/heritage-at-stonebridge-homes-for-sale/" class="text-hsb-primary hover:text-hsb-primary-dark font-semibold">View Heritage at Stonebridge →</a>
            </div>
            
            <div class="bg-white p-6 rounded-lg shadow-lg">
              <h3 class="font-display text-xl text-hsb-dark mb-3">Sun City Summerlin</h3>
              <p class="text-hsb-muted mb-4">Long-running 55+ community with multiple golf courses and mature amenities</p>
              <ul class="list-disc pl-5 space-y-2 text-hsb-muted mb-4">
                <li>Multiple golf courses</li>
                <li>Recreation centers</li>
                <li>Extensive social clubs</li>
                <li>Mature landscaping</li>
                <li>Resale homes</li>
              </ul>
              <div class="text-lg font-bold text-hsb-primary mb-4">Ask for current sold prices</div>
              <a href="/sun-city-del-webb-real-estate/" class="text-hsb-primary hover:text-hsb-primary-dark font-semibold">View Sun City Summerlin →</a>
            </div>
            
            <div class="bg-white p-6 rounded-lg shadow-lg">
              <h3 class="font-display text-xl text-hsb-dark mb-3">Sun City Anthem</h3>
              <p class="text-hsb-muted mb-4">Henderson's premier 55+ community with golf courses and vibrant social scene</p>
              <ul class="list-disc pl-5 space-y-2 text-hsb-muted mb-4">
                <li>Multiple golf courses</li>
                <li>Recreation centers</li>
                <li>Active social scene</li>
                <li>Mature landscaping</li>
                <li>Resale homes</li>
              </ul>
              <div class="text-lg font-bold text-hsb-primary mb-4">Ask for current sold prices</div>
              <a href="/henderson-active-adult-communities/" class="text-hsb-primary hover:text-hsb-primary-dark font-semibold">View Sun City Anthem →</a>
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

      {/* Retirement Lifestyle Benefits */}
      <section class="py-16 bg-white">
        <div class="max-w-7xl mx-auto px-4">
          <div class="text-center mb-12">
            <h2 class="font-display text-3xl text-hsb-dark mb-4">The Las Vegas Retirement Lifestyle</h2>
            <p class="text-lg text-hsb-text max-w-3xl mx-auto">
              Experience the perfect blend of luxury amenities, outdoor recreation, and maintenance-free living in Las Vegas's premier retirement communities.
            </p>
          </div>
          
          <div class="grid md:grid-cols-2 gap-8 mb-12">
            <div class="bg-hsb-sand p-8 rounded-lg">
              <h3 class="font-display text-2xl text-hsb-dark mb-4">Outdoor Recreation</h3>
              <ul class="space-y-3 text-hsb-text mb-6">
                <li class="flex items-center">
                  <span class="w-2 h-2 bg-hsb-primary rounded-full mr-3"></span>
                  Red Rock Canyon hiking and rock climbing
                </li>
                <li class="flex items-center">
                  <span class="w-2 h-2 bg-hsb-primary rounded-full mr-3"></span>
                  Lake Mead water sports and fishing
                </li>
                <li class="flex items-center">
                  <span class="w-2 h-2 bg-hsb-primary rounded-full mr-3"></span>
                  Championship golf courses
                </li>
                <li class="flex items-center">
                  <span class="w-2 h-2 bg-hsb-primary rounded-full mr-3"></span>
                  Year-round outdoor activities
                </li>
              </ul>
            </div>
            
            <div class="bg-hsb-sand p-8 rounded-lg">
              <h3 class="font-display text-2xl text-hsb-dark mb-4">Entertainment & Culture</h3>
              <ul class="space-y-3 text-hsb-text mb-6">
                <li class="flex items-center">
                  <span class="w-2 h-2 bg-hsb-primary rounded-full mr-3"></span>
                  World-class shows and entertainment
                </li>
                <li class="flex items-center">
                  <span class="w-2 h-2 bg-hsb-primary rounded-full mr-3"></span>
                  Fine dining and culinary experiences
                </li>
                <li class="flex items-center">
                  <span class="w-2 h-2 bg-hsb-primary rounded-full mr-3"></span>
                  Museums and cultural attractions
                </li>
                <li class="flex items-center">
                  <span class="w-2 h-2 bg-hsb-primary rounded-full mr-3"></span>
                  Shopping and retail therapy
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
          <h2 class="text-3xl font-bold text-white mb-4">Ready to Find Your Perfect Retirement Community?</h2>
          <p class="text-lg text-hsb-sand mb-8 max-w-2xl mx-auto">
            I will help you discover the ideal retirement community that matches your lifestyle, budget, and preferences.
          </p>
          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="https://drjanduffy.realscout.com/onboarding" target="_blank" rel="noopener" class="bg-white text-hsb-dark px-8 py-4 rounded-lg font-semibold text-lg hover:bg-hsb-sand transition-colors shadow-lg inline-block text-center">
              Start Your Search
            </a>
            <a href="tel:702-789-6561" class="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-hsb-primary-dark transition-colors shadow-lg inline-block text-center">
              Call Dr. Jan (702) 789-6561
            </a>
          </div>
        </div>
      </section>

      {/* RealScout Sticky Widget */}
      <RealScoutStickyWidget
        agentEncodedId="QWdlbnQtMjI1MDUw"
        title="Retirement Communities Las Vegas"
        subtitle="Call Dr. Jan (702) 789-6561"
        priceMin="400000"
        priceMax="3000000"
      />
    </>
  );
});
