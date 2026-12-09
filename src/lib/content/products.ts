import type { Locale } from '$types/content';

interface Product {
  id: string;
  name: string;
  category: string;
  context: string;
  description: string;
  capabilities: string[];
  note?: string;
  href?: string;
  linkLabel?: string;
  secondaryLinks?: { href: string; label: string }[];
}

interface ProductsContent {
  title: string;
  description: string;
  eyebrow: string;
  headline: string;
  lead: string;
  disciplines: string[];
  featuredTitle: string;
  featuredLead: string;
  products: Product[];
  engineeringTitle: string;
  engineeringProduct: Product;
  externalTitle: string;
  externalReference: Product;
  additionalTitle: string;
  additionalLead: string;
  additionalProducts: Pick<
    Product,
    'id' | 'name' | 'description' | 'context' | 'href' | 'linkLabel'
  >[];
  decisionWorkflow: {
    title: string;
    lead: string;
    steps: { title: string; description: string }[];
    metricsLabel: string;
    metrics: string;
    closeTitle: string;
    closeLead: string;
    simulationLabel: string;
  };
  referencesTitle: string;
  referencesLead: string;
  references: { name: string; title: string; description: string; href?: string; label?: string }[];
  collaborationTitle: string;
  collaborationLead: string;
  contactLabel: string;
  contactHref: string;
  legalLabel: string;
}

// Curated institutional portfolio. Evidence and publication boundaries:
// docs/products-portfolio.md. Keep capabilities distinct from release promises.
export const productsContent: Record<Locale, ProductsContent> = {
  'pt-BR': {
    title: 'Produtos',
    description:
      'Produtos da Merovelis IA: Strategos, para logística, e Verentir, para avaliação de IA, com as plataformas Thalamus e TruthMetal.',
    eyebrow: 'Produtos',
    headline: 'Os produtos da Merovelis.',
    lead: 'A Merovelis IA cria e opera produtos de software com IA. Cada um tem marca, endereço e estágio próprios, sobre a mesma base de engenharia: identidade, conteúdo, pagamentos e operação.',
    disciplines: ['Engenharia de produto', 'IA aplicada', 'Infraestrutura soberana'],
    featuredTitle: 'Produtos',
    featuredLead:
      'Logística e avaliação de IA. Cada produto tem seu próprio escopo e estágio de disponibilidade.',
    products: [
      {
        id: 'strategos',
        name: 'Strategos',
        category: 'Logística & operações críticas',
        context: 'Acesso antecipado',
        description:
          'O Strategos é uma sala de situação com IA para logística e operações críticas. Ele relaciona sinais de fornecedores, estoque e entregas aos custos e recebimentos previstos, para que cada área compare respostas e aja antes que o imprevisto se propague.',
        capabilities: [
          'Alertas de risco operacional',
          'Simulação de custos e caixa',
          'Decisões rastreáveis'
        ],
        href: 'https://strategos.gr',
        linkLabel: 'Site do Strategos'
      },
      {
        id: 'verentir',
        name: 'Verentir',
        category: 'Qualidade de IA',
        context: 'Em desenvolvimento',
        description:
          'Camada de medição e julgamento para sistemas de IA. Organiza avaliações e relatórios de qualidade para apoiar revisão humana e a evolução dos assistentes.',
        capabilities: ['Avaliação de respostas', 'Revisão humana']
      }
    ],
    engineeringTitle: 'Engenharia aberta',
    engineeringProduct: {
      id: 'robson',
      name: 'Robson',
      category: 'Execução & risco',
      context: 'Open source',
      description:
        'Motor de execução e gestão de risco para mercados de cripto, de código aberto. Reúne execução determinística, controles de risco e uma trilha de eventos para auditoria. É onde a engenharia da Merovelis em controle discreto, economia, risco e capital pode ser lida no código.',
      capabilities: ['Execução determinística', 'Rastreabilidade'],
      note: 'Não é autotrader, não prevê preços e não gera sinais. Operar cripto envolve risco de perda.',
      href: '/produtos/robson',
      linkLabel: 'Sobre o Robson',
      secondaryLinks: [{ href: 'https://github.com/ldamasio/robson', label: 'Código-fonte' }]
    },
    externalTitle: 'Referência externa · Food Process',
    externalReference: {
      id: 'kulinaryos',
      name: 'Kulinaryos',
      category: 'Gestão gastronômica',
      context: 'Ecossistema Food Process',
      description:
        'Plataforma de gestão para cozinhas e restaurantes, de propriedade e operação da Food Process. Apresentada como referência externa de software gastronômico.',
      capabilities: ['Software de gestão', 'Operação de restaurantes'],

      href: 'https://kulinaryos.com',
      linkLabel: 'Site do Kulinaryos'
    },
    additionalTitle: 'Plataformas de IA',
    additionalLead:
      'Duas plataformas de IA próximas ao Verentir: o Thalamus controla as chamadas de IA e o TruthMetal reúne os datasets e os critérios das avaliações.',
    additionalProducts: [
      {
        id: 'thalamus',
        name: 'Thalamus',
        context: 'Controle de IA',
        description: 'Controle de chamadas de IA com políticas, roteamento e auditoria.',
        href: '/blog/2026-07-29-governed-public-rag',
        linkLabel: 'Arquitetura no Journal'
      },
      {
        id: 'truthmetal',
        name: 'TruthMetal',
        context: 'Avaliação de IA',
        description: 'Datasets e critérios de referência para avaliações de IA.',
        href: '/blog/2026-07-29-governed-public-rag',
        linkLabel: 'Arquitetura no Journal'
      }
    ],
    decisionWorkflow: {
      title: 'Como um imprevisto muda a projeção de caixa',
      lead: 'Um atraso de fornecedor pode comprometer a janela de entrega e adiar um recebimento. O Strategos conecta o aviso aos compromissos da operação e à projeção de caixa para que Logística e Financeiro avaliem o que ainda dá tempo de fazer.',
      steps: [
        {
          title: 'Identificar o que mudou',
          description:
            'Relacione o novo prazo ao pedido, ao estoque e às entregas afetadas. Registre a fonte do aviso, a previsão atualizada e o que já foi confirmado.'
        },
        {
          title: 'Comparar respostas',
          description:
            'Avalie o custo adicional e as datas de recebimento ao aguardar o fornecedor, acelerar o transporte ou dividir a entrega.'
        },
        {
          title: 'Registrar a decisão',
          description:
            'A pessoa responsável escolhe a ação. O registro reúne as evidências, a justificativa e o desfecho para ajudar na decisão seguinte.'
        }
      ],
      metricsLabel: 'O que o Financeiro acompanha',
      metrics: 'Desvio do orçamento · Margem bruta · Saldo de caixa projetado',
      closeTitle: 'Da decisão ao fechamento',
      closeLead:
        'Ao comparar orçamento, previsão e realizado, o Financeiro pode identificar quais recebimentos mudaram de período e quais custos reduziram a margem. O histórico da decisão ajuda a rastrear a origem de cada desvio.',
      simulationLabel: 'Ver a simulação de caixa'
    },
    referencesTitle: 'Referências de implementação',
    referencesLead:
      'O Portal e o Journal mostram como a Merovelis aplica sua infraestrutura a outros projetos.',
    references: [
      {
        name: 'Portal Merovelis',
        title: 'Acompanhamento com acesso por projeto',
        description:
          'Módulos, riscos, roadmap e evidências em uma área autenticada. Cada pessoa acessa os projetos para os quais recebeu permissão.'
      },
      {
        name: 'Merovelis Journal',
        title: 'Publicação e distribuição sob controle',
        description:
          'O próprio Journal usa a camada de conteúdo da Merovelis para publicar artigos e distribuí-los por RSS. O relato técnico público descreve esse fluxo.',
        href: '/blog/2026-08-02-rbx-journal-rss',
        label: 'Ler o relato de implementação'
      }
    ],
    collaborationTitle: 'Merovelis Engineering Partnership',
    collaborationLead:
      'Parceria continuada de engenharia de produto, com roadmap, responsabilidades e critérios de aceite acordados. Arquitetura, implementação e operação entram no escopo conforme o contexto.',
    contactLabel: 'Conhecer a parceria de engenharia',
    contactHref: '/parceria',
    legalLabel: 'Aviso legal e condições de uso'
  },
  en: {
    title: 'Products',
    description:
      'Merovelis AI products: Strategos, for logistics, and Verentir, for AI evaluation, with the Thalamus and TruthMetal platforms.',
    eyebrow: 'Products',
    headline: 'The Merovelis products.',
    lead: 'Merovelis AI builds and operates AI software products. Each has its own brand, address and stage, on the same engineering base: identity, content, payments and operations.',
    disciplines: ['Product engineering', 'Applied AI', 'Sovereign infrastructure'],
    featuredTitle: 'Products',
    featuredLead:
      'Logistics and AI evaluation. Each product has its own scope and availability stage.',
    products: [
      {
        id: 'strategos',
        name: 'Strategos',
        category: 'Logistics & critical operations',
        context: 'Early access',
        description:
          'Strategos is an AI situation room for logistics and critical operations. It connects supplier, inventory and delivery signals to projected costs and cash receipts, so teams can compare responses and act before disruptions spread.',
        capabilities: [
          'Operational risk alerts',
          'Cost and cash flow simulation',
          'Traceable decisions'
        ],
        href: 'https://strategos.gr',
        linkLabel: 'Strategos website'
      },
      {
        id: 'verentir',
        name: 'Verentir',
        category: 'AI quality',
        context: 'In development',
        description:
          'A measurement and judgment layer for AI systems. It organizes evaluations and quality reports to support human review and the development of assistants.',
        capabilities: ['Response evaluation', 'Human review']
      }
    ],
    engineeringTitle: 'Open engineering',
    engineeringProduct: {
      id: 'robson',
      name: 'Robson',
      category: 'Execution & risk',
      context: 'Open source',
      description:
        'An open-source execution and risk management engine for crypto markets. It combines deterministic execution, risk controls and an event trail for auditing. It is where the Merovelis engineering in discrete control, economics, risk and capital can be read in the code.',
      capabilities: ['Deterministic execution', 'Traceability'],
      note: 'It is not an autotrader, does not predict prices and does not generate signals. Crypto trading involves risk of loss.',
      href: '/products/robson',
      linkLabel: 'About Robson',
      secondaryLinks: [{ href: 'https://github.com/ldamasio/robson', label: 'Source code' }]
    },
    externalTitle: 'External reference · Food Process',
    externalReference: {
      id: 'kulinaryos',
      name: 'Kulinaryos',
      category: 'Restaurant management',
      context: 'Food Process ecosystem',
      description:
        'A management platform for kitchens and restaurants, owned and operated by Food Process. Presented as an external reference for restaurant software.',
      capabilities: ['Management software', 'Restaurant operations'],

      href: 'https://kulinaryos.com',
      linkLabel: 'Kulinaryos website'
    },
    additionalTitle: 'AI platforms',
    additionalLead:
      'Two AI platforms close to Verentir: Thalamus controls AI calls and TruthMetal holds the datasets and criteria for evaluations.',
    additionalProducts: [
      {
        id: 'thalamus',
        name: 'Thalamus',
        context: 'AI control',
        description: 'Control of AI calls through policies, routing and audit.',
        href: '/blog/2026-07-29-governed-public-rag',
        linkLabel: 'Architecture in the Journal'
      },
      {
        id: 'truthmetal',
        name: 'TruthMetal',
        context: 'AI evaluation',
        description: 'Reference datasets and criteria for AI evaluations.',
        href: '/blog/2026-07-29-governed-public-rag',
        linkLabel: 'Architecture in the Journal'
      }
    ],
    decisionWorkflow: {
      title: 'How a disruption changes the cash forecast',
      lead: 'A supplier delay can put a delivery window at risk and push back a payment. Strategos connects the update to operational commitments and the cash forecast so logistics and finance teams can see what they still have time to do.',
      steps: [
        {
          title: 'Identify what changed',
          description:
            'Link the revised date to the purchase order, inventory and affected deliveries. Record the source of the update, the revised forecast and what has been confirmed.'
        },
        {
          title: 'Compare responses',
          description:
            'Estimate the additional cost and collection dates if you wait for the supplier, expedite freight or split the delivery.'
        },
        {
          title: 'Record the decision',
          description:
            'The person responsible chooses the action. The record brings together the evidence, rationale and outcome to inform the next decision.'
        }
      ],
      metricsLabel: 'What finance tracks',
      metrics: 'Budget variance · Gross margin · Projected cash balance',
      closeTitle: 'From the decision to period-end close',
      closeLead:
        'By comparing budget, forecast and actuals, finance can see which receipts moved to a different period and which costs reduced margin. The decision record helps trace each variance back to its cause.',
      simulationLabel: 'See the cash flow simulation'
    },
    referencesTitle: 'Implementation references',
    referencesLead:
      'The Portal and the Journal show how Merovelis uses its infrastructure across other projects.',
    references: [
      {
        name: 'Merovelis Portal',
        title: 'Project tracking with controlled access',
        description:
          'Modules, risks, roadmaps and evidence in an authenticated area. Each person can access the projects for which they have permission.'
      },
      {
        name: 'Merovelis Journal',
        title: 'Controlled publishing and distribution',
        description:
          'The Journal itself uses the Merovelis content layer to publish articles and distribute them through RSS. The public technical report describes this flow.',
        href: '/blog/2026-08-02-rbx-journal-rss',
        label: 'Read the implementation report'
      }
    ],
    collaborationTitle: 'Merovelis Engineering Partnership',
    collaborationLead:
      'An ongoing product engineering partnership, with an agreed roadmap, responsibilities and acceptance criteria. Architecture, implementation and operations enter the scope according to the context.',
    contactLabel: 'Explore the engineering partnership',
    contactHref: '/partnership',
    legalLabel: 'Legal notice and terms of use'
  }
};
