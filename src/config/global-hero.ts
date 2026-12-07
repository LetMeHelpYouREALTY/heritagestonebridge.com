/**
 * Compact global hero banner shown under the header on every page except the
 * homepage, which already opens with its own full-bleed hero.
 * Ported from the Next.js feat/global-hero-banner branch (PR 18).
 */
export const GLOBAL_HERO = {
  mobile: "/images/global-hero/heritage-stonebridge-768.webp",
  srcset:
    "/images/global-hero/heritage-stonebridge-768.webp 768w, /images/global-hero/heritage-stonebridge-1536.webp 1536w",
  width: 1536,
  height: 1024,
  alt: "Resort-style clubhouse and pool deck at Heritage at Stonebridge in Summerlin, Las Vegas, NV",
  tagline: "Heritage Stonebridge Homes by Dr. Jan Duffy",
} as const;
