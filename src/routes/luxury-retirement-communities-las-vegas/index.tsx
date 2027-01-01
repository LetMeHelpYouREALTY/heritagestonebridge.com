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
      content: "Discover luxury retirement communities in Las Vegas with premium amenities, concierge services, and upscale active adult living. Expert guidance for discerning buyers. Call (702) 789-6561.",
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
      content: "Discover luxury retirement communities in Las Vegas with premium amenities, concierge services, and upscale active adult living.",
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
      content: "Discover luxury retirement communities in Las Vegas with premium amenities, concierge services, and upscale active adult living.",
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
              Luxury retirement communities offer the highest level of amenities, services, and lifestyle options for discerning active adults.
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
              <h3 class="font-display text-xl text-hsb-dark mb-3">The Ridges</h3>
              <p class="text-hsb-muted mb-4">Ultra-luxury community with custom estates, limited golf course access, and mountain views.</p>
              <ul class="space-y-2 text-hsb-muted mb-4">
                <li>• Custom luxury homes</li>
                <li>• Golf course</li>
                <li>• Private concierge services</li>
                <li>• Mountain views</li>
                <li>• Elite social scene</li>
                <li>• Highest-end finishes</li>
              </ul>
              <div class="text-lg font-bold text-gold-600 mb-4">Ask for current sold prices</div>
              <a href="/summerlin-homes/" class="text-gold-600 hover:text-gold-800 font-semibold">View The Ridges Homes →</a>
            </div>
            
            <div class="bg-white p-6 rounded-lg shadow-lg">
              <h3 class="font-display text-xl text-hsb-dark mb-3">Siena</h3>
              <p class="text-hsb-muted mb-4">Tuscan-inspired luxury community with resort amenities and sophisticated design.</p>
              <ul class="space-y-2 text-hsb-muted mb-4">
                <li>• Tuscan-inspired architecture</li>
                <li>• Resort-style amenities</li>
                <li>• Wine cellar & tasting room</li>
                <li>• Gourmet dining</li>
                <li>• Spa & wellness center</li>
                <li>• Private social clubs</li>
              </ul>
              <div class="text-lg font-bold text-gold-600 mb-4">Ask for current sold prices</div>
              <a href="/community-comparison/" class="text-gold-600 hover:text-gold-800 font-semibold">View Siena Homes →</a>
            </div>
            
            <div class="bg-white p-6 rounded-lg shadow-lg">
              <h3 class="font-display text-xl text-hsb-dark mb-3">Red Rock Country Club</h3>
              <p class="text-hsb-muted mb-4">Gated golf course community with luxury homes and private country club membership.</p>
              <ul class="space-y-2 text-hsb-muted mb-4">
                <li>• Private golf course</li>
                <li>• Country club membership</li>
                <li>• Luxury amenities</li>
                <li>• Mountain views</li>
                <li>• Member events</li>
                <li>• Concierge services</li>
              </ul>
              <div class="text-lg font-bold text-gold-600 mb-4">Ask for current sold prices</div>
              <a href="/summerlin-homes/" class="text-gold-600 hover:text-gold-800 font-semibold">View Country Club Homes →</a>
            </div>
            
            <div class="bg-white p-6 rounded-lg shadow-lg">
              <h3 class="font-display text-xl text-hsb-dark mb-3">Heritage at Stonebridge</h3>
              <p class="text-hsb-muted mb-4">Single-story Lennar homes, opened in 2021, with a private clubhouse.</p>
              <ul class="space-y-2 text-hsb-muted mb-4">
                <li>• Single-story resale homes</li>
                <li>• Everything's Included®</li>
                <li>• Smart home technology</li>
                <li>• Resort-style amenities</li>
                <li>• Red Rock Canyon views</li>
                <li>• Gated community</li>
              </ul>
              <div class="text-lg font-bold text-gold-600 mb-4">{PRICE_LINE}</div>
              <a href="/homes-for-sale-stonebridge-summerlin/" class="text-gold-600 hover:text-gold-800 font-semibold">View Stonebridge Homes →</a>
            </div>
            
            <div class="bg-white p-6 rounded-lg shadow-lg">
              <h3 class="font-display text-xl text-hsb-dark mb-3">MacDonald Ranch</h3>
              <p class="text-hsb-muted mb-4">Henderson's premier luxury community with custom homes and golf course access.</p>
              <ul class="space-y-2 text-hsb-muted mb-4">
                <li>• Custom luxury homes</li>
                <li>• Golf course access</li>
                <li>• Private amenities</li>
                <li>• Mountain views</li>
                <li>• Prime location</li>
                <li>• High-end finishes</li>
              </ul>
              <div class="text-lg font-bold text-gold-600 mb-4">Ask for current sold prices</div>
              <a href="/henderson-real-estate/" class="text-gold-600 hover:text-gold-800 font-semibold">View MacDonald Ranch Homes →</a>
            </div>
            
            <div class="bg-white p-6 rounded-lg shadow-lg">
              <h3 class="font-display text-xl text-hsb-dark mb-3">Seven Hills</h3>
              <p class="text-hsb-muted mb-4">Gated luxury community with custom estates and stunning mountain views.</p>
              <ul class="space-y-2 text-hsb-muted mb-4">
                <li>• Gated community</li>
                <li>• Custom estates</li>
                <li>• Mountain views</li>
                <li>• Private amenities</li>
                <li>• Prime location</li>
                <li>• Luxury finishes</li>
              </ul>
              <div class="text-lg font-bold text-gold-600 mb-4">Ask for current sold prices</div>
              <a href="/henderson-real-estate/" class="text-gold-600 hover:text-gold-800 font-semibold">View Seven Hills Homes →</a>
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
              Experience the highest level of service and convenience with personalized amenities designed for discerning residents.
            </p>
          </div>
          
          <div class="grid md:grid-cols-2 gap-8 mb-12">
            <div class="bg-hsb-sand p-8 rounded-lg">
              <h3 class="font-display text-2xl text-hsb-dark mb-4">Concierge Services</h3>
              <ul class="space-y-3 text-hsb-text mb-6">
                <li class="flex items-center">
                  <span class="w-2 h-2 bg-gold-600 rounded-full mr-3"></span>
                  Restaurant reservations and event planning
                </li>
                <li class="flex items-center">
                  <span class="w-2 h-2 bg-gold-600 rounded-full mr-3"></span>
                  Travel coordination and transportation
                </li>
                <li class="flex items-center">
                  <span class="w-2 h-2 bg-gold-600 rounded-full mr-3"></span>
                  Personal shopping and delivery services
                </li>
                <li class="flex items-center">
                  <span class="w-2 h-2 bg-gold-600 rounded-full mr-3"></span>
                  Home maintenance and housekeeping
                </li>
              </ul>
            </div>
            
            <div class="bg-hsb-sand p-8 rounded-lg">
              <h3 class="font-display text-2xl text-hsb-dark mb-4">Premium Amenities</h3>
              <ul class="space-y-3 text-hsb-text mb-6">
                <li class="flex items-center">
                  <span class="w-2 h-2 bg-purple-600 rounded-full mr-3"></span>
                  Private golf courses and tennis courts
                </li>
                <li class="flex items-center">
                  <span class="w-2 h-2 bg-purple-600 rounded-full mr-3"></span>
                  Spa facilities and wellness centers
                </li>
                <li class="flex items-center">
                  <span class="w-2 h-2 bg-purple-600 rounded-full mr-3"></span>
                  Gourmet dining and wine cellars
                </li>
                <li class="flex items-center">
                  <span class="w-2 h-2 bg-purple-600 rounded-full mr-3"></span>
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
          <p class="text-lg text-gold-100 mb-8 max-w-2xl mx-auto">
            Let Dr. Jan Duffy help you discover Las Vegas's most limited luxury retirement communities with premium amenities and concierge services.
          </p>
          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="http://drjanduffy.realscout.com/onboarding" target="_blank" rel="noopener" class="bg-white text-gold-800 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gold-100 transition-colors shadow-lg inline-block text-center">
              Start Your Search
            </a>
            <a href="tel:702-789-6561" class="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-gold-800 transition-colors shadow-lg inline-block text-center">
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
