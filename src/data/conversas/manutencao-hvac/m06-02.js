// src/data/conversas/manutencao-hvac/m06-02.js
// Roteiro "Papo de Balcão" (Padrão C.A.F.É. v2) — Curso de Manutenção Avançada HVAC · Aula m06-02
// Todos os dados numéricos possuem âncora literal verificada por `npm run validar:conversas`.

export default {
  schema: 1,
  cursoId: 'manutencao-hvac',
  aulaId: 'm06-02',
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
      texto: 'Terça-feira, 8h00. Entreforro de um prédio corporativo com VRF de Recuperação de Calor. Simon aponta pro forro de gesso fechado sem alçapão de acesso enquanto Juninho mede o barramento de comunicação e estranha o alarme U4 intermitente.',
    },
    {
      id: 'fala-1',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'curioso',
      texto: 'Simon, coisa esquisita! Com o sistema desligado, o barramento deu **118,5 Ω** em vez dos **60,2 Ω** normais, e a tensão tá oscilando com erro **U4** indo e voltando! Cabo partido?',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'Resistência da Linha: 60,2 Ω (Dois resistores de 120Ω em paralelo)',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Resistência da Linha: 118,5 Ω (Indica ausência de resistor paralelo terminal) Diagnóstico: ⚠️ Erro U4/6607 Intermitente',
        },
      ],
    },
    {
      id: 'fala-2',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'animado',
      texto: 'Fácil de decifrar! Dois resistores de **120Ω** em paralelo nas pontas medem ~**60,2 Ω**; **118,5 Ω** acusa falta de terminador ou **ligação em estrela / T-Tap** dando eco de onda! Já **0,8 Ω** seria curto no chassi!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'Resistência da Linha: 60,2 Ω (Dois resistores de 120Ω em paralelo)',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Resistência da Linha: 118,5 Ω (Indica ausência de resistor paralelo terminal)',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Resistência da Linha: 0,8 Ω Diagnóstico: ❌ Curto-circuito Total',
        },
      ],
    },
    {
      id: 'fala-3',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'serio',
      texto: 'Rede VRF só aceita **Daisy-Chain** em série — nunca estrela! E a malha blindada no RS-485 vai contínua nas evaporadoras e aterra EXCLUSIVAMENTE no chassi da condensadora mestre, ou vira **loop de terra** disparando **U4 / CH05**!',
    },
    {
      id: 'fala-4',
      tipo: 'fala',
      quem: 'marta',
      emocao: 'bem-humorado',
      texto: 'E aproveita pra cobrar o arquiteto da obra: caixa seletora **BS / MCU** escondida no gesso sem alçapão mínimo de **600 mm x 600 mm** transforma um teste elétrico de dez minutos em demolição de teto!',
      fonte: {
        campo: 'infobox_campo',
        trecho: 'respeitem a janela de acesso de pelo menos 600 mm x 600 mm recomendada pelos fabricantes.',
      },
    },
    {
      id: 'fala-5',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'alerta',
      texto: 'E lembra da maior assassina silenciosa de VRF: soldar cobre sem purga de nitrogênio a **2 PSI**! A carepa de óxido viaja pela rede inteira travando dezenas de **EEVs** e válvulas de caixas **BS** ao mesmo tempo!',
      fonte: {
        campo: 'infobox_campo',
        trecho: 'exija o uso de manifolds com regulador de vazão de nitrogênio ajustado a 2 PSI durante qualquer intervenção de solda frigorífica.',
      },
    },
    {
      id: 'aposta-1',
      tipo: 'escolha',
      pergunta: 'Você desconfiou de uma EEV auxiliar travada dentro de uma Caixa BS. O multímetro leu 46.5 Ω nas fases (dentro da faixa saudável de 26Ω a 750Ω), mas a válvula não modula. Qual é o próximo passo inteligente?',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Resistência Lida (Comum para Fase): 46.5 Ω (Faixa normal: 26Ω a 750Ω)',
      },
      opcoes: [
        {
          id: 'a',
          texto: 'Desenergizar a caixa BS, retirar a bobina e conectar um testador portátil EEVMate em modo overdrive para destravar o rotor preso por carepa; só trocar o corpo mecânico se continuar travado.',
          ideal: true,
          reacao: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Jogada de mestre! Bobina boa (**46.5 Ω**) com rotor parado aponta travamento mecânico por resíduo — o *EEVMate* em *overdrive* salva a válvula sem precisar recolher a carga do prédio inteiro!',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'Resistência Lida (Comum para Fase): 46.5 Ω',
              },
            },
          ],
        },
        {
          id: 'b',
          texto: 'Trocar imediatamente a bobina plástica e a placa da Caixa BS antes de testar o corpo mecânico.',
          reacao: [
            {
              quem: 'bia',
              emocao: 'didatico',
              texto: 'Se a bobina marcou **46.5 Ω** (nem **OL** aberta nem **8.2 Ω** em curto), o problema é travamento mecânico do rotor, não elétrico! Trocar placa não solta carepa!',
              fonte: [
                {
                  campo: 'conteudo_html',
                  trecho: 'Resistência Lida (Comum para Fase): 46.5 Ω',
                },
                {
                  campo: 'conteudo_html',
                  trecho: 'Resistência Lida: 8.2 Ω em enrolamento',
                },
              ],
            },
          ],
        },
        {
          id: 'c',
          texto: 'Bater com martelo pesado na bobina energizada e religar o compressor em carga máxima.',
          reacao: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto: 'Martelo amassa o corpo de latão e mata a válvula de vez! Em solenoide (`26Ω a 47Ω`) só pancadinha leve; em EEV use o gerador de pulsos *EEVMate*!',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'Faixa normal: 26Ω a 47Ω',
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
      emocao: 'didatico',
      texto: 'Nos códigos universais (Tabela 6.2.2): comunicação é **U4** (Daikin), **6607** (Mitsubishi) e **CH05** (LG); dreno é **A3**, **2500** e **CH04**; e no compressor/IPM temos **L5**, **1102** (descarga quente) e **CH62/CH65** (pasta térmica seca no dissipador)!',
    },
    {
      id: 'fala-7',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'serio',
      texto: 'Na estanqueidade VRF: **550 PSI** por 24h (mangueira **800 PSI**) compensando temperatura! Começando a **25°C**, em noite fria (**15°C**), **536 PSI** corrige pra **550.4 PSI** (aprovado); já **520 PSI** corrige pra **534.4 PSI** (vazamento real)!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'após 24 horas a 550 PSI (Pressurização Inicial a 25°C / 77°F). Noite Fria (15°C) / 536 PSI Dia Quente (35°C) / 564 PSI Noite Fria (15°C) / 520 PSI',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Pressão Corrigida: 550.4 PSI Status: ✔ Aprovado',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Pressão Corrigida: 534.4 PSI (Abaixo do mínimo de 550 PSI) Status: ❌ Reprovado',
        },
        {
          campo: 'infobox_campo',
          trecho: 'utilizar conexões e mangueiras classificadas para 800 PSI.',
        },
      ],
    },
    {
      id: 'fala-8',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'alerta',
      texto: 'E pra proteger os compressores no retorno de óleo (Tabela 6.2.3), o **Superaquecimento do Cárter (*Sump Superheat*)** precisa ficar acima de **10°C** (10 K) — abaixo disso o refrigerante dilui o óleo POE/PVE e destrói os mancais!',
      fonte: {
        campo: 'tabelas_html',
        trecho: 'Superaquecimento do Cárter (Sump Superheat) > 10 K (10°C) Diluição do óleo lubrificante POE/PVE por refrigerante líquido condensado',
      },
    },
    {
      id: 'fala-9',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'animado',
      texto: 'Agora a conta sagrada de quem dá manutenção em VRF: carga adicional de **R-410A** se pesa SÓ pelas **linhas de líquido**! Pela Tabela 6.2.1: 1/2" = 120 g/m, 3/8" = 60 g/m e 1/4" = 22 g/m. Vamos fechar o Layout B comercial?',
      fonte: {
        campo: 'tabelas_html',
        trecho: 'Peso de Carga Adicional de Refrigerante R-410A por Diâmetro de Linha de Líquido',
      },
    },
    {
      id: 'fala-10',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'bem-humorado',
      texto: 'Manda as metragens do Layout B! Nunca mais tento adivinhar carga de VRF olhando pra mangueira — aqui a balança manda!',
    },
    {
      id: 'calc-1',
      tipo: 'calculadora',
      titulo: 'Memorial VRF — Carga Adicional de R-410A (Layout B Bomba de Calor)',
      formula: 'Carga (kg) = [(m_1/2" × 120) + (m_3/8" × 60) + (m_1/4" × 22)] ÷ 1.000',
      enunciado: 'Um escritório com VRF Bomba de Calor (**R-410A**) tem **50** m de linha de líquido 1/2" (`120` g/m), **30** m de 3/8" (`60` g/m) e **20** m de 1/4" (`22` g/m). Qual é a carga adicional total em **kg** para pesar na balança?',
      leituras: [
        { rotulo: 'Linha de Líquido 1/2" (50 m)', valor: '50 × 120 g/m = 6.000 g' },
        { rotulo: 'Linha de Líquido 3/8" (30 m)', valor: '30 × 60 g/m = 1.800 g' },
        { rotulo: 'Linha de Líquido 1/4" (20 m)', valor: '20 × 22 g/m = 440 g' },
      ],
      unidade: 'kg',
      respostaCorreta: 8.24,
      tolerancia: 0.05,
      opcoesRapidas: [4.24, 6.8, 8.24, 10.4],
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Memorial: (50m x 120g) + (30m x 60g) + (20m x 22g) = 8.240g Carga Adicional Recomendada: 8,24 kg (R-410A)',
      },
      explicacaoSucesso: [
        {
          quem: 'bia',
          emocao: 'animado',
          texto: 'Na mosca! `6.000 + 1.800 + 440 = 8.240 g =` **8,24 kg**! E se esse mesmo prédio fosse **Recuperação de Calor (HR)** com caixas BS, multiplicava ainda por `1,02` → **8,40 kg**!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'Carga Adicional Recomendada: 8,24 kg (R-410A) Instruções: Adequado para escritórios comerciais multizona sob bomba de calor estável. Memorial: ((50m x 120g) + (30m x 60g) + (20m x 22g)) x 1,02 = 8.404,8g Carga Adicional Recomendada: 8,40 kg (R-410A)',
          },
        },
      ],
      explicacaoErro: [
        {
          quem: 'simon',
          emocao: 'didatico',
          texto: 'Soma as três parcelas (`6.000 + 1.800 + 440 = 8.240 g`) e divide por `1.000`: dá exatamente **8,24 kg** na balança digital!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'Carga Adicional Recomendada: 8,24 kg (R-410A)',
          },
        },
      ],
    },
    {
      id: 'causo-1',
      tipo: 'causo',
      titulo: 'O Alarme CH62 / CH65 que Ia Virar Troca de Placa Caríssima',
      falas: [
        {
          quem: 'simon',
          emocao: 'serio',
          texto: 'Num VRF LG Multi V, o painel acusava **CH62 / CH65** (temperatura excessiva no dissipador do módulo IPM) todo início de tarde, e o orçamento concorrente já pedia placa inversora nova!',
        },
        {
          quem: 'bia',
          emocao: 'animado',
          texto: 'Retiramos a placa do chassi: o ventilador estava ótimo, mas a **pasta térmica** nas costas do IPM estava seca e rachada igual barro de seca! O módulo não conseguia transferir calor pro alumínio!',
        },
        {
          quem: 'marta',
          emocao: 'risada',
          texto: 'Limpamos a graxa velha, aplicamos pasta térmica nova de alta condutividade e reapertamos o dissipador — o alarme sumiu e ganhamos um contrato anual de manutenção!',
        },
      ],
    },
    {
      id: 'mito-1',
      tipo: 'mitoVerdade',
      afirmacao: 'No cálculo da carga adicional de um sistema VRF, somam-se tanto os comprimentos das linhas de líquido quanto os comprimentos das linhas de gás de sucção.',
      verdade: false,
      explicacao: [
        {
          quem: 'bia',
          emocao: 'didatico',
          texto: 'Mito! Pela Tabela 6.2.1, a carga adicional é calculada **exclusivamente pelas linhas de líquido** (aplicando o fator `1,02` apenas nos sistemas de Recuperação de Calor)!',
        },
      ],
    },
    {
      id: 'mito-2',
      tipo: 'mitoVerdade',
      afirmacao: 'Em uma Caixa BS, uma bobina solenoide saudável de 24VDC mede tipicamente entre 26Ω e 47Ω; se medir 1.8 Ω (curto interno), jamais religue a placa antes de trocar a bobina para não queimar o transistor de saída.',
      verdade: true,
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'Resistência Lida: 38.4 Ω (Faixa normal: 26Ω a 47Ω)',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Resistência Lida: 1.8 Ω (Curto-circuito interno) Comportamento: Nenhum ruído metálico. Risco de queimar o transistor de chaveamento da placa da Caixa BS.',
        },
      ],
      explicacao: [
        {
          quem: 'simon',
          emocao: 'aprovando',
          texto: 'Verdade! Bobina em curto (**1.8 Ω**) queima o driver da placa no primeiro acionamento — sempre teste a resistência antes de condenar ou trocar a placa da Caixa BS!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'Resistência Lida: 1.8 Ω (Curto-circuito interno)',
          },
        },
      ],
    },
    {
      id: 'filosofia-1',
      tipo: 'filosofia',
      titulo: 'Norbert Wiener e a Rede VRF como Organismo Vivo',
      falas: [
        {
          quem: 'bia',
          emocao: 'filosofico',
          texto: 'Em 1948, Norbert Wiener criou a Cibernética estudando como redes complexas se autorregulam por realimentação. Se um nervo falha ou um vaso entope, o organismo inteiro sente.',
        },
        {
          quem: 'simon',
          emocao: 'filosofico',
          texto: 'Um VRF é exatamente assim: uma solda sem nitrogênio a **2 PSI** ou um T-Tap malfeito derrubam vinte salas de uma vez. Quem enxerga a rede inteira — da carepa ao resistor de **120Ω** — domina o topo do mercado.',
          fonte: [
            {
              campo: 'infobox_campo',
              trecho: 'regulador de vazão de nitrogênio ajustado a 2 PSI',
            },
            {
              campo: 'conteudo_html',
              trecho: 'Dois resistores de 120Ω em paralelo',
            },
          ],
        },
      ],
      principio: 'Norbert Wiener no VRF: rede limpa com N₂, barramento em Daisy-Chain, carga pesada só na linha de líquido e cárter > 10°C.',
      fonte: {
        campo: 'tabelas_html',
        trecho: 'Superaquecimento do Cárter (Sump Superheat) > 10 K (10°C)',
      },
    },
    {
      id: 'desafio-1',
      tipo: 'quiz',
      enunciado: 'Um VRF apresenta ruído EMI no barramento (tensão saltando de 14,2 Vcc a 22,5 Vcc) com cabo de sinal correndo colado nos cabos de força 220V/380V e malha aterrada em todas as evaporadoras. Como eliminar o problema definitivamente?',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Tensão nos Terminais: 14,2 Vcc a 22,5 Vcc com forte ruído Resistência da Linha: 60,8 Ω Diagnóstico: ❌ Ruído Induzido de Alta Frequência (EMI) - Linha de sinal paralela a cabos de alimentação elétrica de 220V/380V.',
      },
      opcoes: [
        {
          id: 'a',
          texto: 'Separar os cabos de sinal dos cabos de potência, manter continuidade da blindagem isolada nas evaporadoras e aterrar a malha exclusivamente no chassi da condensadora mestre para romper o loop de terra.',
          correta: true,
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Cirúrgico! Rompeu o loop de terra, afastou da potência e garantiu sinal estável em torno de **16,2 Vcc** sem colisão de pacotes!',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'Tensão nos Terminais: 16,2 Vcc estável',
              },
            },
          ],
        },
        {
          id: 'b',
          texto: 'Reforçar o aterramento conectando a malha também na tubulação de cobre de água gelada de cada andar.',
          feedback: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Aterrar em vários pontos agrava ainda mais os potenciais diferentes e transforma a malha num captador de ruído!',
            },
          ],
        },
        {
          id: 'c',
          texto: 'Retirar os resistores de 120Ω das pontas para baixar a corrente do barramento.',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'Dois resistores de 120Ω em paralelo',
          },
          feedback: [
            {
              quem: 'simon',
              emocao: 'serio',
              texto: 'Sem os dois resistores de **120Ω** (~**60,2 Ω** total), você cria reflexão de onda e gera alarmes intermitentes **U4 / 6607**!',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'Resistência da Linha: 60,2 Ω (Dois resistores de 120Ω em paralelo)',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'ref-1',
      tipo: 'referencia',
      texto: 'Consulte as Tabelas 6.2.1 (**Multiplicadores R-410A de 1/4" a 7/8"**), 6.2.2 (**Códigos Daikin / Mitsubishi / LG**) e 6.2.3 (**Sump Superheat > 10°C**) na aba **Bancada** (Tabelas).',
      alvo: { aba: 'tabelas' },
      fonte: [
        {
          campo: 'tabelas_html',
          trecho: 'Peso de Carga Adicional de Refrigerante R-410A por Diâmetro de Linha de Líquido',
        },
        {
          campo: 'tabelas_html',
          trecho: 'Superaquecimento do Cárter (Sump Superheat) > 10 K (10°C)',
        },
      ],
    },
    {
      id: 'saideira',
      tipo: 'saideira',
      pontos: [
        '**Carga & Estanqueidade:** pese só pelas linhas de líquido (× `1,02` em HR), solde com N₂ a **2 PSI**, teste **550 PSI** (24h, mangueira **800 PSI**) compensando temperatura e mantenha cárter **> 10°C**.',
        '**Rede & BS Box:** só **Daisy-Chain** (~**60,2 Ω** com dois **120Ω**), malha aterrada só na condensadora mestre e alçapões **600 mm x 600 mm**.',
        '**Diagnóstico Rápido:** decodifique **U4/A3/L5**, **6607/2500/1102**, **CH05/CH04/CH62-65**; teste solenoides (**26Ω a 47Ω**) e destrave EEVs com **EEVMate**!',
      ],
      proxima: 'VRF dominado! Na Aula m06-03 entramos nos gigantes das centrais de água gelada: Manutenção de Chillers, Anti-Surge, ECT e Nitrogen Blanketing!',
      fonte: [
        {
          campo: 'infobox_campo',
          trecho: 'regulador de vazão de nitrogênio ajustado a 2 PSI',
        },
        {
          campo: 'conteudo_html',
          trecho: 'O teste de pressão estática deve durar pelo menos 24 horas sob 550 PSI',
        },
        {
          campo: 'infobox_campo',
          trecho: 'utilizar conexões e mangueiras classificadas para 800 PSI.',
        },
        {
          campo: 'tabelas_html',
          trecho: 'Superaquecimento do Cárter (Sump Superheat) > 10 K (10°C)',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Resistência da Linha: 60,2 Ω (Dois resistores de 120Ω em paralelo)',
        },
        {
          campo: 'infobox_campo',
          trecho: 'pelo menos 600 mm x 600 mm recomendada pelos fabricantes.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Faixa normal: 26Ω a 47Ω',
        },
      ],
    },
  ],
};
