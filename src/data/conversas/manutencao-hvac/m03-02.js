// src/data/conversas/manutencao-hvac/m03-02.js
// Roteiro "Papo de Balcão" (Padrão C.A.F.É. v2) — Curso de Manutenção Avançada HVAC · Aula m03-02
// Todos os dados numéricos possuem âncora literal verificada por `npm run validar:conversas`.

export default {
  schema: 1,
  cursoId: 'manutencao-hvac',
  aulaId: 'm03-02',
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
      texto: 'Quinta-feira, 8h30. Cobertura comercial ao sol. Juninho já traz um galão de desincrustante ácido na direção de uma condensadora moderna de alumínio microcanal — e Simon atravessa na frente bloqueando o galão.',
    },
    {
      id: 'fala-1',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'alerta',
      texto: 'Congela, campeão! Se uma gota desse ácido encostar nessa serpentina de **Microcanais**, você acabou de assinar o atestado de óbito de um trocador monometálico que nem solda foscoper aceita!',
    },
    {
      id: 'fala-2',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'curioso',
      texto: 'Eita! Mas nas condensadoras convencionais a gente sempre usa químico pra limpar fuligem! Por que o microcanal é tão melindroso assim?',
    },
    {
      id: 'fala-3',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'didatico',
      texto: 'O microcanal é **100% alumínio brasado** com paredes finíssimas — ótimo porque corta **30% a 50%** da carga de refrigerante e elimina a pilha galvânica cobre-alumínio, mas qualquer ácido ou alcalino abre *pitting* irreversível!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Essa geometria otimiza a troca e reduz a carga de refrigerante em 30% a 50%',
      },
    },
    {
      id: 'fala-4',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'serio',
      texto: 'E deixar a condensadora suja também destrói tudo em câmera lenta: pra cada **10 psi** extras na descarga, o compressor bebe **3% a 5%** mais energia, e sem limpeza o **COP** cai **10% a 15%** ao ano!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'Para cada aumento de 10 psi na pressão de descarga acima de projeto, o compressor consome de 3% a 5% mais energia elétrica',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Sistemas sem rotinas regulares de limpeza de condensadores sofrem reduções de 10% a 15% no COP ao ano',
        },
      ],
    },
    {
      id: 'fala-5',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'alerta',
      texto: 'Pior: perder só **10%** do fluxo de ar eleva a descarga em **10°F a 20°F**! A **225°F (107°C)** no tubo externo, as válvulas internas já ferveram a **275°F (135°C)** — e acima de **300°F (149°C)** o óleo **PVE** carboniza!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'Uma redução de apenas 10% no fluxo de ar do condensador eleva a temperatura da descarga em 10°F a 20°F (5,6°C a 11,1°C)',
        },
        {
          campo: 'infobox_campo',
          trecho: 'não deve ultrapassar 225°F (107°C). Uma leitura de 225°F na tubulação indica que as válvulas internas do cabeçote atingiram 275°F (135°C). Acima de 300°F (149°C), o óleo sintético PVE perde viscosidade e sofre degradação térmica (carbonização)',
        },
      ],
    },
    {
      id: 'aposta-1',
      tipo: 'escolha',
      pergunta: 'Você precisa higienizar essa condensadora de Microcanais (all-aluminum) com segurança total. Qual é o procedimento hidráulico e químico correto?',
      opcoes: [
        {
          id: 'a',
          texto: 'Aspirar a seco antes, usar exclusivamente água limpa ou detergente pH neutro homologado (ex.: Cal-Green), bico leque 15° a no máximo 600 PSI, perpendicular (desvio máx. 25°) a 2,5–7,5 cm e secar com nitrogênio.',
          ideal: true,
          fonte: [
            {
              campo: 'conteudo_html',
              trecho: 'Lave **exclusivamente com água limpa** ou detergente neutro homologado (como Cal-Green) [36]. Pressão Máxima de 600 PSI: A água deve ser limitada a no máximo 600 PSI na saída do bico [36]. Bico Leque de 15 Graus: Proibido bico jato concentrado [36]. Ângulo de Aplicação Perpendicular: Jato perpendicular com desvio máximo tolerado de 25 graus, a uma distância de 2,5 a 7,5 cm da face.',
            },
          ],
          reacao: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Manual vivo! Zero ácido/alcalino, aspiração a seco antes pra não virar pasta, jato leque perpendicular até **600 PSI** a **2,5 a 7,5 cm** e secagem limpa!',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'A água deve ser limitada a no máximo 600 PSI na saída do bico [36]. Bico Leque de 15 Graus: Proibido bico jato concentrado [36]. Ângulo de Aplicação Perpendicular: Jato perpendicular com desvio máximo tolerado de 25 graus, a uma distância de 2,5 a 7,5 cm da face.',
              },
            },
          ],
        },
        {
          id: 'b',
          texto: 'Aplicar limpador alcalino sem enxágue (no-rinse) e deixar o calor da condensadora secar o produto.',
          reacao: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Duplo desastre! Produto *no-rinse* é proibido em condensadoras (seca virando crosta corrosiva!) e alcalino perfura microcanais sem chance de reparo!',
            },
          ],
        },
        {
          id: 'c',
          texto: 'Usar jato concentrado (ponteira zero grau) inclinado a 45° para arrancar as sementes presas nos microcanais.',
          reacao: [
            {
              quem: 'simon',
              emocao: 'serio',
              texto: 'Jato concentrado ou inclinado além de 25° amassa permanentemente as aletas em zigue-zague do microcanal e mata a troca térmica!',
            },
          ],
        },
      ],
    },
    {
      id: 'fala-6',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'didatico',
      texto: 'E em condensadoras VRF com blocos em "V" de várias fileiras, lavar só por fora empurra sujeira pro meio! Faça o **splitting** (separando placas com calço de madeira) e enxágue de dentro pra fora!',
    },
    {
      id: 'fala-7',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'serio',
      texto: 'Olho nos recuos e no ambiente: garanta **60 cm** livres nas laterais contra recirculação de ar quente, use telas PVC mesh em áreas de pólen, e no litoral proteja com **GoldFin**, **E-Coating** e **ânodo de sacrifício de zinco**!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'O recuo lateral mínimo livre ao redor da condensadora deve ser de 60 cm (2 pés) para evitar recirculação de ar quente',
      },
    },
    {
      id: 'fala-8',
      tipo: 'fala',
      quem: 'marta',
      emocao: 'bem-humorado',
      texto: 'E nada de botar gotinha de óleo em motor de ventilador com **rolamento selado** achando que tá caprichando: óleo ali só vira cola pra poeira abrasiva! Roncou ou deu folga, troca o motor inteiro!',
    },
    {
      id: 'fala-9',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'animado',
      texto: 'Pra saber na ciência — sem achismo — a hora certa de lavar, use o **KPI de Aproximação** (`T_Sat_Condensação − T_Ar_Entrada`): condensador a ar saudável fica em **15°F a 20°F**, e subiu **5°F** sobre o baseline é sinal de limpeza!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'Condensação a Ar: 15°F a 20°F (8,3°C a 11,1°C)',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Se a temperatura de aproximação se elevar em **5°F (2,8°C)** acima do baseline histórico da unidade limpa, é necessária a limpeza física corretiva',
        },
      ],
    },
    {
      id: 'fala-10',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'curioso',
      texto: 'Deixa eu conferir a condensadora aqui do telhado! O ar externo entrando tá em noventa graus Fahrenheit e a saturação da descarga bateu cento e quinze. Quanto deu o Approach?',
    },
    {
      id: 'calc-1',
      tipo: 'calculadora',
      titulo: 'KPI Preditivo — Calculando a Temperatura de Aproximação do Condensador',
      formula: 'T_Aproximação = T_Saturação_Condensação − T_Ar_Entrada',
      enunciado: 'Uma condensadora a ar (faixa saudável **15°F a 20°F**, alerta ao subir **5°F** acima do baseline) opera com ar externo de entrada a **90** graus Fahrenheit e condensação a **115** graus Fahrenheit. Qual é a Temperatura de Aproximação em **°F**?',
      leituras: [
        { rotulo: 'T_Saturação de Condensação', valor: '115 graus Fahrenheit' },
        { rotulo: 'T_Ar Externo de Entrada', valor: '90 graus Fahrenheit' },
        { rotulo: 'Limite Saudável (Ar)', valor: '15°F a 20°F' },
      ],
      unidade: '°F',
      respostaCorreta: 25,
      tolerancia: 0,
      opcoesRapidas: [15, 20, 25, 35],
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'Condensação a Ar: 15°F a 20°F (8,3°C a 11,1°C)',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Se a temperatura de aproximação se elevar em **5°F (2,8°C)** acima do baseline histórico da unidade limpa, é necessária a limpeza física corretiva',
        },
      ],
      explicacaoSucesso: [
        {
          quem: 'simon',
          emocao: 'animado',
          texto: 'Na mosca! `115 − 90 =` **25** — exatamente **5°F** acima do teto nominal de **20°F**! O KPI acabou de provar numericamente pro cliente que chegou a hora da lavagem!',
          fonte: [
            {
              campo: 'conteudo_html',
              trecho: 'Condensação a Ar: 15°F a 20°F',
            },
            {
              campo: 'conteudo_html',
              trecho: 'se elevar em **5°F (2,8°C)** acima do baseline histórico',
            },
          ],
        },
      ],
      explicacaoErro: [
        {
          quem: 'bia',
          emocao: 'didatico',
          texto: 'Subtrai a entrada de ar (`90`) da saturação de condensação (`115`): dá **25** — **5°F** acima do teto de **20°F**, acionando limpeza corretiva!',
          fonte: [
            {
              campo: 'conteudo_html',
              trecho: 'Condensação a Ar: 15°F a 20°F',
            },
            {
              campo: 'conteudo_html',
              trecho: 'se elevar em **5°F (2,8°C)** acima do baseline histórico',
            },
          ],
        },
      ],
    },
    {
      id: 'causo-1',
      tipo: 'causo',
      titulo: 'O Chiller Desarmando por Alta Pressão e a Descarga Fritando Óleo PVE',
      falas: [
        {
          quem: 'simon',
          emocao: 'serio',
          texto: 'Num prédio comercial no centro, uma condensadora **R-410A** vivia desarmando por pressostato de alta (faixa de **550 e 600 psig**) toda tarde quente, e queriam recolher gás jurando que era sobrecarga!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'desarmes automáticos por pressostato de alta (tipicamente entre 550 e 600 psig para R-410A)',
          },
        },
        {
          quem: 'bia',
          emocao: 'alerta',
          texto: 'Colocamos o termopar isolado a **2,5 a 5 cm** da saída do compressor: a descarga já passava de **225°F (107°C)** — ou seja, lá dentro as válvulas estavam acima de **275°F (135°C)** cozinhando o óleo PVE e cortando **30% a 50%** da vida do compressor!',
          fonte: [
            {
              campo: 'conteudo_html',
              trecho: 'medida com termopar isolado de 2,5 a 5 cm (1 a 2 polegadas) da saída do compressor, não devendo superar 225°F (107°C) [8]. Se a tubulação externa registrar 225°F, as válvulas de descarga internas atingirão níveis críticos de 275°F (135°C)',
            },
            {
              campo: 'conteudo_html',
              trecho: 'reduzindo a vida útil do compressor em 30% a 50%',
            },
          ],
        },
        {
          quem: 'marta',
          emocao: 'risada',
          texto: 'O único defeito era uma manta de fuligem escondida entre as duas fileiras da serpentina! Separamos o bloco, lavamos de dentro pra fora e a descarga voltou mansa sem tocar numa grama de gás.',
        },
      ],
    },
    {
      id: 'mito-1',
      tipo: 'mitoVerdade',
      afirmacao: 'O Modo Auto Dust (reversão automática de ventiladores na partida/parada em alguns VRFs) substitui completamente a lavagem profunda e a separação (splitting) da serpentina.',
      verdade: false,
      explicacao: [
        {
          quem: 'simon',
          emocao: 'didatico',
          texto: 'Mito! O *Auto Dust* sopra poeira seca solta e ajuda no dia a dia, mas não remove fuligem oleosa nem biofilme preso entre fileiras em "V" — manutenção periódica continua obrigatória!',
        },
      ],
    },
    {
      id: 'mito-2',
      tipo: 'mitoVerdade',
      afirmacao: 'Enquanto condensadores a ar saudáveis operam com Temperatura de Aproximação de 15°F a 20°F (8,3°C a 11,1°C), condensadores a água (Chillers) operam muito mais justos, entre 3°F a 5°F (1,7°C a 2,8°C).',
      verdade: true,
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Condensação a Ar: 15°F a 20°F (8,3°C a 11,1°C) [52]. Condensação a Água (Chillers): 3°F a 5°F (1,7°C a 2,8°C)',
      },
      explicacao: [
        {
          quem: 'bia',
          emocao: 'aprovando',
          texto: 'Verdade! A água troca calor muito melhor que o ar — por isso no Chiller um *Approach* saudável é de apenas **3°F a 5°F**, e qualquer incrustação nos tubos já denuncia na hora!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'Condensação a Água (Chillers): 3°F a 5°F (1,7°C a 2,8°C)',
          },
        },
      ],
    },
    {
      id: 'filosofia-1',
      tipo: 'filosofia',
      titulo: 'Sadi Carnot e o Preço de Sufocar o Condensador',
      falas: [
        {
          quem: 'bia',
          emocao: 'filosofico',
          texto: 'Em 1824, o engenheiro francês Sadi Carnot descobriu o limite absoluto de qualquer máquina térmica: quanto mais você afasta a temperatura quente da fria, mais trabalho paga pra bombear o mesmo calor.',
        },
        {
          quem: 'simon',
          emocao: 'filosofico',
          texto: 'Cada milímetro de fuligem na condensadora é você brigando contra Carnot: sobe **10 psi**, paga **3% a 5%** mais energia, aumenta a reexpansão no volume de folga e carboniza o óleo acima de **300°F (149°C)**. Limpar condensador é respeitar a física.',
          fonte: [
            {
              campo: 'conteudo_html',
              trecho: 'Para cada aumento de 10 psi na pressão de descarga acima de projeto, o compressor consome de 3% a 5% mais energia elétrica',
            },
            {
              campo: 'infobox_campo',
              trecho: 'Acima de 300°F (149°C), o óleo sintético PVE perde viscosidade e sofre degradação térmica (carbonização)',
            },
          ],
        },
      ],
      principio: 'Sadi Carnot no telhado: rejeitar calor com facilidade é a alma do COP — monitore Approach, descarga segura e respeite o microcanal.',
    },
    {
      id: 'desafio-1',
      tipo: 'quiz',
      enunciado: 'Ao medir a saúde térmica de um compressor sob carga no verão, onde posicionar o termopar na linha de descarga e qual temperatura externa máxima exige parada para investigar a condensadora?',
      opcoes: [
        {
          id: 'a',
          texto: 'Termopar isolado com borracha elastomérica a 2,5 a 5 cm (1 a 2 polegadas) da saída do compressor; não deve superar 225°F (107°C), pois indica válvulas a 275°F (135°C).',
          correta: true,
          fonte: {
            campo: 'infobox_campo',
            trecho: 'medida com termopar a 2,5--5 cm da saída, não deve ultrapassar 225°F (107°C). Uma leitura de 225°F na tubulação indica que as válvulas internas do cabeçote atingiram 275°F (135°C).',
          },
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Cirúrgico! Isolou o sensor a **2,5 a 5 cm** e bateu **225°F (107°C)**, para e investiga condensação antes que o óleo PVE frite a **300°F (149°C)**!',
              fonte: [
                {
                  campo: 'conteudo_html',
                  trecho: 'medida com termopar isolado de 2,5 a 5 cm (1 a 2 polegadas) da saída do compressor, não devendo superar 225°F (107°C)',
                },
                {
                  campo: 'infobox_campo',
                  trecho: 'Acima de 300°F (149°C), o óleo sintético PVE perde viscosidade',
                },
              ],
            },
          ],
        },
        {
          id: 'b',
          texto: 'Medir na saída do condensador sem isolar o sensor, podendo chegar com folga até 300°F (149°C).',
          fonte: {
            campo: 'infobox_campo',
            trecho: 'Acima de 300°F (149°C), o óleo sintético PVE perde viscosidade e sofre degradação térmica (carbonização)',
          },
          feedback: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'A **300°F (149°C)** o óleo PVE já carbonizou e entupiu as válvulas! E medir sem isolar ou longe da saída mascara a temperatura real do cabeçote!',
              fonte: {
                campo: 'infobox_campo',
                trecho: 'Acima de 300°F (149°C), o óleo sintético PVE perde viscosidade e sofre degradação térmica (carbonização)',
              },
            },
          ],
        },
        {
          id: 'c',
          texto: 'Encostar o dedo na carcaça; se não queimar em três segundos, a descarga está dentro do limite.',
          feedback: [
            {
              quem: 'marta',
              emocao: 'ironico',
              texto: 'Dedo não é termopar calibrado! A **225°F (107°C)** você vai pro pronto-socorro antes de terminar o diagnóstico!',
              fonte: {
                campo: 'infobox_campo',
                trecho: 'não deve ultrapassar 225°F (107°C)',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'ref-1',
      tipo: 'referencia',
      texto: 'Consulte a Tabela 3.2.1 (**Frequência por Microclima**: Urbano, Industrial, Agrícola, Litoral) e a Tabela 3.2.2 (**Tubo-Aleta < 200 PSI vs. Microcanais ≤ 600 PSI**) na aba **Bancada** (Tabelas).',
      alvo: { aba: 'tabelas' },
      fonte: {
        campo: 'tabelas_html',
        trecho: 'Pressão Máxima de Água Fino alinhamento (< 200 PSI) para evitar amassados [30] Máximo 600 PSI na saída do bico leque',
      },
    },
    {
      id: 'saideira',
      tipo: 'saideira',
      pontos: [
        '**Custo da Sujeira:** cada **+10 psi** consome **3% a 5%** mais energia, **COP** cai **10% a 15%**/ano e descarga acima de **225°F (107°C)** ameaça carbonizar o óleo PVE (**300°F / 149°C**).',
        '**Microcanais Intocáveis:** só água limpa ou pH neutro, máx **600 PSI**, bico leque 15° perpendicular (**2,5 a 7,5 cm**), zero *no-rinse* e zero ácido/alcalino.',
        '**KPI Approach & Litoral:** condensador a ar saudável = **15°F a 20°F** (subiu **5°F** = lavar!), recuo lateral **60 cm**, **ânodo de zinco** e zero óleo em mancais selados.',
      ],
      proxima: 'Condensadora respirando leve! Na Aula m03-03 vamos desvendar MERV, o efeito MPPS e como uma frestinha de 1 mm destrói um filtro MERV 14!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'Para cada aumento de 10 psi na pressão de descarga acima de projeto, o compressor consome de 3% a 5% mais energia elétrica',
        },
        {
          campo: 'conteudo_html',
          trecho: 'reduções de 10% a 15% no COP ao ano',
        },
        {
          campo: 'infobox_campo',
          trecho: 'não deve ultrapassar 225°F (107°C). Uma leitura de 225°F na tubulação indica que as válvulas internas do cabeçote atingiram 275°F (135°C). Acima de 300°F (149°C), o óleo sintético PVE perde viscosidade',
        },
        {
          campo: 'conteudo_html',
          trecho: 'A água deve ser limitada a no máximo 600 PSI na saída do bico [36]. Bico Leque de 15 Graus: Proibido bico jato concentrado [36]. Ângulo de Aplicação Perpendicular: Jato perpendicular com desvio máximo tolerado de 25 graus, a uma distância de 2,5 a 7,5 cm da face.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Condensação a Ar: 15°F a 20°F',
        },
        {
          campo: 'conteudo_html',
          trecho: 'se elevar em **5°F (2,8°C)** acima do baseline histórico',
        },
        {
          campo: 'conteudo_html',
          trecho: 'recuo lateral mínimo livre ao redor da condensadora deve ser de 60 cm',
        },
      ],
    },
  ],
};
