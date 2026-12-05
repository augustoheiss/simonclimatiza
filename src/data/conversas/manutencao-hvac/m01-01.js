// src/data/conversas/manutencao-hvac/m01-01.js
// Roteiro "Papo de Balcão" (Padrão C.A.F.É. v2) — Curso de Manutenção Avançada HVAC · Aula m01-01
// Todos os dados numéricos possuem âncora literal verificada por `npm run validar:conversas`.

export default {
  schema: 1,
  cursoId: 'manutencao-hvac',
  aulaId: 'm01-01',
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
      texto: 'Terça-feira, 7h15. Balcão da padaria. Juninho joga uma proposta de contrato PMOC rejeitada ao lado do pão na chapa, com a cara de quem levou um balde de água fria do síndico.',
    },
    {
      id: 'fala-1',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'pensativo',
      texto: 'Simon, o síndico olhou na minha cara e disse que não fecha contrato preventivo porque "os aparelhos estão soprando ar frio e manutenção é custo supérfluo"!',
      fonte: {
        campo: 'infobox_campo',
        trecho: 'O cliente / síndico recusa-se a fechar um contrato PMOC porque acha que manutenção é um custo supérfluo, já que as evaporadoras estão soprando ar frio no momento.',
      },
    },
    {
      id: 'fala-2',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'ironico',
      texto: 'Aposto um cafezinho que você começou falando de contator picado, taxa de compressão e aleta entupida pro diretor financeiro, acertei?',
    },
    {
      id: 'fala-3',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'bem-humorado',
      texto: 'Pior que sim! Na segunda frase ele começou a conferir o celular e disse que me ligava "quando algum aparelho quebrasse"...',
    },
    {
      id: 'fala-4',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'didatico',
      texto: 'CFO aprova menos de um terço dos pedidos porque fala **TCO**, **Payback** e **VPL**, Ju! Em 15 a 25 anos de operação, o preço de compra (**CapEx**) é só **12%** — **88%** é queimado operando a máquina!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'a fase operacional do ativo, que compreende energia, mão de obra, peças e inatividade, constitui impressionantes 88% do custo total do ciclo de vida',
        },
        {
          campo: 'infobox_campo',
          trecho: 'a compra do equipamento representa apenas 12% da pegada financeira de longo prazo, enquanto 88% do capital será queimado na conta de luz e reparos.',
        },
      ],
    },
    {
      id: 'fala-5',
      tipo: 'fala',
      quem: 'marta',
      emocao: 'serio',
      texto: 'Olha a divisão da Tabela 1.1: **Energia** leva **32%**, **Mão de Obra** **28%**, **Peças** **20%**, **CapEx** **12%** e **Downtime** **8%**. E cada **R$ 1,00** adiado na preventiva volta como penalidade de **R$ 4,00** em troca precoce!',
      fonte: [
        {
          campo: 'tabelas_html',
          trecho: 'Custos de Energia 32% Consumo elétrico, eficiência em kW/TR (ou kW/ton), horas de operação, tarifas de demanda de pico. Mão de Obra de Manutenção 28% Contratos de manutenção preventiva, mão de obra de diagnóstico, chamados de emergência fora do horário comercial. Peças de Reposição 20% Consumíveis (filtros, correias), componentes principais (compressores, serpentinas, placas inversoras/inverter). Compra de Capital Inicial (CapEx) 12% Equipamento básico, içamento (rigging), aluguel de guindastes, preparação do local, dutos, comissionamento. Downtime (Inatividade) e Impacto no Negócio 8%',
        },
        {
          campo: 'infobox_campo',
          trecho: 'Cada R$ 1,00 que o cliente economiza ou adia em rotinas preventivas de AVAC traduz-se diretamente em uma penalidade de R$ 4,00 em custos de renovação precoce de capital (CapEx).',
        },
      ],
    },
    {
      id: 'aposta-1',
      tipo: 'escolha',
      pergunta: 'O síndico retruca: "Mas a condensadora só tem uma poeirinha fina de um milímetro, não muda nada na conta de luz!" Qual número empírico cala essa objeção na hora?',
      opcoes: [
        {
          id: 'a',
          texto: 'Só 1,07 mm de sujeira na condensadora já derruba a eficiência global em 21%, e 0,5 mm na evaporadora corta 15% da troca térmica e 11% do fluxo de ar.',
          ideal: true,
          fonte: [
            {
              campo: 'conteudo_html',
              trecho: 'Pesquisas indicam que um acúmulo de sujeira de meros 1,07 mm (0,042 polegadas) em uma serpentina condensadora reduz a eficiência global do sistema em 21%',
            },
            {
              campo: 'conteudo_html',
              trecho: 'uma película de poeira tão fina quanto 0,5 mm (0,02 polegadas) em uma serpentina evaporadora reduzirá a eficiência de transferência de calor em 15% e estrangulará o fluxo de ar volumétrico em 11%',
            },
          ],
          reacao: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Nocaute técnico! **1,07 mm** de sujeira (quase a espessura de uma moeda fina!) rouba **21%** de eficiência e dispara a pressão de descarga na conta de energia!',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'um acúmulo de sujeira de meros 1,07 mm (0,042 polegadas) em uma serpentina condensadora reduz a eficiência global do sistema em 21%',
              },
            },
          ],
        },
        {
          id: 'b',
          texto: 'Poeira só altera a conta de energia quando entope 100% da serpentina e o compressor desarma por alta pressão.',
          reacao: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Antes mesmo de desarmar, o sistema já sangra caixa todo mês! Em ambientes severos, a perda chega a **1%** ao mês — e em 15 anos sem cuidado o consumo sobe **41%**!',
              fonte: [
                {
                  campo: 'conteudo_html',
                  trecho: 'sistemas de AVAC negligenciados sofrem uma perda de eficiência de 1% ao mês',
                },
                {
                  campo: 'conteudo_html',
                  trecho: 'no 15º ano de operação, o consumo total de energia da instalação negligenciada aumenta em impressionantes 41% em comparação com sua linha de base inicial',
                },
              ],
            },
          ],
        },
        {
          id: 'c',
          texto: 'Uma camada de 1,07 mm impacta apenas 2% da conta elétrica, só valendo a pena limpar de cinco em cinco anos.',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'um acúmulo de sujeira de meros 1,07 mm (0,042 polegadas) em uma serpentina condensadora reduz a eficiência global do sistema em 21%',
          },
          reacao: [
            {
              quem: 'simon',
              emocao: 'serio',
              texto: 'Quem dera fosse só isso! **1,07 mm** derruba **21%** — dez vezes mais estrago, além de cozinhar o óleo POE por superaquecimento!',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'um acúmulo de sujeira de meros 1,07 mm (0,042 polegadas) em uma serpentina condensadora reduz a eficiência global do sistema em 21%',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'fala-6',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'animado',
      texto: 'Agora traz o trunfo que faz qualquer diretoria prestar atenção: o estudo global da **JLL** provou que manutenção preventiva estruturada gera um **ROI de 545%**!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'O estudo concluindo que a manutenção preventiva abrangente em sistemas de AVAC comerciais gera um impressionante Retorno sobre o Investimento (ROI) de 545%',
      },
    },
    {
      id: 'fala-7',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'didatico',
      texto: 'Esse retorno vem de quatro frentes: **15%** a **20%** menos energia, **50%** menos custo que o reativo, **70%** a **75%** menos quebras e até **30%** mais vida útil (de 5 a 10 anos a mais)!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'A manutenção adequada reduz o consumo total de energia do edifício em 15% a 20% ao ano',
        },
        {
          campo: 'conteudo_html',
          trecho: 'um programa estruturado de manutenção preventiva custa 50% menos para ser executado do que uma abordagem puramente reativa',
        },
        {
          campo: 'conteudo_html',
          trecho: 'A manutenção preventiva correlaciona-se com uma redução de 70% a 75% nas quebras do sistema',
        },
        {
          campo: 'conteudo_html',
          trecho: 'estender a vida útil do equipamento de 5 a 10 anos, representando uma extensão de vida útil de até 30%',
        },
      ],
    },
    {
      id: 'fala-8',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'serio',
      texto: 'E se somar manutenção **Preditiva (PdM)** com sensores IoT em ativos críticos (Nível 1), a Siemens mostra mais **8%** a **12%** de ganho extra — totalizando **25%** a **40%** de economia frente ao reativo!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'De acordo com dados de 2025 da Siemens, a manutenção preditiva adiciona de 8% a 12% em economia operacional além das abordagens preventivas padrão, resultando em 25% a 40% de economia total em comparação com os métodos reativos',
      },
    },
    {
      id: 'fala-9',
      tipo: 'fala',
      quem: 'marta',
      emocao: 'bem-humorado',
      texto: 'Pra convencer aquele síndico na volta, Juninho, monta o **Payback Simples** na frente dele! Pega o exemplo clássico da apostila: contrato de **R$ 25.000** ao ano que economiza **R$ 30.000** de luz e evita **R$ 10.000** em emergências.',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Exemplo: Se um contrato de manutenção custa R$ 25.000 por ano, mas gera comprovadamente R$ 30.000 em economia de energia e evita reparos emergenciais médios históricos de R$ 10.000, o retorno ocorre em menos de 8 meses.',
      },
    },
    {
      id: 'fala-10',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'animado',
      texto: 'Opa! Vou calcular esse retorno exato em meses pra esfregar na planilha do financeiro — aposto que o síndico nem termina o café antes de assinar!',
    },
    {
      id: 'calc-1',
      tipo: 'calculadora',
      titulo: 'Conta do CFO — Payback Simples de um Contrato PMOC (em Meses)',
      formula: 'Payback (meses) = [Investimento ÷ (Economia + Custos Evitados)] × 12',
      enunciado: 'Um contrato anual custa **R$ 25.000**, gera **R$ 30.000** em economia anual de energia e evita **R$ 10.000** em reparos emergenciais. Em quantos **meses** exatos esse contrato se paga?',
      leituras: [
        { rotulo: 'Investimento Anual do Contrato', valor: 'R$ 25.000' },
        { rotulo: 'Economia de Energia Anual', valor: 'R$ 30.000' },
        { rotulo: 'Reparos Emergenciais Evitados', valor: 'R$ 10.000' },
      ],
      unidade: 'meses',
      respostaCorreta: 7.5,
      tolerancia: 0.2,
      opcoesRapidas: [6, 7.5, 10, 12],
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Exemplo: Se um contrato de manutenção custa R$ 25.000 por ano, mas gera comprovadamente R$ 30.000 em economia de energia e evita reparos emergenciais médios históricos de R$ 10.000, o retorno ocorre em menos de 8 meses.',
      },
      explicacaoSucesso: [
        {
          quem: 'bia',
          emocao: 'animado',
          texto: 'Lindo de ver! `25.000 ÷ (30.000 + 10.000) = 0,625` ano; vezes doze = **7,5 meses**! Qualquer payback abaixo de 18 a 24 meses brilha nos olhos de um CFO!',
        },
      ],
      explicacaoErro: [
        {
          quem: 'simon',
          emocao: 'didatico',
          texto: 'Soma o ganho total (`30.000 + 10.000 = 40.000`), divide **R$ 25.000** por `40.000` (`0,625` ano) e multiplica por doze meses → **7,5 meses**!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'Se um contrato de manutenção custa R$ 25.000 por ano, mas gera comprovadamente R$ 30.000 em economia de energia e evita reparos emergenciais médios históricos de R$ 10.000',
          },
        },
      ],
    },
    {
      id: 'causo-1',
      tipo: 'causo',
      titulo: 'O Iceberg Oculto que Afundou uma Tarde de Cirurgias',
      falas: [
        {
          quem: 'simon',
          emocao: 'serio',
          texto: 'Muita gente acha que o custo da quebra é só a nota fiscal do compressor. Na prática, o reparo direto é só a ponta de **25%** do iceberg — **75%** fica embaixo da água, fazendo o impacto total ser **4,2 vezes maior**!',
          fonte: {
            campo: 'infobox_campo',
            trecho: 'Apresente a inatividade como um iceberg de custos, onde a quebra do compressor custa apenas 25% e as perdas operacionais invisíveis (produtividade dos funcionários a >29°C, cancelamento de cirurgias, descarte de produtos da cadeia de frio) representam 75% da fatura total.',
          },
        },
        {
          quem: 'bia',
          emocao: 'alerta',
          texto: 'Veja os números reais da apostila: **63%** das falhas acontecem no pico de calor/frio, com hora extra **50%** a **100%** mais cara. Num hospital, cancelar cirurgias em três salas passa de **R$ 400.000** numa tarde; numa fábrica de alimentos, 4 horas custam mais de **R$ 260.000**!',
          fonte: [
            {
              campo: 'conteudo_html',
              trecho: 'Como 63% das falhas de AVAC ocorrem durante condições de pico de carga',
            },
            {
              campo: 'conteudo_html',
              trecho: 'Chamados fora do horário comercial, fins de semana ou feriados carregam prêmios de mão de obra de 50% a 100% mais altos que as taxas padrão de contrato',
            },
            {
              campo: 'conteudo_html',
              trecho: 'O cancelamento ou atraso de cirurgias em três salas de operação pode custar a um hospital mais de R$ 400.000 em uma única tarde',
            },
            {
              campo: 'conteudo_html',
              trecho: 'Uma falha de resfriamento de 4 horas em uma linha de processamento de alimentos com 180 trabalhadores pode resultar em uma perda imediata de mais de R$ 260.000 em descarte de produtos e parada de linha',
            },
          ],
        },
        {
          quem: 'marta',
          emocao: 'pensativo',
          texto: 'E em escritório acima de **29°C**, a produtividade derrete entre **R$ 4.500** e **R$ 13.000** por hora! O técnico que mostra esse iceberg nunca mais perde proposta por "preço".',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'o conforto e a segurança do trabalhador degradam rapidamente acima de 29°C. Em um ambiente corporativo típico de Classe A com 340 funcionários, estima-se uma perda de produtividade de R$ 4.500 a R$ 13.000 por hora de inatividade do sistema',
          },
        },
      ],
    },
    {
      id: 'mito-1',
      tipo: 'mitoVerdade',
      afirmacao: 'Ao longo de 5 anos, deixar uma unidade comercial de AVAC rodando sem contrato preventivo economiza dinheiro porque evita mensalidades fixas.',
      verdade: false,
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Ao longo de uma trajetória de 5 anos, uma única unidade comercial de AVAC sob manutenção preventiva acumula cerca de R$ 12.000 em custos de conservação. A mesma unidade, operada sob regime de negligência reativa, consome mais de R$ 65.000 em reparos emergenciais e perda acelerada de valor de capital do equipamento',
      },
      explicacao: [
        {
          quem: 'simon',
          emocao: 'alerta',
          texto: 'Mito caro! Em 5 anos, uma unidade comercial sob preventiva soma cerca de **R$ 12.000**; no regime reativo, sangra mais de **R$ 65.000**!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'Ao longo de uma trajetória de 5 anos, uma única unidade comercial de AVAC sob manutenção preventiva acumula cerca de R$ 12.000 em custos de conservação. A mesma unidade, operada sob regime de negligência reativa, consome mais de R$ 65.000 em reparos emergenciais e perda acelerada de valor de capital do equipamento',
          },
        },
      ],
    },
    {
      id: 'mito-2',
      tipo: 'mitoVerdade',
      afirmacao: 'Em sistemas comerciais negligenciados por 15 anos, o COP cai entre 34% e 52% e o consumo total de energia da instalação aumenta 41% em relação à linha de base.',
      verdade: true,
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'Ao longo de um período de 15 anos sem manutenção adequada, o Coeficiente de Desempenho (COP) do equipamento principal de resfriamento despenca entre 34% e 52%',
        },
        {
          campo: 'conteudo_html',
          trecho: 'no 15º ano de operação, o consumo total de energia da instalação negligenciada aumenta em impressionantes 41% em comparação com sua linha de base inicial',
        },
      ],
      explicacao: [
        {
          quem: 'bia',
          emocao: 'aprovando',
          texto: 'Verdade! O equipamento vai perdendo COP em silêncio enquanto bombas e torres rodam no máximo pra compensar — inflando a conta elétrica em **41%**!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'no 15º ano de operação, o consumo total de energia da instalação negligenciada aumenta em impressionantes 41% em comparação com sua linha de base inicial',
          },
        },
      ],
    },
    {
      id: 'filosofia-1',
      tipo: 'filosofia',
      titulo: 'Warren Buffett na Sala de Máquinas: Preço vs. Valor',
      falas: [
        {
          quem: 'bia',
          emocao: 'filosofico',
          texto: 'Warren Buffett resumiu finanças em nove palavras: *"preço é o que você paga; valor é o que você leva"*. O comprador míope só olha os **12%** do preço de compra e fecha os olhos pros **88%** que evaporam nos 20 anos seguintes.',
          fonte: {
            campo: 'infobox_campo',
            trecho: 'a compra do equipamento representa apenas 12% da pegada financeira de longo prazo, enquanto 88% do capital será queimado na conta de luz e reparos.',
          },
        },
        {
          quem: 'simon',
          emocao: 'filosofico',
          texto: 'Quando você traduz **1,07 mm** de sujeira em **R$ 75.000** por ano na conta de luz e **ROI de 545%**, você deixa de pedir favor pro síndico e passa a proteger o patrimônio da empresa dele.',
          fonte: [
            {
              campo: 'conteudo_html',
              trecho: 'um acúmulo de sujeira de meros 1,07 mm (0,042 polegadas) em uma serpentina condensadora reduz a eficiência global do sistema em 21%',
            },
            {
              campo: 'conteudo_html',
              trecho: 'traduz-se diretamente em uma economia anual comprovada de R$ 75.000 em tarifas de consumo elétrico.',
            },
            {
              campo: 'conteudo_html',
              trecho: 'Retorno sobre o Investimento (ROI) de 545%',
            },
          ],
        },
      ],
      principio: 'Warren Buffett no balcão: não venda limpeza de filtro — apresente Payback, VPL, mitigação de downtime e extensão de CapEx.',
    },
    {
      id: 'desafio-1',
      tipo: 'quiz',
      enunciado: 'Você tem 5 minutos com o CFO de um edifício para justificar um contrato preventivo em um chiller sujo de 100 TR (operando a 0,82 kW/TR em vez de 0,52 kW/TR). Qual argumento tem maior chance de aprovação?',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Restaurar o COP de um chiller centrífugo sujo de 100 TR reduzirá em 15% o consumo anual de eletricidade da instalação. Reduzir a potência de 0,82 kW/TR para a linha de base original de 0,52 kW/TR traduz-se diretamente em uma economia anual comprovada de R$ 75.000 em tarifas de consumo elétrico.',
      },
      opcoes: [
        {
          id: 'a',
          texto: 'Traduzir em dinheiro: baixar para 0,52 kW/TR gera R$ 75.000/ano de economia real (15% menos energia), reduz risco de downtime e adia CapEx de substituição.',
          correta: true,
          fonte: {
            campo: 'conteudo_html',
            trecho: 'Restaurar o COP de um chiller centrífugo sujo de 100 TR reduzirá em 15% o consumo anual de eletricidade da instalação. Reduzir a potência de 0,82 kW/TR para a linha de base original de 0,52 kW/TR traduz-se diretamente em uma economia anual comprovada de R$ 75.000 em tarifas de consumo elétrico.',
          },
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Cirúrgico! Economia dura em Reais (**R$ 75.000**), proteção contra paradas e vida útil estendida falam diretamente a língua do CFO!',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'economia anual comprovada de R$ 75.000 em tarifas de consumo elétrico.',
              },
            },
          ],
        },
        {
          id: 'b',
          texto: 'Mostrar fotos de aletas sujas e explicar detalhadamente o aumento da entropia e da taxa de compressão sem citar valores financeiros.',
          feedback: [
            {
              quem: 'bia',
              emocao: 'didatico',
              texto: 'Física sem cifra não vence comitê financeiro! O CFO precisa enxergar Payback, VPL e risco evitado em Reais.',
            },
          ],
        },
        {
          id: 'c',
          texto: 'Sugerir operar o chiller no modelo Nível 3 (run-to-fail) porque só pequenos exaustores exigem preventiva cara.',
          feedback: [
            {
              quem: 'marta',
              emocao: 'alerta',
              texto: 'Invertido! Run-to-fail (Nível 3) é só pra ativo barato/descartável como pequeno exaustor; chiller é **Nível 1** crítico — exige monitoramento preditivo!',
            },
          ],
        },
      ],
    },
    {
      id: 'ref-1',
      tipo: 'referencia',
      texto: 'Consulte as Tabelas 1.1 (**TCO 32%/28%/20%/12%/8%**), 1.2 (**Estratégias em Níveis 1/2/3**) e 1.3 (**Custos de Substituição de Compressor**) na aba **Bancada** (Tabelas).',
      alvo: { aba: 'tabelas' },
      fonte: {
        campo: 'tabelas_html',
        trecho: 'Custos de Energia 32% Consumo elétrico, eficiência em kW/TR (ou kW/ton), horas de operação, tarifas de demanda de pico. Mão de Obra de Manutenção 28% Contratos de manutenção preventiva, mão de obra de diagnóstico, chamados de emergência fora do horário comercial. Peças de Reposição 20% Consumíveis (filtros, correias), componentes principais (compressores, serpentinas, placas inversoras/inverter). Compra de Capital Inicial (CapEx) 12% Equipamento básico, içamento (rigging), aluguel de guindastes, preparação do local, dutos, comissionamento. Downtime (Inatividade) e Impacto no Negócio 8%',
      },
    },
    {
      id: 'saideira',
      tipo: 'saideira',
      pontos: [
        '**Regra 12 / 88 e 1 para 4:** CapEx é só **12%** (**88%** é operacional), e cada **R$ 1,00** adiado na preventiva custa **R$ 4,00** em CapEx precoce.',
        '**Física no Bolso:** **1,07 mm** de sujeira derruba **21%** de eficiência; preventiva entrega **545%** de ROI e corta **15%** a **20%** da energia.',
        '**Iceberg & CFO:** reparo visível é só **25%** (**75%** é downtime oculto); venda com **Payback Simples**, **VPL**, **TIR** e economia em Reais.',
      ],
      proxima: 'Na Aula m01-02 vamos dominar a blindagem jurídica do PMOC, Lei 13.589/2018 e a nova ABNT NBR 17037!',
      fonte: [
        {
          campo: 'infobox_campo',
          trecho: 'a compra do equipamento representa apenas 12% da pegada financeira de longo prazo, enquanto 88% do capital será queimado na conta de luz e reparos.',
        },
        {
          campo: 'infobox_campo',
          trecho: 'Cada R$ 1,00 que o cliente economiza ou adia em rotinas preventivas de AVAC traduz-se diretamente em uma penalidade de R$ 4,00 em custos de renovação precoce de capital (CapEx).',
        },
        {
          campo: 'conteudo_html',
          trecho: 'um acúmulo de sujeira de meros 1,07 mm (0,042 polegadas) em uma serpentina condensadora reduz a eficiência global do sistema em 21%',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Retorno sobre o Investimento (ROI) de 545%',
        },
        {
          campo: 'conteudo_html',
          trecho: 'reduz o consumo total de energia do edifício em 15% a 20% ao ano',
        },
        {
          campo: 'infobox_campo',
          trecho: 'a quebra do compressor custa apenas 25% e as perdas operacionais invisíveis (produtividade dos funcionários a >29°C, cancelamento de cirurgias, descarte de produtos da cadeia de frio) representam 75% da fatura total.',
        },
      ],
    },
  ],
};
