---
title: 'Quando um agente precisa esquecer'
date: '2026-12-21'
author: 'Merovelis'
authorRole: 'Engineering Team'
tags: [agents, memory, engineering]
cover: 'https://eu2.contabostorage.com/rbx-content/blog/covers/2026-12-21-quando-um-agente-precisa-esquecer-v1.png'
excerpt: 'Corrigir um relato de incidente é fácil. Como impedir que um agente continue repetindo a conclusão que tirou da versão antiga?'
---

Imagine que um gateway parou de responder em duas ocasiões. Os dois relatos de plantão apontam para o cache. Depois de revisar os registros, a equipe deixa uma orientação para o próximo turno. Se o problema voltar, vale conferir a expiração do cache antes de reiniciar o serviço.

Na segunda-feira, uma engenheira corrige o segundo relato. O relógio de uma das máquinas estava atrasado. Quando ela alinha os horários, fica claro que a falha começou antes de o cache expirar.

Na terça, o gateway volta a parar. O que o agente de plantão deve lembrar?

Se a equipe corrigiu o relato e manteve o resumo intacto, o agente ainda pode dizer que o cache esteve envolvido nos dois incidentes. A busca pode até encontrar exatamente o trecho que responde à pergunta. O trecho está errado.

Foi esse o problema que escolhemos testar no primeiro piloto de memória para agentes de engenharia da Merovelis.

## Por que é tão fácil encher a janela de contexto

Colar o histórico inteiro no começo de uma sessão resolve uma dificuldade imediata. O agente consegue retomar a conversa sem pedir que alguém reconte o que aconteceu. Quem testa apenas essa retomada tem bons motivos para achar que resolveu o problema de memória.

A falha aparece na sessão seguinte à correção. Agora o histórico contém a hipótese original, o resumo que a repetiu e a evidência que levou a equipe a mudar de ideia. Mesmo que caiba tudo na janela, alguém precisa decidir quais conclusões ainda valem.

O artigo [MemGPT](https://arxiv.org/abs/2310.08560) propõe gerenciar o contexto em camadas, inspirado na hierarquia de memória dos sistemas operacionais. Para o nosso piloto, essa ideia abriu uma segunda pergunta. Quando uma informação volta à memória de trabalho, como verificar se ela ainda tem sustentação?

## O vínculo entre um episódio e uma conclusão

No exemplo do plantão, cada relato é uma **memória episódica**. Registra o que a equipe observou em uma ocasião específica. A afirmação de que o cache esteve envolvido nas duas falhas é uma **memória semântica**. Ela reúne observações de episódios diferentes em uma conclusão que a equipe pretende reutilizar.

Guardamos junto à conclusão os identificadores das versões exatas dos relatos que lhe deram origem. No piloto, uma consolidação exige pelo menos dois episódios distintos, aprovados e dentro do prazo de revisão. O resumo começa como rascunho. Uma pessoa confere as evidências e escolhe a versão que o agente poderá recuperar.

A cada consulta, o sistema volta a conferir as fontes. Se uma delas foi substituída, retirada ou atingiu a data de revisão, a conclusão sai dos resultados. O histórico continua disponível para quem precisa investigar o que mudou.

Há um custo nessa escolha. Até uma correção de ortografia cria uma versão nova e pode suspender um resumo útil. Preferimos começar com essa regra simples e medir quantas revisões desnecessárias ela provoca.

Há também um limite importante. Se alguém copiou a conclusão para um procedimento independente, o piloto não reconhece o vínculo por conta própria. A equipe ainda precisa revisar essa cópia.

## O que medimos

Em um ensaio com seis registros sintéticos, buscamos os termos `gateway cache`. A busca por palavras selecionou dois registros, o relato de uma falha e uma instrução de diagnóstico. O histórico completo ocupava 1.280 bytes em JSON. Os dois registros selecionados ocuparam 441 bytes.

A diferença de 65,5% mede o tamanho do texto serializado. Para saber quanto isso economiza em tokens ou se melhora a resposta, ainda precisamos testar com um modelo e tarefas reais.

Entre os onze testes automatizados que passaram, o mais importante para o caso do plantão foi o de revisão. Ao substituir um dos episódios, a consulta deixou de devolver tanto a versão antiga quanto a conclusão que dependia dela. O outro episódio continuou disponível.

## De volta ao plantão

O piloto roda localmente, sob controle de um operador. Ainda não está ativo nos agentes de produção da Merovelis. O próximo passo é acompanhar tarefas que atravessam sessões e contar quantas vezes o agente repete uma hipótese já corrigida. Também queremos saber quantas vezes ele perde uma pista útil porque uma fonte aguarda revisão.

Na terça-feira, uma boa resposta para a equipe seria esta.

> Em um dos incidentes anteriores, a equipe encontrou uma relação com a expiração do cache. O segundo relato foi corrigido. Ainda vale verificar o cache, mas só temos um caso que sustenta essa hipótese.

O detalhe que muda a investigação inteira cabe em uma palavra. Antes eram dois. Agora é um.

Para testar o seu agente, corrija um relato que serviu de base para um resumo. Abra outra sessão e pergunte o que aconteceu. Ele ainda repete a conclusão antiga?

**Leituras relacionadas** · [Evidência e autoridade](/pt-br/blog/2026-08-07-evidence-authority-boundaries) · [Recuperar, mudar e provar](/pt-br/blog/2026-08-26-recuperar-mudar-e-provar) · [Engenharia de loop](/pt-br/blog/2026-08-31-engenharia-de-loop)
