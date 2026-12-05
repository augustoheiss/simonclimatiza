// src/data/conversas/tvr-pro-co-380v/06-01.js
// Roteiro Piloto v2.0 (Método C.A.F.É.) — Curso TVR Pro CO 380V · Tópico 06-01
// Sócrates no Barramento RS-485, Caixa "Polvo" em Estrela, Histerese Real do Erro E5 e Humor 380V.

const F_PREF = {
  campo: 'conteudo_html',
  trecho: 'Em unidades single compressor (8-16HP), o prefixo será sempre 1.',
};
const F_E5 = {
  campo: 'conteudo_html',
  trecho: '165V trigger, > 180V recover)',
};
const F_P1 = {
  campo: 'conteudo_html',
  trecho: 'P1: Alta pressão descarga (> 4.4 MPa)',
};
const F_P2 = {
  campo: 'conteudo_html',
  trecho: '0.05 MPa)',
};
const F_P4 = {
  campo: 'conteudo_html',
  trecho: 'P4: Temperatura de descarga (> 120°C)',
};
const F_PQ_120 = {
  campo: 'conteudo_html',
  trecho: 'Referência de medição: P→Q = 120Ω | P→E = ∞ | Q→E = ∞',
};
const F_INT_220 = {
  campo: 'conteudo_html',
  trecho: 'Interferência de fios de alta tensão (220V+)? → Separar fios',
};
const F_CABO = {
  campo: 'infobox_campo',
  trecho: 'Usar cabo 3 vias blindado (three-core shielded cable), conectar em daisy chain, e separar dos cabos de força (220V/380V).',
};

export default {
  schema: 1,
  cursoId: 'tvr-pro-co-380v',
  aulaId: '06-01',
  status: 'publicado',
  revisao: {
    tecnica: 'Simon Souza — Revisão Técnica Piloto v2.0',
    data: '2026-12-04',
  },
  cenario: 'casa-de-maquinas',
  duracaoMin: 11,
  beats: [
    // ── 1. CONFLITO (IN MEDIA RES) ──────────────────────────────────────────
    {
      id: 'cena-1',
      tipo: 'cena',
      texto: 'Quinta, 8h00 na cobertura. O display de 7 segmentos do VRF comercial pisca `2H0` igual árvore de Natal nervosa. Juninho já sacou o telefone pra cotar placa nova.',
    },
    {
      id: 'fala-1',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'assustado',
      texto: 'Simon, o manual só fala de `xH0` e aqui tá piscando `2H0`! Já peço uma placa principal nova pro fornecedor?',
    },
    {
      id: 'fala-2',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'ironico',
      texto: 'Guarda o celular, gatilho rápido! Esse `x` não é mistério de outro planeta: `1` é Compressor A e `2` é Compressor B. Em single compressor (**8-16HP**), o prefixo é sempre `1`.',
      fonte: F_PREF,
    },
    {
      id: 'fala-3',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'bem-humorado',
      texto: 'Antes de sair comprando placa igual figurinha repetida, lê o sobrenome do erro: Série `E` é sistema/sensores/comunicação; `H` é módulos/inversor; `P`/`L` é pressão, temperatura e DC Bus!',
    },

    // ── 2. APOSTA ───────────────────────────────────────────────────────────
    {
      id: 'aposta-1',
      tipo: 'escolha',
      pergunta: 'Agora o display crava erro `E2` (comunicação ODU ↔ IDUs em P, Q, E). Com tudo desligado, qual leitura no multímetro prova que o barramento físico tá sadio?',
      fonte: [F_PQ_120, F_INT_220],
      opcoes: [
        {
          id: 'a',
          texto: 'P→Q = 120Ω (resistor de terminação) | P→E = ∞ | Q→E = ∞.',
          ideal: true,
          reacao: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Cirúrgico! P→Q batendo **120Ω** no terminador e infinito (∞) de P e Q para a malha E — rede respirando limpo!',
              fonte: F_PQ_120,
            },
          ],
        },
        {
          id: 'b',
          texto: 'P→Q = 0Ω (curto fechado) e P→E = 0Ω.',
          reacao: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Curto entre P e Q ou pro terra E cala o prédio inteiro! O normal é P→Q = **120Ω** | P→E = ∞ | Q→E = ∞.',
              fonte: F_PQ_120,
            },
          ],
        },
        {
          id: 'c',
          texto: 'Injetar 220V AC em P e Q pra "acordar" a comunicação.',
          reacao: [
            {
              quem: 'simon',
              emocao: 'ironico',
              texto: 'Aí sim você acorda o departamento financeiro! Jogar **220V** na rede RS-485 torra os transceivers de todas as placas de uma vez só.',
              fonte: F_INT_220,
            },
          ],
        },
      ],
    },

    // ── 3. FÍSICA & ELETRÔNICA NO GUARDANAPO ────────────────────────────────
    {
      id: 'fala-4',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'didatico',
      texto: 'Quatro códigos de comunicação pra nunca mais confundir: `E0` (entre ODUs em `H1/H2/E`), `E1` (display ↔ Main PCB), `E2` (ODU ↔ IDUs em `P/Q/E`) e `xH0` (Main PCB ↔ DSP do inverter).',
    },
    {
      id: 'fala-5',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'curioso',
      texto: 'E por que o `E2` sempre aparece na obra onde o instalador jurou que "economizou uma grana no cabo de comando"?',
    },
    {
      id: 'fala-6',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'bem-humorado',
      texto: 'Porque RS-485 não aceita gambiarra de fio paralelo! São 3 mandamentos: cabo 3 vias blindado, topologia **daisy chain** (entra e sai, nunca estrela) e longe de força **220V**/**380V**!',
      fonte: F_CABO,
    },
    {
      id: 'fala-7',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'serio',
      texto: 'Passou de 1200m ou correu colado em cabo de **220V**+? O campo eletromagnético vira chiado de rádio na linha e derruba os pacotes — `E2` na tela!',
      fonte: F_INT_220,
    },
    {
      id: 'fala-7b',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'pensativo',
      texto: 'Beleza, `E2` já entendi o perigo. E quando pisca `xH0` dentro da própria condensadora, onde eu boto o olho antes de suar frio?',
    },
    {
      id: 'fala-8',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'confiante',
      texto: 'Já no `xH0` (como o nosso `2H0`), olha primeiro dentro da caixa: chave de endereço `S7` do inverter (0 = A, 1 = B), chicote entre `CN26` e `CN8/CN9`, e os LEDs `LED1`/`LED2`.',
    },
    {
      id: 'calc-e5-histerese',
      tipo: 'calculadora',
      titulo: 'Conta de Bancada — Janela de Histerese da Proteção E5',
      formula: 'Histerese = V_recover − V_trigger',
      enunciado: 'A proteção de tensão anormal `E5` dispara quando a alimentação cai abaixo de **165V** e só libera o retorno acima de **180V**. Qual é a folga de histerese (em volts) que impede a máquina de ficar ligando e desligando sem parar?',
      unidade: 'V',
      respostaCorreta: 15,
      tolerancia: 0.2,
      leituras: [
        { rotulo: 'Gatilho E5 (Trigger)', valor: '< 165 V' },
        { rotulo: 'Retorno E5 (Recover)', valor: '> 180 V' },
        { rotulo: 'Alarme no Display', valor: 'E5' },
      ],
      opcoesRapidas: [5, 15, 25, 165],
      fonte: F_E5,
      explicacaoSucesso: [
        {
          quem: 'bia',
          emocao: 'animado',
          texto: 'Na mosca! Entre **165V** e **180V** existem 15 volts de banda morta (histerese) pra proteger o compressor de ficar repicando quando a rede oscila.',
          fonte: F_E5,
        },
      ],
      explicacaoErro: [
        {
          quem: 'simon',
          emocao: 'bem-humorado',
          texto: 'Conta simples de padaria: recupera acima de **180V** e dispara abaixo de **165V**. A diferença entre os dois é 15 volts!',
          fonte: F_E5,
        },
      ],
    },

    // ── 4. CAUSO DE OBRA & MITOS ────────────────────────────────────────────
    {
      id: 'causo-1',
      tipo: 'causo',
      titulo: 'A Caixa de Passagem “Polvo” que Só Dava Erro Quando o Elevador Subia',
      fonte: [F_CABO, F_PQ_120],
      falas: [
        {
          quem: 'simon',
          emocao: 'bem-humorado',
          texto: 'Um prédio jurava que o VRF tinha alergia a elevador: toda tarde, na hora do rush, o display travava em `E2`. O instalador batia no peito dizendo que tinha passado cabo blindado.',
        },
        {
          quem: 'juninho',
          emocao: 'rindo',
          texto: 'Alergia a elevador é nova pra mim! O que vocês acharam no forro?',
        },
        {
          quem: 'simon',
          emocao: 'ironico',
          texto: 'Um “polvo” de fita isolante: 8 cabos das evaporadoras emendados em estrela numa caixa só — abraçados na eletrocalha de **380V** do elevador!',
          fonte: F_CABO,
        },
        {
          quem: 'bia',
          emocao: 'animado',
          texto: 'Refizemos em daisy chain (entra e sai), separamos da força **220V**/**380V**, cravamos **120Ω** no terminador e a “alergia a elevador” foi curada pra sempre!',
          fonte: [F_CABO, F_PQ_120],
        },
      ],
    },
    {
      id: 'mito-1',
      tipo: 'mitoVerdade',
      afirmacao: 'Em unidades single compressor (8-16HP), os códigos com prefixo "x" (como xH0 ou xF1) sempre exibem o dígito 1 no display.',
      verdade: true,
      fonte: F_PREF,
      explicacao: [
        {
          quem: 'simon',
          emocao: 'aprovando',
          texto: 'Verdade! Em single compressor (**8-16HP**), só existe o sistema 1 — então o prefixo nunca vira 2.',
          fonte: F_PREF,
        },
      ],
    },
    {
      id: 'mito-2',
      tipo: 'mitoVerdade',
      afirmacao: 'Pra economizar metragem de cabo no forro, pode ligar a rede P-Q-E em estrela dividindo a eletrocalha com os cabos de 380V.',
      verdade: false,
      fonte: F_CABO,
      explicacao: [
        {
          quem: 'bia',
          emocao: 'ironico',
          texto: 'Mito de quem gosta de morar no telhado do cliente! Só vale cabo 3 vias blindado, daisy chain rigoroso e distância da força (**220V**/**380V**).',
          fonte: F_CABO,
        },
      ],
    },

    // ── 5. FILOSOFIA DE BALCÃO (SÓCRATES NO RS-485) ─────────────────────────
    {
      id: 'filo-1',
      tipo: 'filosofia',
      titulo: 'Sócrates no Barramento RS-485: Pergunte Antes de Condenar a Placa',
      principio: 'Código de erro não é sentença de morte da eletrônica — é o único idioma que a máquina tem para pedir ajuda antes de quebrar.',
      falas: [
        {
          quem: 'marta',
          emocao: 'filosofico',
          texto: 'Se dois garçons gritam pedidos por cima um do outro no balcão, a cozinha erra o prato e ninguém come. Conversa boa precisa de fila e silêncio em volta.',
        },
        {
          quem: 'simon',
          emocao: 'filosofico',
          texto: 'E na casa de máquinas vale o método de Sócrates, Dona Marta: antes de condenar placa cara, a gente faz as perguntas certas com o multímetro — cabo blindado, daisy chain, longe de **380V** e **120Ω** cravados.',
          fonte: [F_CABO, F_PQ_120],
        },
      ],
    },

    // ── 6. DESAFIOS PRÁTICOS & INSPEÇÃO ─────────────────────────────────────
    {
      id: 'desafio-1',
      tipo: 'quiz',
      enunciado: 'Acerte o quarteto de proteções do TVR Pro CO (`E5`, `P1`, `P2` e `P4`) com seus gatilhos exatos:',
      fonte: [F_E5, F_P1, F_P2, F_P4],
      opcoes: [
        {
          id: 'a',
          texto: 'E5: tensão < 165V (> 180V recupera) | P1: Pc > 4.4 MPa | P2: Pe < 0.05 MPa | P4: descarga > 120°C.',
          correta: true,
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Gabaritou os 4 grandes! `E5` (< **165V** / > **180V**), `P1` (> **4.4 MPa**), `P2` (< **0.05 MPa**) e `P4` (> **120°C**).',
              fonte: [F_E5, F_P1, F_P2, F_P4],
            },
          ],
        },
        {
          id: 'b',
          texto: 'E5: alta pressão | P1: baixa pressão | P2: descarga > 120°C | P4: tensão < 165V.',
          feedback: [
            {
              quem: 'bia',
              emocao: 'bem-humorado',
              texto: 'Embaralhou o baralho! `E5` é tensão (< **165V**), `P1` alta pressão (> **4.4 MPa**), `P2` baixa (< **0.05 MPa**) e `P4` descarga (> **120°C**).',
              fonte: [F_E5, F_P1, F_P2, F_P4],
            },
          ],
        },
        {
          id: 'c',
          texto: 'Todos os quatro indicam erro no cabo de comunicação P-Q-E.',
          feedback: [
            {
              quem: 'simon',
              emocao: 'serio',
              texto: 'Comunicação P-Q-E é `E2`. Esses quatro cuidam de tensão (< **165V**), alta pressão (> **4.4 MPa**), baixa (< **0.05 MPa**) e descarga (> **120°C**).',
              fonte: [F_E5, F_P1, F_P2, F_P4],
            },
          ],
        },
      ],
    },
    {
      id: 'insp-1',
      tipo: 'inspecao',
      titulo: 'Inspeção de Campo — Caça ao Vilão do Erro E2',
      enunciado: 'Você abriu o forro para rastrear um `E2` intermitente. Qual cenário denuncia imediatamente a causa raiz?',
      fonte: [F_CABO, F_PQ_120],
      pontos: [
        {
          id: 'p1',
          rotulo: 'Cabo sem blindagem amarrado junto à força 220V/380V e derivado em estrela',
          correta: true,
          feedback: [
            {
              quem: 'bia',
              emocao: 'animado',
              texto: 'Pegou no flagra! Exigência do manual: cabo 3 vias blindado em daisy chain e separado dos cabos de força (**220V**/**380V**).',
              fonte: F_CABO,
            },
          ],
        },
        {
          id: 'p2',
          rotulo: 'Resistor terminador medindo P→Q = 120Ω e P→E = ∞ com tudo desligado',
          correta: false,
          feedback: [
            {
              quem: 'simon',
              emocao: 'aprovando',
              texto: 'P→Q = **120Ω** e P→E = ∞ é a assinatura de um barramento sadio.',
              fonte: F_PQ_120,
            },
          ],
        },
        {
          id: 'p3',
          rotulo: 'Cabo 3 vias blindado correndo em daisy chain separado da eletrocalha de força',
          correta: false,
          feedback: [
            {
              quem: 'bia',
              emocao: 'aprovando',
              texto: 'Isso aí merece foto pro portfólio — instalação padrão ouro!',
              fonte: F_CABO,
            },
          ],
        },
      ],
    },

    // ── 7. SAIDEIRA ─────────────────────────────────────────────────────────
    {
      id: 'ref-1',
      tipo: 'referencia',
      texto: 'Quer a Tabela Mestra com os 37 códigos das séries E, H, P e L pronta pra consulta no telhado? Abre a **Bancada de Campo**.',
      alvo: { aba: 'tabelas' },
    },
    {
      id: 'saideira',
      tipo: 'saideira',
      pontos: [
        '**Prefixo "x":** `1` = Compressor A, `2` = Compressor B (em unidades **8-16HP**, o prefixo é sempre `1`).',
        '**Quarteto de Comunicação:** `E0` (entre ODUs), `E1` (display ↔ Main PCB), `E2` (ODU ↔ IDUs `P/Q/E`) e `xH0` (Main PCB ↔ DSP inverter).',
        '**Lei do RS-485 & E5:** cabo 3 vias blindado em daisy chain, longe de **220V**/**380V**, P→Q = **120Ω** (P→E = ∞), e `E5` dispara < **165V** / recupera > **180V**.',
      ],
      proxima: 'No Tópico 06-02 vamos destrinchar sensores, bobinas de compressor, EXVA e barramento DC!',
      fonte: [F_PREF, F_CABO, F_PQ_120, F_E5],
    },
  ],
};
