import type { Locale } from '$types/content';

// All amounts are in BRL. This model describes a fictional company.
export const cashPlan = {
  closeDate: '2026-09-30',
  openingCash: 400_000,
  otherNetOutflows: 500_000,
  minimumCash: 50_000,
  contractRevenue: 600_000,
  budgetedCost: 420_000
};

type Receipt = { date: string; amount: number };
type Scenario = { extraCost: number; receipts: Receipt[] };
type Response = 'wait' | 'expedite' | 'split';

export const baseline: Scenario = {
  extraCost: 0,
  receipts: [{ date: '2026-09-30', amount: 300_000 }]
};

export const responses: Record<Response, Scenario> = {
  wait: { extraCost: 30_000, receipts: [{ date: '2026-10-07', amount: 300_000 }] },
  expedite: { extraCost: 80_000, receipts: baseline.receipts },
  split: {
    extraCost: 20_000,
    receipts: [
      { date: '2026-09-30', amount: 180_000 },
      { date: '2026-10-07', amount: 120_000 }
    ]
  }
};

export function forecast(scenario: Scenario) {
  const { closeDate, openingCash, otherNetOutflows, minimumCash, contractRevenue, budgetedCost } =
    cashPlan;
  const receiptsByClose = scenario.receipts
    .filter(({ date }) => date <= closeDate)
    .reduce((sum, { amount }) => sum + amount, 0);
  const closingCash = openingCash - otherNetOutflows + receiptsByClose - scenario.extraCost;
  const directCost = budgetedCost + scenario.extraCost;

  return {
    receiptsByClose,
    closingCash,
    headroom: closingCash - minimumCash,
    directCost,
    grossMargin: (contractRevenue - directCost) / contractRevenue
  };
}

export function formatBRL(
  locale: Locale,
  amount: number,
  signDisplay: 'auto' | 'exceptZero' = 'auto'
) {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: 'BRL',
    currencyDisplay: 'narrowSymbol',
    maximumFractionDigits: 0,
    signDisplay
  }).format(amount);
}

interface SimulationCopy {
  hero: string;
  preview: string;
  previewTitle: string;
  previewCash: string;
  open: string;
  title: string;
  signal: string;
  choose: string;
  summaryCash: string;
  summaryMargin: string;
  cash: string;
  budget: string;
  planned: string;
  directCost: string;
  minimum: string;
  revenue: string;
  costPlan: string;
  margin: string;
  againstFloor: string;
  receivableDates: string;
  calculation: string;
  opening: string;
  otherFlows: string;
  scenarioReceipts: string;
  extraPayments: string;
  assumptions: string;
  accounting: string;
  handoff: string;
  ontology: string;
  roles: { title: string; text: string }[];
  close: string;
  closeText: string;
  responses: Record<Response, { title: string; detail: string }>;
}

export const simulationCopy: Record<Locale, SimulationCopy> = {
  'pt-BR': {
    hero: 'Antecipe imprevistos e reduza o impacto no caixa',
    preview: 'Cenário ilustrativo',
    previewTitle: 'Fornecedor prevê atraso de 7 dias',
    previewCash: 'Saldo de caixa projetado em 30/09',
    open: 'Comparar cenários',
    title: 'Quanto custa um atraso de sete dias?',
    signal:
      'Na Litoral Operações, uma peça crítica está pronta no fornecedor. Quando a transportadora cancela a coleta, o fornecedor avisa Compras por telefone que a peça chegará sete dias depois do previsto. A equipe registra a nova data no pedido e valida a informação com o fornecedor. O Strategos relaciona a peça à entrega contratada e identifica que o recebimento final pode passar de setembro para outubro.',
    choose: 'Compare três respostas ao atraso',
    summaryCash: 'Caixa em 30/09',
    summaryMargin: 'Margem bruta',
    cash: 'Caixa projetado em 30/09',
    budget: 'Custo acima do orçamento',
    planned: 'Previsto no plano',
    directCost: 'Custo direto total',
    minimum: 'Caixa mínimo',
    revenue: 'Receita do contrato',
    costPlan: 'Custo direto orçado',
    margin: 'Margem bruta do contrato',
    againstFloor: 'Diferença para o caixa mínimo',
    receivableDates: 'Recebimentos previstos da parcela final',
    calculation: 'Ver premissas e cálculo do caixa',
    opening: 'Saldo de caixa em 01/09',
    otherFlows: 'Demais saídas líquidas programadas',
    scenarioReceipts: 'Recebimentos da parcela até 30/09',
    extraPayments: 'Pagamentos adicionais até 30/09',
    assumptions:
      'A Litoral Operações é fictícia e os valores são ilustrativos. O saldo inicial já inclui a primeira parcela do contrato. As demais saídas líquidas incluem os pagamentos já programados. Os custos adicionais de cada resposta são pagos até 30/09. O caixa mínimo é uma meta interna para o fim do mês.',
    accounting:
      'O cliente paga 10 dias corridos após cada aceite. A receita total do contrato é reconhecida em setembro em todos os cenários do exemplo, quando o cliente aceita a entrega completa. A margem bruta considera a receita menos o custo direto total. Os recebimentos seguem as datas de pagamento.',
    handoff: 'Como o alerta vira uma ação',
    ontology:
      'O Strategos usa uma ontologia, um modelo que liga registros de áreas diferentes. O aviso validado de Compras vira uma ocorrência com fonte, responsável e nova data. O modelo conecta essa ocorrência ao pedido de compra, ao estoque, à entrega, ao aceite do cliente e às parcelas no fluxo de caixa. As áreas afetadas recebem o alerta com o prazo de decisão e os dados usados na projeção.',
    roles: [
      {
        title: 'Compras',
        text: 'Confirma a nova data e cota frete emergencial. Registra o prazo de validade da cotação antes de escalar a decisão.'
      },
      {
        title: 'Operações e Logística',
        text: 'Verificam se há estoque transferível e capacidade de transporte. Comparam as datas por alternativa e reservam a janela de despacho após a aprovação.'
      },
      {
        title: 'Comercial',
        text: 'Obtém aceite formal para o faturamento por etapas e confirma as datas de pagamento antes de liberar a entrega parcial.'
      },
      {
        title: 'CFO e Tesouraria',
        text: 'Recebem a projeção de caixa, o custo incremental e as premissas antes de expirar a opção de frete. O CFO aprova o gasto ou aciona o plano de contingência. O Strategos registra a decisão e encaminha as tarefas com prazo aos responsáveis.'
      }
    ],
    close: 'Do fluxo de caixa ao fechamento contábil',
    closeText:
      'A Tesouraria atualiza o fluxo de caixa com as datas previstas de recebimento e pagamento. A Controladoria concilia cada parcela e cada custo com os lançamentos no ERP e os movimentos bancários, mantendo as pendências em aberto. No fechamento trimestral e anual, o CFO acompanha orçamento, previsão e realizado por contrato, centro de custo e período, com a origem de cada desvio.',
    responses: {
      wait: {
        title: 'Aguardar o fornecedor',
        detail:
          'O cliente aceita a entrega em 27/09. A parcela final passa para outubro. A equipe estima o custo adicional de mobilização durante a espera.'
      },
      expedite: {
        title: 'Contratar frete emergencial',
        detail:
          'A cotação cobre o lote inteiro e preserva o aceite em 20/09 e o recebimento integral em setembro. O prêmio de frete eleva o custo direto do contrato.'
      },
      split: {
        title: 'Entregar em duas etapas',
        detail:
          'A transferência de estoque viabiliza o primeiro aceite em 20/09 e reduz o impacto no caixa. O restante é aceito em 27/09. A opção depende do aceite formal do cliente para dividir a parcela em dois vencimentos, 60% em setembro e 40% em outubro.'
      }
    }
  },
  en: {
    hero: 'Anticipate disruptions and reduce their impact on cash flow',
    preview: 'Illustrative scenario',
    previewTitle: 'Supplier expects a seven-day delay',
    previewCash: 'Projected cash balance at Sep 30',
    open: 'Compare scenarios',
    title: 'What does a seven-day delay cost?',
    signal:
      'At Litoral Operações, a critical part is ready at the supplier’s warehouse. The carrier cancels pickup and the supplier calls Procurement to report that the part will arrive seven days late. The team records the new date on the purchase order and confirms it with the supplier. Strategos links the part to the contractual delivery and flags that the final payment could move from September to October.',
    choose: 'Compare three responses to the delay',
    summaryCash: 'Sep 30 cash balance',
    summaryMargin: 'Gross margin',
    cash: 'Projected cash at Sep 30',
    budget: 'Cost over budget',
    planned: 'Original plan',
    directCost: 'Total direct cost',
    minimum: 'Minimum cash',
    revenue: 'Contract revenue',
    costPlan: 'Budgeted direct cost',
    margin: 'Contract gross margin',
    againstFloor: 'Variance to minimum cash',
    receivableDates: 'Expected receipts for the final instalment',
    calculation: 'See assumptions and cash calculation',
    opening: 'Cash balance at Sep 1',
    otherFlows: 'Other scheduled net cash outflows',
    scenarioReceipts: 'Instalment receipts through Sep 30',
    extraPayments: 'Additional payments through Sep 30',
    assumptions:
      'Litoral Operações is a fictional company. The figures are illustrative. Opening cash already includes the first contract instalment. Other net cash outflows include payments already scheduled. The additional costs of each response are paid by Sep 30. Minimum cash is an internal month-end target.',
    accounting:
      'The customer pays 10 calendar days after each acceptance. The full contract revenue is recognised in September under every scenario in this example, when the customer accepts the complete delivery. Gross margin uses revenue less total direct cost. Cash receipts follow the payment dates.',
    handoff: 'How an alert becomes an action',
    ontology:
      'Strategos uses an ontology, a model that links records across departments. Procurement’s verified update becomes an event with a source, an owner and a revised date. The model connects the event to the purchase order, inventory, delivery, customer acceptance and receipts in the cash forecast. The teams affected receive the alert with the decision deadline and the data behind the forecast.',
    roles: [
      {
        title: 'Procurement',
        text: 'Confirms the revised date and requests an expedited freight quote. Records when the quote expires before escalating the decision.'
      },
      {
        title: 'Operations and Logistics',
        text: 'Check available stock for transfer and transport capacity. They compare dates for each option and reserve the dispatch slot after approval.'
      },
      {
        title: 'Sales',
        text: 'Secures written agreement to bill in stages and confirms payment dates before the first shipment is released.'
      },
      {
        title: 'CFO and Treasury',
        text: 'Receive the cash forecast, incremental cost and assumptions before the freight option expires. The CFO approves the spend or triggers the contingency plan. Strategos records the decision and routes tasks with deadlines to their owners.'
      }
    ],
    close: 'From cash forecast to financial close',
    closeText:
      'Treasury updates the cash forecast with expected receipt and payment dates. The Controller reconciles individual receipts and costs against ERP postings and bank transactions and tracks open items. At quarter-end and year-end, the CFO can compare budget, forecast and actuals by contract, cost centre and period, with evidence for each variance.',
    responses: {
      wait: {
        title: 'Wait for the supplier',
        detail:
          'The customer accepts delivery on Sep 27. The final instalment moves to October. The team estimates the extra cost of keeping the crew mobilised during the wait.'
      },
      expedite: {
        title: 'Expedite the full shipment',
        detail:
          'The freight quote covers the full batch and preserves acceptance on Sep 20 and full collection in September. The freight premium increases direct contract cost.'
      },
      split: {
        title: 'Split the delivery',
        detail:
          'An inventory transfer makes the first acceptance on Sep 20 possible and cushions the cash impact. The customer accepts the rest on Sep 27. This option requires written customer agreement to split the instalment, with 60% due in September and 40% in October.'
      }
    }
  }
};
