<script lang="ts">
  import {
    baseline,
    cashPlan,
    forecast,
    formatBRL,
    responses,
    simulationCopy
  } from '$lib/content/strategos-simulation';
  import type { Locale } from '$types/content';

  let { locale }: { locale: Locale } = $props();

  const plan = forecast(baseline);
  const copy = $derived(locale === 'pt-BR' ? simulationCopy['pt-BR'] : simulationCopy.en);
  const selectionName = $props.id();
  const options = $derived([
    { id: 'wait', ...responses.wait, ...copy.responses.wait },
    { id: 'expedite', ...responses.expedite, ...copy.responses.expedite },
    { id: 'split', ...responses.split, ...copy.responses.split }
  ]);
  let selected = $state('wait');
  const scenario = $derived(options.find(({ id }) => id === selected) ?? options[0]);
  const result = $derived(forecast(scenario));
  const percent = $derived(
    new Intl.NumberFormat(locale, { style: 'percent', maximumFractionDigits: 1 })
  );
  const date = $derived(new Intl.DateTimeFormat(locale, { dateStyle: 'medium', timeZone: 'UTC' }));
  const money = (amount: number) => formatBRL(locale, amount);
</script>

<section id="strategos-simulation" class="simulation" aria-labelledby="simulation-title">
  <header>
    <p class="rbx-eyebrow">{copy.preview}</p>
    <h2 id="simulation-title">{copy.title}</h2>
    <p class="intro">{copy.signal}</p>
  </header>

  <fieldset>
    <legend>{copy.choose}</legend>

    <div class="choices">
      {#each options as option (option.id)}
        {@const projection = forecast(option)}
        <label class="choice" class:active={selected === option.id}>
          <span class="choice-title">
            <input type="radio" name={selectionName} value={option.id} bind:group={selected} />
            {option.title}
          </span>
          <span class="choice-result"
            >{copy.summaryCash} <b>{money(projection.closingCash)}</b></span
          >
          <span class="choice-result">
            {copy.summaryMargin} <b>{percent.format(projection.grossMargin)}</b>
          </span>
        </label>
      {/each}
    </div>
  </fieldset>

  <div class="outcome" aria-live="polite" aria-atomic="true">
    <p>{scenario.detail}</p>

    <dl class="metrics">
      <div>
        <dt>{copy.cash}</dt>
        <dd class:negative={result.closingCash < 0}>{money(result.closingCash)}</dd>
        <dd class="reference">{copy.planned} {money(plan.closingCash)}</dd>
      </div>
      <div>
        <dt>{copy.budget}</dt>
        <dd>{formatBRL(locale, scenario.extraCost, 'exceptZero')}</dd>
        <dd class="reference">{copy.directCost} {money(result.directCost)}</dd>
      </div>
      <div>
        <dt>{copy.againstFloor}</dt>
        <dd class:negative={result.headroom < 0}>
          {formatBRL(locale, result.headroom, 'exceptZero')}
        </dd>
        <dd class="reference">{copy.minimum} {money(cashPlan.minimumCash)}</dd>
      </div>
      <div>
        <dt>{copy.margin}</dt>
        <dd>{percent.format(result.grossMargin)}</dd>
        <dd class="reference">{copy.planned} {percent.format(plan.grossMargin)}</dd>
      </div>
    </dl>

    <dl class="receipts">
      <dt>{copy.receivableDates}</dt>
      {#each scenario.receipts as receipt (receipt.date)}
        <dd>
          <time datetime={receipt.date}>{date.format(new Date(receipt.date))}</time>
          <b>{money(receipt.amount)}</b>
        </dd>
      {/each}
    </dl>
  </div>

  <details>
    <summary>{copy.calculation}</summary>
    <dl class="cash-bridge">
      <div>
        <dt>{copy.opening}</dt>
        <dd>{money(cashPlan.openingCash)}</dd>
      </div>
      <div>
        <dt>{copy.otherFlows}</dt>
        <dd>{money(-cashPlan.otherNetOutflows)}</dd>
      </div>
      <div>
        <dt>{copy.scenarioReceipts}</dt>
        <dd>{money(result.receiptsByClose)}</dd>
      </div>
      <div>
        <dt>{copy.extraPayments}</dt>
        <dd>{money(-scenario.extraCost)}</dd>
      </div>
      <div class="total">
        <dt>{copy.cash}</dt>
        <dd>{money(result.closingCash)}</dd>
      </div>
    </dl>
    <p>{copy.assumptions}</p>
    <p>
      {copy.revenue} <b>{money(cashPlan.contractRevenue)}</b> · {copy.costPlan}
      <b>{money(cashPlan.budgetedCost)}</b>
    </p>
    <p>{copy.accounting}</p>
  </details>

  <div class="handoff">
    <h3>{copy.handoff}</h3>
    <p class="intro">{copy.ontology}</p>
    <dl class="roles">
      {#each copy.roles as role (role.title)}
        <div>
          <dt>{role.title}</dt>
          <dd>{role.text}</dd>
        </div>
      {/each}
    </dl>
    <h3>{copy.close}</h3>
    <p class="intro">{copy.closeText}</p>
  </div>
</section>

<style>
  .simulation {
    scroll-margin-top: calc(var(--header-row) + var(--nav-row) + var(--s-4));
    border: 1px solid var(--border);
    border-radius: var(--radius-lg);
    padding: clamp(var(--s-4), 4vw, var(--s-7));
    background: var(--bg-1);
    margin-bottom: var(--s-8);
  }
  header .rbx-eyebrow {
    color: var(--accent-text);
    margin-bottom: var(--s-2);
  }
  .intro {
    max-width: 76ch;
    color: var(--fg-1);
    margin-top: var(--s-3);
  }
  fieldset {
    border: 0;
    padding: 0;
    margin: var(--s-6) 0 var(--s-4);
    min-width: 0;
  }
  legend {
    color: var(--fg-0);
    font-weight: 600;
    padding: 0;
    margin-bottom: var(--s-3);
  }
  .choices,
  .metrics {
    display: grid;
    gap: var(--s-2);
  }
  .choices {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
  .choice {
    padding: var(--s-3) var(--s-4);
    border: 1px solid var(--border-strong);
    border-radius: var(--radius-md);
    background: var(--bg-2);
    cursor: pointer;
  }
  .choice:hover,
  .choice.active {
    border-color: var(--accent-outline);
  }
  .choice.active {
    background: var(--accent-subtle);
  }
  .choice-title {
    display: flex;
    align-items: baseline;
    gap: var(--s-2);
    color: var(--fg-0);
    font-weight: 600;
    margin-bottom: var(--s-2);
  }
  input {
    accent-color: var(--cta);
    margin: 0;
  }
  .choice-result {
    display: flex;
    justify-content: space-between;
    flex-wrap: wrap;
    column-gap: var(--s-2);
    color: var(--fg-1);
    font-size: var(--text-sm);
  }
  b {
    color: var(--fg-0);
    white-space: nowrap;
    font-variant-numeric: tabular-nums;
  }
  .outcome {
    padding: var(--s-5);
    background: var(--bg-0);
    border: 1px solid var(--border);
    border-radius: var(--radius-md);
  }
  .outcome > p {
    color: var(--fg-1);
    max-width: 76ch;
  }
  .metrics {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: var(--s-4);
    margin: var(--s-4) 0;
  }
  .metrics div {
    border-top: 1px solid var(--border);
    padding-top: var(--s-2);
  }
  .metrics dt,
  .metrics .reference,
  .receipts dd {
    color: var(--fg-1);
    font-size: var(--text-sm);
  }
  dd {
    margin: 0;
  }
  .metrics dd:not(.reference) {
    font-size: var(--text-xl);
    font-variant-numeric: tabular-nums;
    letter-spacing: var(--track-tight);
    font-weight: 600;
    margin: var(--s-1) 0;
  }
  .negative {
    color: var(--err);
  }
  .receipts {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: var(--s-2) var(--s-4);
    border-top: 1px solid var(--border);
    margin: 0;
    padding-top: var(--s-3);
    font-size: var(--text-sm);
  }
  .receipts b {
    margin-left: var(--s-1);
  }
  details {
    margin-top: var(--s-4);
    color: var(--fg-1);
  }
  summary {
    color: var(--accent-text);
    cursor: pointer;
    width: fit-content;
  }
  details p {
    margin-top: var(--s-3);
    max-width: 76ch;
  }
  .cash-bridge {
    max-width: 42rem;
    margin: var(--s-4) 0 0;
    font-variant-numeric: tabular-nums;
  }
  .cash-bridge div {
    display: flex;
    justify-content: space-between;
    gap: var(--s-2);
    padding: var(--s-1) 0;
  }
  .cash-bridge dd {
    white-space: nowrap;
  }
  .cash-bridge .total {
    color: var(--fg-0);
    font-weight: 600;
    border-top: 1px solid var(--border);
  }
  .handoff {
    border-top: 1px solid var(--border-strong);
    margin-top: var(--s-6);
    padding-top: var(--s-5);
  }
  .roles {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: var(--s-4) var(--s-6);
    margin: var(--s-4) 0 var(--s-6);
  }
  .roles div {
    border-top: 1px solid var(--border);
    padding-top: var(--s-2);
  }
  .roles dt {
    color: var(--fg-0);
    font-weight: 600;
  }
  .roles dd {
    margin-top: var(--s-1);
    color: var(--fg-1);
  }
  @media (max-width: 820px) {
    .metrics {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }
  @media (max-width: 600px) {
    .choices,
    .roles {
      grid-template-columns: minmax(0, 1fr);
    }
    .outcome {
      padding: var(--s-3);
    }
    .receipts dt {
      flex-basis: 100%;
    }
  }
  @media (max-width: 360px) {
    .metrics {
      grid-template-columns: minmax(0, 1fr);
    }
  }
</style>
