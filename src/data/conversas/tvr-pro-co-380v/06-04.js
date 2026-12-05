// src/data/conversas/tvr-pro-co-380v/06-04.js
// Roteiro C.A.F.É. v2 — Curso TVR Pro CO 380V · Tópico 06-04 (GRANDE FINAL DOS 5 CURSOS!)
// RS-485 & Ground Loops, IPM/Retificador Modo Diodo & Megger, Riser 1500 FPM & P-traps, Vácuo 500µ & Copper Plating + Richard Feynman.

const F_RS485 = {
  campo: 'conteudo_html',
  trecho:
    'Terminação: dois resistores de 120Ω (extremidades). Resistência total P↔Q (OFF) = ≈60Ω (paralelo). EMI — Interferência Eletromagnética Separação mínima paralelo: 5-30 cm Cruzamento: exclusivamente a 90° Conduto compartilhado: PROIBIDO',
};
const F_GLOOP = {
  campo: 'infobox_campo',
  trecho:
    'Em E0/E2, a causa mais comum NÃO é cabo rompido — é ground loop pelo aterramento do shield nas duas pontas. Solução: aterrar shield apenas na ODU master, flutuando nas IDUs. Confirme: R(P↔Q) = ≈60Ω',
};
const F_DC_15 = {
  campo: 'conteudo_html',
  trecho:
    'PERIGO LETAL: Capacitores armazenam 450-650V DC com sistema desligado. Desligar disjuntor da alimentação trifásica Aguardar mínimo 15 minutos',
};
const F_DIODO = {
  campo: 'infobox_campo',
  trecho:
    'Antes de substituir IPM ou retificador, teste com multímetro em modo diodo (NÃO Ohms!). Forward = 0,35-0,70V; Reverso = OL. Se 0V → curto → substituir. Se OL em forward → aberto → substituir. Desconectar U/V/W do compressor antes!',
};
const F_IPM_TAB = {
  campo: 'tabelas_html',
  trecho:
    'Diodo mode — forward 0,35-0,70V IPM e retificador Diodo mode — reverse OL IPM e retificador DC bus IPM P→N 0,7-1,2V 2 FWDs em série',
};
const F_MEGGER = {
  campo: 'tabelas_html',
  trecho:
    'Isolação (Megger 500V) > 100 MΩ Cada fase ↔ chassis Isolação mín aceitável ≥ 100 kΩ Abaixo → substituir',
};
const F_RISER = {
  campo: 'conteudo_html',
  trecho:
    'Riser vertical (sucção): velocidade mínima ≥ 1.500 FPM (7,62 m/s) P-trap na base de cada riser vertical de sucção: Obrigatório P-trap intermediário: a cada 10 metros de altura vertical',
};
const F_OIL_124 = {
  campo: 'infobox_campo',
  trecho:
    'P-trap ausente em riser vertical causa oil logging silencioso. Óleo migra para evaporadores, compressor opera sem lubrificação → P4→H6→carbonização→falha mecânica. Oil return automático (124 Hz) não substitui P-traps. Velocidade mín: 1.500 FPM.',
};
const F_VACUO = {
  campo: 'conteudo_html',
  trecho:
    'A causa #1 de falha prematura de compressor VRF é evacuação inadequada. Vácuo mínimo: 500 microns (0,5 mmHg) Holding test: manter 30 min sem subir',
};
const F_QUIM = {
  campo: 'conteudo_html',
  trecho:
    'Pathway B — PVE/FV50S: R410A decompõe > 250°C → HF (ácido fluorídrico) + CO₂. PVE resiste à hidrólise, mas o refrigerante decompõe.',
};
const F_COPPER = {
  campo: 'conteudo_html',
  trecho:
    'Copper Plating — Reação Galvânica Reação: Cu²⁺ + Fe⁰ → Cu⁰ (deposita no aço) + Fe²⁺ (dissolve) Cu²⁺/Cu⁰ = +0,34V (mais nobre, catódico) Fe²⁺/Fe⁰ = −0,44V (menos nobre, anódico) ΔG negativo = reação espontânea, sem corrente externa',
};

export default {
  schema: 1,
  cursoId: 'tvr-pro-co-380v',
  aulaId: '06-04',
  status: 'publicado',
  revisao: {
    tecnica: 'Simon Souza — Padrão C.A.F.É. v2',
    data: '2026-12-05',
  },
  cenario: 'resenha-pos-obra',
  duracaoMin: 13,
  beats: [
    // ── 1. CONFLITO (IN MEDIA RES) ──────────────────────────────────────────
    {
      id: 'cena-1',
      tipo: 'cena',
      texto:
        'Sexta, 17h30 na mesa de despedida do curso. Um compressor scroll aberto no meio da bancada: rolamentos e espirais cobertos por uma película acobreada brilhante. Juninho olha fascinado: "Nossa, que bonito — esse scroll veio banhado a cobre de fábrica?!"',
    },
    {
      id: 'fala-1',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'ironico',
      texto:
        'Banhado a tragédia de obra, meu caro! Isso é **Copper Plating** — a sentença de morte química que nasce quando alguém pula o vácuo mínimo de **500 microns** (**0,5 mmHg**) por 30 minutos!',
      fonte: [F_COPPER, F_VACUO],
    },
    {
      id: 'fala-2',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'assustado',
      texto:
        'Peraí, mas o óleo `FV50S` (PVE) não resiste à hidrólise diferente do POE? Como é que nasceu ácido aí dentro?!',
      fonte: F_QUIM,
    },
    {
      id: 'fala-3',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'didatico',
      texto:
        'O PVE resiste à hidrólise, MAS ar/umidade sobem a temperatura de descarga pela Lei de Dalton — e acima de **250°C** o próprio R410A sofre pirólise e gera ácido fluorídrico (`HF`)! O ácido rói o cobre e deposita ele no aço dos scrolls!',
      fonte: [F_QUIM, F_COPPER],
    },
    {
      id: 'fala-4',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'confiante',
      texto:
        'Chegamos na aula faixa-preta da Academia! Hoje fechamos as 4 colunas do diagnóstico avançado: RS-485 sem ground loop, IPM/retificador no modo diodo, risers com P-trap a **1.500 FPM** e química do vácuo.',
      fonte: [F_GLOOP, F_DIODO, F_RISER, F_VACUO],
    },
    {
      id: 'fala-5',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'curioso',
      texto:
        'Começando pelo RS-485: semana passada eu aterrei a malha do cabo blindado na condensadora E em todas as evaporadoras pra ficar "super seguro" — e o erro `E2` piorou! Por quê?',
      fonte: F_GLOOP,
    },

    // ── 2. APOSTA ───────────────────────────────────────────────────────────
    {
      id: 'aposta-1',
      tipo: 'escolha',
      pergunta:
        'No barramento RS-485 (`P-Q-E`), qual combinação de aterramento da malha (shield) e medição com o sistema OFF (`P↔Q`) comprova uma rede livre de **ground loop** e com terminação dupla sadia?',
      fonte: [F_RS485, F_GLOOP],
      opcoes: [
        {
          id: 'a',
          texto:
            'Shield aterrado APENAS na ODU master (flutuando nas IDUs — Single-Ended) e resistência total P↔Q ≈ 60Ω (dois resistores de 120Ω em paralelo).',
          ideal: true,
          reacao: [
            {
              quem: 'bia',
              emocao: 'animado',
              texto:
                'Faixa preta! Aterrar nas duas pontas cria **ground loop** (corrente parasita destruindo o sinal). Single-ended só na ODU master + dois terminadores de **120Ω** = **60Ω** limpos!',
              fonte: [F_RS485, F_GLOOP],
            },
          ],
        },
        {
          id: 'b',
          texto: 'Shield aterrado em todas as pontas e resistência P↔Q = 0Ω para máxima blindagem.',
          reacao: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto:
                'Receita perfeita pra gerar `E0`/`E2` eterno! Aterrar nas duas pontas gera ground loop, e `0Ω` entre P e Q é curto fechado — o normal com duas pontas de **120Ω** é ≈**60Ω**!',
              fonte: [F_RS485, F_GLOOP],
            },
          ],
        },
        {
          id: 'c',
          texto: 'Passar o cabo P-Q-E dentro do mesmo eletroduto da força trifásica para economizar tubo.',
          reacao: [
            {
              quem: 'bia',
              emocao: 'ironico',
              texto:
                'Conduto compartilhado é PROIBIDO! Mínimo **5-30 cm** de separação em paralelo e cruzamento somente a 90°!',
              fonte: F_RS485,
            },
          ],
        },
      ],
    },

    // ── 3. IPM, MEGGER & RISERS NO GUARDANAPO ───────────────────────────────
    {
      id: 'fala-6',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'alerta',
      texto:
        'Coluna 2 — Eletrônica de potência: pra testar IPM (8 medições) e Retificador Ponte (12 medições), desligue o trifásico, aguarde **15 minutos** (**450-650V** DC!), desconecte `U/V/W` e use **MODO DIODO** (NUNCA Ohms)!',
      fonte: [F_DC_15, F_DIODO],
    },
    {
      id: 'fala-7',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'didatico',
      texto:
        'No modo diodo: sentido direto (forward) saudável marca **0,35-0,70V** (`P→N` no IPM marca **0,7-1,2V**), reverso marca `OL`. Deu **0V** (bip) = curto; deu `OL` no direto = aberto! E no Megger **500V**, isolação sadia passa de **100 MΩ** (abaixo de **100 kΩ**, troque)!',
      fonte: [F_DIODO, F_IPM_TAB, F_MEGGER],
    },
    {
      id: 'fala-8',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'curioso',
      texto:
        'E na Coluna 3 (tubulação vertical), se o sistema tem Oil Return automático acelerando o compressor a 124 Hz, ainda preciso mesmo fazer P-trap (sifão) no riser de sucção?',
      fonte: F_OIL_124,
    },
    {
      id: 'fala-9',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'serio',
      texto:
        'PRECISA! O Oil Return automático (124 Hz) ajuda, mas NÃO substitui P-trap na base nem sifão intermediário a cada 10 metros! Sem P-trap e velocidade mínima de **1.500 FPM**, o óleo escorre de volta e gera **oil logging** silencioso até `P4→H6`!',
      fonte: [F_RISER, F_OIL_124],
    },

    // ── 4. INSPEÇÃO VISUAL & CÁLCULO PRÁTICO ────────────────────────────────
    {
      id: 'insp-1',
      tipo: 'inspecao',
      titulo: 'Inspeção das 4 Colunas — RS-485, Tubulação, IPM e Química',
      imagem: '/images/academia/trane-tvrpro-co/parte-06/topico06-04/infografico.jpg',
      enunciado:
        'Olha o pôster completo das 4 colunas do diagnóstico avançado. Você testa um IPM (com `U/V/W` desconectado e barramento descarregado) em modo diodo e encontra **0V** (bip contínuo) entre `P` e `U`, além de Megger **500V** marcando **100 MΩ** no compressor. Qual o diagnóstico?',
      fonte: [F_DIODO, F_MEGGER, F_DC_15],
      pontos: [
        {
          id: 'p1',
          rotulo: 'IPM em curto no braço U (0V em vez de 0,35-0,70V) com compressor isolado (> 100 MΩ): substituir módulo inversor',
          correta: true,
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto:
                'Cirurgia perfeita! **0V** no modo diodo condena o IPM em curto (sadio é **0,35-0,70V** direto / `OL` reverso), enquanto o Megger > **100 MΩ** prova que o compressor está isolado!',
              fonte: [F_DIODO, F_MEGGER],
            },
          ],
        },
        {
          id: 'p2',
          rotulo: 'Compressor queimado à massa e IPM saudável — trocar apenas o compressor',
          correta: false,
          feedback: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto:
                'Inverteu o laudo! Megger > **100 MΩ** indica isolação ótima no compressor; quem está em curto (**0V** no modo diodo) é o IPM!',
              fonte: [F_DIODO, F_MEGGER],
            },
          ],
        },
        {
          id: 'p3',
          rotulo: 'Testar novamente na escala de Ohms com o sistema ligado em 450-650V DC para confirmar',
          correta: false,
          feedback: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto:
                'NUNCA teste semicondutor em Ohms nem com **450-650V** DC energizado! Desligue, aguarde 15 minutos, confirme `V(P,N)` zerado e use modo diodo!',
              fonte: [F_DC_15, F_DIODO],
            },
          ],
        },
      ],
    },
    {
      id: 'calc-1',
      tipo: 'calculadora',
      titulo: 'Conta de Química — A Micropilha Galvânica do Copper Plating',
      formula: 'ΔE° = E°(Cu²⁺/Cu⁰) − E°(Fe²⁺/Fe⁰)',
      enunciado:
        'Na reação galvânica espontânea do Copper Plating dentro do scroll, o cobre tem potencial catódico de **+0,34V** e o ferro do aço tem potencial anódico de **−0,44V**. Qual a força eletromotriz (diferença de potencial em volts) dessa pilha destrutiva (`0,34 − (−0,44)`)?',
      unidade: 'V',
      respostaCorreta: 0.78,
      tolerancia: 0.02,
      leituras: [
        { rotulo: 'Potencial Cu²⁺/Cu⁰ (cátodo)', valor: '+0,34 V' },
        { rotulo: 'Potencial Fe²⁺/Fe⁰ (ânodo)', valor: '−0,44 V' },
        { rotulo: 'Consequência no scroll', valor: 'Cu deposita no aço (ΔG < 0)' },
      ],
      opcoesRapidas: [0.1, 0.34, 0.78, 1.2],
      fonte: F_COPPER,
      explicacaoSucesso: [
        {
          quem: 'bia',
          emocao: 'animado',
          texto:
            'Química de pós-graduação no balcão! `0,34 − (−0,44)` = 0,78 volts de pilha espontânea trabalhando sem fio nenhum dentro do compressor — tudo porque alguém pulou o vácuo de **500 microns**!',
          fonte: [F_COPPER, F_VACUO],
        },
      ],
      explicacaoErro: [
        {
          quem: 'simon',
          emocao: 'bem-humorado',
          texto:
            'Cuidado com o sinal negativo do ferro! `(+0,34) − (−0,44)` vira soma: `0,34 + 0,44` = 0,78 volts espontâneos depositando cobre nos mancais!',
          fonte: F_COPPER,
        },
      ],
    },

    // ── 5. CAUSO DE OBRA & MITOS ────────────────────────────────────────────
    {
      id: 'causo-1',
      tipo: 'causo',
      titulo: 'O Prédio Novo que Trocou Três Placas Antes de Soltar Um Fio de Malha',
      fonte: [F_GLOOP, F_RS485],
      falas: [
        {
          quem: 'simon',
          emocao: 'bem-humorado',
          texto:
            'Num prédio corporativo novo, o erro `E2` derrubava andares aleatórios toda tarde. A instaladora já tinha trocado três placas principais e jurou que o lote da fábrica estava amaldiçoado.',
        },
        {
          quem: 'juninho',
          emocao: 'rindo',
          texto:
            'Deixa eu adivinhar: aterraram o shield do cabo blindado na condensadora E em todas as 24 evaporadoras!',
        },
        {
          quem: 'simon',
          emocao: 'animado',
          texto:
            'Bingo! Criaram uma antena gigante de **ground loop** entre terras de andares diferentes. Soltamos o shield em todas as IDUs (deixando aterrado só na ODU master), confirmamos ≈**60Ω** entre P e Q — nunca mais deu um único `E2`!',
          fonte: [F_GLOOP, F_RS485],
        },
        {
          quem: 'marta',
          emocao: 'animado',
          texto:
            'Três placas caras trocadas à toa por um fiozinho sobrando na ponta errada! Isso merece café por conta da casa pra comemorar o fim do curso!',
        },
      ],
    },
    {
      id: 'mito-1',
      tipo: 'mitoVerdade',
      afirmacao:
        'Como o óleo FV50S (PVE) resiste à hidrólise, o vácuo abaixo de 500 microns deixa de ser obrigatório no TVR Pro CO.',
      verdade: false,
      fonte: [F_VACUO, F_QUIM, F_COPPER],
      explicacao: [
        {
          quem: 'bia',
          emocao: 'alerta',
          texto:
            'Mito fatal! Sem vácuo mínimo de **500 microns** (**0,5 mmHg**) estável por 30 min, ar e umidade elevam a descarga acima de **250°C**, decompõem o R410A em `HF` e geram Copper Plating!',
          fonte: [F_VACUO, F_QUIM, F_COPPER],
        },
      ],
    },
    {
      id: 'mito-2',
      tipo: 'mitoVerdade',
      afirmacao:
        'O modo automático de Oil Return (124 Hz) elimina a necessidade de instalar P-traps na base e a cada 10 metros nos risers verticais de sucção.',
      verdade: false,
      fonte: [F_RISER, F_OIL_124],
      explicacao: [
        {
          quem: 'simon',
          emocao: 'serio',
          texto:
            'Mito clássico de obra apressada! O surge de 124 Hz NÃO substitui P-traps — sem sifão na base e a cada 10m (e ≥ **1.500 FPM**), o oil logging destrói o compressor em meses!',
          fonte: [F_RISER, F_OIL_124],
        },
      ],
    },

    // ── 6. FILOSOFIA DE BALCÃO (RICHARD FEYNMAN) ────────────────────────────
    {
      id: 'filo-1',
      tipo: 'filosofia',
      titulo: 'Richard Feynman no Encerramento: A Natureza Não Pode Ser Enganada',
      principio:
        'Para uma engenharia de sucesso, a realidade tem de prevalecer sobre o discurso — quem entende os primeiros princípios da física e da química resolve qualquer máquina no mundo.',
      falas: [
        {
          quem: 'marta',
          emocao: 'filosofico',
          texto:
            'Você pode colocar a placa mais bonita na vitrine, mas quem julga o café é a água quente passando pelo pó na pressão certa. A realidade sempre tem a última palavra.',
        },
        {
          quem: 'simon',
          emocao: 'filosofico',
          texto:
            'Richard Feynman fechou o relatório da Challenger com a frase que todo técnico deveria tatuar na maleta: "A natureza não pode ser enganada." Ground loop, modo diodo (**0,35-0,70V**), **1.500 FPM** e **500 microns** não ligam pra pressa de entrega — e agora vocês dominam os quatro!',
          fonte: [F_DIODO, F_RISER, F_VACUO],
        },
      ],
    },

    // ── 7. QUIZ FINAL ───────────────────────────────────────────────────────
    {
      id: 'desafio-1',
      tipo: 'quiz',
      enunciado:
        'Desafio Faixa-Preta — qual resposta acerta os 4 pilares do diagnóstico avançado VRF?',
      fonte: [F_GLOOP, F_DIODO, F_MEGGER, F_RISER, F_VACUO],
      opcoes: [
        {
          id: 'a',
          texto:
            'RS-485: shield só na ODU (R ≈ 60Ω) | IPM: modo diodo 0,35–0,70V / OL e Megger > 100 MΩ | Riser: ≥ 1.500 FPM + P-trap base e cada 10m | Vácuo: 500 microns estável 30 min.',
          correta: true,
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto:
                'FORMADO FAIXA-PRETA! **60Ω** + single-ended, diodo **0,35-0,70V** + Megger > **100 MΩ**, riser ≥ **1.500 FPM** + P-traps e vácuo **500 microns** (30 min)! Você fechou o TVR Pro CO com maestria!',
              fonte: [F_GLOOP, F_DIODO, F_MEGGER, F_RISER, F_VACUO],
            },
          ],
        },
        {
          id: 'b',
          texto:
            'RS-485: shield aterrado nas duas pontas | IPM: testar em Ohms com energia ligada | Riser: sem P-trap | Vácuo: basta 5 minutos de bomba.',
          feedback: [
            {
              quem: 'bia',
              emocao: 'rindo',
              texto:
                'Essa opção é o manual completo de como destruir um VRF em uma semana! Revisa single-ended (≈**60Ω**), modo diodo (**0,35-0,70V**), **1.500 FPM** + P-traps e **500 microns** por 30 min!',
              fonte: [F_GLOOP, F_DIODO, F_RISER, F_VACUO],
            },
          ],
        },
        {
          id: 'c',
          texto:
            'RS-485: 120Ω total | IPM: 0V em modo diodo é saudável | Riser: só precisa de 124 Hz no Oil Return | Vácuo: PVE dispensa vacuômetro.',
          feedback: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto:
                'Dois terminadores de **120Ω** em paralelo dão ≈**60Ω**, **0V** no diodo é curto, 124 Hz não substitui P-trap e sem **500 microns** o R410A decompõe > **250°C**!',
              fonte: [F_RS485, F_DIODO, F_OIL_124, F_VACUO, F_QUIM],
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
        'Quer a ficha completa de referência rápida (RS-485, 12 medições do retificador, 8 do IPM, Megger, risers e química do R410A)? Abre **Tabelas**.',
      alvo: { aba: 'tabelas' },
    },
    {
      id: 'saideira',
      tipo: 'saideira',
      pontos: [
        '**RS-485 & EMI:** daisy-chain, dois resistores **120Ω** (total ≈**60Ω**), separação **5-30 cm** da força e shield single-ended só na ODU master (zero ground loop).',
        '**IPM & Isolação:** aguarde 15 min (**450-650V** DC), solte `U/V/W`, modo diodo (**0,35-0,70V** forward / `OL` reverso) e Megger **500V** > **100 MΩ** (mín. ≥ **100 kΩ**).',
        '**Tubulação & Química:** riser ≥ **1.500 FPM** + P-trap base e cada 10m; vácuo **500 microns** (**0,5 mmHg**) por 30 min evita pirólise > **250°C** (`HF`) e Copper Plating (`+0,34V` / `−0,44V`).',
      ],
      proxima:
        'Parabéns pela jornada completa no Trane TVR Pro CO! Hora de encarar o Desafio de Módulo e carimbar seu domínio de campo!',
      fonte: [F_RS485, F_GLOOP, F_DC_15, F_DIODO, F_MEGGER, F_RISER, F_VACUO, F_QUIM, F_COPPER],
    },
  ],
};
