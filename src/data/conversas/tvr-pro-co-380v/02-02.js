// src/data/conversas/tvr-pro-co-380v/02-02.js
// Roteiro C.A.F.É. v2 — Curso TVR Pro CO 380V · Tópico 02-02
// Diagramas de Tubulação, T3/T4/EXVA, SV2/SV4/SV7, Oil Separator 99%, Low Pressure Switch 10 min e William Harvey.

const F_SV2 = {
  campo: 'conteudo_html',
  trecho:
    'SV2 — Liquid Injection Valve Condição de abertura: Temperatura de descarga do compressor ultrapassa 100°C Ação: Abre e injeta refrigerante líquido na sucção para resfriar o compressor Condição de fechamento: Temperatura de descarga cai abaixo de 90°C Histerese: 10°C (abre a 100°C, fecha a 90°C)',
};
const F_SV2_INFO = {
  campo: 'infobox_campo',
  trecho:
    'Se a temperatura de descarga ultrapassa 100°C e a SV2 não abrir (bobina queimada, fiação rompida), o compressor continuará superaquecendo até atingir o limite de proteção térmica interna (OLP — Overload Protector)',
};
const F_SV4 = {
  campo: 'conteudo_html',
  trecho:
    'SV4 — Oil Return Valve Condição de primeira abertura: Compressor em operação por 200 segundos (3 min 20 s) Ciclo de reabertura: Fecha após a abertura, e reabre a cada 20 minutos por 3 minutos Ciclo resumido: 200s após partida → abre → fecha → 600s fechada → 3 min aberta → repete',
};
const F_SV4_INFO = {
  campo: 'infobox_campo',
  trecho:
    'A SV4 não é uma válvula que fica permanentemente aberta. Ela opera em ciclos: abre 200 segundos após a partida do compressor, depois fecha, e reabre por 3 minutos a cada 20 minutos. Se o técnico verificar a SV4 e ela estiver fechada, isso é normal — ela pode estar no intervalo de 600 segundos entre ciclos.',
};
const F_SV7 = {
  campo: 'conteudo_html',
  trecho:
    'SV7 — Pressure Valve / Bypass Condição de abertura 1: Temperatura do ar interior está próxima do setpoint Objetivo 1: Evitar short cycling (ligações/desligamentos frequentes do compressor) Condição de abertura 2: Grau de superaquecimento (superheat) insuficiente na linha de sucção Objetivo 2: Evitar golpe de líquido (liquid hammer) no compressor',
};
const F_T3_T4 = {
  campo: 'tabelas_html',
  trecho:
    'T3 Heat exchanger temp. sensor Mede temp. na saída do condensador → cálculo de subresfriamento T4 Outdoor ambient temp. sensor Mede temp. do ar externo → ajuste de velocidade do ventilador EXVA Main Electronic Expansion Valve EXV principal — modulação de capacidade por motor de passo',
};
const F_OILSEP = {
  campo: 'infobox_campo',
  trecho:
    'O separador de óleo do TVR Pro CO tem eficiência de até 99%. Se o sistema apresenta retorno de óleo visível no visor de líquido (sight glass) da tubulação principal ou nas evaporadoras, o problema provavelmente NÃO é o separador, mas sim: (a) carga excessiva de óleo no sistema, (b) conexões com diâmetro inadequado reduzindo a velocidade do refrigerante, ou (c) tubulação sem inclinação adequada (mínimo de 1% de declive em trechos horizontais).',
};
const F_LPS = {
  campo: 'infobox_campo',
  trecho:
    'Quando o pressostato de baixa (item 12) desliga o compressor, ele NÃO reinicia imediatamente. O sistema impõe um tempo de espera fixo de 10 minutos. Se o técnico está tentando restartar o sistema após uma falha de baixa pressão e o compressor não liga, NÃO é necessariamente uma falha adicional — é o timer de 10 minutos em contagem.',
};
const F_CORES = {
  campo: 'tabelas_html',
  trecho:
    'Linha grossa (vermelha) Gás de alta temp., alta pressão Descarga → Oil separator → Condensador Linha média (rosa) Líquido de alta temp., alta pressão Saída do condensador → EXVA → Stop valve (9) Linha fina (azul) Gás/mistura de baixa temp., baixa pressão Stop valve (10) → Acumulador → Sucção',
};

export default {
  schema: 1,
  cursoId: 'tvr-pro-co-380v',
  aulaId: '02-02',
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
        'Quinta, 10h30 na bancada da oficina. Juninho chega bufando da obra com um orçamento na mão: "Simon, o compressor não religou depois de um alarme de baixa pressão e a SV4 tá fechada. Já cotei compressor e solenoide novos!"',
    },
    {
      id: 'fala-1',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'ironico',
      texto:
        'Calma aí, comprador compulsivo! Quanto tempo você esperou depois que o pressostato de baixa (item 12) desarmou o compressor? Três minutinhos no relógio?',
      fonte: F_LPS,
    },
    {
      id: 'fala-2',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'assustado',
      texto:
        'Ué, uns quatro minutos! E botei a mão na linha da `SV4` de retorno de óleo — tava fria e fechada. Pensei que tinha travado tudo!',
      fonte: F_SV4_INFO,
    },
    {
      id: 'fala-3',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'rindo',
      texto:
        'A máquina tá perfeitamente obediente e você quase mandou ela pro ferro-velho! O pressostato de baixa tem espera fixa de 10 minutos (não configurável), e a `SV4` trabalha em ciclos — ela passa 600 segundos fechada entre aberturas!',
      fonte: [F_LPS, F_SV4_INFO],
    },
    {
      id: 'fala-4',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'didatico',
      texto:
        'Quando a gente sai do layout físico pro diagrama de tubulação (Piping Diagram), entram em cena os sensores e válvulas que mantêm o compressor vivo: `T3`, `T4`, `EXVA` e o trio de solenoides `SV2`, `SV4` e `SV7`.',
      fonte: [F_T3_T4, F_SV2, F_SV4, F_SV7],
    },
    {
      id: 'fala-5',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'curioso',
      texto:
        'Beleza, confesso o gatilho rápido! Me traduz quem faz o quê nesse trio `SV2`, `SV4` e `SV7` pra eu nunca mais condenar válvula sã.',
    },

    // ── 2. APOSTA ───────────────────────────────────────────────────────────
    {
      id: 'aposta-1',
      tipo: 'escolha',
      pergunta:
        'A descarga do compressor disparou acima de **100°C** num dia escaldante. Qual solenoide age como "bombeiro de emergência" injetando líquido na sucção até a temperatura cair abaixo de **90°C**?',
      fonte: [F_SV2, F_SV4, F_SV7],
      opcoes: [
        {
          id: 'a',
          texto: 'SV2 (Liquid Injection Valve) — abre > 100°C e fecha < 90°C (histerese de 10°C).',
          ideal: true,
          reacao: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto:
                'Na veia! A `SV2` é a última linha antes do protetor térmico interno (OLP): abre acima de **100°C**, injeta líquido pra resfriar a cabeça do compressor e fecha abaixo de **90°C**.',
              fonte: [F_SV2, F_SV2_INFO],
            },
          ],
        },
        {
          id: 'b',
          texto: 'SV4 (Oil Return Valve) — injeta óleo gelado na descarga.',
          reacao: [
            {
              quem: 'bia',
              emocao: 'bem-humorado',
              texto:
                'A `SV4` devolve óleo do separador pro cárter por tempo (200s após partida e depois ciclos temporizados). Quem apaga incêndio térmico acima de **100°C** é a `SV2`!',
              fonte: [F_SV2, F_SV4],
            },
          ],
        },
        {
          id: 'c',
          texto: 'SV7 (Bypass) — joga gás quente direto no ambiente.',
          reacao: [
            {
              quem: 'simon',
              emocao: 'ironico',
              texto:
                'A `SV7` é bypass interno contra short cycling e golpe de líquido — não resfria descarga! Acima de **100°C** quem entra em ação é a `SV2`.',
              fonte: [F_SV2, F_SV7],
            },
          ],
        },
      ],
    },

    // ── 3. DIAGRAMAS & SENSORES NO GUARDANAPO ───────────────────────────────
    {
      id: 'fala-6',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'didatico',
      texto:
        'Os olhos da placa no diagrama: `T3` mede a saída do condensador (cálculo de subresfriamento), `T4` mede o ar externo (velocidade do fan e proteções) e a `EXVA` modula o fluxo principal por motor de passo.',
      fonte: F_T3_T4,
    },
    {
      id: 'fala-7',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'confiante',
      texto:
        'Agora guarda o ritmo das três solenoides: `SV2` protege descarga (**100°C** / **90°C**); `SV4` devolve óleo (abre 200s após partida, depois fecha 600s e reabre 3 min); `SV7` faz bypass contra short cycling e golpe de líquido.',
      fonte: [F_SV2, F_SV4, F_SV7],
    },
    {
      id: 'fala-8',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'pensativo',
      texto:
        'E quando eu vejo óleo sobrando no visor de líquido da linha principal? Isso prova que o separador de óleo (item 4) rasgou por dentro?',
    },
    {
      id: 'fala-9',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'serio',
      texto:
        'Quase nunca! O separador segura até **99%** do óleo. Óleo passeando no visor costuma ser excesso de carga de óleo, bitola errada derrubando velocidade ou trecho horizontal sem declive mínimo de **1%**!',
      fonte: F_OILSEP,
    },

    // ── 4. INSPEÇÃO VISUAL & CÁLCULO PRÁTICO ────────────────────────────────
    {
      id: 'insp-1',
      tipo: 'inspecao',
      titulo: 'Inspeção do Piping Diagram — Válvulas e Estados do Fluido',
      imagem: '/images/academia/trane-tvrpro-co/parte-02/topico02-02/infografico.jpg',
      enunciado:
        'Olha o diagrama de controle e fluxo frigorígeno. Você ouve um ruído contínuo de passagem na `SV2` o dia inteiro sem nunca fechar. O que isso denuncia?',
      fonte: [F_SV2, F_SV2_INFO, F_SV7],
      pontos: [
        {
          id: 'p1',
          rotulo: 'Superaquecimento crônico do compressor (> 100°C): investigar falta de gás, EXV, sujeira ou ventilador',
          correta: true,
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto:
                'Diagnóstico de mestre! A `SV2` só fica aberta acima de **100°C** (fechando abaixo de **90°C**). Se ela nunca fecha, a válvula está tentando salvar um compressor que superaquece por causa a montante!',
              fonte: F_SV2,
            },
          ],
        },
        {
          id: 'p2',
          rotulo: 'Operação normal do ciclo de retorno de óleo de 200 segundos',
          correta: false,
          feedback: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto:
                'Quem faz o ciclo de 200 segundos e retorno de óleo é a `SV4`! A `SV2` aberta sem parar é grito de socorro térmico acima de **100°C**.',
              fonte: [F_SV2, F_SV4],
            },
          ],
        },
        {
          id: 'p3',
          rotulo: 'Modo normal de economia de energia para evitar short cycling',
          correta: false,
          feedback: [
            {
              quem: 'simon',
              emocao: 'ironico',
              texto:
                'Contra short cycling atua a `SV7` (bypass), não a `SV2`! `SV2` colada aberta significa descarga fervendo acima de **100°C**.',
              fonte: [F_SV2, F_SV7],
            },
          ],
        },
      ],
    },
    {
      id: 'calc-1',
      tipo: 'calculadora',
      titulo: 'Cronômetro de Bancada — Do Desarme de Baixa até o 1º Clique da SV4',
      formula: 'Tempo total (s) = (Espera LPS × 60) + Atraso inicial SV4',
      enunciado:
        'O pressostato de baixa (item 12) acabou de desligar o compressor (timer fixo de **10** minutos). Depois que ele religar, a `SV4` ainda espera **200** segundos para fazer a primeira abertura. Quantos **segundos** no total desde o desarme até a `SV4` abrir?',
      unidade: 's',
      respostaCorreta: 800,
      tolerancia: 1,
      leituras: [
        { rotulo: 'Reinício fixo Low Pressure Switch', valor: '10 min (600 s)' },
        { rotulo: '1ª abertura da SV4 após partida', valor: '200 s (3 min 20 s)' },
        { rotulo: 'Objetivo', valor: 'Não condenar peça antes da hora' },
      ],
      opcoesRapidas: [210, 600, 800, 1200],
      fonte: [F_LPS, F_SV4],
      explicacaoSucesso: [
        {
          quem: 'bia',
          emocao: 'animado',
          texto:
            'Relógio suíço! `600` segundos do pressostato de baixa + `200` segundos pra `SV4` dar o primeiro pulso = 800 segundos (13 min e 20 s). Paciência técnica economiza peça boa!',
          fonte: [F_LPS, F_SV4],
        },
      ],
      explicacaoErro: [
        {
          quem: 'simon',
          emocao: 'bem-humorado',
          texto:
            'Converte os 10 minutos do pressostato em segundos (`10 × 60 = 600`) e soma os 200 segundos da primeira abertura da `SV4`: dá 800 segundos!',
          fonte: [F_LPS, F_SV4],
        },
      ],
    },

    // ── 5. CAUSO DE OBRA & MITOS ────────────────────────────────────────────
    {
      id: 'causo-1',
      tipo: 'causo',
      titulo: 'A Troca de Três Compressores por Culpa de uma Bobina de SV2 Aberta',
      fonte: F_SV2_INFO,
      falas: [
        {
          quem: 'simon',
          emocao: 'serio',
          texto:
            'Peguei um histórico de manutenção que dava arrepio: o prédio tinha trocado compressor duas vezes em três anos e já ia pro terceiro. Sempre a mesma queixa — desarme térmico em dia quente.',
        },
        {
          quem: 'juninho',
          emocao: 'curioso',
          texto:
            'Ninguém mediu a descarga nem testou a bobina da `SV2`?',
        },
        {
          quem: 'simon',
          emocao: 'ironico',
          texto:
            'A bobina da `SV2` estava aberta (rompida) desde o primeiro ano! Toda vez que passava de **100°C**, não entrava uma gota de injeção líquida e o compressor apanhava direto no protetor térmico OLP até morrer.',
          fonte: F_SV2_INFO,
        },
        {
          quem: 'bia',
          emocao: 'aprovando',
          texto:
            'Aplicar tensão na bobina da `SV2` e escutar o clique na preventiva leva dois minutos — e teria poupado uma fortuna em compressores!',
          fonte: F_SV2_INFO,
        },
      ],
    },
    {
      id: 'mito-1',
      tipo: 'mitoVerdade',
      afirmacao:
        'Se a válvula SV4 estiver fechada no momento da inspeção, isso prova defeito imediato e exige troca da bobina.',
      verdade: false,
      fonte: F_SV4_INFO,
      explicacao: [
        {
          quem: 'bia',
          emocao: 'bem-humorado',
          texto:
            'Mito! A `SV4` é cíclica: abre 200s após a partida, fecha por 600 segundos e reabre por 3 minutos a cada 20 minutos. Monitore por 25 minutos antes de condenar!',
          fonte: F_SV4_INFO,
        },
      ],
    },
    {
      id: 'mito-2',
      tipo: 'mitoVerdade',
      afirmacao:
        'Nos diagramas de tubulação, linha grossa vermelha indica gás de alta pressão, média rosa indica líquido de alta e fina azul indica baixa pressão.',
      verdade: true,
      fonte: F_CORES,
      explicacao: [
        {
          quem: 'simon',
          emocao: 'aprovando',
          texto:
            'Verdade! Vermelha grossa (descarga → condensador), rosa média (condensador → EXVA → stop valve 9) e azul fina (stop valve 10 → acumulador → sucção).',
          fonte: F_CORES,
        },
      ],
    },

    // ── 6. FILOSOFIA DE BALCÃO (WILLIAM HARVEY) ─────────────────────────────
    {
      id: 'filo-1',
      tipo: 'filosofia',
      titulo: 'William Harvey no Cobre: A Máquina Também Tem Sistema Circulatório',
      principio:
        'Sem entender válvulas e temporizações de um circuito fechado, o técnico confunde defesa fisiológica com defeito mecânico.',
      falas: [
        {
          quem: 'marta',
          emocao: 'filosofico',
          texto:
            'O médico me explicou que o coração não bate sem pausa — ele precisa do intervalo entre as batidas pra encher de novo. Quem acha que pausa é parada acaba medicando quem tá saudável.',
        },
        {
          quem: 'simon',
          emocao: 'filosofico',
          texto:
            'William Harvey descobriu em 1628 que o sangue circula em circuito fechado guiado por válvulas. No TVR Pro CO, `SV2` (**100°C**), `SV4` (ciclos de óleo) e `SV7` (bypass) são exatamente essas válvulas: sem ler o ritmo delas, a gente opera o paciente errado.',
          fonte: [F_SV2, F_SV4, F_SV7],
        },
      ],
    },

    // ── 7. QUIZ FINAL ───────────────────────────────────────────────────────
    {
      id: 'desafio-1',
      tipo: 'quiz',
      enunciado:
        'Qual associação entre componente do Piping Diagram e comportamento real está 100% correta?',
      fonte: [F_SV2, F_SV4_INFO, F_SV7, F_LPS, F_OILSEP],
      opcoes: [
        {
          id: 'a',
          texto:
            'SV2 abre > 100°C / fecha < 90°C; SV4 opera em ciclos temporizados; SV7 previne short cycling/golpe de líquido; Pressostato de baixa trava reinício por 10 min.',
          correta: true,
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto:
                'Gabarito limpo! `SV2` (**100°C** / **90°C**), `SV4` cíclica (200s + ciclos), `SV7` bypass de proteção e pressostato de baixa com espera fixa de 10 minutos.',
              fonte: [F_SV2, F_SV4_INFO, F_SV7, F_LPS],
            },
          ],
        },
        {
          id: 'b',
          texto:
            'SV2 fica aberta o tempo todo; SV4 só abre se o separador de 99% quebrar; Pressostato de baixa reinicia em 10 segundos.',
          feedback: [
            {
              quem: 'bia',
              emocao: 'rindo',
              texto:
                'Se o pressostato religasse em 10 segundos, o compressor não durava um mês! O reinício é fixo em 10 minutos, `SV2` atua > **100°C** e `SV4` cicla automaticamente.',
              fonte: [F_SV2, F_SV4_INFO, F_LPS, F_OILSEP],
            },
          ],
        },
        {
          id: 'c',
          texto:
            'SV7 injeta líquido na sucção > 100°C e T4 mede o subresfriamento na saída do condensador.',
          feedback: [
            {
              quem: 'simon',
              emocao: 'serio',
              texto:
                'Trocou as etiquetas! Quem injeta líquido > **100°C** é `SV2`, e quem mede saída do condensador (subresfriamento) é `T3` (`T4` mede o ar ambiente externo).',
              fonte: [F_SV2, F_T3_T4],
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
        'Quer a matriz completa de sensores (`T3`/`T4`), solenoides (`SV2`/`SV4`/`SV7`) e códigos de cor do diagrama? Abre **Tabelas**.',
      alvo: { aba: 'tabelas' },
    },
    {
      id: 'saideira',
      tipo: 'saideira',
      pontos: [
        '**Sensores & EXVA:** `T3` lê saída do condensador (subresfriamento), `T4` lê ar externo (fan) e `EXVA` modula o fluxo principal.',
        '**Trio de solenoides:** `SV2` resfria descarga (**100°C** abre / **90°C** fecha); `SV4` devolve óleo em ciclos (200s inicial → 600s fechada / 3 min aberta); `SV7` faz bypass contra short cycling e golpe de líquido.',
        '**Óleo e baixa pressão:** separador retém até **99%** (declive mínimo **1%** nas horizontais) e o pressostato de baixa impõe 10 minutos fixos de espera.',
      ],
      proxima:
        'No Tópico 02-03 vamos acompanhar a viagem do refrigerante em Cooling e desvendar por que evaporadoras desligadas abrem a EXV durante o Oil Return!',
      fonte: [F_T3_T4, F_SV2, F_SV4, F_SV7, F_OILSEP, F_LPS],
    },
  ],
};
