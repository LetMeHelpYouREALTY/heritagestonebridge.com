import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { NapBlock } from "~/components/nap/NapBlock";
import { OfficeListingsBelowHero } from "~/components/community/OfficeListingsBelowHero";

export const head: DocumentHead = {
  title: "Sitemap - Heritage at Stonebridge",
  meta: [
    {
      name: "description",
      content: "Complete sitemap for Heritage at Stonebridge website. Find all pages, property listings, and resources.",
    },
    {
      name: "robots",
      content: "index, follow",
    },
  ],
};

export default component$(() => {
  return (
    <>
    <div class="max-w-4xl mx-auto px-4 pt-16">
      <h1 class="text-4xl font-bold text-hsb-dark mb-8">Sitemap</h1>
    </div>
    <OfficeListingsBelowHero />
    <div class="max-w-4xl mx-auto px-4 pb-16">
      <NapBlock />
      
      <div class="bg-hsb-sand border border-hsb-border rounded-lg p-6 mb-8 mt-8">
        <h2 class="text-xl font-semibold text-hsb-dark mb-2">XML Sitemaps</h2>
        <p class="text-hsb-dark mb-4">
          Submit https://heritagestonebridge.com/sitemap.xml in Google Search Console.
        </p>
        <ul class="space-y-2">
          <li>
            <a href="/sitemap.xml" class="text-hsb-primary hover:text-hsb-primary-dark underline">
              Main Sitemap Index (/sitemap.xml)
            </a>
          </li>
          <li>
            <a href="/sitemap-pages.xml" class="text-hsb-primary hover:text-hsb-primary-dark underline">
              Pages Sitemap (/sitemap-pages.xml)
            </a>
          </li>
          <li>
            <a href="/sitemap-images.xml" class="text-hsb-primary hover:text-hsb-primary-dark underline">
              Images Sitemap (/sitemap-images.xml)
            </a>
          </li>
        </ul>
      </div>

      <div class="grid md:grid-cols-2 gap-8">
        <div>
          <h2 class="text-2xl font-bold text-hsb-dark mb-4">Core Pages</h2>
          <ul class="space-y-2">
            <li><a href="/" class="text-hsb-primary hover:text-hsb-primary-dark">Homepage</a></li>
            <li><a href="/about/" class="text-hsb-primary hover:text-hsb-primary-dark">About</a></li>
            <li><a href="/contact/" class="text-hsb-primary hover:text-hsb-primary-dark">Contact</a></li>
            <li><a href="/real-estate/" class="text-hsb-primary hover:text-hsb-primary-dark">Real Estate</a></li>
            <li><a href="/55-plus-communities/" class="text-hsb-primary hover:text-hsb-primary-dark">55+ Communities</a></li>
            <li><a href="/homes-for-sale-stonebridge-summerlin/" class="text-hsb-primary hover:text-hsb-primary-dark">Stonebridge Homes</a></li>
          </ul>
        </div>

        <div>
          <h2 class="text-2xl font-bold text-hsb-dark mb-4">Service Areas</h2>
          <ul class="space-y-2">
            <li><a href="/las-vegas-real-estate/" class="text-hsb-primary hover:text-hsb-primary-dark">Las Vegas Real Estate</a></li>
            <li><a href="/summerlin-homes/" class="text-hsb-primary hover:text-hsb-primary-dark">Summerlin Homes</a></li>
            <li><a href="/henderson-real-estate/" class="text-hsb-primary hover:text-hsb-primary-dark">Henderson Real Estate</a></li>
            <li><a href="/northwest-las-vegas/" class="text-hsb-primary hover:text-hsb-primary-dark">Northwest Las Vegas</a></li>
            <li><a href="/boulder-city-homes/" class="text-hsb-primary hover:text-hsb-primary-dark">Boulder City Homes</a></li>
            <li><a href="/red-rock-canyon-communities/" class="text-hsb-primary hover:text-hsb-primary-dark">Red Rock Canyon Communities</a></li>
          </ul>
        </div>

        <div>
          <h2 class="text-2xl font-bold text-hsb-dark mb-4">Property Types</h2>
          <ul class="space-y-2">
            <li><a href="/55-plus-communities-red-rock-canyon/" class="text-hsb-primary hover:text-hsb-primary-dark">55+ Communities Red Rock Canyon</a></li>
            <li><a href="/active-adult-communities/" class="text-hsb-primary hover:text-hsb-primary-dark">Active Adult Communities</a></li>
            <li><a href="/luxury-homes/" class="text-hsb-primary hover:text-hsb-primary-dark">Premium Homes</a></li>
            <li><a href="/gated-communities/" class="text-hsb-primary hover:text-hsb-primary-dark">Gated Communities</a></li>
            <li><a href="/golf-course-homes/" class="text-hsb-primary hover:text-hsb-primary-dark">Golf Course Homes</a></li>
            <li><a href="/mountain-view-homes/" class="text-hsb-primary hover:text-hsb-primary-dark">Mountain View Homes</a></li>
          </ul>
        </div>

        <div>
          <h2 class="text-2xl font-bold text-hsb-dark mb-4">Resources</h2>
          <ul class="space-y-2">
            <li><a href="/blog/" class="text-hsb-primary hover:text-hsb-primary-dark">Real Estate Blog</a></li>
            <li><a href="/market-analysis/" class="text-hsb-primary hover:text-hsb-primary-dark">Market Analysis</a></li>
            <li><a href="/neighborhood-insights/" class="text-hsb-primary hover:text-hsb-primary-dark">Neighborhood Insights</a></li>
            <li><a href="/luxury-living-guide/" class="text-hsb-primary hover:text-hsb-primary-dark">Premium Living Guide</a></li>
            <li><a href="/community-comparison/" class="text-hsb-primary hover:text-hsb-primary-dark">Community Comparison</a></li>
            <li><a href="/market-reports/" class="text-hsb-primary hover:text-hsb-primary-dark">Market Reports</a></li>
            <li><a href="/community-guides/" class="text-hsb-primary hover:text-hsb-primary-dark">Community Guides</a></li>
            <li><a href="/home-selling-guide/" class="text-hsb-primary hover:text-hsb-primary-dark">Home Selling Guide</a></li>
            <li><a href="/first-time-buyers/" class="text-hsb-primary hover:text-hsb-primary-dark">First Time Buyers</a></li>
            <li><a href="/testimonials/" class="text-hsb-primary hover:text-hsb-primary-dark">Testimonials</a></li>
            <li><a href="/privacy-policy/" class="text-hsb-primary hover:text-hsb-primary-dark">Privacy Policy</a></li>
            <li><a href="/terms-of-service/" class="text-hsb-primary hover:text-hsb-primary-dark">Terms of Service</a></li>
          </ul>
        </div>
      </div>
    </div>
    </>
  );
});
