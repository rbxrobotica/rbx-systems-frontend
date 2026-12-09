import assert from 'node:assert/strict';
import test from 'node:test';
import { importTypeScriptModule } from './test-support/import-typescript-module.mjs';

const { baseline, forecast, responses } = await importTypeScriptModule(
  new URL('../src/lib/content/strategos-simulation.ts', import.meta.url)
);

test('each response preserves the final instalment and counts cash in the period due', () => {
  const expected = [
    [responses.wait, { receiptsByClose: 0, closingCash: -130_000, headroom: -180_000 }],
    [responses.expedite, { receiptsByClose: 300_000, closingCash: 120_000, headroom: 70_000 }],
    [responses.split, { receiptsByClose: 180_000, closingCash: 60_000, headroom: 10_000 }]
  ];

  assert.equal(forecast(baseline).closingCash, 200_000);
  for (const [scenario, projection] of expected) {
    assert.equal(
      scenario.receipts.reduce((sum, receipt) => sum + receipt.amount, 0),
      300_000
    );
    const { receiptsByClose, closingCash, headroom } = forecast(scenario);
    assert.deepEqual({ receiptsByClose, closingCash, headroom }, projection);
  }
});

test('gross margin uses recognised revenue and direct costs independently of cash timing', () => {
  const expected = [
    [baseline, 420_000, 0.3],
    [responses.wait, 450_000, 0.25],
    [responses.expedite, 500_000, 1 / 6],
    [responses.split, 440_000, 4 / 15]
  ];

  for (const [scenario, directCost, grossMargin] of expected) {
    const result = forecast(scenario);
    assert.equal(result.directCost, directCost);
    assert.equal(result.grossMargin, grossMargin);
  }
});
