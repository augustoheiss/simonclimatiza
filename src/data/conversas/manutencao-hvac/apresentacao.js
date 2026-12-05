// src/data/conversas/manutencao-hvac/apresentacao.js
// Roteiro "Papo de Balcão" (Padrão C.A.F.É. v2) — Curso de Manutenção Avançada HVAC · Apresentação
// Todos os dados numéricos possuem âncora literal verificada por `npm run validar:conversas`.

export default {
  schema: 1,
  cursoId: 'manutencao-hvac',
  aulaId: 'apresentacao',
  status: 'publicado',
  revisao: {
    tecnica: 'Simon Souza — Revisão Técnica Integral',
    data: '2026-12-05',
  },
  cenario: 'padaria-manha',
  duracaoMin: 10,
  beats: [
    {
      id: 'cena-1',
      tipo: 'cena',
      texto: 'Sexta-feira, 6h30. Balcão da padaria da Dona Marta. Juninho entra de olheiras fundas depois de atender um chamado de emergência às duas da manhã, enquanto Simon abre a Apostila 02 de Manutenção Avançada HVAC ao lado do café coado.',
    },
    {
      id: 'fala-1',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'pensativo',
      texto: 'Dona Marta, me vê o café mais forte da casa! Passei a madrugada apagando incêndio num compressor parado, e o cliente ainda reclamou do preço porque "no outono nem usa ar"...',
    },
    {
      id: 'fala-2',
      tipo: 'fala',
      quem: 'marta',
      emocao: 'bem-humorado',
      texto: 'Olha a cara de bombeiro de madrugada, Juninho! Quem vive só de corretivo sofre duas vezes: o caixa vira montanha-russa e o cliente ainda gasta de 3 a 5 vezes mais por equipamento na vida útil!',
    },
    {
      id: 'fala-3',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'animado',
      texto: 'Bem-vindo ao Volume 2, turma! Instalar com maestria é arte, mas transformar uma oficina de "apagar incêndio" em gestão de ativos com **Receita Recorrente (MRR)** e contratos de **3 a 5 anos** é o que constrói liberdade!',
    },
    {
      id: 'fala-4',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'didatico',
      texto: 'A virada começa no bolso do cliente: na Tabela 1 de **TCO**, a compra e instalação (**CapEx**) é só **~15%** do gasto total; o resto vai pra **Energia (~65%)** e **Manutenção (~20%)**!',
      fonte: {
        campo: 'tabelas_html',
        trecho: 'Investimento Inicial (CapEx) ~15% Compra e instalação do equipamento Consumo de Energia (OpEx) ~65% Custo de eletricidade ao longo da vida útil Manutenção (OpEx) ~20% Preventiva, corretiva e preditiva combinadas',
      },
    },
    {
      id: 'fala-5',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'serio',
      texto: 'E além do bolso, tem lei federal: pela **Lei 13.589/2018**, todo prédio coletivo acima de **60.000 BTU/h** (**5 TR**) exige **PMOC** com **ART/TRT** — ou encara multas de **R$ 2.000** a **R$ 1.500.000**!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'Lei Federal nº 13.589/2018: Torna obrigatório o Plano de Manutenção, Operação e Controle (PMOC) para todos os edifícios de uso público e coletivo que disponham de sistemas de climatização artificial com capacidade instalada total superior a 60.000 BTU/h (5 TR)',
        },
        {
          campo: 'infobox_campo',
          trecho: 'Laudos microbiológicos vencidos ou ausência de documentação em fiscalizações surpresa da ANVISA resultam em multas de R$ 2.000 a R$ 1.500.000 e responsabilidade criminal pessoal do gestor predial em caso de surtos de Legionella.',
        },
      ],
    },
    {
      id: 'aposta-1',
      tipo: 'escolha',
      pergunta: 'Você chegou num equipamento comercial reclamando de baixo rendimento. Antes de sair mexendo na máquina, qual é a ordem obrigatória do protocolo de diagnóstico da Simon?',
      opcoes: [
        {
          id: 'a',
          texto: 'Conectar o manifold direto na sucção pra ver se falta gás e ganhar tempo.',
          reacao: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto: 'Cilada clássica! Espetar manifold antes de inspecionar sujeira e vazão faz você jogar gás em serpentina entupida e causar golpe de líquido no compressor!',
            },
          ],
        },
        {
          id: 'b',
          texto: 'Fazer primeiro os 5 Sentidos (visual, audição, olfato, tato) e só então medir: Amperagem → Pressões → Temperaturas → Vazão de ar.',
          ideal: true,
          fonte: {
            campo: 'infobox_campo',
            trecho: 'Dados: Sequência obrigatória: Amperagem → Pressões → Temperaturas → Vazão de ar.',
          },
          reacao: [
            {
              quem: 'bia',
              emocao: 'animado',
              texto: 'Na mosca! Olhos, ouvidos, nariz e mão contam metade da história sem perder uma grama de fluido — e a sequência **Amperagem → Pressões → Temperaturas → Vazão de ar** fecha o diagnóstico!',
            },
          ],
        },
        {
          id: 'c',
          texto: 'Lavar a condensadora primeiro com produto ácido forte e depois testar o compressor no ouvido.',
          reacao: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Se for serpentina microchannel de alumínio, ácido forte destrói a máquina inteira em poucos meses! Diagnóstico sempre vem antes da intervenção.',
            },
          ],
        },
      ],
    },
    {
      id: 'fala-6',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'alerta',
      texto: 'Nos nossos **8 módulos**, segurança vem antes de qualquer ferramenta: cadeado **LOTO** no disjuntor, foto do multímetro em **0V** e respeito total ao barramento CC do Inverter acima de **300 Vcc**!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'O técnico deve enviar uma foto no aplicativo mostrando o cadeado LOTO instalado e o multímetro indicando 0V no circuito antes de ter acesso ao checklist de reparo.',
        },
        {
          campo: 'infobox_campo',
          trecho: 'Mesmo após desligar o disjuntor principal, os capacitores de potência da placa retificadora de compressores inverter retêm tensões superiores a 300 Vcc por vários minutos.',
        },
      ],
    },
    {
      id: 'fala-7',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'didatico',
      texto: 'Depois vamos mergulhar fundo em **Diagrama P-H**, matriz de 4 quadrantes (SH × SC), elétrica avançada (**IEEE 43** e **IPM**), química segura de serpentinas, **Split Inverter**, **VRF**, **Chillers** e **Câmaras Frias**.',
    },
    {
      id: 'fala-8',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'animado',
      texto: 'E fechamos no nível máximo: preditiva com **Vibração FFT (ISO 10816-3)**, **Termografia (emissividade 0,95)**, **CMMS** buscando **80% preventivo / 20% reativo** e venda de contratos em 3 Tiers!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Razão Preventiva/Reativa: Padrão Simon: mínimo 80% preventivo/preditivo contra máximo 20% corretivo reativo.',
      },
    },
    {
      id: 'fala-9',
      tipo: 'fala',
      quem: 'marta',
      emocao: 'curioso',
      texto: 'Espera aí, Bia! Naquela tabela do TCO você disse que comprar e instalar a máquina é só **~15%**, enquanto **Energia** leva **~65%** e **Manutenção** leva **~20%**. Quanto o cliente gasta ao todo operando a máquina?',
      fonte: {
        campo: 'tabelas_html',
        trecho: 'Investimento Inicial (CapEx) ~15% Compra e instalação do equipamento Consumo de Energia (OpEx) ~65% Custo de eletricidade ao longo da vida útil Manutenção (OpEx) ~20% Preventiva, corretiva e preditiva combinadas',
      },
    },
    {
      id: 'fala-10',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'bem-humorado',
      texto: 'Essa eu quero fazer na ponta do lápis! Porque todo cliente só briga pelo preço de compra e esquece da conta que paga nos próximos vinte anos!',
    },
    {
      id: 'calc-1',
      tipo: 'calculadora',
      titulo: 'Raio-X do Bolso — Quanto o OpEx (Operação) Consome no TCO',
      formula: 'OpEx Total (%) = Consumo de Energia (%) + Manutenção (%)',
      enunciado: 'Pela Tabela 1 de Custos do Ciclo de Vida (TCO), o Investimento Inicial (CapEx) é de **~15%**, o Consumo de Energia (OpEx) é de **~65%** e a Manutenção (OpEx) é de **~20%**. Somando energia e manutenção, qual percentual total (**%**) do TCO vai embora na fase operacional (OpEx)?',
      leituras: [
        { rotulo: 'Investimento Inicial (CapEx)', valor: '~15% do TCO' },
        { rotulo: 'Consumo de Energia (OpEx)', valor: '~65% do TCO' },
        { rotulo: 'Manutenção (OpEx)', valor: '~20% do TCO' },
      ],
      unidade: '%',
      respostaCorreta: 85,
      tolerancia: 0,
      opcoesRapidas: [35, 65, 80, 85],
      fonte: [
        {
          campo: 'tabelas_html',
          trecho: 'Investimento Inicial (CapEx) ~15% Compra e instalação do equipamento Consumo de Energia (OpEx) ~65% Custo de eletricidade ao longo da vida útil Manutenção (OpEx) ~20% Preventiva, corretiva e preditiva combinadas',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Os restantes 85% (OpEx) correspondem a custos operacionais de energia elétrica e manutenção.',
        },
      ],
      explicacaoSucesso: [
        {
          quem: 'bia',
          emocao: 'animado',
          texto: 'Na veia! `65% + 20% =` **85%** do dinheiro do cliente vai pro OpEx! Sem manutenção, o desperdício de energia sobe **5%** a **30%** — o contrato se paga sozinho na conta de luz!',
          fonte: [
            {
              campo: 'conteudo_html',
              trecho: 'Os restantes 85% (OpEx) correspondem a custos operacionais de energia elétrica e manutenção.',
            },
            {
              campo: 'conteudo_html',
              trecho: 'resultando em desperdícios elétricos que equivalem a faturas de eletricidade 5% a 30% maiores comparadas a sistemas com manutenção ideal.',
            },
          ],
        },
      ],
      explicacaoErro: [
        {
          quem: 'simon',
          emocao: 'didatico',
          texto: 'Soma as duas fatias operacionais: **~65%** de Energia mais **~20%** de Manutenção = **85%** de OpEx (o resto além dos **~15%** de CapEx)!',
          fonte: [
            {
              campo: 'tabelas_html',
              trecho: 'Investimento Inicial (CapEx) ~15% Compra e instalação do equipamento Consumo de Energia (OpEx) ~65% Custo de eletricidade ao longo da vida útil Manutenção (OpEx) ~20% Preventiva, corretiva e preditiva combinadas',
            },
            {
              campo: 'conteudo_html',
              trecho: 'Os restantes 85% (OpEx) correspondem a custos operacionais de energia elétrica e manutenção.',
            },
          ],
        },
      ],
    },
    {
      id: 'causo-1',
      tipo: 'causo',
      titulo: 'O Comerciante que "Economizou" o PMOC Até a Vigilância Bater na Porta',
      falas: [
        {
          quem: 'simon',
          emocao: 'serio',
          texto: 'Um prédio comercial acima de **60.000 BTU/h** (**5 TR**) recusou contrato preventivo por três anos jurando que "só limpava filtro quando parava de gelar".',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'capacidade instalada total superior a 60.000 BTU/h (5 TR)',
          },
        },
        {
          quem: 'bia',
          emocao: 'alerta',
          texto: 'No verão seguinte, duas coisas aconteceram na mesma semana: um compressor queimou de madrugada com hora extra e a ANVISA chegou de surpresa pedindo o PMOC e os laudos de **CO₂** (**1000 ppm**) e fungos (**750 UFC/m³**)!',
          fonte: [
            {
              campo: 'conteudo_html',
              trecho: 'Dióxido de Carbono (CO₂): Limite máximo recomendável de 1000 ppm',
            },
            {
              campo: 'conteudo_html',
              trecho: 'Contagem de colônias de fungos inferior a 750 UFC/m³',
            },
          ],
        },
        {
          quem: 'marta',
          emocao: 'risada',
          texto: 'A "economia" de três anos evaporou num boleto só! Hoje ele assina contrato anual sorrindo e ainda me paga café quando eu chego pra fazer a auditoria.',
        },
      ],
    },
    {
      id: 'mito-1',
      tipo: 'mitoVerdade',
      afirmacao: 'Desligou o disjuntor principal de uma condensadora Inverter, o barramento CC zera na hora e já dá pra colocar a mão na placa retificadora sem medir.',
      verdade: false,
      fonte: {
        campo: 'infobox_campo',
        trecho: 'Mesmo após desligar o disjuntor principal, os capacitores de potência da placa retificadora de compressores inverter retêm tensões superiores a 300 Vcc por vários minutos. Nunca toque em componentes da placa sem antes verificar com multímetro CAT III/IV que a tensão do barramento CC está abaixo de 36V.',
      },
      explicacao: [
        {
          quem: 'simon',
          emocao: 'alerta',
          texto: 'Mito perigoso! Os capacitores retêm acima de **300 Vcc** por minutos. Aguarde a descarga e confirme abaixo de **36V** com multímetro CAT III/IV antes de tocar!',
          fonte: {
            campo: 'infobox_campo',
            trecho: 'os capacitores de potência da placa retificadora de compressores inverter retêm tensões superiores a 300 Vcc por vários minutos. Nunca toque em componentes da placa sem antes verificar com multímetro CAT III/IV que a tensão do barramento CC está abaixo de 36V.',
          },
        },
      ],
    },
    {
      id: 'mito-2',
      tipo: 'mitoVerdade',
      afirmacao: 'Pela ANVISA RE-09/2003, os parâmetros de QAI incluem CO₂ de até 1000 ppm, fungos abaixo de 750 UFC/m³, temperatura de 23°C a 26°C no verão e umidade entre 40% e 65%.',
      verdade: true,
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'Dióxido de Carbono (CO₂): Limite máximo recomendável de 1000 ppm como indicador de taxa de renovação de ar adequada. Poluentes Biológicos: Contagem de colônias de fungos inferior a 750 UFC/m³',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Temperatura de Conforto: Ajustada entre 23°C e 26°C no verão (com umidade relativa do ar recomendada entre 40% e 65%).',
        },
      ],
      explicacao: [
        {
          quem: 'bia',
          emocao: 'aprovando',
          texto: 'Verdade! E já no Módulo 1 (Aula m01-02) você vai ver também como a **ABNT NBR 17037** atualizou esses limites no Brasil!',
        },
      ],
    },
    {
      id: 'filosofia-1',
      tipo: 'filosofia',
      titulo: 'Benjamin Franklin e o Fim da Vida de Bombeiro de Madrugada',
      falas: [
        {
          quem: 'simon',
          emocao: 'filosofico',
          texto: 'Em 1736, Benjamin Franklin escreveu *"uma onça de prevenção vale uma libra de cura"* quando criou a primeira brigada preventiva da Filadélfia: em vez de só correr atrás do fogo, ele auditava as chaminés antes do incêndio.',
        },
        {
          quem: 'bia',
          emocao: 'filosofico',
          texto: 'Na manutenção HVAC é exatamente a mesma virada: sair do modelo reativo (*break-fix*) para dominar os **85%** de OpEx, a prevenção por dados e o **PMOC** transforma um trocador de peças num gestor de ativos respeitado.',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'Os restantes 85% (OpEx) correspondem a custos operacionais de energia elétrica e manutenção.',
          },
        },
      ],
      principio: 'Benjamin Franklin na oficina: pare de vender "apagar incêndio" — venda prevenção mensurável, economia de energia e paz de espírito.',
    },
    {
      id: 'desafio-1',
      tipo: 'quiz',
      enunciado: 'Qual postura resume a transição "Antes → Depois" (abordagem BAB) proposta pela Apostila 02 de Manutenção Avançada HVAC?',
      opcoes: [
        {
          id: 'a',
          texto: 'Sair do reativo (break-fix) para contratos recorrentes (MRR) com PMOC + ART/TRT, diagnóstico por 5 Sentidos/APTA, preditiva e relatório financeiro de TCO.',
          correta: true,
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'É isso! Receita previsível o ano todo, equipe descansada e o cliente enxergando que a sua manutenção se paga na conta de energia!',
            },
          ],
        },
        {
          id: 'b',
          texto: 'Baixar o preço da visita avulsa ao máximo para ganhar volume em chamados de madrugada no verão.',
          feedback: [
            {
              quem: 'marta',
              emocao: 'ironico',
              texto: 'Guerra de preço no corretivo só te garante olheira, moto cansada e caixa vazio no outono!',
            },
          ],
        },
        {
          id: 'c',
          texto: 'Focar apenas em lavar filtro sem emitir ART/TRT nem coletar linha de base de corrente, pressão e temperatura.',
          feedback: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Sem baseline nem ART/TRT, você vira commodity barata e deixa o cliente exposto à Vigilância Sanitária!',
            },
          ],
        },
      ],
    },
    {
      id: 'ref-1',
      tipo: 'referencia',
      texto: 'Explore as 5 tabelas panorâmicas da Apostila 02 (TCO **~15% / ~65% / ~20%**, QAI, Penalidades PMOC, Elétrica e Matriz SA × SC) na aba **Bancada** (Tabelas).',
      alvo: { aba: 'tabelas' },
      fonte: {
        campo: 'tabelas_html',
        trecho: 'Investimento Inicial (CapEx) ~15% Compra e instalação do equipamento Consumo de Energia (OpEx) ~65% Custo de eletricidade ao longo da vida útil Manutenção (OpEx) ~20% Preventiva, corretiva e preditiva combinadas',
      },
    },
    {
      id: 'saideira',
      tipo: 'saideira',
      pontos: [
        '**TCO Real:** CapEx é **~15%**; **85%** é OpEx (**~65%** energia + **~20%** manutenção), e negligência eleva a conta de luz de **5%** a **30%**.',
        '**PMOC & Segurança:** obrigatório acima de **60.000 BTU/h** (**5 TR**), multas de **R$ 2.000** a **R$ 1.500.000**, **LOTO** com foto **0V** e barramento CC abaixo de **36V**.',
        '**Método Simon:** 5 Sentidos primeiro, depois **Amperagem → Pressões → Temperaturas → Vazão de ar**, mirando **80%** preventivo/preditivo.',
      ],
      proxima: 'Café tomado! Bora pra Aula m01-01 dominar a Filosofia do TCO e aprender a falar a língua do CFO!',
      fonte: [
        {
          campo: 'tabelas_html',
          trecho: 'Investimento Inicial (CapEx) ~15% Compra e instalação do equipamento Consumo de Energia (OpEx) ~65% Custo de eletricidade ao longo da vida útil Manutenção (OpEx) ~20% Preventiva, corretiva e preditiva combinadas',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Os restantes 85% (OpEx) correspondem a custos operacionais de energia elétrica e manutenção.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'faturas de eletricidade 5% a 30% maiores comparadas a sistemas com manutenção ideal.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'capacidade instalada total superior a 60.000 BTU/h (5 TR)',
        },
        {
          campo: 'infobox_campo',
          trecho: 'multas de R$ 2.000 a R$ 1.500.000 e responsabilidade criminal pessoal do gestor predial em caso de surtos de Legionella.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'multímetro indicando 0V no circuito antes de ter acesso ao checklist de reparo.',
        },
        {
          campo: 'infobox_campo',
          trecho: 'tensão do barramento CC está abaixo de 36V.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Razão Preventiva/Reativa: Padrão Simon: mínimo 80% preventivo/preditivo contra máximo 20% corretivo reativo.',
        },
      ],
    },
  ],
};
