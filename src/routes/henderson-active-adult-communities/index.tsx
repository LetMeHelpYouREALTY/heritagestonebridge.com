import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { RealScoutStickyWidget } from "~/components/real-estate/RealScoutStickyWidget";
import { OfficeListingsBelowHero } from "~/components/community/OfficeListingsBelowHero";
import { InteriorHero } from "~/components/community/InteriorHero";

export const head: DocumentHead = {
  title: "Henderson Active Adult Communities | Dr. Jan Duffy | Las Vegas Real Estate Expert",
  meta: [
    {
      name: "description",
      content: "Discover premier active adult communities in Henderson Las Vegas. Expert guidance from Dr. Jan Duffy on Sun City Anthem, MacDonald Ranch, and luxury 55+ living. Call (702) 789-6561.",
    },
    {
      name: "robots",
      content: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1",
    },
    {
      name: "canonical",
      content: "https://heritagestonebridge.com/henderson-active-adult-communities",
    },
    {
      name: "content-type",
      content: "service-page",
    },
    {
      name: "audience",
      content: "adults-55-plus, henderson-buyers",
    },
    {
      name: "location",
      content: "Henderson, Las Vegas, Nevada, USA",
    },
    {
      property: "og:title",
      content: "Henderson Active Adult Communities | Dr. Jan Duffy | Las Vegas Real Estate Expert",
    },
    {
      property: "og:description",
      content: "Discover premier active adult communities in Henderson Las Vegas. Expert guidance from Dr. Jan Duffy on Sun City Anthem, MacDonald Ranch, and luxury 55+ living.",
    },
    {
      property: "og:type",
      content: "website",
    },
    {
      property: "og:url",
      content: "https://heritagestonebridge.com/henderson-active-adult-communities",
    },
    {
      name: "twitter:card",
      content: "summary_large_image",
    },
    {
      name: "twitter:title",
      content: "Henderson Active Adult Communities | Dr. Jan Duffy | Las Vegas Real Estate Expert",
    },
    {
      name: "twitter:description",
      content: "Discover premier active adult communities in Henderson Las Vegas. Expert guidance from Dr. Jan Duffy on Sun City Anthem, MacDonald Ranch, and luxury 55+ living.",
    },
  ],
};

export default component$(() => {
  // Inject comprehensive schema markup for Henderson active adult communities
  return (
    <>
      {/* Hero Section */}
      <InteriorHero
        title="Henderson Active Adult Communities"
        lede="Discover 55+ communities in Henderson with golf courses, parks, and Lake Mead access"
      />
      <OfficeListingsBelowHero />

      {/* Henderson Advantage */}
      <section class="py-16 bg-white">
        <div class="max-w-7xl mx-auto px-4">
          <div class="text-center mb-12">
            <h2 class="font-display text-3xl text-hsb-dark mb-4">Why Henderson is Ideal for Active Adult Living</h2>
            <p class="text-lg text-hsb-text max-w-3xl mx-auto">
              Compare Henderson 55+ communities by location, home size, dues, and amenities.
            </p>
          </div>
          
          <div class="grid md:grid-cols-3 gap-8 mb-12">
            <div class="bg-white p-6 rounded-lg shadow-lg text-center">
              <h3 class="font-display text-xl text-hsb-dark mb-3">Parks and Trails</h3>
              <p class="text-hsb-muted">City parks, trails, and golf communities across Henderson</p>
            </div>
            <div class="bg-white p-6 rounded-lg shadow-lg text-center">
              <h3 class="font-display text-xl text-hsb-dark mb-3">Lake Mead Access</h3>
              <p class="text-hsb-muted">Direct access to Lake Mead National Recreation Area for water sports and outdoor recreation</p>
            </div>
            <div class="bg-white p-6 rounded-lg shadow-lg text-center">
              <h3 class="font-display text-xl text-hsb-dark mb-3">Convenient Location</h3>
              <p class="text-hsb-muted">20 minutes to Las Vegas Strip and McCarran Airport with suburban tranquility</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Henderson Communities */}
      <section class="py-16 bg-hsb-cream">
        <div class="max-w-7xl mx-auto px-4">
          <div class="text-center mb-12">
            <h2 class="font-display text-3xl text-hsb-dark mb-4">Premier Active Adult Communities in Henderson</h2>
            <p class="text-lg text-hsb-text max-w-3xl mx-auto">
              Explore Henderson's finest active adult communities, each offering unique amenities and lifestyle options to compare.
            </p>
          </div>
          
          <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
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
            
            <div class="bg-white p-6 rounded-lg shadow-lg">
              <h3 class="font-display text-xl text-hsb-dark mb-3">Sun City MacDonald Ranch</h3>
              <p class="text-hsb-muted mb-4">Del Webb 55+ community in Henderson.</p>
              <ul class="list-disc pl-5 space-y-2 text-hsb-muted mb-4">
                <li>2,513 homes built 1996 to 2001</li>
                <li>36,000 sq ft clubhouse</li>
                <li>18-hole executive golf course</li>
              </ul>
              <p class="text-lg font-bold text-hsb-primary">Ask for current sold prices</p>
            </div>
            
            <div class="bg-white p-6 rounded-lg shadow-lg">
              <h3 class="font-display text-xl text-hsb-dark mb-3">Solera at Anthem</h3>
              <p class="text-hsb-muted mb-4">Single-story Del Webb 55+ community in Henderson.</p>
              <ul class="list-disc pl-5 space-y-2 text-hsb-muted mb-4">
                <li>1,822 homes built 2003 to 2008</li>
                <li>Clubhouse with an indoor pool</li>
                <li>Revere Golf Club nearby</li>
              </ul>
              <p class="text-lg font-bold text-hsb-primary">Ask for current sold prices</p>
            </div>
            
            <div class="bg-white p-6 rounded-lg shadow-lg">
              <h3 class="font-display text-xl text-hsb-dark mb-3">Heritage at Cadence</h3>
              <p class="text-hsb-muted mb-4">Guard-gated 55+ community by Lennar in east Henderson.</p>
              <ul class="list-disc pl-5 space-y-2 text-hsb-muted mb-4">
                <li>About 980 homes</li>
                <li>Attached and single-family homes</li>
                <li>Large recreation center</li>
              </ul>
              <p class="text-lg font-bold text-hsb-primary">Ask for current sold prices</p>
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
              <h3 class="font-display text-xl text-hsb-dark mb-3">Terra Bella at Anthem</h3>
              <p class="text-hsb-muted mb-4">55+ condominium community in Henderson by Lennar.</p>
              <ul class="list-disc pl-5 space-y-2 text-hsb-muted mb-4">
                <li>Condominium buildings with elevators</li>
                <li>Attached garages</li>
                <li>Anthem area location</li>
              </ul>
              <p class="text-lg font-bold text-hsb-primary">Ask for current sold prices</p>
            </div>
          </div>
        </div>
      </section>

      {/* Henderson Lifestyle Benefits */}
      <section class="py-16 bg-white">
        <div class="max-w-7xl mx-auto px-4">
          <div class="text-center mb-12">
            <h2 class="font-display text-3xl text-hsb-dark mb-4">The Henderson Active Adult Lifestyle</h2>
            <p class="text-lg text-hsb-text max-w-3xl mx-auto">
              Experience the perfect blend of suburban charm, outdoor recreation, and urban convenience in Henderson's premier active adult communities.
            </p>
          </div>
          
          <div class="grid md:grid-cols-2 gap-8 mb-12">
            <div class="bg-hsb-sand p-8 rounded-lg">
              <h3 class="font-display text-2xl text-hsb-dark mb-4">Recreation & Amenities</h3>
              <ul class="space-y-3 text-hsb-text mb-6">
                <li class="flex items-center">
                  <span class="w-2 h-2 bg-hsb-primary rounded-full mr-3"></span>
                  Lake Mead National Recreation Area access
                </li>
                <li class="flex items-center">
                  <span class="w-2 h-2 bg-hsb-primary rounded-full mr-3"></span>
                  Championship golf courses and country clubs
                </li>
                <li class="flex items-center">
                  <span class="w-2 h-2 bg-hsb-primary rounded-full mr-3"></span>
                  Beautiful parks and hiking trails
                </li>
                <li class="flex items-center">
                  <span class="w-2 h-2 bg-hsb-primary rounded-full mr-3"></span>
                  Cultural attractions and events
                </li>
              </ul>
            </div>
            
            <div class="bg-hsb-sand p-8 rounded-lg">
              <h3 class="font-display text-2xl text-hsb-dark mb-4">Community Benefits</h3>
              <ul class="space-y-3 text-hsb-text mb-6">
                <li class="flex items-center">
                  <span class="w-2 h-2 bg-hsb-primary rounded-full mr-3"></span>
                  Golf, clubhouses, and 55+ communities such as Sun City Anthem
                </li>
                <li class="flex items-center">
                  <span class="w-2 h-2 bg-hsb-primary rounded-full mr-3"></span>
                  St. Rose Dominican and Henderson Hospital nearby
                </li>
                <li class="flex items-center">
                  <span class="w-2 h-2 bg-hsb-primary rounded-full mr-3"></span>
                  Well-maintained streets, parks, and common areas
                </li>
                <li class="flex items-center">
                  <span class="w-2 h-2 bg-hsb-primary rounded-full mr-3"></span>
                  Convenient access to Las Vegas amenities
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
          <h2 class="text-3xl font-bold text-white mb-4">Ready to Find Your Perfect Henderson Active Adult Community?</h2>
          <p class="text-lg text-hsb-sand mb-8 max-w-2xl mx-auto">
            I will help you discover the ideal Henderson community that matches your lifestyle, budget, and preferences.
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
        title="Henderson Active Adult Communities"
        subtitle="Call Dr. Jan (702) 789-6561"
        priceMin="400000"
        priceMax="3000000"
      />
    </>
  );
});
