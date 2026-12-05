// src/data/conversas/tvr-pro-co-380v/05-02.js
// Roteiro C.A.F.É. v2 — Curso TVR Pro CO 380V · Tópico 05-02
// Módulo Inverter, Fan Module, Barramento 485-645V DC, Dial S7/SW1, LED1/LED2, Belt Comp B e Nikola Tesla.

const F_INV_PORTAS = {
  campo: 'conteudo_html',
  trecho:
    'CN6/CN7/CN11: Entrada de alimentação 3-fásica — 380V AC CN12/CN13/CN14: Saída de potência para o compressor (fases U, V, W) CN20: Saída de potência para o fan module — 18-22V DC CN2/CN3: Porta de controle do módulo inverter — 220V AC LED1/LED2: Indicadores de operação e erro — 0-3.3V DC CN8/CN9: Porta de comunicação com main board — 0-5V DC CN38: Alimentação do fan module IPM — 485-645V DC CN1/CN5: Conexão com o reator (reactor)',
};
const F_DC_BUS = {
  campo: 'infobox_campo',
  trecho:
    'Tanto o módulo inverter quanto o módulo fan operam com 485 a 645V DC armazenada nos capacitores eletrolíticos. Após desligar o disjuntor, aguardar MÍNIMO 5 minutos para descarga. Verificar com multímetro DC entre P e N antes de iniciar trabalho.',
};
const F_LEDS = {
  campo: 'conteudo_html',
  trecho:
    'LED1 ON contínuo + LED2 OFF: ✅ Normal — compressor operando LED1 Piscando + LED2 ON: ❌ Erro no módulo inverter — verificar código (xH4, PL, C7)',
};
const F_LEDS_INFO = {
  campo: 'infobox_campo',
  trecho:
    'Quando os LEDs indicam erro (LED1 piscando, LED2 aceso), o código aparece no display digital da placa principal (DSP2). Códigos comuns: xH4 (sobrecorrente), PL (overtemperature heatsink), C7 (falha repetida).',
};
const F_S7_SW1 = {
  campo: 'infobox_campo',
  trecho:
    'Se um módulo inverter ou fan for substituído, o dial switch (S7 ou SW1) deve ser configurado pela posição física (A=esquerda, B=direita conforme diagrama de fiação), não pela configuração do módulo antigo. Endereço incorreto causa conflito de comunicação e operação errática.',
};
const F_S7_TAB = {
  campo: 'tabelas_html',
  trecho:
    'Compressor Inverter S7 0 → BP1 1 → BP2 Fan Module SW1 0 → FAN1 1 → FAN2',
};
const F_FAN_PORTAS = {
  campo: 'conteudo_html',
  trecho:
    'CN5/CN6: Alimentação do módulo fan (controle) — 18-22V DC CN2: Porta de atualização de firmware CN1/CN4: Portas de comunicação com main board — 0-5V DC CN7 (N) / CN8 (P): Alimentação do fan module IPM — 485-645V DC entre P e N CN3: Conexão do motor do ventilador SW1: Dial switch de endereço',
};
const F_BELT = {
  campo: 'infobox_campo',
  trecho:
    'Na instalação ou manutenção de unidades 18-30HP, o cabo do Compressor B possui um belt (marca/faixa) adicional vs Compressor A. Facilita identificação visual durante reconexão. Inverter os cabos A e B causa conflito de fase e pode danificar o compressor.',
};
const F_DUAL = {
  campo: 'conteudo_html',
  trecho:
    'Diferenças do 8-16HP: 2× Compressor modules (A+B), 2× Fan modules (A+B), 2× Reactors (RA,A + RA,B) 2× Temperature sensors TFC (TFC1+TFC2), 2× Heatsink sensors TF (TF1+TF2) Porta USB de upgrade (presente apenas no 18-30HP)',
};

export default {
  schema: 1,
  cursoId: 'tvr-pro-co-380v',
  aulaId: '05-02',
  status: 'publicado',
  revisao: {
    tecnica: 'Simon Souza — Padrão C.A.F.É. v2',
    data: '2026-12-05',
  },
  cenario: 'bancada-oficina',
  duracaoMin: 11,
  beats: [
    // ── 1. CONFLITO (IN MEDIA RES) ──────────────────────────────────────────
    {
      id: 'cena-1',
      tipo: 'cena',
      texto:
        'Quarta, 11h20 na oficina. Uma condensadora **18-30HP** chegou com dois módulos inverter trocados por terceiros. O técnico anterior jura que "encaixou tudo igual", mas assim que liga, dá conflito de comunicação e o `LED1` pisca furioso com `LED2` aceso.',
      fonte: [F_DUAL, F_LEDS_INFO],
    },
    {
      id: 'fala-1',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'curioso',
      texto:
        'Simon, os dois módulos inverter são idênticos fisicamente! Se o cara trocou o módulo B por uma placa nova de estoque, ela não se configura sozinha?',
    },
    {
      id: 'fala-2',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'ironico',
      texto:
        'Placa nova de estoque vem com o dial switch `S7` em `0` (posição A = `BP1`)! Se o cara não girar `S7` pra `1` no módulo da direita, ficam dois `BP1` brigando no mesmo barramento!',
      fonte: [F_S7_SW1, F_S7_TAB],
    },
    {
      id: 'fala-3',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'didatico',
      texto:
        'Mesma lei pro módulo do ventilador (`Fan Module`): `SW1 = 0` é `FAN1` (esquerda) e `SW1 = 1` é `FAN2` (direita). Sempre configure pela **posição física**, nunca no piloto automático!',
      fonte: [F_S7_SW1, F_S7_TAB],
    },
    {
      id: 'fala-4',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'alerta',
      texto:
        'E antes de enfiar a mão lá embaixo pra olhar `S7` ou `SW1`: tanto o módulo inverter quanto o módulo fan recebem **485** a **645V** DC nos capacitores! Disjuntor desligado + 5 minutos mínimos + multímetro DC entre `P` e `N`!',
      fonte: F_DC_BUS,
    },
    {
      id: 'fala-5',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'surpreso',
      texto:
        'Peraí, o módulo do **ventilador** também leva **485-645V** DC?! Achei que fan fosse só **18-22V** DC de sinal!',
      fonte: F_FAN_PORTAS,
    },

    // ── 2. APOSTA ───────────────────────────────────────────────────────────
    {
      id: 'aposta-1',
      tipo: 'escolha',
      pergunta:
        'Você olha as duas fontes que chegam no módulo do ventilador (`Fan Module`). O que chega em `CN5`/`CN6` comparado com `CN7 (N)` / `CN8 (P)`?',
      fonte: [F_FAN_PORTAS, F_INV_PORTAS],
      opcoes: [
        {
          id: 'a',
          texto: 'CN5/CN6 levam 18-22V DC de controle; CN7(N)/CN8(P) levam 485-645V DC do barramento IPM (alta tensão letal!).',
          ideal: true,
          reacao: [
            {
              quem: 'bia',
              emocao: 'animado',
              texto:
                'Precisão cirúrgica! **18-22V** DC alimenta só o controle do fan (`CN5`/`CN6`); a potência do motor DC vem do barramento via `CN38` do inverter direto pros bornes `CN7(N)`/`CN8(P)` em **485-645V** DC!',
              fonte: [F_FAN_PORTAS, F_INV_PORTAS],
            },
          ],
        },
        {
          id: 'b',
          texto: 'Ambos trabalham em 0-5V DC totalmente seguros pra desconectar energizado.',
          reacao: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto:
                '**0-5V** DC é só comunicação (`CN1`/`CN4`)! Encostar em `CN7`/`CN8` energizado ou antes de descarregar dá choque de **485-645V** DC!',
              fonte: [F_FAN_PORTAS, F_DC_BUS],
            },
          ],
        },
        {
          id: 'c',
          texto: 'CN7/CN8 trazem 380V AC trifásico direto do disjuntor principal.',
          reacao: [
            {
              quem: 'bia',
              emocao: 'didatico',
              texto:
                'Quem recebe **380V** AC trifásico é o inverter em `CN6`/`CN7`/`CN11`. O fan module recebe tensão contínua (**485-645V** DC) em `CN7(N)`/`CN8(P)`!',
              fonte: [F_INV_PORTAS, F_FAN_PORTAS],
            },
          ],
        },
      ],
    },

    // ── 3. LEITURA DE LEDs & FIAÇÃO NO GUARDANAPO ───────────────────────────
    {
      id: 'fala-6',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'didatico',
      texto:
        'A leitura rápida de saúde pelos LEDs vale pros dois módulos (Inverter e Fan): `LED1` aceso fixo + `LED2` apagado = operando normal. `LED1` piscando + `LED2` aceso = erro ativo (`xH4`, `PL`, `C7` em `DSP2`)!',
      fonte: [F_LEDS, F_LEDS_INFO],
    },
    {
      id: 'fala-7',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'confiante',
      texto:
        'Portas do inverter: entrada **380V** AC (`CN6`/`7`/`11`), saída `U/V/W` (`CN12`/`13`/`14`), reator (`CN1`/`5`), controle **220V** AC (`CN2`/`3`), sinal **0-5V** DC (`CN8`/`9`), fan **18-22V** DC (`CN20`) e IPM **485-645V** DC (`CN38`).',
      fonte: F_INV_PORTAS,
    },
    {
      id: 'fala-8',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'pensativo',
      texto:
        'Na hora de reconectar os cabos de força dos dois compressores num chassi **18-30HP**, como eu evito cruzar o chicote do Compressor A com o do Compressor B?',
      fonte: F_BELT,
    },
    {
      id: 'fala-9',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'aprovando',
      texto:
        'Detalhe de fábrica que salva a vida: o cabo do Compressor B vem com uma faixa/marca extra (`belt`) pra diferenciar do A! Cruzar A com B cria conflito de fase e pode detonar o compressor. E só o **18-30HP** traz porta USB de upgrade!',
      fonte: [F_BELT, F_DUAL],
    },

    // ── 4. INSPEÇÃO DE CAMPO & CÁLCULO PRÁTICO ──────────────────────────────
    {
      id: 'insp-1',
      tipo: 'inspecao',
      titulo: 'Inspeção de Campo — Checklist Pós-Troca de Módulo Inverter (18-30HP)',
      enunciado:
        'Você vai substituir o Módulo Inverter B (lado direito) de uma condensadora **18-30HP**. Qual sequência completa garante zero choque e zero conflito?',
      fonte: [F_DC_BUS, F_S7_SW1, F_S7_TAB, F_BELT],
      pontos: [
        {
          id: 'p1',
          rotulo: 'Desligar disjuntor, esperar 5 min, medir P-N (485-645V DC zerado), ajustar S7=1 (posição direita/BP2) e confirmar o belt no cabo do Comp B',
          correta: true,
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto:
                'Procedimento de livro! 5 minutos + multímetro em `P-N` (contra **485-645V** DC), `S7 = 1` pra direita (`BP2`) e conferência da faixa (`belt`) no cabo do Compressor B!',
              fonte: [F_DC_BUS, F_S7_SW1, F_S7_TAB, F_BELT],
            },
          ],
        },
        {
          id: 'p2',
          rotulo: 'Deixar S7 no default de fábrica (0) e ligar direto, porque a Main PCB renomeia o módulo sozinha',
          correta: false,
          feedback: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto:
                'A Main PCB não renomeia `S7`! Dois módulos em `0` geram colisão no barramento — posição física B (direita) exige `S7 = 1` (`BP2`).',
              fonte: [F_S7_SW1, F_S7_TAB],
            },
          ],
        },
        {
          id: 'p3',
          rotulo: 'Usar qualquer um dos dois chicotes U/V/W, já que os compressores A e B trabalham juntos',
          correta: false,
          feedback: [
            {
              quem: 'simon',
              emocao: 'serio',
              texto:
                'Nunca troque os chicotes A e B! O cabo do Compressor B tem uma marca (`belt`) extra justamente pra impedir conflito de fase e dano ao motor.',
              fonte: F_BELT,
            },
          ],
        },
      ],
    },
    {
      id: 'calc-1',
      tipo: 'calculadora',
      titulo: 'Conta de Segurança — Janela de Tensão do Barramento DC',
      formula: 'Amplitude DC = V_max − V_min',
      enunciado:
        'Tanto o módulo inverter quanto a entrada IPM do módulo fan (`CN7`/`CN8`) operam em barramento DC normal de **485** a **645V** DC armazenados nos capacitores. Qual é a amplitude (em volts) dessa faixa operacional do barramento DC?',
      unidade: 'V',
      respostaCorreta: 160,
      tolerancia: 1,
      leituras: [
        { rotulo: 'Mínimo do barramento DC', valor: '485 V DC' },
        { rotulo: 'Máximo do barramento DC', valor: '645 V DC' },
        { rotulo: 'Espera mínima pós-disjuntor', valor: '5 min + medir P-N' },
      ],
      opcoesRapidas: [80, 120, 160, 220],
      fonte: F_DC_BUS,
      explicacaoSucesso: [
        {
          quem: 'bia',
          emocao: 'animado',
          texto:
            'Na mosca! Entre **485** e **645V** DC são 160 volts de variação normal — e qualquer ponto dessa janela é letal, então nunca pule os 5 minutos nem a medição entre `P` e `N`!',
          fonte: F_DC_BUS,
        },
      ],
      explicacaoErro: [
        {
          quem: 'simon',
          emocao: 'bem-humorado',
          texto:
            'Conta simples de bancada: **645V** menos **485** dá 160 volts de faixa operacional nos capacitores do barramento DC!',
          fonte: F_DC_BUS,
        },
      ],
    },

    // ── 5. CAUSO DE OBRA & MITOS ────────────────────────────────────────────
    {
      id: 'causo-1',
      tipo: 'causo',
      titulo: 'A "Placa Defeituosa de Fábrica" que Só Precisava de Um Clique no S7',
      fonte: [F_S7_SW1, F_S7_TAB],
      falas: [
        {
          quem: 'simon',
          emocao: 'rindo',
          texto:
            'Um técnico trocou o módulo inverter do lado direito duas vezes na mesma semana — devolveu a primeira peça pro distribuidor jurando que veio queimada da caixa!',
        },
        {
          quem: 'juninho',
          emocao: 'rindo',
          texto:
            'Deixa eu adivinhar: as duas placas vieram com `S7 = 0` de fábrica e ele nem olhou o dial switch antes de aparafusar!',
        },
        {
          quem: 'simon',
          emocao: 'aprovando',
          texto:
            'Exato! Na direita (`BP2`), o switch `S7` tem que ir pra `1` — mesma regra do `SW1 = 1` no `Fan Module` da direita (`FAN2`). Dei um clique com a chavinha e a máquina subiu na hora!',
          fonte: [F_S7_SW1, F_S7_TAB],
        },
        {
          quem: 'bia',
          emocao: 'confiante',
          texto:
            'Sempre configure `S7` e `SW1` pela posição física do diagrama, jamais confiando no default de embalagem!',
          fonte: F_S7_SW1,
        },
      ],
    },
    {
      id: 'mito-1',
      tipo: 'mitoVerdade',
      afirmacao:
        'Apenas o módulo inverter do compressor armazena 485 a 645V DC; o módulo do ventilador (Fan Module) trabalha só em baixa tensão segura.',
      verdade: false,
      fonte: [F_DC_BUS, F_FAN_PORTAS],
      explicacao: [
        {
          quem: 'bia',
          emocao: 'alerta',
          texto:
            'Mito perigoso! O Fan Module recebe **485-645V** DC entre `CN7 (N)` e `CN8 (P)` vindos do barramento DC. Mesma espera de 5 min e medição com multímetro DC!',
          fonte: [F_DC_BUS, F_FAN_PORTAS],
        },
      ],
    },
    {
      id: 'mito-2',
      tipo: 'mitoVerdade',
      afirmacao:
        'Quando LED1 está aceso contínuo e LED2 está apagado no módulo inverter ou fan, a placa está operando normalmente.',
      verdade: true,
      fonte: F_LEDS,
      explicacao: [
        {
          quem: 'simon',
          emocao: 'aprovando',
          texto:
            'Verdade! `LED1` fixo + `LED2` apagado = tudo certo. Erro é `LED1` piscando + `LED2` aceso fixo!',
          fonte: F_LEDS,
        },
      ],
    },

    // ── 6. FILOSOFIA DE BALCÃO (NIKOLA TESLA) ───────────────────────────────
    {
      id: 'filo-1',
      tipo: 'filosofia',
      titulo: 'Nikola Tesla no Barramento DC: Energia Invisível Exige Respeito Visível',
      principio:
        'Eletricidade armazenada não faz barulho nem brilha — quem confia só no disjuntor desligado aposta a própria vida contra a física dos capacitores.',
      falas: [
        {
          quem: 'marta',
          emocao: 'filosofico',
          texto:
            'A chapa da sanduicheira fora da tomada continua queimando a mão por um bom tempo. Coisa que guarda energia não avisa com sirene antes de machucar.',
        },
        {
          quem: 'simon',
          emocao: 'filosofico',
          texto:
            'Nikola Tesla dominou a corrente alternada porque respeitava cada volt que manipulava. Aqui, a ponte retifica **380V** AC em **485-645V** DC que moram silenciosos nos capacitores: 5 minutos no relógio e ponteira em `P-N` são inegociáveis.',
          fonte: [F_INV_PORTAS, F_DC_BUS],
        },
      ],
    },

    // ── 7. QUIZ FINAL ───────────────────────────────────────────────────────
    {
      id: 'desafio-1',
      tipo: 'quiz',
      enunciado:
        'Qual conjunto descreve com precisão o módulo inverter, o módulo fan e a fiação dos modelos **18-30HP**?',
      fonte: [F_DC_BUS, F_S7_TAB, F_LEDS, F_BELT, F_DUAL, F_FAN_PORTAS],
      opcoes: [
        {
          id: 'a',
          texto:
            'Ambos operam com 485-645V DC (esperar 5 min + medir P-N); S7/SW1 = 0 (A) e 1 (B); LED1 piscando + LED2 ON = erro; cabo do Comp B tem belt extra e 18-30HP tem USB.',
          correta: true,
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto:
                'Parte 5 zerada com honra! **485-645V** DC nos dois módulos, `S7`/`SW1` (`0`=A, `1`=B), leitura de LEDs, `belt` no Comp B e porta USB no **18-30HP**!',
              fonte: [F_DC_BUS, F_S7_TAB, F_LEDS, F_BELT, F_DUAL],
            },
          ],
        },
        {
          id: 'b',
          texto:
            'Fan module usa só 18-22V DC; S7=1 é Compressor A; LED1 aceso fixo + LED2 apagado indica falha grave.',
          feedback: [
            {
              quem: 'bia',
              emocao: 'rindo',
              texto:
                'Invertido nos três! Fan module tem **485-645V** DC em `CN7`/`CN8`, `S7=0` é `BP1` (A) e `LED1` fixo + `LED2` apagado é operação normal!',
              fonte: [F_FAN_PORTAS, F_S7_TAB, F_LEDS],
            },
          ],
        },
        {
          id: 'c',
          texto:
            'Nos modelos 18-30HP existe apenas 1 reator compartilhado e os cabos dos compressores A e B são intercambiáveis.',
          feedback: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto:
                'No **18-30HP** são 2 módulos inverter, 2 fan modules e 2 reatores (`RA,A` + `RA,B`), e o cabo do Comp B tem marca (`belt`) extra — nunca inverta A e B!',
              fonte: [F_DUAL, F_BELT],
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
        'Quer o mapa completo das 8 portas do módulo inverter, tensões críticas, endereçamento `S7`/`SW1` e tabela `8-16HP` vs `18-30HP`? Abre **Tabelas**.',
      alvo: { aba: 'tabelas' },
      fonte: F_DUAL,
    },
    {
      id: 'saideira',
      tipo: 'saideira',
      pontos: [
        '**Barramento DC letal:** módulo inverter (`CN38`) e fan module (`CN7`/`CN8`) trabalham em **485-645V** DC — aguarde mínimo 5 min após desligar e meça `P-N` em DC.',
        '**Endereçamento físico:** `S7` (`0`=`BP1`, `1`=`BP2`) e `SW1` (`0`=`FAN1`, `1`=`FAN2`) seguem a posição física (A=esquerda, B=direita).',
        '**LEDs e identificação:** `LED1` fixo + `LED2` OFF = normal; `LED1` piscando + `LED2` ON = erro; no **18-30HP**, o cabo do Comp B tem `belt` extra.',
      ],
      proxima:
        'Na Parte 6 (Tópico 06-01 e 06-02) entramos no troubleshooting de campo: códigos de erro, bobinas, EXV, EEPROM e contagem de flashes do LED1!',
      fonte: [F_DC_BUS, F_S7_SW1, F_S7_TAB, F_LEDS, F_BELT],
    },
  ],
};
