import { MetadataRoute } from 'next';

const baseUrl = 'https://howtofish101.com';

// Routes touched by the Patch 1.0.10 freshness sprint, August 28, 2026.
// Long-tail intent pages published August 29, 2026.
const UPDATED_2026_08_29 = new Set([
  '/achievements/360-no-scope/',
  '/creatures/rare-variants/',
  '/fish/',
  '/guides/leeches/',
]);

// Fun-angle long-tail pages published September 1, 2026
// (dynamite fishing, Everyone's dream, friendly fire, death mechanics).
const UPDATED_2026_09_01 = new Set([
  '/guides/dynamite/',
  '/guides/death/',
  '/achievements/everyones-dream/',
  '/multiplayer/friendly-fire/',
  '/weapons/',
  '/achievements/',
  '/faq/',
  '/trick-shots/',
]);

const UPDATED_2026_08_28 = new Set([
  '/updates/',
  '/troubleshooting/cooked-weapons/',
  '/troubleshooting/items-disappeared/',
  '/troubleshooting/fish-not-biting/',
  '/troubleshooting/performance-stutter/',
  '/troubleshooting/audio-duplication/',
  '/bosses/first-boss/',
  '/achievements/360-no-scope/',
  '/troubleshooting/',
  '/settings/',
]);

// Routes reworked in the August 27, 2026 content sprint (save/recovery funnel,
// money guide, fish list rebuild, settings overhaul, FAQ alignment).
const UPDATED_2026_08_27 = new Set([
  '/',
  '/fish/',
  '/money/',
  '/faq/',
  '/settings/',
  '/troubleshooting/',
  '/troubleshooting/save-file/',
  '/troubleshooting/items-disappeared/',
  '/troubleshooting/join-friends/',
  '/troubleshooting/cooked-weapons/',
]);

// Pages reworked in the 2026-09-16 gameplay fact audit (see docs/GAMEPLAY_FACT_AUDIT.md),
// plus the P1 search-capture batch published the same day (facts verified 2026-09-16).
const UPDATED_2026_09_16 = new Set([
  '/',
  '/fish/',
  '/fish/drip-fish/',
  '/lures/',
  '/bosses/',
  '/bosses/spider-crab/',
  '/bosses/giant-piranha/',
  '/bosses/pufferfish/',
  '/bosses/albatross/',
  '/bosses/magma-whale/',
  '/bosses/first-boss/',
  '/bosses/old-pike/',
  '/bosses/bowhead-whale/',
  '/guides/fishipedia/',
  '/boat/',
  '/weapons/',
  '/cooking/',
  '/guide/',
  '/money/',
  '/islands/',
  '/map/',
  '/multiplayer/',
  '/faq/',
  '/casino/',
  '/trick-shots/',
  '/difficulty/',
  '/creatures/rare-variants/',
  '/guides/dynamite/',
  '/guides/leeches/',
  '/guides/death/',
  '/achievements/bean/',
  '/achievements/360-no-scope/',
  '/achievements/everyones-dream/',
  '/multiplayer/friendly-fire/',
  '/troubleshooting/save-file/',
  '/troubleshooting/items-disappeared/',
  '/troubleshooting/cooked-weapons/',
  '/troubleshooting/join-friends/',
  '/troubleshooting/fish-not-biting/',
  '/troubleshooting/audio-duplication/',
  '/troubleshooting/error-0x11c7/',
  '/troubleshooting/what-to-do-next/',
]);

// Batch 2A (2026-09-21): new /fish/triggerfish/ landing page, the interactive
// Fishipedia checklist, and the internal links added to the pages below.
const UPDATED_2026_09_21 = new Set([
  '/fish/triggerfish/',
  '/fish/',
  '/fish/drip-fish/',
  '/lures/',
  '/islands/',
  '/guides/fishipedia/',
]);

// Batch 1 SEO/content repairs updated September 22, 2026.
const UPDATED_2026_09_22 = new Set([
  '/',
  '/fish/',
  '/trick-shots/',
  '/map/',
  '/guides/fishipedia/',
  '/fish/drip-fish/',
  '/boat/',
  '/money/',
  '/troubleshooting/save-file/',
  '/troubleshooting/items-disappeared/',
  '/troubleshooting/join-friends/',
  '/achievements/360-no-scope/',
  '/achievements/everyones-dream/',
  '/achievements/',
  '/bosses/',
  '/bosses/spider-crab/',
  '/casino/',
  '/game/launch/',
  '/guides/dynamite/',
  '/guides/leeches/',
  '/islands/',
  '/troubleshooting/performance-stutter/',
  '/troubleshooting/',
  '/settings/',
]);

// TDK CTR tightening and duplicate brand title fixes updated December 1, 2026.
const UPDATED_2026_12_01 = new Set([
  '/',
  '/troubleshooting/error-0x11c7/',
  '/troubleshooting/items-disappeared/',
  '/bosses/',
  '/bosses/first-boss/',
  '/bosses/magma-whale/',
  '/boat/',
  '/map/',
  '/fish/drip-fish/',
  '/editorial-policy/',
  '/about/',
  '/privacy/',
  '/terms/',
]);

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ['', '/guide/', '/fish/', '/fish/triggerfish/', '/fish/drip-fish/', '/bosses/', '/bosses/pufferfish/', '/bosses/spider-crab/', '/bosses/magma-whale/', '/bosses/giant-piranha/', '/bosses/first-boss/', '/bosses/albatross/', '/bosses/old-pike/', '/bosses/bowhead-whale/', '/guides/fishipedia/', '/lures/', '/weapons/', '/money/', '/map/', '/boat/', '/islands/', '/guides/leeches/', '/guides/dynamite/', '/guides/death/', '/cooking/', '/multiplayer/', '/multiplayer/friendly-fire/', '/settings/', '/difficulty/', '/casino/', '/trick-shots/', '/achievements/', '/achievements/bean/', '/achievements/360-no-scope/', '/achievements/everyones-dream/', '/creatures/rare-variants/', '/game/system-requirements/', '/game/launch/', '/updates/', '/videos/', '/troubleshooting/', '/troubleshooting/save-file/', '/troubleshooting/items-disappeared/', '/troubleshooting/cooked-weapons/', '/troubleshooting/join-friends/', '/troubleshooting/fish-not-biting/', '/troubleshooting/performance-stutter/', '/troubleshooting/audio-duplication/', '/troubleshooting/error-0x11c7/', '/troubleshooting/what-to-do-next/', '/about/', '/editorial-policy/', '/privacy/', '/terms/', '/faq/'];
  return routes.map((route) => ({
    url: `${baseUrl}${route || '/'}`,
    lastModified: UPDATED_2026_12_01.has(route || '/')
      ? '2026-12-01'
      : UPDATED_2026_09_22.has(route || '/')
      ? '2026-09-22'
      : UPDATED_2026_09_21.has(route || '/')
      ? '2026-09-21'
      : UPDATED_2026_09_16.has(route || '/')
      ? '2026-09-16'
      : UPDATED_2026_09_01.has(route || '/')
      ? '2026-09-01'
      : UPDATED_2026_08_29.has(route || '/')
      ? '2026-08-29'
      : UPDATED_2026_08_28.has(route || '/')
        ? '2026-08-28'
        : UPDATED_2026_08_27.has(route || '/')
          ? '2026-08-27'
          : '2026-08-26',
    changeFrequency: route === '' || route === '/updates/' ? 'daily' : 'weekly',
    priority: route === '' ? 1.0 : (route.includes('fish') || route.includes('bosses') ? 0.9 : 0.8),
  }));
}
