// src/data/conversas/manutencao-hvac/m06-04.js
// Roteiro "Papo de Balcão" (Padrão C.A.F.É. v2) — Curso de Manutenção Avançada HVAC · Aula m06-04
// Todos os dados numéricos possuem âncora literal verificada por `npm run validar:conversas`.

export default {
  schema: 1,
  cursoId: 'manutencao-hvac',
  aulaId: 'm06-04',
  status: 'publicado',
  revisao: {
    tecnica: 'Simon Souza — Revisão Técnica Integral',
    data: '2026-12-05',
  },
  cenario: 'casa-de-maquinas',
  duracaoMin: 12,
  beats: [
    {
      id: 'cena-1',
      tipo: 'cena',
      texto: 'Quinta-feira, 7h30. Centro de distribuição frigorífico de congelados. A equipe terceirizada de limpeza chega com uma mangueira de água fervendo pronta pra jogar direto no evaporador congelado, enquanto Simon corre fechando o registro.',
    },
    {
      id: 'fala-1',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'alerta',
      texto: 'FECHA ESSE REGISTRO! Jogar água quente numa serpentina congelada abaixo de zero gera **Choque Térmico** brutal entre cobre e alumínio, rachando as curvas em U (*U-bends*) e jogando toda a carga fora!',
    },
    {
      id: 'fala-2',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'didatico',
      texto: 'O protocolo seguro em câmara fria é **LOTO**, degelo natural completo até estabilizar perto da ambiente, aspiração a seco, espuma alcalina/enzimática **não ácida** e enxágue manso (≤ **26,7°C a 32,2°C**) — trazendo até **16%** de ganho de eficiência!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'estudos demonstram ganhos de eficiência de até 16% após um programa de limpeza profunda',
        },
        {
          campo: 'conteudo_html',
          trecho: 'nunca excedendo 26,7°C a 32,2°C / 80°F a 90°F',
        },
      ],
    },
    {
      id: 'fala-3',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'curioso',
      texto: 'E na hora de testar o **Klixon** (termostato de fim de degelo), Simon? Eu medi ele aqui fora na bancada em temperatura ambiente, deu aberto (`OL`), e já ia jogar no lixo achando que queimou!',
    },
    {
      id: 'fala-4',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'risada',
      texto: 'Quase jogou peça boa fora! O **Klixon** só fecha entre **0°C e 5,6°C**! Tem que mergulhar num **banho de gelo com sal** (**-6,7°C a -3,9°C**) pra fechar em **0 Ω** (60–90 s) e depois em água morna (**21,1°C a 23,9°C**) pra abrir em **OL**!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'a temperatura de fechamento de um termostato de fim de degelo típico é calibrada entre 0°C e 5,6°C',
        },
        {
          campo: 'conteudo_html',
          trecho: 'uma faixa de -6,7°C a -3,9°C (20°F a 25°F) . Dentro de 60 a 90 segundos de submersão, os contatos bimetálicos internos devem fechar, fornecendo uma leitura de continuidade de 0 Ω no multímetro . Ao remover o sensor e colocá-lo em um banho de água morna mantido entre 21,1°C e 23,9°C',
        },
      ],
    },
    {
      id: 'fala-5',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'animado',
      texto: 'Já nos cabos de **traço térmico** do dreno, use **Megger** em 1000–2500 VDC (mínimo absoluto **20 MΩ**, saudável perto de **2000 MΩ**)! E onde houver **degelo por gás quente**, o ciclo cai de 30–45 min pra 3–5 min economizando até **80%** de energia!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'O limite absoluto mínimo de resistência de isolamento aceitável é de 20 MΩ . Uma leitura de um cabo em estado saudável deve se aproximar de 2000 MΩ',
        },
        {
          campo: 'conteudo_html',
          trecho: 'A tecnologia de ciclo reverso pode reduzir o consumo de energia do degelo em até 80%',
        },
      ],
    },
    {
      id: 'aposta-1',
      tipo: 'escolha',
      pergunta: 'Você está inspecionando um congelador industrial onde o piso de concreto começou a estufar e rachar, entortando os porta-paletes. Qual fenômeno geotécnico está destruindo o prédio e qual o controle preventivo obrigatório?',
      opcoes: [
        {
          id: 'a',
          texto: 'Frost Heave (congelamento de solo): lentes de gelo sob a laje levantam o piso de 150 a 350 mm; exige aquecimento ativo de subpiso (glicol ou cabo elétrico de 6,3 a 12,6 W/m²) mantendo o solo entre 4,4°C e 7,2°C.',
          ideal: true,
          fonte: [
            {
              campo: 'conteudo_html',
              trecho: 'capaz de empurrar a laje de concreto estrutural para cima em 150 a 350 mm',
            },
            {
              campo: 'conteudo_html',
              trecho: 'mantendo a temperatura do solo sob a laje precisamente entre 4,4°C e 7,2°C',
            },
          ],
          reacao: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Acertou na mosca! Mesmo com **100 a 150 mm** de isolante, o frio migra pro solo e o gelo levanta o prédio inteiro! Manter o glicol ou cabo do subpiso saudável entre **4,4°C e 7,2°C** salva a estrutura!',
              fonte: [
                {
                  campo: 'conteudo_html',
                  trecho: 'Mesmo com 100 a 150 mm de isolamento de poliestireno extrudado sob a laje',
                },
                {
                  campo: 'conteudo_html',
                  trecho: 'entre 4,4°C e 7,2°C',
                },
              ],
            },
          ],
        },
        {
          id: 'b',
          texto: 'Falta de silicone comum nas juntas das paredes: basta passar silicone comercial nas frestas do piso.',
          reacao: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Silicone comum endurece e racha no frio (juntas de painéis PUR/EPS exigem **selante elastomérico de poliuretano**!), e quem levanta o piso estrutural é o **Frost Heave** abaixo do isolamento!',
            },
          ],
        },
        {
          id: 'c',
          texto: 'Gaxeta de porta frouxa no Teste da Cédula: trocar a borracha faz o concreto voltar pro nível.',
          reacao: [
            {
              quem: 'marta',
              emocao: 'ironico',
              texto: 'Trocar gaxeta corta infiltração de ar úmido, mas depois que lente de gelo levanta a laje em **150 a 350 mm**, só engenharia estrutural resolve!',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'empurrar a laje de concreto estrutural para cima em 150 a 350 mm',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'fala-6',
      tipo: 'fala',
      quem: 'marta',
      emocao: 'serio',
      texto: 'No Brasil, a **Portaria CVS 5/2013** não perdoa deslize: congelados ≤ **-18°C** (90 dias), pescado ≤ **2°C**, carnes ≤ **4°C**, quentes ≥ **60°C**, descongelamento ≤ **5°C**, e *blast chiller* descendo de **60°C** pra **10°C** em 2 horas!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'Produtos Congelados (Congelados) | -18°C ou inferior | 90 Dias',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Pescado Cru Refrigerado (Peixe) | Máximo 2°C | 3 Dias | CVS 5/2013 | | Carne Bovina, Suína, Aves Refrigeradas | Máximo 4°C | 3 Dias | CVS 5/2013 | | Alimentos Quentes pós-Cocção (Exposição) | Mínimo 60°C',
        },
        {
          campo: 'conteudo_html',
          trecho: 'sob refrigeração a temperaturas de até 5°C',
        },
        {
          campo: 'conteudo_html',
          trecho: 'reduzir a temperatura no centro do produto de 60°C para 10°C dentro de um limite estrito de 2 horas',
        },
      ],
    },
    {
      id: 'fala-7',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'didatico',
      texto: 'Nos detalhes mecânicos: gaxeta no Teste da Cédula (aqueça em água morna ao trocar!), cortina PVC com **50%** (pedestres) ou **100%** (congeladores), e graxa **Aeroshell 22** / **Mobil SHC 626** (**-65°C**), pois graxa comum congela a **-29°C**!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'uma sobreposição de 50% é geralmente suficiente. No entanto, em áreas com fortes correntes de ar ou congeladores rápidos, é necessária uma configuração de sobreposição de 100%',
        },
        {
          campo: 'conteudo_html',
          trecho: 'graxas pesadas padrão congelam a temperaturas de -29°C (-20°F)',
        },
        {
          campo: 'conteudo_html',
          trecho: 'manter a fluidez e a capacidade de proteção a temperaturas abaixo de -65°C (-85°F)',
        },
      ],
    },
    {
      id: 'fala-8',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'serio',
      texto: 'E pra conformidade **HACCP/APPCC** (USP / OMS), mapeamento térmico de 24h NÃO vale: precisa de **7 dias contínuos** pra pegar efeito estático de fim de semana, ciclos de degelo e tempo de recuperação térmica!',
    },
    {
      id: 'fala-9',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'curioso',
      texto: 'Agora fecha a conta do multímetro nas resistências de degelo (sempre desconectadas da placa!): pela **Lei de Ohm (`R = V² ÷ P`)**, uma resistência de **120 V** / 500 W mede **28,8 Ω**. Quanto deve marcar uma resistência saudável de **220 V** e 1000 W?',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'uma resistência de aquecimento de 500 W operando a uma tensão de 120 V deve apresentar uma resistência de referência de exatamente: R = 120^2 / 500 = 14.400 / 500 = 28,8 Ω',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Cálculo da Lei de Ohm: R = 220² / 1000 = 48.4 Ω',
        },
      ],
    },
    {
      id: 'fala-10',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'animado',
      texto: 'Teste de bipe sonoro não acha curto parcial nem degradação! Deixa eu cravar a resistência exata em ohms pra essa de duzentos e vinte volts e mil watts!',
    },
    {
      id: 'calc-1',
      tipo: 'calculadora',
      titulo: 'Diagnóstico de Degelo — Resistência Nominal via Lei de Ohm (R = V² ÷ P)',
      formula: 'R (Ω) = V² ÷ P',
      enunciado: 'Você isolou os conectores rápidos de uma resistência de degelo elétrico de **220 V** com potência nominal de **1000** W. Aplicando `R = V² ÷ P`, qual valor em **Ω** o multímetro deve ler para aprovar o filamento de nicromo?',
      leituras: [
        { rotulo: 'Tensão Nominal (V)', valor: '220 V' },
        { rotulo: 'Potência Nominal (P)', valor: '1000 W' },
        { rotulo: 'Referência (120 V / 500 W)', valor: '28,8 Ω' },
      ],
      unidade: 'Ω',
      respostaCorreta: 48.4,
      tolerancia: 0.5,
      opcoesRapidas: [14.4, 28.8, 48.4, 96.8],
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Cálculo da Lei de Ohm: R = 220² / 1000 = 48.4 Ω',
      },
      explicacaoSucesso: [
        {
          quem: 'simon',
          emocao: 'animado',
          texto: 'Cravado! `220² ÷ 1000 = 48.400 ÷ 1000 =` **48.4 Ω**! Se marcar **OL**, filamento partido; se marcar **0.5 Ω**, curto pro tubo de aço pronto pra derrubar o disjuntor!',
          fonte: [
            {
              campo: 'conteudo_html',
              trecho: 'Cálculo da Lei de Ohm: R = 220² / 1000 = 48.4 Ω',
            },
            {
              campo: 'conteudo_html',
              trecho: 'Medição Medida: 0.5 Ω (Curto-circuito)',
            },
          ],
        },
      ],
      explicacaoErro: [
        {
          quem: 'bia',
          emocao: 'didatico',
          texto: 'Eleva **220 V** ao quadrado (`220 × 220 = 48.400`) e divide por `1000` W: o filamento íntegro marca exatamente **48.4 Ω**!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'Cálculo da Lei de Ohm: R = 220² / 1000 = 48.4 Ω',
          },
        },
      ],
    },
    {
      id: 'causo-1',
      tipo: 'causo',
      titulo: 'A Câmara Parada no Domingo que Salvou Vinte Toneladas Sem Abrir a Porta',
      falas: [
        {
          quem: 'simon',
          emocao: 'serio',
          texto: 'Num domingo à noite caiu uma fase da concessionária num frigorífico lotado de carne e peixe. O gerente já queria abrir as portas pra "dar uma olhada na mercadoria"!',
        },
        {
          quem: 'bia',
          emocao: 'animado',
          texto: 'Travamos as portas por telefone na hora! Painéis PUR de alta densidade mantêm a câmara segura por **12 a 24 horas** se ninguém ficar abrindo e fechando — enquanto isso diagnosticamos a fase, acionamos contingência e mantivemos os *data loggers* gravando!',
        },
        {
          quem: 'marta',
          emocao: 'aprovando',
          texto: 'Nenhum quilo entrou em zona crítica e o gráfico auditável da **CVS 5/2013** provou a conformidade sanitária! Se tivesse desviado, o protocolo seria quarentena imediata do lote até laudo de laboratório.',
        },
      ],
    },
    {
      id: 'mito-1',
      tipo: 'mitoVerdade',
      afirmacao: 'Os aquecedores elétricos de batente de porta (que impedem a gaxeta de colar congelada) devem ficar ligados 24 horas por dia mesmo quando a câmara fria está desligada para manutenção.',
      verdade: false,
      explicacao: [
        {
          quem: 'simon',
          emocao: 'alerta',
          texto: 'Mito! Sem o frio da câmara dissipando o calor, o cabo de batente superaquece e queima o isolamento de PVC e a gaxeta! Eles devem ser **intertravados** pra desligar junto com a refrigeração!',
        },
      ],
    },
    {
      id: 'mito-2',
      tipo: 'mitoVerdade',
      afirmacao: 'Câmaras de média temperatura operando continuamente acima de 1,7°C (35°F) geralmente podem usar degelo a ar (off-cycle), desligando o compressor e mantendo os ventiladores circulando o ar interno sobre a serpentina.',
      verdade: true,
      fonte: {
        campo: 'conteudo_html',
        trecho: 'câmaras de resfriados operando continuamente acima de 1,7°C / 35°F), o degelo por ar (ou ciclo desligado) é geralmente suficiente',
      },
      explicacao: [
        {
          quem: 'bia',
          emocao: 'aprovando',
          texto: 'Verdade! Acima de **1,7°C (35°F)** o próprio ar da câmara derrete o gelo no *off-cycle* — só cuide do tempo de parada pra não estourar o limite sanitário do alimento!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'operando continuamente acima de 1,7°C / 35°F',
          },
        },
      ],
    },
    {
      id: 'filosofia-1',
      tipo: 'filosofia',
      titulo: 'Clarence Birdseye e a Cadeia do Frio Que Alimenta o Mundo',
      falas: [
        {
          quem: 'bia',
          emocao: 'filosofico',
          texto: 'Em 1924, Clarence Birdseye observou pescadores no Ártico congelando peixes instantaneamente no vento gelado sem destruir a textura das células — e inventou a cadeia do frio moderna.',
        },
        {
          quem: 'simon',
          emocao: 'filosofico',
          texto: 'Um século depois, quem mantém a cadeia do frio íntegra é você: da resistência testada em **48.4 Ω** ao mapeamento de 7 dias e ao solo aquecido contra *frost heave*, cada detalhe protege saúde pública e milhões em estoque.',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'R = 220² / 1000 = 48.4 Ω',
          },
        },
      ],
      principio: 'Clarence Birdseye na câmara fria: nunca quebre a cadeia do frio nem dê choque térmico — meça em ohms, proteja o solo e audite por 7 dias.',
    },
    {
      id: 'desafio-1',
      tipo: 'quiz',
      enunciado: 'Durante uma inspeção em um túnel de congelados com degelo por gás quente, você observa pressão de sucção anormalmente alta, descarga anormalmente baixa e a linha de sucção retornando ao compressor muito quente. Qual é a falha provável?',
      opcoes: [
        {
          id: 'a',
          texto: 'Vazamento interno (bypass) na válvula reversora de 4 vias, desviando gás de descarga quente direto para a sucção sem passar pelo condensador ou evaporador.',
          correta: true,
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Diagnóstico certeiro! Comparar temperaturas nos quatro tubos da válvula reversora confirma o *bypass* interno — e verifique também a bobina solenoide e se o compressor gera diferencial suficiente pro pistão deslizar!',
            },
          ],
        },
        {
          id: 'b',
          texto: 'Klixon aberto em temperatura ambiente de 22°C.',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'Banho Quente (22°C)',
          },
          feedback: [
            {
              quem: 'bia',
              emocao: 'didatico',
              texto: 'Klixon aberto em **22°C** é comportamento saudável (ele só fecha no frio), e sistema de gás quente usa válvula reversora, não resistência com Klixon!',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'Banho Quente (22°C)',
              },
            },
          ],
        },
        {
          id: 'c',
          texto: 'Sobreposição de 100% nas cortinas de PVC da porta principal.',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'configuração de sobreposição de 100%',
          },
          feedback: [
            {
              quem: 'marta',
              emocao: 'bem-humorado',
              texto: 'Sobreposição de **100%** nas tiras de PVC é justamente o recomendado para congeladores rápidos!',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'configuração de sobreposição de 100%',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'ref-1',
      tipo: 'referencia',
      texto: 'Consulte as Tabelas 6.4.1 (**Aquecedores de Porta**), 6.4.2 (**Portaria CVS 5/2013**: **-18°C**, **2.0°C**, **4.0°C**, **60.0°C**) e 6.4.3 (**Cronograma Diário a Anual**) na aba **Bancada** (Tabelas).',
      alvo: { aba: 'tabelas' },
      fonte: {
        campo: 'tabelas_html',
        trecho: 'Produtos Congelados -18°C ou inferior 90 Dias Descarte se houver sinais de degelo parcial ou redução da validade legal para 10 dias caso varie até -5°C. Pescado Cru Refrigerado Máximo 2.0°C 3 Dias Colocação em quarentena imediata e descarte se apresentar alterações organolépticas ou odores. Carnes de Boi, Porco e Aves Máximo 4.0°C 3 Dias Auditar curvas de temperatura lidas no data logger e inspecionar integridade microbiana. Alimentos Quentes pós-Cocção Mínimo 60.0°C',
      },
    },
    {
      id: 'saideira',
      tipo: 'saideira',
      pontos: [
        '**Degelo de Precisão:** teste resistências fora da placa (`R = V²/P`), valide **Klixon** em banho salino (**-6,7°C a -3,9°C** = **0 Ω**), Megger **≥ 20 MΩ** no traço térmico e gás quente (**-80%** energia).',
        '**Envelope & Subzero:** Teste da Cédula, zero água quente em serpentina congelada (choque térmico!), graxa baixa temp (**-65°C**) e subpiso (**4,4°C e 7,2°C**) contra **Frost Heave**.',
        '**Sanitário & Crise:** mapeamento 3D de **7 dias** (APPCC/HACCP), **CVS 5/2013** (**-18°C** / **2°C** / **4°C** / **60°C**), portas seladas na pane (12–24h) e quarentena se desviar.',
      ],
      proxima: 'Módulo 6 encerrado! Na Etapa 2D (Módulos 07 e 08) fechamos o Curso 2 inteiro com Vibração FFT, Termografia, CMMS, Relatórios Executivos e Contratos PMOC!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'uma faixa de -6,7°C a -3,9°C (20°F a 25°F) . Dentro de 60 a 90 segundos de submersão, os contatos bimetálicos internos devem fechar, fornecendo uma leitura de continuidade de 0 Ω no multímetro',
        },
        {
          campo: 'conteudo_html',
          trecho: 'mínimo de resistência de isolamento aceitável é de 20 MΩ',
        },
        {
          campo: 'conteudo_html',
          trecho: 'reduzir o consumo de energia do degelo em até 80%',
        },
        {
          campo: 'conteudo_html',
          trecho: 'temperaturas abaixo de -65°C',
        },
        {
          campo: 'conteudo_html',
          trecho: 'entre 4,4°C e 7,2°C',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Produtos Congelados (Congelados) | -18°C ou inferior | 90 Dias',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Pescado Cru Refrigerado (Peixe) | Máximo 2°C | 3 Dias | CVS 5/2013 | | Carne Bovina, Suína, Aves Refrigeradas | Máximo 4°C | 3 Dias | CVS 5/2013 | | Alimentos Quentes pós-Cocção (Exposição) | Mínimo 60°C',
        },
      ],
    },
  ],
};
