// src/data/conversas/tvr-pro-co-380v/05-01.js
// Roteiro C.A.F.É. v2 — Curso TVR Pro CO 380V · Tópico 05-01
// Main PCB: Caixa 2 Camadas, Portas CN, Capacitores 485-645V DC, SW3-SW6, Menus n26/n27/n31, System Check e Galileu Galilei.

const F_CAIXA = {
  campo: 'conteudo_html',
  trecho:
    'Chassi 8-16HP Top layer: Main PCB + Filter board + Power supply terminals + 2× Inductor Bottom layer: 1× Inverter module + Reactor + 1× Fan module Chassi 18-30HP Top layer: Main PCB + Filter board + Power supply terminals + 2× Inductor Bottom layer: 2× Inverter module + 2× Reactor + 2× Fan module',
};
const F_PORTAS_SENS = {
  campo: 'conteudo_html',
  trecho:
    'Portas de Sensores (0-5V DC) CN19: Low pressure switch (pressostato de baixa) — 0V ou 5V DC CN4: Sensor temperatura topo compressor A — 0-5V DC CN5: Sensor temperatura tubo descarga / compressor B top — 0-5V DC CN3: Sensor temperatura módulo inverter A — 0-5V DC CN13: Sensor temperatura módulo inverter B — 0-5V DC CN17: Sensor de alta pressão — 0-5V DC CN1: Sensor temp. ambiente (T4) + temp. trocador de calor — 0-5V DC',
};
const F_PORTAS_COM = {
  campo: 'conteudo_html',
  trecho:
    'Portas de Comunicação (2.5-2.7V DC) CN22-CN23: Comunicação com outras unidades externas (master-slave) CN26: Comunicação com placa de drive do compressor CN27: Comunicação com placa de drive do fan CN9: Comunicação USB Portas de Drive/Controle CN70: Drive da EXVA — 0V ou 12V DC CN82: Controle do relé para placa de filtro AC — 0V ou 12V DC CN41/CN43/CN46: Drive das válvulas solenoides (SV2, SV4, SV7) — 0V ou 220V AC',
};
const F_CN30 = {
  campo: 'infobox_campo',
  trecho:
    'NUNCA desconectar CN30 com o sistema energizado. Desligar o disjuntor e aguardar 5 minutos (descarga dos capacitores do módulo inverter) antes de manipular. A tensão nos capacitores pode atingir 485-645V DC mesmo após desligar o disjuntor.',
};
const F_BOTOES = {
  campo: 'conteudo_html',
  trecho:
    'SW3 (UP): Navegação anterior/próximo no menu SW4 (DOWN): Navegação no menu. Fora do menu: System Check (exibir parâmetros) SW5 (MENU): Pressão longa 5 segundos para entrar no menu. Pressão curta para sair SW6 (OK): Confirmar seleção',
};
const F_N27 = {
  campo: 'infobox_campo',
  trecho:
    'O modo n27 é usado EXCLUSIVAMENTE durante manutenção para vácuo ou pressurização. Abre todas as solenoides e EXVs ao máximo. Display mostra "R006". NÃO ativar durante operação normal — inundará os compressores com líquido. Auto-exit: 8 horas.',
};
const F_N26 = {
  campo: 'infobox_campo',
  trecho:
    'O modo n26 permite que um compressor funcione quando o outro falhou. Opera por no máximo 4 dias e depois para automaticamente. É solução de emergência temporária. Disponível apenas em modelos 18-30HP. Programar reparo dentro de 4 dias.',
};
const F_MENUS = {
  campo: 'conteudo_html',
  trecho:
    'n14 — Debug mode: Apenas Master. Todas as IDU em modo cooling n16 — Maintenance mode: Apenas Master. Não verifica nº de IDUs. Auto-exit: 60 min n26 — Backup run: Apenas dual compressor (18-30HP). Se 1 falhar, outro opera até 4 dias n27 — Vacuum mode: Manutenção. Display "R006". Todas as solenoides abrem, EXVs ao máximo. Auto-exit: 8 horas n31 — History error codes: 10 erros mais recentes',
};
const F_SYSCHECK = {
  campo: 'conteudo_html',
  trecho:
    'DSP1=13: Temperatura ambiente T4 (°C) DSP1=14/15: Temp. descarga compressor A/B (°C) DSP1=16/17: Temp. heatsink inverter A/B (°C) DSP1=21: Posição EXVA (steps = valor × 4) DSP1=22: Pressão de descarga Pc (MPa = display × 0.1) DSP1=37: Quantidade de refrigerante (0=normal a 5=critically insufficient)',
};
const F_SYSCHECK_INFO = {
  campo: 'infobox_campo',
  trecho:
    'Pressionar SW4 fora do menu exibe 40+ parâmetros. Mais úteis: DSP1=13 (T4 temp. ambiente), DSP1=14/15 (temp. descarga A/B), DSP1=21 (EXVA position), DSP1=22 (Pc pressão), DSP1=37 (refrigerante), DSP1=40 (último erro). Operar no mínimo 1 hora antes de usar para leituras estáveis.',
};

export default {
  schema: 1,
  cursoId: 'tvr-pro-co-380v',
  aulaId: '05-01',
  status: 'publicado',
  revisao: {
    tecnica: 'Simon Souza — Padrão C.A.F.É. v2',
    data: '2026-12-05',
  },
  cenario: 'casa-de-maquinas',
  duracaoMin: 12,
  beats: [
    // ── 1. CONFLITO (IN MEDIA RES) ──────────────────────────────────────────
    {
      id: 'cena-1',
      tipo: 'cena',
      texto:
        'Terça, 14h00 numa condensadora de **18-30HP**. Juninho desligou o disjuntor há dez segundos e já meteu o dedo no conector `CN30` da placa principal pra puxar fora — enquanto pergunta qual menu força o vácuo.',
      fonte: F_CAIXA,
    },
    {
      id: 'fala-1',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'alerta',
      texto:
        'Para tudo e solta o `CN30`! Disjuntor desligado há dez segundos NÃO zera a caixa: os capacitores do inverter ainda seguram de **485-645V** DC! Espera no mínimo 5 minutos e mede antes de encostar!',
      fonte: F_CN30,
    },
    {
      id: 'fala-2',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'assustado',
      texto:
        'Caramba, **485-645V** DC com o disjuntor no chão?! Essa quase foi por um triz! E por que a caixa tem dois andares de placa?',
      fonte: F_CN30,
    },
    {
      id: 'fala-3',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'didatico',
      texto:
        'Arquitetura limpa em duas camadas: no andar de cima (Top layer) fica o cérebro — Main PCB, placa de filtro e bornes; no de baixo (Bottom layer) fica a força — 1 inverter/reator/fan no **8-16HP**, ou 2 de cada no **18-30HP**!',
      fonte: F_CAIXA,
    },
    {
      id: 'fala-4',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'confiante',
      texto:
        'E antes de sacar ferramenta ou plugar manifold, a Main PCB tem um raio-X embutido nos 4 botões (`SW3` UP, `SW4` DOWN, `SW5` MENU 5s e `SW6` OK): o **System Check** lê mais de 40 parâmetros ao vivo!',
      fonte: [F_BOTOES, F_SYSCHECK_INFO],
    },
    {
      id: 'fala-5',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'curioso',
      texto:
        'Peraí: além do System Check, eu vi um tal de modo `n27` (Vacuum mode) no menu. Dá pra ligar ele com o sistema cheio de gás só pra ver as solenoides clicando?',
      fonte: F_N27,
    },

    // ── 2. APOSTA ───────────────────────────────────────────────────────────
    {
      id: 'aposta-1',
      tipo: 'escolha',
      pergunta:
        'O que acontece se você ativar o menu `n27` (`Vacuum mode`, display `R006`) durante a operação normal com refrigerante no circuito?',
      fonte: F_N27,
      opcoes: [
        {
          id: 'a',
          texto:
            'Ele abre TODAS as solenoides e EXVs no máximo — em operação normal, inunda os compressores com líquido! Uso exclusivo em manutenção de vácuo/pressurização.',
          ideal: true,
          reacao: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto:
                'Salvou o compressor! `n27` (`R006`, auto-exit 8h) existe SÓ pra vácuo ou pressurização — nunca pra "brincar" com a máquina operando carregada!',
              fonte: F_N27,
            },
          ],
        },
        {
          id: 'b',
          texto: 'Ele fecha todas as válvulas e entra em modo econômico por 60 minutos.',
          reacao: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto:
                'Faz exatamente o oposto! `n27` abre solenoides e EXVs no máximo (por até 8 horas) — só serve pra evacuação/pressurização de linha!',
              fonte: F_N27,
            },
          ],
        },
        {
          id: 'c',
          texto: 'Ele ativa o compressor reserva por 4 dias enquanto você busca peça.',
          reacao: [
            {
              quem: 'simon',
              emocao: 'bem-humorado',
              texto:
                'Quem faz operação de emergência com 1 compressor por até 4 dias (nos **18-30HP**) é o `n26` (Backup run)! O `n27` é Vacuum mode!',
              fonte: [F_N26, F_N27],
            },
          ],
        },
      ],
    },

    // ── 3. PORTAS CN & MENUS NO GUARDANAPO ──────────────────────────────────
    {
      id: 'fala-6',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'didatico',
      texto:
        'Decora a escada de tensões nas portas `CN` pra nunca errar a escala do multímetro: sensores (`CN1`/`CN3`/`CN4`/`CN5`/`CN13`/`CN17`/`CN19`) trabalham em **0-5V** DC; comunicação (`CN22`/`23`/`26`/`27`) em **2.5-2.7V** DC.',
      fonte: [F_PORTAS_SENS, F_PORTAS_COM],
    },
    {
      id: 'fala-7',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'confiante',
      texto:
        'Subindo a tensão: `EXVA` (`CN70`) e relé AC (`CN82`) usam **0V** ou **12V** DC; já as bobinas das solenoides `SV2`/`SV4`/`SV7` (`CN41`/`43`/`46`) puxam **220V** AC! Olho vivo com a ponteira!',
      fonte: F_PORTAS_COM,
    },
    {
      id: 'fala-8',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'animado',
      texto:
        'Aquele `n26` (Backup run) é genial: se quebrar um compressor numa clínica sexta à noite, o outro segura o hospitalzinho por até 4 dias enquanto a gente programa a troca!',
      fonte: F_N26,
    },
    {
      id: 'fala-9',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'didatico',
      texto:
        'Só nos dual compressor (**18-30HP**), por até 4 dias! Pra ver os 10 últimos erros use `n31`; fora do menu (após 1h rodando), `SW4` abre o System Check: `DSP1=13` (`T4`), `14/15` (descarga), `21` (`EXVA`), `22` (`Pc`), `37` (carga) e `40` (erro)!',
      fonte: [F_N26, F_MENUS, F_SYSCHECK_INFO],
    },

    // ── 4. INSPEÇÃO VISUAL & CÁLCULO PRÁTICO ────────────────────────────────
    {
      id: 'insp-1',
      tipo: 'inspecao',
      titulo: 'Inspeção da Caixa Elétrica — Camadas e Tensões das Portas CN',
      imagem: '/images/academia/trane-tvrpro-co/parte-05/topico05-01/infografico.jpg',
      enunciado:
        'Olha o guia de layout em duas camadas e testes de tensão das portas. Você precisa conferir se a Main PCB está mandando comando pra bobina da `SV2` (`CN41`) e pro motor de passo da `EXVA` (`CN70`). Quais tensões você espera medir?',
      fonte: [F_PORTAS_COM, F_PORTAS_SENS, F_CN30],
      pontos: [
        {
          id: 'p1',
          rotulo: 'CN41 (solenoides): 0V ou 220V AC | CN70 (EXVA): 0V ou 12V DC',
          correta: true,
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto:
                'Multímetro na escala certa! Solenoides (`CN41`/`43`/`46`) operam em **0V** ou **220V** AC, enquanto o drive da `EXVA` (`CN70`) usa **0V** ou **12V** DC!',
              fonte: F_PORTAS_COM,
            },
          ],
        },
        {
          id: 'p2',
          rotulo: 'Ambas operam em 0-5V DC igual aos sensores de temperatura CN1/CN4',
          correta: false,
          feedback: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto:
                'Cuidado! **0-5V** DC é só pra sensores (`CN1`, `CN4`, `CN17`...). `CN70` é **12V** DC e `CN41`/`43`/`46` carregam **220V** AC!',
              fonte: [F_PORTAS_SENS, F_PORTAS_COM],
            },
          ],
        },
        {
          id: 'p3',
          rotulo: 'Ambas recebem 485-645V DC direto dos capacitores do inverter',
          correta: false,
          feedback: [
            {
              quem: 'simon',
              emocao: 'ironico',
              texto:
                '**485-645V** DC é a tensão letal do barramento nos capacitores e alimentação IPM! `CN70` usa **12V** DC e solenoides usam **220V** AC.',
              fonte: [F_CN30, F_PORTAS_COM],
            },
          ],
        },
      ],
    },
    {
      id: 'calc-1',
      tipo: 'calculadora',
      titulo: 'Conta do System Check — Traduzindo DSP1=21 (EXVA) pra Steps Reais',
      formula: 'EXVA (steps) = Valor no DSP2 × 4',
      enunciado:
        'Com a máquina rodando há mais de 1 hora, você aperta `SW4` (DOWN) e vai até o parâmetro `DSP1 = 21` (posição da `EXVA`). O display `DSP2` mostra o número **120**. Pela regra do manual (`steps = valor × 4`), quantos **steps** reais a `EXVA` está aberta?',
      unidade: 'steps',
      respostaCorreta: 480,
      tolerancia: 1,
      leituras: [
        { rotulo: 'Parâmetro System Check', valor: 'DSP1 = 21 (EXVA)' },
        { rotulo: 'Leitura exibida em DSP2', valor: '120' },
        { rotulo: 'Fator de conversão', valor: 'steps = valor × 4' },
      ],
      opcoesRapidas: [120, 240, 480, 1200],
      fonte: F_SYSCHECK,
      explicacaoSucesso: [
        {
          quem: 'bia',
          emocao: 'animado',
          texto:
            'Tradutor oficial de display! `120 × 4` = 480 steps (olha a assinatura clássica de Oil Return aí!). E no `DSP1 = 22` (`Pc`), o valor multiplicado por `0.1` dá os megapascais direto!',
          fonte: F_SYSCHECK,
        },
      ],
      explicacaoErro: [
        {
          quem: 'simon',
          emocao: 'bem-humorado',
          texto:
            'No `DSP1 = 21`, o valor do display vem dividido por 4 pra caber nos dígitos: multiplica `120 × 4` e chega em 480 steps!',
          fonte: F_SYSCHECK,
        },
      ],
    },

    // ── 5. CAUSO DE OBRA & MITOS ────────────────────────────────────────────
    {
      id: 'causo-1',
      tipo: 'causo',
      titulo: 'O Chiller de Emergência Salvo Pelo Menu n26 na Sexta às 19h',
      fonte: [F_N26, F_MENUS],
      falas: [
        {
          quem: 'simon',
          emocao: 'confiante',
          texto:
            'Sexta-feira às 19h num laboratório médico com condensadora **18-30HP** (dual compressor): o Compressor B travou e o cliente entrou em pânico porque tinha exames sensíveis no fim de semana.',
          fonte: F_N26,
        },
        {
          quem: 'juninho',
          emocao: 'curioso',
          texto:
            'E vocês conseguiram um compressor novo de sexta pra sábado de madrugada?!',
        },
        {
          quem: 'simon',
          emocao: 'bem-humorado',
          texto:
            'Não precisou fazer milagre! Como era modelo **18-30HP** dual compressor, segurei `SW5` por 5s, entrei no `n26` (Backup run) e liberei o Compressor A pra segurar o laboratório até segunda-feira!',
          fonte: [F_N26, F_BOTOES],
        },
        {
          quem: 'bia',
          emocao: 'aprovando',
          texto:
            'Lembrando sempre da regra de ouro do `n26`: ele é tampão de emergência por no máximo 4 dias — segunda cedo já estávamos lá com o compressor novo e o óleo certo.',
          fonte: F_N26,
        },
      ],
    },
    {
      id: 'mito-1',
      tipo: 'mitoVerdade',
      afirmacao:
        'Para consultar o System Check com mais de 40 parâmetros em tempo real, basta pressionar SW4 (DOWN) fora do menu após 1 hora de operação.',
      verdade: true,
      fonte: [F_BOTOES, F_SYSCHECK_INFO],
      explicacao: [
        {
          quem: 'simon',
          emocao: 'aprovando',
          texto:
            'Verdade! `SW4` fora do menu abre o System Check (`DSP1=13`, `14/15`, `21`, `22`, `37`, `40`...) — espere pelo menos 1 hora rodando para leituras estáveis.',
          fonte: F_SYSCHECK_INFO,
        },
      ],
    },
    {
      id: 'mito-2',
      tipo: 'mitoVerdade',
      afirmacao:
        'Depois de desligar o disjuntor principal, posso desconectar CN30 imediatamente sem risco de choque nos capacitores.',
      verdade: false,
      fonte: F_CN30,
      explicacao: [
        {
          quem: 'bia',
          emocao: 'alerta',
          texto:
            'Mito mortal! Os capacitores podem manter **485-645V** DC após o disjuntor cair — aguarde no mínimo 5 minutos e confirme ausência de tensão!',
          fonte: F_CN30,
        },
      ],
    },

    // ── 6. FILOSOFIA DE BALCÃO (GALILEU GALILEI) ────────────────────────────
    {
      id: 'filo-1',
      tipo: 'filosofia',
      titulo: 'Galileu na Main PCB: Medir Antes de Opinar Encerra o Achismo',
      principio:
        'Quem olha para os instrumentos reais enxerga em segundos o que o palpite não adivinha em horas — o diagnóstico nasce da leitura, não da aposta.',
      falas: [
        {
          quem: 'marta',
          emocao: 'filosofico',
          texto:
            'Antigamente a gente testava a temperatura do forno jogando farinha na assadeira. Hoje eu olho o termômetro digital e nunca mais perdi um pão de queijo.',
        },
        {
          quem: 'simon',
          emocao: 'filosofico',
          texto:
            'Galileu mudou a ciência quando apontou a luneta pro céu e preferiu medir em vez de chutar. Na Main PCB, o `System Check` (`SW4`) é a nossa luneta: `T4`, descarga, `EXVA`, `Pc` e nível de gás na tela sem desmontar um parafuso.',
          fonte: F_SYSCHECK_INFO,
        },
      ],
    },

    // ── 7. QUIZ FINAL ───────────────────────────────────────────────────────
    {
      id: 'desafio-1',
      tipo: 'quiz',
      enunciado:
        'Qual conjunto de recursos da Main PCB está 100% correto para diagnóstico e segurança?',
      fonte: [F_CN30, F_N26, F_N27, F_MENUS, F_SYSCHECK_INFO, F_PORTAS_COM],
      opcoes: [
        {
          id: 'a',
          texto:
            'Aguardar 5 min após desligar (capacitores 485-645V DC); n26 = Backup run até 4 dias (18-30HP); n27 = Vacuum mode (R006, só manutenção); n31 = 10 últimos erros; SW4 = System Check.',
          correta: true,
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto:
                'Domínio completo da Main PCB! 5 min contra **485-645V** DC, `n26` (4 dias em **18-30HP**), `n27` (`R006` só manutenção), `n31` (10 erros) e `SW4` pro System Check!',
              fonte: [F_CN30, F_N26, F_N27, F_MENUS, F_SYSCHECK_INFO],
            },
          ],
        },
        {
          id: 'b',
          texto:
            'n27 pode ser ativado com o sistema operando normal para resfriar mais rápido, e n26 funciona em modelos 8-16HP.',
          feedback: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto:
                'Dois riscos graves! `n27` inunda o compressor em operação normal, e `n26` (Backup run) só existe em dual compressor (**18-30HP**)!',
              fonte: [F_N27, F_N26],
            },
          ],
        },
        {
          id: 'c',
          texto:
            'As portas de sensores CN1/CN4 trabalham em 220V AC e o System Check só abre segurando SW3 por 5 segundos.',
          feedback: [
            {
              quem: 'simon',
              emocao: 'serio',
              texto:
                'Sensores rodam em **0-5V** DC (**220V** AC são as solenoides `CN41`/`43`/`46`), menu entra em `SW5` (5s) e System Check abre no `SW4` (DOWN) fora do menu!',
              fonte: [F_PORTAS_SENS, F_PORTAS_COM, F_BOTOES],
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
        'Quer a tabela completa de botões (`SW3–SW6`), menus (`n14–n47`), interpretação de carga (`DSP1=37`) e camadas da caixa? Abre **Tabelas**.',
      alvo: { aba: 'tabelas' },
    },
    {
      id: 'saideira',
      tipo: 'saideira',
      pontos: [
        '**Segurança e camadas:** Top layer (controle) vs Bottom layer (força); desligue o disjuntor e aguarde 5 min antes de mexer no `CN30` (**485-645V** DC nos capacitores).',
        '**Tensões das portas:** sensores **0-5V** DC, comunicação **2.5-2.7V** DC, `EXVA` **0/12V** DC, solenoides **0/220V** AC.',
        '**Menus e raio-X:** `SW5` (5s) entra no menu (`n26` Backup 4 dias **18-30HP**, `n27` Vacuum `R006` só manutenção, `n31` 10 erros); `SW4` fora do menu abre o System Check (`DSP1=21` ×4, `DSP1=22` ×0.1).',
      ],
      proxima:
        'No Tópico 05-02 descemos pra camada inferior da caixa elétrica: módulo inverter, módulo fan, dial switches S7/SW1 e leitura de LEDs!',
      fonte: [F_CAIXA, F_CN30, F_PORTAS_SENS, F_PORTAS_COM, F_BOTOES, F_N26, F_N27, F_MENUS, F_SYSCHECK],
    },
  ],
};
