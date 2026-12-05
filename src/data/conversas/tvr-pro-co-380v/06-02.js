// src/data/conversas/tvr-pro-co-380v/06-02.js
// Roteiro C.A.F.É. v2 — Curso TVR Pro CO 380V · Tópico 06-02
// Troubleshooting E5/E8/xE9/xF1/XF6/xH0/xH4, Bobinas 0,7-1,5Ω, EXV 40-50Ω, Flashes LED1 (8–17) e Claude Shannon.

const F_E5 = {
  campo: 'conteudo_html',
  trecho:
    'Alimentação anormal ou fase faltando? (Medir A-N, B-N, C-N = 198-242V)',
};
const F_BOBINAS = {
  campo: 'conteudo_html',
  trecho:
    'Compressor (bobinas U-V, V-W, U-W): 0,7 — 1,5Ω Compressor (isolamento U/V/W vs terra): ∞ (infinito)',
};
const F_E8 = {
  campo: 'conteudo_html',
  trecho:
    'Troubleshooting E8 — Endereço da ODU Trigger: Endereço configurado > 2. Reset: Manual. Regra: Master=0, Slave1=1, Slave2=2. Endereços NÃO podem repetir.',
};
const F_XE9 = {
  campo: 'infobox_campo',
  trecho:
    'O erro xE9 é causado por energização prematura antes da EEPROM completar escrita. Procedimento obrigatório: após desligar, aguardar até o display apagar completamente. Se religar com display aceso, parâmetros de drive ficam inconsistentes.',
};
const F_XF1 = {
  campo: 'tabelas_html',
  trecho:
    'Tensão barramento DC Inverter module 350-700V xF1',
};
const F_XF1_TRIG = {
  campo: 'conteudo_html',
  trecho:
    'Troubleshooting xF1 — Tensão Barramento DC Trigger: DC bus 700V por 10 segundos. Reset: Automático.',
};
const F_XF6 = {
  campo: 'infobox_campo',
  trecho:
    'Bobina EXV: 5 fios — Red, Blue, Orange, Yellow, White. Resistência entre qualquer par = 40-50Ω. Conexão: porta CN70 (Label 19). Ao reconectar, F6 pisca indicando reconexão — restart manual obrigatório.',
};
const F_XH0 = {
  campo: 'conteudo_html',
  trecho:
    'Endereço S7 do inverter module incorreto? → S7=0 (Comp A esquerdo), S7=1 (Comp B direito) Fio comunicação Main PCB CN26 → Inverter CN8/CN9 solto?',
};
const F_XH4 = {
  campo: 'infobox_campo',
  trecho:
    'xH4 = 3 proteções consecutivas do módulo inverter. É um "código guarda-chuva" com 8 causas raiz (xL0-xL9). NUNCA substitua o módulo sem antes: (1) Consultar histórico via menu "n31"; (2) Contar flashes do LED1 (LED2 aceso fixo); (3) Medir DC bus, resistência compressor e bobina fan.',
};
const F_FLASHES = {
  campo: 'infobox_campo',
  trecho:
    'LED2 apagado + LED1 apagado → Sem alimentação no módulo LED2 aceso + LED1 piscando → Erro (contar flashes: 8=xL0, 9=xL1, 10=xL2, 12=xL4, 13=xL5, 15=xL7, 16=xL8, 17=xL9) LED2 apagado + LED1 aceso fixo → Operação normal',
};

export default {
  schema: 1,
  cursoId: 'tvr-pro-co-380v',
  aulaId: '06-02',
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
        'Quinta, 9h30 na cobertura. O display trava em `1H4`. Juninho já tirou foto da etiqueta do módulo inverter pra cotar uma placa nova caríssima — sem nem abrir o menu `n31` nem contar as piscadas do `LED1`.',
      fonte: F_XH4,
    },
    {
      id: 'fala-1',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'ironico',
      texto:
        'Guarda esse cartão corporativo, comprador! `xH4` é um **código guarda-chuva** que nasce depois de 3 proteções seguidas e esconde 8 causas raiz (`xL0` a `xL9`). Trocar placa no susto é jogar dinheiro no ventilador!',
      fonte: F_XH4,
    },
    {
      id: 'fala-2',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'curioso',
      texto:
        'Espera... se `1H4` esconde 8 subcódigos diferentes, como eu descubro qual `xL` disparou de verdade antes de comprar qualquer peça?',
      fonte: F_XH4,
    },
    {
      id: 'fala-3',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'confiante',
      texto:
        'Dois jeitos cirúrgicos e de graça: abre o histórico `n31` na Main PCB OU olha os LEDs no módulo inverter! Com `LED2` aceso fixo, conta quantas vezes o `LED1` pisca entre as pausas de 1 segundo!',
      fonte: [F_XH4, F_FLASHES],
    },
    {
      id: 'fala-4',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'didatico',
      texto:
        'Código Morse de bancada: `8` flashes = `xL0` (genérica), `9` = `xL1` (DC baixo), `10` = `xL2` (DC alto), `12` = `xL4` (MCE), `13` = `xL5` (velocidade zero), `15` = `xL7` (fase), `16` = `xL8` e `17` = `xL9`!',
      fonte: F_FLASHES,
    },
    {
      id: 'fala-5',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'assustado',
      texto:
        'Caramba, e ainda ontem eu desliguei e religuei uma ODU rapidinho no disjuntor pra testar e pipocou um tal de `1E9`! Achei que tinha queimado a memória da placa!',
    },

    // ── 2. APOSTA ───────────────────────────────────────────────────────────
    {
      id: 'aposta-1',
      tipo: 'escolha',
      pergunta:
        'Por que o erro `xE9` (`EEPROM mismatch`) aparece depois de um desligamento apressado — e qual o procedimento obrigatório para evitá-lo e corrigi-lo?',
      fonte: F_XE9,
      opcoes: [
        {
          id: 'a',
          texto:
            'Foi religado antes de a EEPROM terminar a gravação — sempre desligue e aguarde o display digital apagar completamente antes de religar!',
          ideal: true,
          reacao: [
            {
              quem: 'bia',
              emocao: 'animado',
              texto:
                'Na mosca! Religações apressadas com display ainda aceso corrompem o ciclo de escrita da EEPROM. Desligou? Espera o display apagar 100% antes de subir o disjuntor!',
              fonte: F_XE9,
            },
          ],
        },
        {
          id: 'b',
          texto: 'EEPROM queimada fisicamente — exige troca imediata da Main PCB e do módulo inverter.',
          reacao: [
            {
              quem: 'simon',
              emocao: 'rindo',
              texto:
                'Calma! Na maioria das vezes não queimou nada — foi só dedo rápido no disjuntor antes do display apagar totalmente!',
              fonte: F_XE9,
            },
          ],
        },
        {
          id: 'c',
          texto: 'Endereço ENC1 acima de 2 — basta girar o ENC1 pra posição 0.',
          reacao: [
            {
              quem: 'bia',
              emocao: 'didatico',
              texto:
                'Endereço fora do range 0–2 (ou repetido) dá erro `E8`, não `xE9`! `xE9` é energização prematura antes da EEPROM terminar a escrita.',
              fonte: [F_E8, F_XE9],
            },
          ],
        },
      ],
    },

    // ── 3. MEDIÇÕES DE BANCADA NO GUARDANAPO ────────────────────────────────
    {
      id: 'fala-6',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'didatico',
      texto:
        'Bora pro kit de medições que desmonta qualquer alarme no multímetro: em `E5`, cada fase (`A-N`, `B-N`, `C-N`) tem que bater **198-242V**; bobinas do compressor (`U-V`, `V-W`, `U-W`) dão **0,7 — 1,5Ω** e isolamento pra terra = infinito (∞)!',
      fonte: [F_E5, F_BOBINAS],
    },
    {
      id: 'fala-7',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'confiante',
      texto:
        'Deu `XF6` (erro da `EXV`)? Confere o conector na porta `CN70` (Label 19) e mede os 5 fios coloridos (`Red`, `Blue`, `Orange`, `Yellow`, `White`): qualquer par saudável marca **40-50Ω**! E ao reconectar, exige restart manual.',
      fonte: F_XF6,
    },
    {
      id: 'fala-8',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'curioso',
      texto:
        'E quando aparece `xF1` no display? Isso é erro na bobina da EXV ou no barramento DC do inverter?',
    },
    {
      id: 'fala-9',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'serio',
      texto:
        '`xF1` é tensão do barramento DC fora da faixa **350-700V** por 10 segundos! Já `xH0` é comunicação interna: cheque `S7` (`0`=Comp A, `1`=Comp B) e o chicote de `CN26` (Main PCB) até `CN8`/`CN9` do inverter.',
      fonte: [F_XF1, F_XF1_TRIG, F_XH0],
    },

    // ── 4. INSPEÇÃO VISUAL & CÁLCULO PRÁTICO ────────────────────────────────
    {
      id: 'insp-1',
      tipo: 'inspecao',
      titulo: 'Inspeção do Guia Inverter — xE9, xF1, S7 e Flashes do LED1',
      imagem: '/images/academia/trane-tvrpro-co/parte-06/topico06-02/infografico.jpg',
      enunciado:
        'Olha o guia de troubleshooting do módulo inverter. Com `LED2` aceso fixo, você conta exatamente **9 flashes** no `LED1` (pausa de 1s, repete 9 flashes). Qual subcódigo e causa você acabou de identificar sem multímetro?',
      fonte: [F_FLASHES, F_XF1, F_XH4],
      pontos: [
        {
          id: 'p1',
          rotulo: 'xL1 — Proteção de baixa tensão no barramento DC (abaixo da faixa normal 350-700V)',
          correta: true,
          feedback: [
            {
              quem: 'bia',
              emocao: 'animado',
              texto:
                'Decodificação impecável! `8` = `xL0`, `9` = `xL1` (DC bus baixo), `10` = `xL2` (DC bus alto > **700V**). Você já sabe que o alvo é alimentação, reator e barramento DC!',
              fonte: [F_FLASHES, F_XF1],
            },
          ],
        },
        {
          id: 'p2',
          rotulo: 'xL0 — Proteção genérica do módulo inverter (8 flashes)',
          correta: false,
          feedback: [
            {
              quem: 'simon',
              emocao: 'bem-humorado',
              texto:
                'Quase! `8` flashes é `xL0`; `9` flashes é `xL1` (baixa tensão no barramento DC) e `10` flashes é `xL2` (alta tensão)!',
              fonte: F_FLASHES,
            },
          ],
        },
        {
          id: 'p3',
          rotulo: 'Operação normal — LED2 aceso fixo com LED1 piscando indica compressor modulando',
          correta: false,
          feedback: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto:
                'Ao contrário! Normal é `LED2` apagado + `LED1` aceso fixo. `LED2` aceso + `LED1` piscando é sempre erro ativo!',
              fonte: F_FLASHES,
            },
          ],
        },
      ],
    },
    {
      id: 'calc-1',
      tipo: 'calculadora',
      titulo: 'Conta de Rede Elétrica — Janela Aceitável de Tensão de Fase (E5)',
      formula: 'Janela de Fase = V_max − V_min',
      enunciado:
        'No troubleshooting de `E5`, o manual pede medir cada fase contra o neutro (`A-N`, `B-N`, `C-N`), aceitando como normal a faixa de **198** a **242V**. Qual é a largura total (em volts) dessa janela de tensão normal?',
      unidade: 'V',
      respostaCorreta: 44,
      tolerancia: 0.5,
      leituras: [
        { rotulo: 'Mínimo aceitável (fase-neutro)', valor: '198 V' },
        { rotulo: 'Máximo aceitável (fase-neutro)', valor: '242 V' },
        { rotulo: 'Referência trifásica', valor: 'A-N, B-N e C-N' },
      ],
      opcoesRapidas: [22, 30, 44, 180],
      fonte: F_E5,
      explicacaoSucesso: [
        {
          quem: 'simon',
          emocao: 'animado',
          texto:
            'Na mosca! De **198** a **242V** são 44 volts de banda total (±10% em torno da rede nominal). Qualquer fase fora disso ou faltando derruba a placa em `E5`!',
          fonte: F_E5,
        },
      ],
      explicacaoErro: [
        {
          quem: 'bia',
          emocao: 'bem-humorado',
          texto:
            'Subtrai os extremos da tabela de `E5`: **242V** menos **198** dá exatamente 44 volts de janela operacional!',
          fonte: F_E5,
        },
      ],
    },

    // ── 5. CAUSO DE OBRA & MITOS ────────────────────────────────────────────
    {
      id: 'causo-1',
      tipo: 'causo',
      titulo: 'A Troca de Módulo Inverter Cancelada Graças a 15 Piscadas do LED1',
      fonte: [F_XH4, F_FLASHES, F_BOBINAS],
      falas: [
        {
          quem: 'simon',
          emocao: 'bem-humorado',
          texto:
            'Um cliente já tinha aprovado um orçamento pesado pra trocar o módulo inverter porque o display travou em `1H4`. Pedi cinco minutos pra olhar a máquina antes de tirar a placa.',
          fonte: F_XH4,
        },
        {
          quem: 'juninho',
          emocao: 'curioso',
          texto:
            'E o que o `LED1` contou pra você?',
        },
        {
          quem: 'simon',
          emocao: 'animado',
          texto:
            'Com `LED2` fixo, contei 15 flashes no `LED1`: `xL7` (erro de sequência de fase)! Conferi os bornes `U/V/W` e tinha um conector frouxo no chicote do compressor — bobinas batendo **0,7 — 1,5Ω** limpas!',
          fonte: [F_FLASHES, F_BOBINAS],
        },
        {
          quem: 'bia',
          emocao: 'aprovando',
          texto:
            'Reaperto + conferência de fase resolveram na hora. Contar flashes do `LED1` e abrir o `n31` salvou uma placa sã e rendeu cliente fiel pra vida inteira!',
          fonte: F_XH4,
        },
      ],
    },
    {
      id: 'mito-1',
      tipo: 'mitoVerdade',
      afirmacao:
        'Para testar a bobina de 5 fios da EXV no erro XF6, qualquer par saudável deve medir entre 40 e 50Ω.',
      verdade: true,
      fonte: F_XF6,
      explicacao: [
        {
          quem: 'bia',
          emocao: 'aprovando',
          texto:
            'Verdade! Nos 5 fios (`Red`, `Blue`, `Orange`, `Yellow`, `White`), par a par = **40-50Ω**; conector em `CN70` (Label 19), com restart manual ao reconectar.',
          fonte: F_XF6,
        },
      ],
    },
    {
      id: 'mito-2',
      tipo: 'mitoVerdade',
      afirmacao:
        'Sempre que aparecer xH4 no display, a única ação técnica é trocar o módulo inverter imediatamente.',
      verdade: false,
      fonte: F_XH4,
      explicacao: [
        {
          quem: 'simon',
          emocao: 'alerta',
          texto:
            'Mito caro! `xH4` agrupa 8 causas (`xL0`–`xL9`): consulte `n31`, conte flashes do `LED1` e meça DC bus, bobinas do compressor e fan antes de condenar placa!',
          fonte: F_XH4,
        },
      ],
    },

    // ── 6. FILOSOFIA DE BALCÃO (CLAUDE SHANNON) ─────────────────────────────
    {
      id: 'filo-1',
      tipo: 'filosofia',
      titulo: 'Claude Shannon nos LEDs: Informação Só Vira Diagnóstico Quando Alguém Decodifica',
      principio:
        'A máquina já está contando exatamente onde dói através de códigos e flashes — quem ignora o sinal e sai trocando peça desperdiça a linguagem da engenharia.',
      falas: [
        {
          quem: 'marta',
          emocao: 'filosofico',
          texto:
            'O padeiro experiente conhece pelo estalo da casca quando o pão assou demais ou de menos. O sinal sempre esteve lá — só precisa ter ouvido treinado pra entender.',
        },
        {
          quem: 'simon',
          emocao: 'filosofico',
          texto:
            'Claude Shannon fundou a teoria da informação provando que um simples pulso liga/desliga carrega mensagem completa. De 8 a 17 piscadas no `LED1`, a placa já te diz qual `xL` disparou antes mesmo de você abrir a maleta.',
          fonte: F_FLASHES,
        },
      ],
    },

    // ── 7. QUIZ FINAL ───────────────────────────────────────────────────────
    {
      id: 'desafio-1',
      tipo: 'quiz',
      enunciado:
        'Qual trio de valores de bancada do Tópico 06-02 está 100% correto para validar compressor, EXV e barramento DC?',
      fonte: [F_BOBINAS, F_XF6, F_XF1, F_XE9],
      opcoes: [
        {
          id: 'a',
          texto:
            'Compressor U/V/W = 0,7–1,5Ω (terra ∞); EXV 5 fios = 40–50Ω (CN70); DC bus xF1 = 350–700V; evitar xE9 esperando o display apagar antes de religar.',
          correta: true,
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto:
                'Multímetro afinadíssimo! **0,7 — 1,5Ω** / ∞ no compressor, **40-50Ω** na EXV, **350-700V** no barramento DC e paciência pro display apagar antes de religar (`xE9`)!',
              fonte: [F_BOBINAS, F_XF6, F_XF1, F_XE9],
            },
          ],
        },
        {
          id: 'b',
          texto:
            'Compressor U/V/W = 40–50Ω; EXV = 0,7–1,5Ω; religar imediatamente após desligar evita xE9.',
          feedback: [
            {
              quem: 'bia',
              emocao: 'rindo',
              texto:
                'Trocou o compressor pela EXV e ainda causou `xE9`! Compressor é **0,7 — 1,5Ω**, EXV é **40-50Ω** e o display precisa apagar totalmente antes de religar!',
              fonte: [F_BOBINAS, F_XF6, F_XE9],
            },
          ],
        },
        {
          id: 'c',
          texto:
            'Compressor com isolamento de 0Ω pra terra é normal, e 10 flashes no LED1 indicam operação saudável.',
          feedback: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto:
                '0Ω pra terra é compressor em curto na carcaça (normal é ∞), e 10 flashes com `LED2` aceso é `xL2` (alta tensão no DC bus)!',
              fonte: [F_BOBINAS, F_FLASHES],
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
        'Quer a tabela completa de flashes do `LED1` (8 a 17), cores dos 5 fios da EXV e referências de medição de `E5`/`xF1`/`XF6`? Abre **Tabelas**.',
      alvo: { aba: 'tabelas' },
    },
    {
      id: 'saideira',
      tipo: 'saideira',
      pontos: [
        '**`xH4` é guarda-chuva:** antes de condenar placa, leia `n31` e conte flashes do `LED1` com `LED2` fixo (`8`=`xL0`, `9`=`xL1`, `10`=`xL2`, `12`=`xL4`, `13`=`xL5`, `15`=`xL7`, `16`=`xL8`, `17`=`xL9`).',
        '**Bancada limpa:** fases `E5` em **198-242V**, compressor **0,7 — 1,5Ω** (terra ∞), EXV (`CN70`) **40-50Ω** par a par e DC bus **350-700V**.',
        '**Disciplina de reset:** nunca religue antes do display apagar totalmente (evita `xE9`), e em `E8` confira `ENC1` (0–2 sem repetir).',
      ],
      proxima:
        'No Tópico 06-03 vamos mergulhar em pressão, temperatura, sensores NTC, subcódigos xL e nos 8 passos obrigatórios da troca de compressor!',
      fonte: [F_XH4, F_FLASHES, F_E5, F_BOBINAS, F_XF6, F_XF1, F_XE9, F_E8],
    },
  ],
};
