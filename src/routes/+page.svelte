<script lang="ts">
  import Prose from '$components/Prose.svelte';
  import Seo from '$components/Seo.svelte';
  import StrategosSimulation from '$components/StrategosSimulation.svelte';
  import { productsContent } from '$lib/content/products';
  import {
    forecast,
    formatBRL,
    responses,
    simulationCopy
  } from '$lib/content/strategos-simulation';
  import { localizedUrl, siteHref } from '$lib/seo/alternates';
  import { buildGraph } from '$lib/seo/schema';
  import { t } from '$lib/i18n/translate';
  import type { PageData } from './$types';

  let { data }: { data: PageData } = $props();

  const title = $derived(data.page?.title || t(data.locale, 'home.metaTitle'));
  const description = $derived(data.page?.description || t(data.locale, 'home.metaDescription'));
  const pageUrl = $derived(localizedUrl(data.locale, '/'));
  const schema = $derived(buildGraph(data.locale, pageUrl, title, description));

  // The home is a product page first: the portfolio comes from the typed catalog,
  // not from the CMS, so it renders when the content store is slow or down.
  const catalog = $derived(productsContent[data.locale]);
  const featured = $derived(catalog.products[0]);
  const simulation = $derived(simulationCopy[data.locale]);
  const previewScenarios = $derived([
    { title: simulation.responses.wait.title, cash: forecast(responses.wait).closingCash },
    { title: simulation.responses.split.title, cash: forecast(responses.split).closingCash }
  ]);
  const others = $derived(catalog.products.slice(1));
  const engineering = $derived(catalog.engineeringProduct);
  // Every address goes out through siteHref: under the locale segment and in
  // the spelling of the language.
  const href = (path: string) => siteHref(data.locale, path);
  const productsHref = $derived(href('/produtos'));
  const partnershipHref = $derived(href('/parceria'));
</script>

<Seo {title} {description} locale={data.locale} {schema} />

<section class="hero" aria-labelledby="strategos-hero">
  <div class="hero-copy">
    <p class="rbx-eyebrow accent">{featured.name} · {featured.context}</p>
    <h1 id="strategos-hero">{simulation.hero}</h1>
    <p class="hero-definition">{featured.description}</p>
    <div class="actions">
      <a href="#strategos-simulation" class="rbx-cta">{simulation.open}</a>
      {#if featured.href}
        <a class="quiet-link" href={href(featured.href)}>{featured.linkLabel}</a>
      {/if}
    </div>
  </div>

  <aside class="forecast-preview" aria-labelledby="strategos-preview">
    <p class="rbx-eyebrow accent">{simulation.preview}</p>
    <h2 id="strategos-preview">{simulation.previewTitle}</h2>
    <p>{simulation.previewCash}</p>
    <dl>
      {#each previewScenarios as { title: optionTitle, cash } (optionTitle)}
        <div>
          <dt>{optionTitle}</dt>
          <dd class:negative={cash < 0}>{formatBRL(data.locale, cash)}</dd>
        </div>
      {/each}
    </dl>
  </aside>
</section>

<StrategosSimulation locale={data.locale} />

<section class="company" aria-labelledby="home-company">
  <h2 id="home-company" class="section-title">
    {data.page?.title || t(data.locale, 'home.headline')}
  </h2>
  <p class="section-lead">{data.page?.lead || t(data.locale, 'home.body')}</p>
  {#if data.page?.body}<p class="section-lead">{data.page.body}</p>{/if}
</section>

<section aria-labelledby="home-products">
  <h2 id="home-products" class="section-title">{t(data.locale, 'home.productsTitle')}</h2>
  <div class="grid">
    {#each others as product (product.id)}
      <article class="card">
        <p class="rbx-eyebrow accent">{product.category}</p>
        <h3>{product.name}</h3>
        <p class="meta">{product.context}</p>
        <p class="card-text">{product.description}</p>
        {#if product.href}<a href={href(product.href)}>{product.linkLabel}</a>{/if}
      </article>
    {/each}
    <!-- The AI platforms sit beside the product they are close to. -->
    {#each catalog.additionalProducts as product (product.id)}
      <article class="card card--plain">
        <h3>{product.name}</h3>
        <p class="meta">{product.context}</p>
        <p class="card-text">{product.description}</p>
      </article>
    {/each}
  </div>
  <p class="section-lead platforms-lead">{catalog.additionalLead}</p>
  <p class="all-products"><a href={productsHref}>{t(data.locale, 'home.allProducts')}</a></p>
</section>

<!-- Robson is shown discreetly: one line, with its page and its source. -->
<p class="engineering-note">
  <span class="meta">{catalog.engineeringTitle}</span>
  <a href={href(engineering.href ?? '/produtos')}>{engineering.name}</a>
  · {engineering.category} · {engineering.context}
  {#each engineering.secondaryLinks ?? [] as link}
    · <a href={link.href} rel="noopener">{link.label}</a>
  {/each}
</p>

{#if data.page?.html}
  <div class="home-copy"><Prose html={data.page.html} /></div>
  <p class="partnership-link">
    <a href={partnershipHref}>{t(data.locale, 'home.ctaPartnership')}</a>
  </p>
{/if}

<style>
  .actions {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: var(--s-4);
    margin-top: var(--s-5);
  }
  .quiet-link,
  .all-products,
  .engineering-note,
  .partnership-link {
    font-size: var(--text-sm);
  }
  section {
    margin-bottom: var(--s-8);
  }
  .accent {
    color: var(--accent-text, var(--cta));
  }
  .meta {
    font-family: var(--font-mono);
    font-size: var(--text-xs);
    letter-spacing: var(--track-wide);
    color: var(--fg-2);
  }
  .engineering-note {
    margin-bottom: var(--s-8);
    color: var(--fg-2);
  }
  .engineering-note .meta {
    display: block;
    margin-bottom: var(--s-1);
  }
  .platforms-lead {
    margin-top: var(--s-4);
  }
  .hero {
    display: grid;
    grid-template-columns: minmax(0, 1.45fr) minmax(0, 1fr);
    align-items: center;
    gap: clamp(var(--s-5), 5vw, var(--s-8));
    padding-block: clamp(var(--s-5), 5vw, var(--s-8)) var(--s-3);
  }
  .hero h1 {
    max-width: 22ch;
    margin: var(--s-3) 0 var(--s-4);
    font-size: clamp(var(--text-3xl), 5.5vw, var(--text-5xl));
    font-weight: 400;
    line-height: var(--lead-tight);
    letter-spacing: var(--track-tight);
  }
  .hero-definition {
    max-width: 55ch;
    color: var(--fg-1);
    font-size: var(--text-lg);
  }
  .forecast-preview {
    padding: clamp(var(--s-4), 3vw, var(--s-6));
    border: 1px solid var(--border);
    border-top: 2px solid var(--accent-line);
    border-radius: var(--radius-md);
    background: var(--bg-1);
  }
  .forecast-preview h2 {
    margin: var(--s-3) 0 var(--s-1);
    font-size: var(--text-xl);
    font-weight: 600;
    line-height: var(--lead-snug);
  }
  .forecast-preview > p:not(.accent),
  .forecast-preview dt {
    color: var(--fg-1);
    font-size: var(--text-sm);
  }
  .forecast-preview dl {
    display: grid;
    gap: var(--s-2);
    margin: var(--s-4) 0 0;
  }
  .forecast-preview dl div {
    display: flex;
    align-items: baseline;
    flex-wrap: wrap;
    gap: var(--s-1) var(--s-3);
    justify-content: space-between;
    border-top: 1px solid var(--border);
    padding-top: var(--s-2);
  }
  .forecast-preview dd {
    margin: 0;
    white-space: nowrap;
    font-variant-numeric: tabular-nums;
    font-size: var(--text-xl);
    font-weight: 600;
    color: var(--accent-text);
  }
  .forecast-preview .negative {
    color: var(--err);
  }
  .section-title {
    font-size: var(--text-2xl);
    font-weight: 400;
    margin-bottom: var(--s-4);
  }
  .section-lead {
    color: var(--fg-1);
    max-width: var(--prose-w);
    margin-bottom: var(--s-4);
  }
  .grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: var(--s-4);
  }
  .card {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: var(--s-2);
    padding: var(--s-5);
    border: 1px solid var(--border);
    border-radius: var(--radius-md);
    background: var(--bg-1);
  }
  .card--plain {
    background: none;
  }
  .card h3 {
    font-size: var(--text-xl);
    font-weight: 500;
  }
  .card-text {
    color: var(--fg-1);
    margin-bottom: var(--s-2);
  }
  .all-products {
    margin-top: var(--s-4);
  }
  .home-copy {
    max-width: var(--content-w);
  }
  .home-copy :global(p) {
    max-width: var(--prose-w);
  }
  .partnership-link {
    margin-top: var(--s-5);
  }
  @media (max-width: 767px) {
    .hero {
      grid-template-columns: minmax(0, 1fr);
      margin-bottom: var(--s-5);
    }
    .forecast-preview {
      max-width: 36rem;
    }
  }
  @media (max-width: 600px) {
    .grid {
      grid-template-columns: minmax(0, 1fr);
    }
  }
</style>
