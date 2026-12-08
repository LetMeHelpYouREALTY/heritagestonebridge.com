import { component$ } from "@builder.io/qwik";
import { business } from "~/config/business";
import { GLOBAL_HERO } from "~/config/global-hero";

/**
 * Compact full-width hero band rendered from the root layout.
 * Shorter than page-level heroes so it does not compete with them.
 */
export const GlobalHeroBanner = component$(() => {
  const { mobile, srcset, width, height, alt, tagline } = GLOBAL_HERO;

  return (
    <aside
      class="relative w-full overflow-hidden border-b border-slate-800/40"
      aria-label={tagline}
    >
      <div class="relative h-[200px] w-full sm:h-[240px] md:h-[280px]">
        <img
          src={mobile}
          srcset={srcset}
          sizes="100vw"
          alt={alt}
          width={width}
          height={height}
          fetchPriority="high"
          decoding="async"
          class="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          class="absolute inset-0 bg-gradient-to-r from-slate-950/75 via-slate-950/45 to-slate-950/25"
          aria-hidden="true"
        />
        <div class="relative z-10 flex h-full items-end">
          <div class="mx-auto w-full max-w-7xl px-4 pb-5 md:pb-6">
            <p class="max-w-3xl text-balance text-lg font-semibold text-white [text-shadow:0_2px_12px_rgba(0,0,0,0.7)] sm:text-xl md:text-2xl">
              {tagline}
            </p>
            <a
              href={business.telephoneHref}
              class="mt-2 inline-block text-sm font-medium text-blue-100 underline-offset-2 [text-shadow:0_1px_6px_rgba(0,0,0,0.6)] hover:text-white hover:underline sm:text-base"
            >
              Call or text {business.telephoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </aside>
  );
});
