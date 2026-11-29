<script lang="ts">
  /**
   * Merovelis lockup: the mark (block with two opposite 45° chamfers) and the
   * wordmark set in type. The mark is the only drawn element; "Merovelis" and
   * the descriptor are text so they stay crisp and readable by screen readers.
   * The descriptor follows the public name of the house in the language of the
   * page: "AI" in English, "IA" in Portuguese. The name is written
   * "Merovelis", never in capitals. Rules: BRAND-MARK.md in the
   * atelier.
   *
   * - stacked: mark + "Merovelis" over "AI" or "IA" (desktop header)
   * - compact: mark + "Merovelis" (mobile header; the header hides the name
   *   up to 363px wide, where it does not fit)
   * - horizontal: mark + "Merovelis AI" or "Merovelis IA" on one line (footer, documents)
   * - mark: the mark alone (favicon-like uses)
   */
  import type { Locale } from '$types/content';

  interface Props {
    locale: Locale;
    /** Mark size in px. The wordmark sizes are fixed per variant. */
    size?: number;
    variant?: 'stacked' | 'compact' | 'horizontal' | 'mark';
  }

  let { locale, size = 28, variant = 'stacked' }: Props = $props();

  const descriptor = $derived(locale === 'pt-BR' ? 'IA' : 'AI');
</script>

<span class="logo logo--{variant}">
  <svg viewBox="0 0 64 64" width={size} height={size} aria-hidden="true" focusable="false">
    <path d="M30 8 H56 V34 L34 56 H8 V30 Z" />
  </svg>
  {#if variant === 'stacked'}
    <span class="stack">
      <span class="wm">Merovelis</span>
      <span class="sys">{descriptor}</span>
    </span>
  {:else if variant === 'compact'}
    <span class="wm">Merovelis</span>
  {:else if variant === 'horizontal'}
    <span class="wm">Merovelis</span>
    <span class="sys-h">{descriptor}</span>
  {/if}
</span>

<style>
  .logo {
    display: inline-flex;
    align-items: center;
    gap: var(--s-3);
    color: var(--fg-0);
    white-space: nowrap;
  }
  .logo--compact {
    gap: 10px;
  }
  svg {
    display: block;
    flex: none;
    fill: var(--accent-line);
  }
  .stack {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 3px;
  }
  .wm {
    font-family: var(--font-wordmark);
    font-weight: 700;
    font-stretch: 125%;
    font-size: 17px;
    line-height: 1;
    letter-spacing: -0.02em;
    color: var(--fg-0);
  }
  .logo--compact .wm {
    font-size: 16px;
  }
  .sys {
    font-family: var(--font-mono);
    font-size: 9px;
    line-height: 1;
    font-weight: 500;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: var(--fg-2);
  }
  .sys-h {
    font-family: var(--font-sans);
    font-weight: 300;
    font-size: 17px;
    line-height: 1;
    letter-spacing: -0.01em;
    color: var(--fg-1);
  }
</style>
