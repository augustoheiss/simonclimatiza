// src/data/conversas/tvr-pro-co-380v/01-01.js
// Roteiro C.A.F.É. v2 — Curso TVR Pro CO 380V · Tópico 01-01
// Capacidades, 9 IDUs, FA/HRV, Modularidade 8–90HP, Kits TODK e Buckminster Fuller.

const F_ECO = {
  campo: 'conteudo_html',
  trecho:
    'projetada para operar com gás refrigerante R410A e alimentação elétrica 380V. O manual de serviço abrange 12 modelos de unidades externas, com nomenclaturas que vão de 4TVY0077HE000AA (8HP) até 4TVY0290HE000AA (30HP) como módulos individuais, e atingem até 90HP em configurações de três módulos combinados.',
};
const F_IDUS = {
  campo: 'conteudo_html',
  trecho:
    'A unidade Q1 (Cassete 1 via) é a mais limitada, disponível apenas de 18 a 71 (1.8 kW a 7.1 kW).',
};
const F_T1 = {
  campo: 'conteudo_html',
  trecho:
    'A unidade T1 (Duto de Alta Pressão) é a mais versátil em potência, cobrindo de 71 até 560 (7.1 kW a 56.0 kW / 20HP).',
};
const F_T1_INFO = {
  campo: 'infobox_campo',
  trecho:
    'A unidade de Duto de Alta Pressão Estática (T1) é a ÚNICA evaporadora que alcança capacidades de 14HP a 20HP (40.0 kW a 56.0 kW).',
};
const F_FA_HRV = {
  campo: 'conteudo_html',
  trecho:
    'As unidades FA operam de 12.5 kW (125) a 56 kW (560), com sete opções de capacidade.',
};
const F_HRV = {
  campo: 'conteudo_html',
  trecho:
    'Os HRVs estão disponíveis em 8 opções de vazão, de 200 m³/h até 2000 m³/h.',
};
const F_CHASSI = {
  campo: 'infobox_campo',
  trecho:
    '1 ventilador → 8 a 16 HP (Classe A) 2 ventiladores → 18 a 30 HP (Classes B e C) 2 gabinetes lado a lado → 32 a 60 HP (sistema de 2 módulos) 3 gabinetes em linha → 62 a 90 HP (sistema de 3 módulos)',
};
const F_TODK = {
  campo: 'infobox_campo',
  trecho:
    'Todo sistema com 2 ou mais módulos de unidade externa OBRIGATORIAMENTE requer o kit de junção de derivação correspondente (TODK02UTHP ou TODK03UTHP). Esses kits são vendidos separadamente e não estão incluídos no fornecimento padrão da unidade externa.',
};
const F_EX_90 = {
  campo: 'conteudo_html',
  trecho:
    'Exemplo de Engenharia — Sistema de 90HP Combinação: 30HP + 30HP + 30HP (três módulos iguais de capacidade máxima) Modelo do sistema: 4TVY0870HE000AA Capacidade total: 255.0 kW Kit de junção obrigatório: TODK03UTHP',
};
const F_EX_62 = {
  campo: 'conteudo_html',
  trecho:
    'Exemplo de Engenharia — Sistema de 62HP Combinação: 30HP + 16HP + 16HP (um módulo grande + dois módulos menores) Modelo do sistema: 4TVY0600HE000AA Capacidade total: 175.0 kW Kit de junção obrigatório: TODK03UTHP',
};
const F_EX_32 = {
  campo: 'conteudo_html',
  trecho:
    'Exemplo de Engenharia — Sistema de 32HP Combinação: 16HP + 16HP (dois módulos iguais) Modelo do sistema: 4TVY0310HE000AA Capacidade total: 90.0 kW Kit de junção obrigatório: TODK02UTHP',
};
const F_FA_8HP = {
  campo: 'infobox_campo',
  trecho:
    'As unidades de Ar Novo (FA) possuem capacidades que iniciam em 12.5 kW (index 125). Isso significa que elas NÃO são compatíveis com unidades externas de 8HP (22.4 kW) de forma isolada se o projeto exigir múltiplas FA',
};

export default {
  schema: 1,
  cursoId: 'tvr-pro-co-380v',
  aulaId: '01-01',
  status: 'publicado',
  revisao: {
    tecnica: 'Simon Souza — Padrão C.A.F.É. v2',
    data: '2026-12-05',
  },
  cenario: 'padaria-manha',
  duracaoMin: 11,
  beats: [
    // ── 1. CONFLITO (IN MEDIA RES) ──────────────────────────────────────────
    {
      id: 'cena-1',
      tipo: 'cena',
      texto:
        'Segunda, 7h15 na padaria. Planta baixa aberta entre duas xícaras de café. O comprador da obra mandou um áudio animado: "Fechei duas condensadoras iguais sem aquele kit caro de derivação — a gente une no Tê de cobre!"',
    },
    {
      id: 'fala-1',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'surpreso',
      texto:
        'Peraí, Simon: o cara comprou um sistema de dois módulos de **32HP** (**16HP** + **16HP**) e economizou justo no kit de junção? Dá pra soldar um Tê comum e seguir viagem?',
      fonte: F_EX_32,
    },
    {
      id: 'fala-2',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'ironico',
      texto:
        'Dá sim — se a meta for transformar **90.0 kW** de engenharia em escultura moderna no telhado! Sem o kit **TODK02UTHP**, os dois módulos nem conversam nem equilibram refrigerante.',
      fonte: [F_EX_32, F_TODK],
    },
    {
      id: 'fala-3',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'didatico',
      texto:
        'Bem-vindo ao Trane TVR Pro CO **380V** em R410A: são 12 módulos individuais de **8HP** a **30HP**, que escalam em 2 ou 3 gabinetes até **90HP** (**255.0 kW**)!',
      fonte: [F_ECO, F_EX_90],
    },
    {
      id: 'fala-4',
      tipo: 'fala',
      quem: 'marta',
      emocao: 'bem-humorado',
      texto:
        'Esse comprador é parente daquele cliente que pede dois cafés expressos separados e acha que dá pra servir na mesma xícara pequena sem derramar na mesa.',
    },
    {
      id: 'fala-5',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'curioso',
      texto:
        'E na planta baixa tá cheio de sigla misteriosa: `Q1`, `Q4`, `T1`, `FA` e `HRV`. Se eu errar uma dessas no orçamento, peço máquina errada pro forro inteiro!',
    },

    // ── 2. APOSTA ───────────────────────────────────────────────────────────
    {
      id: 'aposta-1',
      tipo: 'escolha',
      pergunta:
        'Um salão comercial gigante precisa de uma única evaporadora dutada de grande porte na faixa de **14HP** a **20HP** (**40.0 kW** a **56.0 kW**). Qual código da linha TVR Pro CO entrega essa potência?',
      fonte: [F_T1, F_T1_INFO, F_IDUS],
      opcoes: [
        {
          id: 'a',
          texto: 'T1 — Duto de Alta Pressão Estática (única linha que vai até 56.0 kW / 20HP).',
          ideal: true,
          reacao: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto:
                'Na mosca! A `T1` é o peso-pesado da família: cobre de **7.1 kW** até **56.0 kW** (**20HP**) e é a ÚNICA interna que chega em **14HP** a **20HP**.',
              fonte: [F_T1, F_T1_INFO],
            },
          ],
        },
        {
          id: 'b',
          texto: 'Q1 — Cassete de 1 via em velocidade turbo.',
          reacao: [
            {
              quem: 'bia',
              emocao: 'rindo',
              texto:
                'O `Q1` é justamente o mais enxuto do catálogo: vai só de **1.8 kW** a **7.1 kW**! Para salão industrial de **40.0 kW** a **56.0 kW**, só o duto `T1`.',
              fonte: [F_IDUS, F_T1_INFO],
            },
          ],
        },
        {
          id: 'c',
          texto: 'Q4 — Cassete de 4 vias ligado em série com um Hi-Wall G.',
          reacao: [
            {
              quem: 'simon',
              emocao: 'ironico',
              texto:
                'Cassete em série virou Frankenstein! Quem segura **40.0 kW** a **56.0 kW** (**14HP** a **20HP**) numa única máquina dutada é só a `T1`.',
              fonte: F_T1_INFO,
            },
          ],
        },
      ],
    },

    // ── 3. MECÂNICA NO GUARDANAPO ───────────────────────────────────────────
    {
      id: 'fala-6',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'didatico',
      texto:
        'Anota o dicionário de planta das 9 evaporadoras padrão: `Q1`/`Q2`/`Q4C`/`Q4` são cassetes, `T2`/`T1` são dutos (média e alta pressão), `G` é Hi-Wall, `DL` é Piso-Teto e `F` é Coluna.',
    },
    {
      id: 'fala-7',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'confiante',
      texto:
        'Além das 9 padrão, temos os especialistas em ar externo: `FA` (Fresh Air, de **12.5 kW** a **56 kW**) para renovar ar tratado, e `HRV` (de **200 m³/h** a **2000 m³/h**) recuperando energia.',
      fonte: [F_FA_HRV, F_HRV],
    },
    {
      id: 'fala-8',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'pensativo',
      texto:
        'E quando eu subo no telhado sem a planta na mão, tem jeito rápido de bater o olho nas condensadoras e chutar a faixa de capacidade sem abrir o painel?',
    },
    {
      id: 'fala-9',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'bem-humorado',
      texto:
        'Regra do olho clínico: 1 ventilador é Classe A (**8** a **16 HP**); 2 ventiladores é Classe B ou C (**18** a **30 HP**). Dois gabinetes = **32** a **60 HP** (`TODK02UTHP`); três = **62** a **90 HP** (`TODK03UTHP`).',
      fonte: [F_CHASSI, F_TODK],
    },

    // ── 4. INSPEÇÃO VISUAL & CÁLCULO PRÁTICO ────────────────────────────────
    {
      id: 'insp-1',
      tipo: 'inspecao',
      titulo: 'Inspeção do Mapa Modular — TVR Pro CO',
      imagem: '/images/academia/trane-tvrpro-co/parte-01/topico01-01/infografico.jpg',
      enunciado:
        'Bate o olho no guia visual do TVR Pro CO. Você pegou uma combinação tripla de **62HP** (**30HP** + **16HP** + **16HP**). Qual leitura de campo está 100% correta?',
      fonte: [F_EX_62, F_CHASSI, F_TODK],
      pontos: [
        {
          id: 'p1',
          rotulo: 'Exige kit TODK03UTHP: 1 gabinete dual-fan (30HP) + 2 single-fan (16HP)',
          correta: true,
          feedback: [
            {
              quem: 'bia',
              emocao: 'animado',
              texto:
                'Leitura de engenheiro! Em **62HP** (**30HP** + **16HP** + **16HP**, **175.0 kW**), o **TODK03UTHP** é obrigatório e os módulos de **16HP** são single-fan enquanto o de **30HP** é dual-fan.',
              fonte: [F_EX_62, F_CHASSI, F_TODK],
            },
          ],
        },
        {
          id: 'p2',
          rotulo: 'Usa kit TODK02UTHP porque os dois módulos de 16HP contam como um só',
          correta: false,
          feedback: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto:
                'Não existe "dois por um" na hidráulica VRF! Três gabinetes em linha (**62** a **90 HP**) exigem sempre **TODK03UTHP**.',
              fonte: [F_CHASSI, F_TODK],
            },
          ],
        },
        {
          id: 'p3',
          rotulo: 'O kit TODK03UTHP já vem dentro da caixa de papelão do módulo de 30HP',
          correta: false,
          feedback: [
            {
              quem: 'bia',
              emocao: 'serio',
              texto:
                'Pegadinha clássica de orçamento: os kits **TODK02UTHP** e **TODK03UTHP** são vendidos separadamente e não acompanham a condensadora!',
              fonte: F_TODK,
            },
          ],
        },
      ],
    },
    {
      id: 'calc-1',
      tipo: 'calculadora',
      titulo: 'Conta de Balcão — Folga de Capacidade com Fresh Air (FA)',
      formula: 'Saldo para IDUs = Capacidade ODU − Capacidade FA',
      enunciado:
        'Um escritório tem uma condensadora Classe A de **8HP** (**22.4 kW**) e o arquiteto colocou a menor unidade de Ar Novo (`FA`) do catálogo: **12.5 kW**. Quantos quilowatts de saldo nominal sobram para as evaporadoras padrão?',
      unidade: 'kW',
      respostaCorreta: 9.9,
      tolerancia: 0.1,
      leituras: [
        { rotulo: 'Condensadora 8HP', valor: '22.4 kW' },
        { rotulo: 'Menor Fresh Air (FA 125)', valor: '12.5 kW' },
        { rotulo: 'Regra de campo', valor: 'Somar FA + IDUs padrão' },
      ],
      opcoesRapidas: [6.4, 9.9, 12.5, 34.9],
      fonte: F_FA_8HP,
      explicacaoSucesso: [
        {
          quem: 'simon',
          emocao: 'animado',
          texto:
            'Acertou na vírgula! De **22.4 kW**, só uma `FA` mínima (**12.5 kW**) já come mais da metade — sobram apenas 9,9 quilowatts para o resto das salas. Por isso duas `FA` jamais cabem numa **8HP**!',
          fonte: F_FA_8HP,
        },
      ],
      explicacaoErro: [
        {
          quem: 'bia',
          emocao: 'bem-humorado',
          texto:
            'Subtrai direto: **22.4 kW** da **8HP** menos **12.5 kW** da `FA` sobra exatamente 9,9 quilowatts livres para as evaporadoras padrão.',
          fonte: F_FA_8HP,
        },
      ],
    },

    // ── 5. CAUSO DE OBRA & MITOS ────────────────────────────────────────────
    {
      id: 'causo-1',
      tipo: 'causo',
      titulo: 'O Comprador que "Economizou" o Kit TODK na Véspera do Startup',
      fonte: [F_EX_90, F_TODK],
      falas: [
        {
          quem: 'simon',
          emocao: 'bem-humorado',
          texto:
            'Uma obra de **90HP** (**30HP** + **30HP** + **30HP**) marcou a inauguração pra sexta. Na quarta de manhã, os três gabinetes estavam lindos na laje... mas nada de **TODK03UTHP** no almoxarifado.',
          fonte: [F_EX_90, F_TODK],
        },
        {
          quem: 'juninho',
          emocao: 'rindo',
          texto:
            'Aposto que o comprador achou que vinha de brinde dentro da embalagem da condensadora!',
        },
        {
          quem: 'simon',
          emocao: 'ironico',
          texto:
            'Acertou! E ainda sugeriu mandar o serralheiro fazer um "coletor parecido". Mostrei a página do manual onde diz preto no branco: kit vendido separadamente, sem ele não há comunicação nem partida.',
          fonte: F_TODK,
        },
        {
          quem: 'bia',
          emocao: 'aprovando',
          texto:
            'Pagaram frete aéreo de urgência pra trazer o **TODK03UTHP**. Moral: no dia do orçamento, o código do kit entra na linha de baixo da condensadora!',
          fonte: F_TODK,
        },
      ],
    },
    {
      id: 'mito-1',
      tipo: 'mitoVerdade',
      afirmacao:
        'Todo sistema multi-módulo (32HP a 90HP) exige kit de derivação externa TODK02UTHP ou TODK03UTHP, comprado separadamente.',
      verdade: true,
      fonte: [F_TODK, F_CHASSI],
      explicacao: [
        {
          quem: 'simon',
          emocao: 'aprovando',
          texto:
            'Verdade absoluta! Dois módulos (**32** a **60 HP**) pedem **TODK02UTHP**; três módulos (**62** a **90 HP**) pedem **TODK03UTHP**, sempre fora da caixa padrão.',
          fonte: [F_TODK, F_CHASSI],
        },
      ],
    },
    {
      id: 'mito-2',
      tipo: 'mitoVerdade',
      afirmacao:
        'Dá para ligar duas unidades de Ar Novo (FA) juntas numa condensadora isolada de 8HP (22.4 kW) com folga.',
      verdade: false,
      fonte: F_FA_8HP,
      explicacao: [
        {
          quem: 'bia',
          emocao: 'alerta',
          texto:
            'Mito perigoso! A menor `FA` já parte de **12.5 kW** — só uma já consome mais da metade de uma **8HP** (**22.4 kW**). Duas estouram a máquina antes mesmo de somar as evaporadoras padrão!',
          fonte: F_FA_8HP,
        },
      ],
    },

    // ── 6. FILOSOFIA DE BALCÃO (BUCKMINSTER FULLER) ─────────────────────────
    {
      id: 'filo-1',
      tipo: 'filosofia',
      titulo: 'Buckminster Fuller na Laje: Sinergia Não É Só Empilhar Gabinete',
      principio:
        'Modularidade de verdade só existe quando as peças de conexão respeitam a física do conjunto — empilhar módulos sem interface vira sucata cara.',
      falas: [
        {
          quem: 'marta',
          emocao: 'filosofico',
          texto:
            'Na cozinha também é assim: juntar três fornos no mesmo balcão sem um exaustor que converse com os três só serve pra defumar o padeiro.',
        },
        {
          quem: 'simon',
          emocao: 'filosofico',
          texto:
            'O arquiteto Buckminster Fuller chamava isso de sinergia: o todo só supera a soma das partes quando a geometria das juntas fecha. No TVR Pro CO, de **8HP** a **90HP**, essa junta tem nome: **TODK02UTHP** e **TODK03UTHP**.',
          fonte: [F_ECO, F_TODK],
        },
      ],
    },

    // ── 7. QUIZ FINAL ───────────────────────────────────────────────────────
    {
      id: 'desafio-1',
      tipo: 'quiz',
      enunciado:
        'No telhado de uma obra você vê 2 gabinetes lado a lado, cada um com 1 ventilador, somando **32HP** (**90.0 kW**), além de um `HRV` na casa de máquinas. Qual leitura fecha 100% com o manual?',
      fonte: [F_EX_32, F_CHASSI, F_TODK, F_HRV, F_T1],
      opcoes: [
        {
          id: 'a',
          texto:
            'Dois módulos Classe A (16HP + 16HP) ligados com TODK02UTHP, e o HRV opera na faixa de 200 m³/h a 2000 m³/h.',
          correta: true,
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto:
                'Gabaritou! **16HP** + **16HP** = **32HP** (**90.0 kW**), dois chassis Classe A (1 ventilador cada), kit **TODK02UTHP** e `HRV` cobrindo **200 m³/h** a **2000 m³/h**.',
              fonte: [F_EX_32, F_CHASSI, F_TODK, F_HRV],
            },
          ],
        },
        {
          id: 'b',
          texto:
            'Dois módulos Classe C (30HP + 30HP) sem necessidade de kit TODK, pois os dois são idênticos.',
          feedback: [
            {
              quem: 'bia',
              emocao: 'bem-humorado',
              texto:
                'Classe C tem 2 ventiladores e soma **60HP**! Com 1 ventilador cada e **32HP** totais, é **16HP** + **16HP** (Classe A) com **TODK02UTHP** obrigatório.',
              fonte: [F_EX_32, F_CHASSI, F_TODK],
            },
          ],
        },
        {
          id: 'c',
          texto:
            'Dois módulos Classe A dispensando kit TODK02UTHP e usando HRV de até 56.0 kW.',
          feedback: [
            {
              quem: 'simon',
              emocao: 'serio',
              texto:
                'Misturou as bolas: dois módulos sempre pedem **TODK02UTHP**, e `HRV` é medido em vazão (**200 m³/h** a **2000 m³/h**), não em potência frigorífica!',
              fonte: [F_TODK, F_HRV],
            },
          ],
        },
      ],
    },

    // ── 8. REFERÊNCIA & SAIDEIRA ────────────────────────────────────────────
    {
      id: 'ref-1',
      tipo: 'referencia',
      texto:
        'Quer a matriz completa das 9 evaporadoras, as 30 combinações de **32HP** a **90HP** e a tabela de kits `TODK`? Abre a aba **Tabelas**.',
      alvo: { aba: 'tabelas' },
      fonte: [F_EX_32, F_EX_90],
    },
    {
      id: 'saideira',
      tipo: 'saideira',
      pontos: [
        '**Portfólio interno:** 9 tipos padrão (`T1` é a única até **56.0 kW** / **20HP**), mais `FA` (**12.5 kW** a **56 kW**) e `HRV` (**200 m³/h** a **2000 m³/h**).',
        '**Leitura visual no telhado:** 1 ventilador = Classe A (**8** a **16 HP**); 2 ventiladores = Classes B/C (**18** a **30 HP**); 2 ou 3 gabinetes sobem até **90HP** (**255.0 kW**).',
        '**Regra de orçamento:** multi-módulo SEMPRE pede **TODK02UTHP** (2 módulos) ou **TODK03UTHP** (3 módulos), vendidos separadamente.',
      ],
      proxima:
        'No Tópico 01-02 vamos abrir a Pedra de Roseta da etiqueta: decodificar cada dígito da nomenclatura sem confundir de plataforma!',
      fonte: [F_T1, F_FA_HRV, F_HRV, F_CHASSI, F_EX_90, F_TODK],
    },
  ],
};
