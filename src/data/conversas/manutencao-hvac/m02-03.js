// src/data/conversas/manutencao-hvac/m02-03.js
// Roteiro "Papo de Balcão" (Padrão C.A.F.É. v2) — Curso de Manutenção Avançada HVAC · Aula m02-03
// Todos os dados numéricos possuem âncora literal verificada por `npm run validar:conversas`.

export default {
  schema: 1,
  cursoId: 'manutencao-hvac',
  aulaId: 'm02-03',
  status: 'publicado',
  revisao: {
    tecnica: 'Simon Souza — Revisão Técnica Integral',
    data: '2026-12-05',
  },
  cenario: 'bancada-oficina',
  duracaoMin: 12,
  beats: [
    {
      id: 'cena-1',
      tipo: 'cena',
      texto: 'Terça-feira, 8h00. Bancada elétrica da oficina. Simon segura um megômetro de quinhentos volts e uma placa inversora de VRF enquanto Juninho tenta lixar os contatos pretos de um contator velho com lixa d’água.',
    },
    {
      id: 'fala-1',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'ironico',
      texto: 'Larga essa lixa antes que eu te cobre o compressor novo, Ju! Lixar contator arranca a liga de prata-cádmio, expõe o cobre macio e faz os contatos soldarem travados em poucos dias!',
    },
    {
      id: 'fala-2',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'didatico',
      texto: 'Contator se julga sob carga pela **Queda de Tensão**: bom marca abaixo de **0,1 V** CA; passou de **0,5 V** CA, troca na hora! Em **30 A**, só **1 V** de queda vira uma torradeira de 30 watts derretendo o bloco plástico!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'Contatos saudáveis sob carga nominal apresentam quedas inferiores a **0,1 V CA** [8]. Se a queda de tensão for superior a **0,5 V CA**, a resistência elétrica atingiu nível crítico [9]. Sob 30 A, uma queda de 1 V gera 30 W de calor concentrado no bloco plástico',
        },
      ],
    },
    {
      id: 'fala-3',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'serio',
      texto: 'E na leitura de corrente, nunca confunda **RLA** (cálculo de projeto), **FLA** (teto contínuo — cada **10°C** acima do limite corta a vida do motor pela metade!) e **LRA** (rotor bloqueado, 5 a 7 vezes a FLA)!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'para cada 10°C de aumento na temperatura do enrolamento acima do limite térmico do motor, sua vida útil operacional é cortada pela metade.',
      },
    },
    {
      id: 'fala-4',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'alerta',
      texto: 'No trifásico (**NEMA MG 1**), míseros **3%** de desequilíbrio de tensão disparam **15%** a **30%** de desequilíbrio de corrente; com **5%** precisa derrubar a potência pra **75%**, e acima de **10%** na corrente exige parada e correção!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'Um desequilíbrio de tensão de mero 3% pode desencadear desequilíbrios de corrente de 15% a 30% nos enrolamentos do motor',
        },
        {
          campo: 'conteudo_html',
          trecho: 'A NEMA MG 1 dita que um motor submetido a um desequilíbrio de tensão de 5% deve ter sua capacidade reduzida (derating) para aproximadamente 75% da sua potência nominal [2]. Um desequilíbrio de corrente acima de 10% exige correção imediata',
        },
      ],
    },
    {
      id: 'fala-5',
      tipo: 'fala',
      quem: 'marta',
      emocao: 'bem-humorado',
      texto: 'E capacitor de marcha (**EIA-456**) também não tem meio-termo: tolerância é **±6%** (um de 45 µF abaixo de 42,3 µF vai pro lixo!), enquanto o de partida tolera **±20%** — sempre descarregado com resistor, nunca chave de fenda!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'São componentes de precisão com tolerância de ±6% [6]. Substitua se estiver fora da faixa (ex. capacitor de 45 µF lendo menos que 42,3 µF). Capacitores de Partida (Start): Fornecem torque de partida e são desconectados em seguida. Tolerância de ±20%.',
        },
      ],
    },
    {
      id: 'aposta-1',
      tipo: 'escolha',
      pergunta: 'Um compressor VRF desarmou por falha de sobrecorrente (Daikin L5 / Mitsubishi 4250) e você vai testar a isolação fase-terra com megômetro a 500 V CC (IEEE Std 43). Qual passo obrigatório salva a placa inversora?',
      fonte: [
        {
          campo: 'infobox_campo',
          trecho: 'a aplicação da alta tensão de 500 V CC nos enrolamentos do compressor exige a desconexão prévia completa de todos os cabos de ligação conectados à placa eletrônica do inversor.',
        },
        {
          campo: 'tabelas_html',
          trecho: 'Daikin (VRV) L5 Sobrecorrente instantânea na saída do inversor (CC).',
        },
        {
          campo: 'tabelas_html',
          trecho: 'Mitsubishi 4250 Erro do módulo IPM (pico de sobrecorrente de saída). Medir resistência dielétrica fase-terra do compressor com megômetro',
        },
      ],
      opcoes: [
        {
          id: 'a',
          texto: 'Desconectar totalmente os cabos U, V e W do compressor da placa inversora antes de injetar 500 V CC, exigindo mínimo de 1 MΩ/kV + 1 MΩ (ex.: 1,46 MΩ em 460V) e IP > 2,0.',
          ideal: true,
          fonte: [
            {
              campo: 'infobox_campo',
              trecho: 'a aplicação da alta tensão de 500 V CC nos enrolamentos do compressor exige a desconexão prévia completa de todos os cabos de ligação conectados à placa eletrônica do inversor.',
            },
            {
              campo: 'conteudo_html',
              trecho: 'Para um compressor trifásico de 460V (0,46 kV), a isolação mínima é de:',
            },
            {
              campo: 'conteudo_html',
              trecho: '0,46 kV × 1 MΩ/kV + 1 MΩ = 1,46 MΩ',
            },
          ],
          reacao: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Salvou milhares de reais! Injetar **500 V** CC com os cabos na placa frita os drivers e o **IPM** no instante em que você aperta o botão! E acima de **1,46 MΩ** (em **460V**) com `IP > 2,0` prova bobina seca!',
              fonte: [
                {
                  campo: 'infobox_campo',
                  trecho: 'a aplicação da alta tensão de 500 V CC nos enrolamentos do compressor exige a desconexão prévia completa',
                },
                {
                  campo: 'conteudo_html',
                  trecho: 'Para um compressor trifásico de 460V (0,46 kV), a isolação mínima é de:',
                },
                {
                  campo: 'conteudo_html',
                  trecho: '0,46 kV × 1 MΩ/kV + 1 MΩ = 1,46 MΩ',
                },
              ],
            },
          ],
        },
        {
          id: 'b',
          texto: 'Testar direto pelos bornes da placa com o disjuntor desligado pra economizar tempo soltando os terminais U, V e W.',
          reacao: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Os **500 V** CC do megômetro voltam pelos cabos e pulverizam instantaneamente o módulo **IPM** e o microprocessador da placa inversora!',
              fonte: {
                campo: 'infobox_campo',
                trecho: 'a aplicação da alta tensão de 500 V CC nos enrolamentos do compressor exige a desconexão prévia completa de todos os cabos de ligação conectados à placa eletrônica do inversor. Se o teste for executado com a placa acoplada, a tensão destrutiva retornará pelos cabos, danificando os drivers de gate, os diodos e o microprocessador do módulo IPM de forma imediata.',
              },
            },
          ],
        },
        {
          id: 'c',
          texto: 'Usar apenas um multímetro comum na escala de continuidade, porque 500 V CC é exagerado pra compressores modernos.',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'Para compressores de AVAC operando abaixo de 1000V, aplica-se uma tensão contínua de **500 V CC**',
          },
          reacao: [
            {
              quem: 'simon',
              emocao: 'serio',
              texto: 'Multímetro comum usa pilha fraca e não enxerga fissura microscópica nem óleo ácido! Só **500 V** CC da **IEEE Std 43** revela fuga real de isolação!',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'Para compressores de AVAC operando abaixo de 1000V, aplica-se uma tensão contínua de **500 V CC**',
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
      texto: 'Com U, V e W soltos e capacitores descarregados, roda o **Teste de 12 Passos do IPM** na escala de diodo: 6 medidas de bloqueio (`P+ → U/V/W` e `U/V/W → N-`) dão **OL**, e as 6 inversas dão **0,4V a 0,5V**!',
      fonte: {
        campo: 'infobox_campo',
        trecho: 'Com o multímetro em escala de Diodo, meça de P+ para U, V, W e de U, V, W para N- (deve indicar OL). Em seguida, meça as inversas (deve indicar queda de 0,4V a 0,5V).',
      },
    },
    {
      id: 'fala-7',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'alerta',
      texto: 'E atenção redobrada no quadro de proteção de inversores trifásicos (**ABNT NBR 5410**): a fuga CC lisa do inversor causa **cegueira do DR Tipo AC ou Tipo A**! Só **DR Tipo B** desarma e protege vidas!',
    },
    {
      id: 'fala-8',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'didatico',
      texto: 'Na malha de terra (**IEEE Std 81**), sistemas VRF pedem **1,0 Ω a 5,0 Ω** (medidos na **Regra dos 62%**: haste Y a **62%** da distância até Z). E na rede de dados (**16 V** CC no Daikin D-III), malha só aterra num único ponto pra evitar **U4 / 7100**!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'exige uma haste de potencial posicionada exatamente a **62% da distância** entre a haste de aterramento sob teste (X) e a haste de corrente auxiliar externa (Z)',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Para indústrias e sistemas comerciais com redes VRF, a resistência de terra recomendada deve estar entre **1,0 Ω e 5,0 Ω**',
        },
        {
          campo: 'conteudo_html',
          trecho: 'operam em baixas tensões (ex. rede Daikin D-III de 16 V CC)',
        },
      ],
    },
    {
      id: 'fala-9',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'curioso',
      texto: 'Agora uma conta que assusta muito técnico experiente: a ponte retificadora multiplica a tensão eficaz da rede por `√2` (`1,414`)! Em **220 V** CA o barramento vai a **311 V** CC — e numa rede comercial de **380 V** CA, pra quanto ele dispara?',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'Rede 220 V CA: produz barramento de aproximadamente 311 V CC. Rede 380 V CA: produz barramento de aproximadamente 537 V CC.',
        },
      ],
    },
    {
      id: 'fala-10',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'bem-humorado',
      texto: 'Vixe! Eu achava que em trezentos e oitenta volts o barramento ficava igualzinho! Deixa eu multiplicar por `1,414` pra nunca mais subestimar essa placa!',
    },
    {
      id: 'calc-1',
      tipo: 'calculadora',
      titulo: 'Susto no Barramento CC — Quanto a Ponte Retificadora Carrega em 380 V CA',
      formula: 'V_CC_Barramento = V_CA_RMS × 1,414',
      enunciado: 'Em um inversor alimentado por rede trifásica comercial de **380 V** CA, a ponte retificadora e os capacitores elevam a tensão pelo fator `√2` (`1,414`). Qual é a tensão contínua aproximada (**V** CC) presente no barramento DC?',
      leituras: [
        { rotulo: 'Tensão de Rede Trifásica', valor: '380 V CA' },
        { rotulo: 'Fator de Pico (√2)', valor: '× 1,414' },
        { rotulo: 'Referência em 220 V CA', valor: '311 V CC' },
      ],
      unidade: 'V CC',
      respostaCorreta: 537,
      tolerancia: 2,
      opcoesRapidas: [311, 380, 537, 650],
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Rede 220 V CA: produz barramento de aproximadamente 311 V CC. Rede 380 V CA: produz barramento de aproximadamente 537 V CC. Rede 460 V CA: produz barramento de aproximadamente 650 V CC.',
      },
      explicacaoSucesso: [
        {
          quem: 'simon',
          emocao: 'animado',
          texto: 'Olha o respeito que isso impõe: `380 × 1,414 =` **537 V** CC (e em **460 V** CA bate **650 V** CC)! Se marcar bem abaixo disso com rede normal, desconfie de ponte retificadora aberta ou capacitor seco!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'Rede 380 V CA: produz barramento de aproximadamente 537 V CC. Rede 460 V CA: produz barramento de aproximadamente 650 V CC.',
          },
        },
      ],
      explicacaoErro: [
        {
          quem: 'bia',
          emocao: 'didatico',
          texto: 'Multiplica **380 V** por `1,414`: o barramento CC de um inversor trifásico comercial trabalha em torno de **537 V** CC!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'Rede 380 V CA: produz barramento de aproximadamente 537 V CC.',
          },
        },
      ],
    },
    {
      id: 'causo-1',
      tipo: 'causo',
      titulo: 'O Loop de Terra que Travava o VRF Toda Tarde com Erro U4 / 7100',
      falas: [
        {
          quem: 'simon',
          emocao: 'serio',
          texto: 'Num edifício de doze andares, o VRF travava toda tarde acusando erro de comunicação (**U4** / **7100**). Já tinham trocado duas placas caríssimas sem resolver nada.',
          fonte: {
            campo: 'infobox_campo',
            trecho: 'erros de comunicação (como o código U4 da Daikin ou 7100 da Mitsubishi).',
          },
        },
        {
          quem: 'bia',
          emocao: 'animado',
          texto: 'Quando abrimos as evaporadoras, descobrimos o clássico erro: aterraram a blindagem do cabo STP em vários andares! Como o potencial de terra muda entre pavimentos, circulava corrente parasita na malha!',
        },
        {
          quem: 'marta',
          emocao: 'risada',
          texto: 'Bastou emendar a malha isolada nas internas e aterrar exclusivamente na carcaça da condensadora externa (ou seguir cabo sem blindagem no Daikin) — e o fantasma sumiu pra sempre!',
        },
      ],
    },
    {
      id: 'mito-1',
      tipo: 'mitoVerdade',
      afirmacao: 'Disjuntores diferenciais residenciais comuns (DR Tipo AC ou Tipo A) oferecem proteção suficiente em circuitos de inversores trifásicos e centrais VRF comerciais.',
      verdade: false,
      explicacao: [
        {
          quem: 'simon',
          emocao: 'alerta',
          texto: 'Mito letal! A fuga CC lisa do inversor satura o núcleo toroidal do DR Tipo AC/A (cegueira do DR) e ele simplesmente não desarma! A ABNT NBR 5410 exige **DR Tipo B**!',
        },
      ],
    },
    {
      id: 'mito-2',
      tipo: 'mitoVerdade',
      afirmacao: 'A instalação de um **Reator de Linha CA** (3% ou 5% de impedância) em série com a alimentação do inversor ajuda a mitigar distorções harmônicas (3ª, 5ª e 7ª) e proteger contra picos de rede.',
      verdade: true,
      fonte: {
        campo: 'conteudo_html',
        trecho: 'instala-se um **Reator de Linha CA** (3% ou 5% de impedância) em série com a alimentação principal do equipamento inverter',
      },
      explicacao: [
        {
          quem: 'bia',
          emocao: 'aprovando',
          texto: 'Verdade! Como inversores são cargas não lineares que geram THD (aquecendo neutros e transformadores), o reator de **3%** ou **5%** filtra harmônicas e alonga a vida dos capacitores!',
          fonte: {
            campo: 'conteudo_html',
            trecho: '**Reator de Linha CA** (3% ou 5% de impedância)',
          },
        },
      ],
    },
    {
      id: 'filosofia-1',
      tipo: 'filosofia',
      titulo: 'Georg Simon Ohm e a Verdade Invisível nos Bornes',
      falas: [
        {
          quem: 'bia',
          emocao: 'filosofico',
          texto: 'Quando Georg Simon Ohm publicou `V = I × R` em 1827, os acadêmicos da época riram dele dizendo que eletricidade era misteriosa demais pra uma regra tão simples. Ele perdeu o emprego, mas entrou pra história.',
        },
        {
          quem: 'simon',
          emocao: 'filosofico',
          texto: 'Hoje, quase duzentos anos depois, a lei do velho Ohm desmascara tudo sem adivinhação: o contator perdendo **0,5 V**, a isolação caindo abaixo de **1,46 MΩ** e o IPM em **0,0V** falam com clareza pra quem sabe medir.',
          fonte: [
            {
              campo: 'conteudo_html',
              trecho: 'Se a queda de tensão for superior a **0,5 V CA**, a resistência elétrica atingiu nível crítico',
            },
            {
              campo: 'conteudo_html',
              trecho: '0,46 kV × 1 MΩ/kV + 1 MΩ = 1,46 MΩ',
            },
            {
              campo: 'infobox_campo',
              trecho: 'Se qualquer medição acusar curto-circuito (0,0V) ou circuito aberto (OL nas duas polaridades), a placa inversora está queimada',
            },
          ],
        },
      ],
      principio: 'Georg Simon Ohm no painel: corrente, tensão e resistência não mentem — nunca lixe contato nem troque placa antes de medir.',
    },
    {
      id: 'desafio-1',
      tipo: 'quiz',
      enunciado: 'Você desligou a rede, aguardou os capacitores descarregarem, soltou U, V e W e executou o Teste de 12 Passos do IPM na escala de diodo. Qual resultado condena definitivamente a placa inversora?',
      opcoes: [
        {
          id: 'a',
          texto: 'Curto-circuito (0,0V) em qualquer par ou leitura OL (aberto) na medição direta que deveria marcar 0,4V a 0,5V.',
          correta: true,
          fonte: {
            campo: 'infobox_campo',
            trecho: 'Em seguida, meça as inversas (deve indicar queda de 0,4V a 0,5V). Se qualquer medição acusar curto-circuito (0,0V) ou circuito aberto (OL nas duas polaridades), a placa inversora está queimada e deve ser trocada por completo.',
          },
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Diagnóstico incontestável! Um único IGBT em **0,0V** ou diodo aberto (OL nos dois sentidos) condena o módulo IPM — e antes de botar a placa nova, confira a isolação do compressor no megômetro!',
              fonte: {
                campo: 'infobox_campo',
                trecho: 'qualquer medição acusar curto-circuito (0,0V)',
              },
            },
          ],
        },
        {
          id: 'b',
          texto: 'Obter OL de P+ para U/V/W e 0,4V a 0,5V na polaridade inversa.',
          fonte: {
            campo: 'infobox_campo',
            trecho: 'meça de P+ para U, V, W e de U, V, W para N- (deve indicar OL). Em seguida, meça as inversas (deve indicar queda de 0,4V a 0,5V).',
          },
          feedback: [
            {
              quem: 'bia',
              emocao: 'didatico',
              texto: 'Essa é justamente a assinatura de um **IPM saudável**! Bloqueio (OL) de um lado e queda de silício (**0,4V a 0,5V**) do outro!',
              fonte: {
                campo: 'infobox_campo',
                trecho: 'deve indicar queda de 0,4V a 0,5V',
              },
            },
          ],
        },
        {
          id: 'c',
          texto: 'Medir 537 V CC no barramento com a placa ligada em rede trifásica de 380 V CA.',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'Rede 380 V CA: produz barramento de aproximadamente 537 V CC.',
          },
          feedback: [
            {
              quem: 'simon',
              emocao: 'bem-humorado',
              texto: '**537 V** CC é a tensão certinha de uma ponte retificadora saudável em **380 V** CA (`380 × 1,414`)!',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'Rede 380 V CA: produz barramento de aproximadamente 537 V CC.',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'ref-1',
      tipo: 'referencia',
      texto: 'Consulte a Tabela 2.3.1 (**Códigos de Falha IPM**: Daikin L5/L4/E5, Mitsubishi 4250/4220, LG 21/23/26, Samsung 364/365, Midea P0/P6) e a Tabela 2.3.2 (**Terra IEEE 81**) na aba **Bancada** (Tabelas).',
      alvo: { aba: 'tabelas' },
      fonte: {
        campo: 'tabelas_html',
        trecho: 'Tabela 2.3.1 — Códigos de Falha de Inversores e Módulos IPM por Fabricante',
      },
    },
    {
      id: 'saideira',
      tipo: 'saideira',
      pontos: [
        '**Motor, Contator & Capacitor:** **3%** de desequilíbrio gera **15%** a **30%** na corrente; contator acima de **0,5 V** troca (nunca lixa!); capacitor marcha = **±6%**, partida = **±20%**.',
        '**Megômetro & IPM:** solte U/V/W da placa antes dos **500 V** CC (**1,46 MΩ** em **460V**; `IP > 2,0`); nos 12 passos do IPM, 6 dão **OL** e 6 dão **0,4V a 0,5V**.',
        '**Barramento, Terra & DR:** **380 V** CA = **537 V** CC; terra VRF entre ****1,0 Ω e 5,0 Ω**** (**Regra dos 62%**), blindagem em ponto único e **DR Tipo B** obrigatório!',
      ],
      proxima: 'Módulo 2 fechado com chave de ouro! Na próxima etapa (Módulo 3) vamos pra Manutenção Preventiva: serpentinas, microchannel, filtros MERV e drenagem!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'Um desequilíbrio de tensão de mero 3% pode desencadear desequilíbrios de corrente de 15% a 30% nos enrolamentos do motor',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Se a queda de tensão for superior a **0,5 V CA**, a resistência elétrica atingiu nível crítico',
        },
        {
          campo: 'conteudo_html',
          trecho: 'tolerância de ±6% [6]. Substitua se estiver fora da faixa (ex. capacitor de 45 µF lendo menos que 42,3 µF). Capacitores de Partida (Start): Fornecem torque de partida e são desconectados em seguida. Tolerância de ±20%.',
        },
        {
          campo: 'infobox_campo',
          trecho: 'a aplicação da alta tensão de 500 V CC nos enrolamentos do compressor exige a desconexão prévia completa',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Para um compressor trifásico de 460V (0,46 kV), a isolação mínima é de:',
        },
        {
          campo: 'conteudo_html',
          trecho: '0,46 kV × 1 MΩ/kV + 1 MΩ = 1,46 MΩ',
        },
        {
          campo: 'infobox_campo',
          trecho: 'deve indicar queda de 0,4V a 0,5V',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Rede 380 V CA: produz barramento de aproximadamente 537 V CC.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'a resistência de terra recomendada deve estar entre **1,0 Ω e 5,0 Ω**',
        },
        {
          campo: 'conteudo_html',
          trecho: 'exige uma haste de potencial posicionada exatamente a **62% da distância**',
        },
      ],
    },
  ],
};
