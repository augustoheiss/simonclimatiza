// src/data/conversas/tvr-pro-co-380v/03-02.js
// Roteiro C.A.F.É. v2 — Curso TVR Pro CO 380V · Tópico 03-02
// Operação Normal: +1/-2 rps, BP1 > BP2 e Rotação sem trocar endereços, EXVA 2112 steps, 38 níveis de Fan e Norbert Wiener.

const F_SV7_5 = {
  campo: 'conteudo_html',
  trecho:
    'SV7: A mais complexa — controlada por 5 variáveis simultâneas: temperatura ambiente, pressão de descarga, frequência do compressor, grau de superaquecimento e demanda de carga',
};
const F_ASSIM = {
  campo: 'conteudo_html',
  trecho:
    'Incremento (aceleração): +1 rps por step — lento, evita picos de corrente e permite estabilização de pressão Decremento (desaceleração): -2 rps por step — rápido, resposta imediata a quedas de demanda Regra assimétrica intencional: O compressor desacelera 2× mais rápido do que acelera.',
};
const F_ASSIM_INFO = {
  campo: 'infobox_campo',
  trecho:
    'Se o compressor parece demorar para acelerar mas desacelera rapidamente, isso é comportamento normal: +1 rps para subir, -2 rps para descer. Essa assimetria é intencional para proteção e economia.',
};
const F_BP1_INFO = {
  campo: 'infobox_campo',
  trecho:
    'O manual especifica que o BP1 (Inverter compressor A) sempre tem prioridade sobre o BP2. Técnicos às vezes tentam trocar os endereços na placa para "equalizar" o desgaste. Isso é desnecessário e potencialmente perigoso: o sistema já implementa rotação automática. Os endereços "master unit", "slave unit 1" e "slave unit 2" na placa principal NÃO devem ser alterados.',
};
const F_ROT_MOD = {
  campo: 'conteudo_html',
  trecho:
    'A rotação é por módulo (não por compressor individual). Com 2 módulos: No.1 → No.2, depois No.2 → No.1. Com 3 módulos: rotação em 3 ciclos para que cada módulo assuma todas as posições.',
};
const F_EXVA_STBY = {
  campo: 'infobox_campo',
  trecho:
    'Se o técnico verificar a posição da EXVA pelo menu de diagnóstico e encontrar 2112 steps (352×6) com todos os módulos em standby, isso é comportamento normal. A válvula fica parcialmente aberta para manter equilíbrio de pressão. Forçar a EXVA para 0 steps durante standby pode causar dificuldade na próxima partida.',
};
const F_EXVA_TAB = {
  campo: 'tabelas_html',
  trecho:
    'Todos outdoor em standby 2112 steps (352×6) Módulos running Controlada por temp. descarga (0-3000) Módulos standby (com outros running) 0 steps (fully closed)',
};
const F_FAN_RPM = {
  campo: 'conteudo_html',
  trecho:
    'A velocidade dos ventiladores DC é controlada por um índice de 0 a 37, resultando em 38 níveis de velocidade. A velocidade real (rpm) varia conforme a classe de chassi. Velocidades máximas por classe: 8-16HP: 1100 rpm (FANA), 18-22HP: 1100/1100 rpm (FANA/FANB), 24-30HP: 950/950 rpm (FANA/FANB).',
};
const F_FAN_HIST = {
  campo: 'infobox_campo',
  trecho:
    'Nas unidades 18-22HP e 24-30HP, a transição entre 1 e 2 ventiladores não é simétrica. Quando a velocidade aumenta, o sistema mantém apenas o FANA em alta rotação antes de ligar o FANB. Quando diminui, ambos continuam em velocidade reduzida antes de desligar o FANB. Essa histerese evita liga-desliga frequente do FANB.',
};

export default {
  schema: 1,
  cursoId: 'tvr-pro-co-380v',
  aulaId: '03-02',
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
        'Terça, 16h10 na bancada. Juninho volta da preventiva se achando um gênio da manutenção: "Simon, vi que o compressor BP1 ligava sempre primeiro e a EXVA tava em 2112 steps com tudo parado. Já inverti os endereços Master/Slave pra equilibrar desgaste!"',
    },
    {
      id: 'fala-1',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'assustado',
      texto:
        'Você mexeu nos endereços Master e Slave na mão pra "ajudar" a placa?! Volta lá hoje e devolve pro lugar antes que o sistema perca o juízo!',
      fonte: F_BP1_INFO,
    },
    {
      id: 'fala-2',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'surpreso',
      texto:
        'Ué, mas o `BP1` sempre liga antes do `BP2`! Eu só queria fazer rodízio pra não gastar um módulo só. E aquela `EXVA` aberta em 2112 steps em standby também parecia vazando!',
      fonte: [F_BP1_INFO, F_EXVA_STBY],
    },
    {
      id: 'fala-3',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'rindo',
      texto:
        'A placa do TVR Pro CO é mais esperta que a nossa ansiedade: ela JÁ faz rotação automática de prioridade entre módulos (e entre compressores no ciclo) sem nunca precisar mexer nos endereços físicos!',
      fonte: [F_BP1_INFO, F_ROT_MOD],
    },
    {
      id: 'fala-4',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'didatico',
      texto:
        'E aquela `EXVA` em 2112 steps (`352×6`) quando TODOS os módulos estão em standby é proposital! Ela fica semiaberta pra equalizar a pressão do circuito e garantir partida macia.',
      fonte: F_EXVA_STBY,
    },
    {
      id: 'fala-5',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'bem-humorado',
      texto:
        'Eita, quase "consertei" duas coisas que eram a engenharia fina da máquina! E se só UM módulo ficar em standby enquanto o outro tá rodando, a EXVA dele continua em 2112?',
    },

    // ── 2. APOSTA ───────────────────────────────────────────────────────────
    {
      id: 'aposta-1',
      tipo: 'escolha',
      pergunta:
        'Num sistema de 2 módulos, o Módulo 1 está operando (running) e o Módulo 2 está parado (standby). Em quantos steps fica a `EXVA` do módulo em standby nesse cenário?',
      fonte: F_EXVA_TAB,
      opcoes: [
        {
          id: 'a',
          texto: '0 steps (totalmente fechada) — os 2112 steps só ocorrem quando TODOS os módulos estão em standby.',
          ideal: true,
          reacao: [
            {
              quem: 'bia',
              emocao: 'animado',
              texto:
                'Cirúrgico! Se tem módulo rodando, o módulo parado fecha a `EXVA` em 0 steps pra não roubar fluxo nem condensar refrigerante à toa; 2112 steps é só quando TODOS estão em standby!',
              fonte: F_EXVA_TAB,
            },
          ],
        },
        {
          id: 'b',
          texto: '2112 steps sempre que qualquer módulo individual entra em standby.',
          reacao: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto:
                'Pegadinha fina! 2112 steps é só quando TODOS os módulos externos estão em standby. Se um roda e outro para, o parado fecha em 0 steps!',
              fonte: F_EXVA_TAB,
            },
          ],
        },
        {
          id: 'c',
          texto: '3000 steps (aberta no talo) pra resfriar o módulo parado.',
          reacao: [
            {
              quem: 'bia',
              emocao: 'ironico',
              texto:
                'Aí você encharcava o módulo parado de líquido! Quando outro módulo está operando, o módulo em standby fecha a `EXVA` em 0 steps.',
              fonte: F_EXVA_TAB,
            },
          ],
        },
      ],
    },

    // ── 3. CONTROLE FINO NO GUARDANAPO ──────────────────────────────────────
    {
      id: 'fala-6',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'didatico',
      texto:
        'Outro truque elegante da Operação Normal: o inverter acelera devagar (**+1 rps** por step) pra evitar pico de corrente e estabilizar pressão — mas desacelera 2× mais rápido (**-2 rps** por step) quando a carga cai!',
      fonte: F_ASSIM,
    },
    {
      id: 'fala-7',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'confiante',
      texto:
        'E olha a inteligência dos ventiladores DC: são 38 níveis de velocidade (índice 0 a 37), chegando a 1100 rpm nas Classes A/B (**8-16HP** e **18-22HP**) e 950 rpm no Classe C (**24-30HP**).',
      fonte: F_FAN_RPM,
    },
    {
      id: 'fala-8',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'curioso',
      texto:
        'Numa condensadora de 2 ventiladores, eu já vi só o `FANA` girando forte enquanto o `FANB` tava parado... e depois os dois girando devagar juntos. A placa tava indecisa?',
    },
    {
      id: 'fala-9',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'bem-humorado',
      texto:
        'Pelo contrário: isso é **histerese**! Subindo carga, segura só o `FANA` em alta antes de acordar o `FANB`; descendo, mantém os dois devagar antes de desligar o `FANB`. Evita ficar ligando e desligando motor sem parar!',
      fonte: F_FAN_HIST,
    },

    // ── 4. INSPEÇÃO VISUAL & CÁLCULO PRÁTICO ────────────────────────────────
    {
      id: 'insp-1',
      tipo: 'inspecao',
      titulo: 'Inspeção da Operação Normal — Modulação, EXVA e Ventiladores',
      imagem: '/images/academia/trane-tvrpro-co/parte-03/topico03-02/infografico.jpg',
      enunciado:
        'Analisando o mapa de controle em Operação Normal: você observa o compressor subindo devagar (+1 rps), descendo rápido (-2 rps) e a `SV7` atuando conforme carga. Qual diagnóstico está certo?',
      fonte: [F_ASSIM_INFO, F_SV7_5, F_EXVA_STBY],
      pontos: [
        {
          id: 'p1',
          rotulo: 'Tudo normal: rampa assimétrica (+1 / -2 rps) protege e economiza, e SV7 responde a 5 variáveis simultâneas',
          correta: true,
          feedback: [
            {
              quem: 'bia',
              emocao: 'animado',
              texto:
                'Leitura de especialista! Subir a +1 rps e descer a -2 rps é intencional (o contrário é que acusaria falha), e na Operação Normal a `SV7` pondera 5 variáveis simultâneas!',
              fonte: [F_ASSIM_INFO, F_SV7_5],
            },
          ],
        },
        {
          id: 'p2',
          rotulo: 'Defeito no módulo inverter — o compressor deveria acelerar e desacelerar na mesma taxa exata',
          correta: false,
          feedback: [
            {
              quem: 'simon',
              emocao: 'bem-humorado',
              texto:
                'Assimetria é virtude aqui! +1 rps pra subir evita picos e -2 rps pra descer corta excesso rápido. Só suspeite se ele acelerar rápido e se recusar a desacelerar.',
              fonte: F_ASSIM_INFO,
            },
          ],
        },
        {
          id: 'p3',
          rotulo: 'Forçar a EXVA para 0 steps em standby total para poupar o motor de passo',
          correta: false,
          feedback: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto:
                'Nunca! Em standby total, 2112 steps (`352×6`) mantém equilíbrio de pressão — forçar 0 steps atrapalha a próxima partida.',
              fonte: F_EXVA_STBY,
            },
          ],
        },
      ],
    },
    {
      id: 'calc-1',
      tipo: 'calculadora',
      titulo: 'Conta de Bancada — Rampa Assimétrica (+1 rps vs. -2 rps)',
      formula: 'Steps totais = (Δrps ÷ 1) + (Δrps ÷ 2)',
      enunciado:
        'Um auditório lota e o compressor precisa subir **20** rps (a **+1** rps por step). Logo após a palestra, esvazia de vez e ele desce os mesmos **20** rps (a **-2** rps por step). Quantos **steps** de comando a placa executou somando subida e descida?',
      unidade: 'steps',
      respostaCorreta: 30,
      tolerancia: 0.5,
      leituras: [
        { rotulo: 'Taxa de aceleração (↑)', valor: '+1 rps por step' },
        { rotulo: 'Taxa de desaceleração (↓)', valor: '-2 rps por step' },
        { rotulo: 'Variação de ida e volta', valor: '+20 rps e −20 rps' },
      ],
      opcoesRapidas: [20, 30, 40, 60],
      fonte: F_ASSIM,
      explicacaoSucesso: [
        {
          quem: 'simon',
          emocao: 'animado',
          texto:
            'Direto no alvo! `20` steps pra subir devagar (+1 rps) + `10` steps pra frear rápido (-2 rps) = 30 steps totais. O freio é duas vezes mais ágil que o acelerador!',
          fonte: F_ASSIM,
        },
      ],
      explicacaoErro: [
        {
          quem: 'bia',
          emocao: 'bem-humorado',
          texto:
            'Calcula separado: pra subir 20 rps de 1 em 1 são 20 steps; pra descer 20 rps de 2 em 2 são só 10 steps. Soma os dois: 30 steps!',
          fonte: F_ASSIM,
        },
      ],
    },

    // ── 5. CAUSO DE OBRA & MITOS ────────────────────────────────────────────
    {
      id: 'causo-1',
      tipo: 'causo',
      titulo: 'O Técnico que Trocou Endereços Master/Slave pra "Ajudar" o Desgaste',
      fonte: F_BP1_INFO,
      falas: [
        {
          quem: 'simon',
          emocao: 'ironico',
          texto:
            'Numa torre corporativa, um contrato novo de manutenção resolveu "fazer rodízio manual" todo mês trocando as chaves de Master, Slave 1 e Slave 2 nos três gabinetes.',
        },
        {
          quem: 'juninho',
          emocao: 'rindo',
          texto:
            'Deixa eu adivinhar: além de dar trabalho à toa, eles bagunçaram a comunicação das evaporadoras que falavam com o Master!',
        },
        {
          quem: 'simon',
          emocao: 'serio',
          texto:
            'Exatamente! O endereço de comunicação NUNCA deve mudar: quem roda automaticamente é a prioridade operacional entre os módulos — o Master segue sendo Master na rede mesmo quando é o último a ligar!',
          fonte: [F_BP1_INFO, F_ROT_MOD],
        },
        {
          quem: 'bia',
          emocao: 'aprovando',
          texto:
            'Devolvemos os endereços de projeto, conferimos o log e a rotação em 3 ciclos estava funcionando redonda o tempo todo.',
          fonte: F_ROT_MOD,
        },
      ],
    },
    {
      id: 'mito-1',
      tipo: 'mitoVerdade',
      afirmacao:
        'Em unidades 18-22HP e 24-30HP, manter apenas FANA girando alto antes de ligar FANB (e manter os dois lentos ao desacelerar) é defeito no motor B.',
      verdade: false,
      fonte: F_FAN_HIST,
      explicacao: [
        {
          quem: 'bia',
          emocao: 'aprovando',
          texto:
            'Mito! Essa assimetria é histerese programada pra evitar liga-desliga constante do `FANB` em carga intermediária.',
          fonte: F_FAN_HIST,
        },
      ],
    },
    {
      id: 'mito-2',
      tipo: 'mitoVerdade',
      afirmacao:
        'A posição de 2112 steps (352×6) na EXVA com todos os módulos externos em standby é normal e facilita a próxima partida.',
      verdade: true,
      fonte: F_EXVA_STBY,
      explicacao: [
        {
          quem: 'simon',
          emocao: 'aprovando',
          texto:
            'Verdade! Em standby total, 2112 steps equaliza pressões do circuito. Só vai para 0 steps quando outros módulos estão operando.',
          fonte: [F_EXVA_STBY, F_EXVA_TAB],
        },
      ],
    },

    // ── 6. FILOSOFIA DE BALCÃO (NORBERT WIENER) ─────────────────────────────
    {
      id: 'filo-1',
      tipo: 'filosofia',
      titulo: 'Norbert Wiener na Placa Inverter: Cibernética É Saber Quando NÃO Mexer',
      principio:
        'Sistemas bem projetados usam histerese e rampas assimétricas para amortecer oscilações — o bom controle sabe acelerar com calma e frear com firmeza.',
      falas: [
        {
          quem: 'marta',
          emocao: 'filosofico',
          texto:
            'Quem dirige pisando fundo no acelerador e dando freio de mão a cada metro chega cansado e quebra o carro antes da esquina. Direção boa sobe suave e reduz no tempo certo.',
        },
        {
          quem: 'simon',
          emocao: 'filosofico',
          texto:
            'Norbert Wiener fundou a cibernética estudando exatamente isso: retroalimentação estável. Rampa +1/-2 rps, histerese entre `FANA`/`FANB` e `EXVA` em 2112 steps são cibernética pura impedindo o VRF de oscilar feito pêndulo desgovernado.',
          fonte: [F_ASSIM, F_FAN_HIST, F_EXVA_STBY],
        },
      ],
    },

    // ── 7. QUIZ FINAL ───────────────────────────────────────────────────────
    {
      id: 'desafio-1',
      tipo: 'quiz',
      enunciado:
        'Qual conjunto de comportamentos em Operação Normal bate 100% com o manual do TVR Pro CO?',
      fonte: [F_ASSIM, F_EXVA_TAB, F_FAN_RPM, F_BP1_INFO],
      opcoes: [
        {
          id: 'a',
          texto:
            'Compressor +1 rps (sobe) / -2 rps (desce); EXVA 2112 steps em standby total (0 steps se outro módulo roda); 38 níveis de fan (máx. 1100 rpm A/B, 950 rpm C); não alterar endereços Master/Slave.',
          correta: true,
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto:
                'Perfeição técnica! Assimetria +1/-2 rps, EXVA 2112 vs 0 steps, 38 níveis (0 a 37, até 1100/950 rpm) e endereços Master/Slave intactos!',
              fonte: [F_ASSIM, F_EXVA_TAB, F_FAN_RPM, F_BP1_INFO],
            },
          ],
        },
        {
          id: 'b',
          texto:
            'Compressor +2 rps (sobe) / -1 rps (desce); EXVA 0 steps em standby total; trocar Master e Slave manualmente a cada mês.',
          feedback: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto:
                'Invertido em tudo! Sobe +1 rps e desce -2 rps; em standby total a EXVA fica em 2112 steps; e os endereços Master/Slave nunca devem ser trocados!',
              fonte: [F_ASSIM, F_EXVA_TAB, F_BP1_INFO],
            },
          ],
        },
        {
          id: 'c',
          texto:
            'Fan DC com apenas 3 velocidades fixas e SV7 controlada somente pela temperatura externa T4.',
          feedback: [
            {
              quem: 'simon',
              emocao: 'ironico',
              texto:
                'Três velocidades é ventilador de teto da sala! O Fan DC tem 38 níveis (0 a 37) e a `SV7` considera 5 variáveis simultâneas!',
              fonte: [F_FAN_RPM, F_SV7_5],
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
        'Quer as tabelas de posições da `EXVA`, velocidades máximas dos fans por classe e ciclos de rotação de compressores? Abre **Tabelas**.',
      alvo: { aba: 'tabelas' },
    },
    {
      id: 'saideira',
      tipo: 'saideira',
      pontos: [
        '**Modulação assimétrica:** compressor acelera a +1 rps/step (protege contra pico) e desacelera a -2 rps/step (2× mais rápido).',
        '**Prioridade e EXVA:** `BP1` tem prioridade sobre `BP2` com rotação automática sem alterar endereços; `EXVA` vai a 2112 steps em standby total e 0 steps se outro módulo roda.',
        '**Fans DC e SV7:** 38 níveis (0–37; máx. 1100 rpm em **8-16HP**/**18-22HP** e 950 rpm em **24-30HP**) com histerese entre `FANA`/`FANB`; `SV7` analisa 5 variáveis.',
      ],
      proxima:
        'No Tópico 03-03 vamos conhecer os escudos de proteção da placa: P1, P2, P4, xH4, PL e quando os erros escalam para travamento manual!',
      fonte: [F_ASSIM, F_BP1_INFO, F_EXVA_TAB, F_FAN_RPM, F_FAN_HIST, F_SV7_5],
    },
  ],
};
