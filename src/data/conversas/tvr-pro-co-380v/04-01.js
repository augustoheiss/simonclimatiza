// src/data/conversas/tvr-pro-co-380v/04-01.js
// Roteiro C.A.F.É. v2 — Curso TVR Pro CO 380V · Tópico 04-01
// Field Settings: Switches Reservados, S6-2/S6-3/S8-2/S13, ENC1–ENC5, ENC2 Factory-Set, Saída 3.5 MPa e Grace Hopper.

const F_RES = {
  campo: 'conteudo_html',
  trecho:
    'Switches Reservados (NÃO ALTERAR) S5, S6-1, S7, S8-1 e S8-3 são reservados sem função definida. Não alterar.',
};
const F_S6_S8 = {
  campo: 'conteudo_html',
  trecho:
    'S6-2 — Limpar Endereços das Unidades Internas Default (OFF): No action — nenhuma ação ON-ON-ON: Clear indoor unit addresses — apaga todos os endereços da memória Quando usar: Apenas durante reconfiguração completa (evaporadoras removidas, adicionadas ou substituídas). Após limpar, nova busca de endereços em 12 minutos.',
};
const F_S8_2 = {
  campo: 'infobox_campo',
  trecho:
    'O switch S8-2 permite reduzir o startup de 12 para 7 minutos. Só deve ser feito em sistemas onde todas as evaporadoras já estão configuradas e estáveis. Se novas evaporadoras forem adicionadas, restaurar para 12 min para garantir detecção na busca de endereços.',
};
const F_ENC1 = {
  campo: 'conteudo_html',
  trecho:
    'ENC1 — Endereço da Unidade Externa 0: Master unit (mestre) — default 1: Slave unit 1 2: Slave unit 2 Em sistemas multi-módulo, apenas UMA unidade pode ser 0 (Master). Estes endereços NÃO mudam durante Duty Cycling.',
};
const F_ENC2 = {
  campo: 'infobox_campo',
  trecho:
    'O manual especifica que o ENC2 é "factory-set and its setting should not be changed". Alterar o ENC2 em campo pode causar operação do compressor em frequências incompatíveis, resultando em sobrecorrente (xH4), superaquecimento (P4/H6), ou dano permanente.',
};
const F_ENC2_TAB = {
  campo: 'tabelas_html',
  trecho:
    'ENC2 — Capacidade por Posição Posição 0 1 2 3 4 5 6 7 8 9 A B HP 8 10 12 14 16 18 20 22 24 26 28 30',
};
const F_ENC3 = {
  campo: 'conteudo_html',
  trecho:
    'ENC3 + S12 — Número de Unidades Internas Combinação de ENC3 (dezenas) e S12 (faixas de 16) configura de 0 a 64 unidades internas. ENC4 — Endereço de Rede Posições de 0 a 7.',
};
const F_ENC5_NIGHT = {
  campo: 'conteudo_html',
  trecho:
    'ENC5=0 (default): Night silent 6h/10h — ativa 6h após pico, dura 10h. Redução máxima: 15 dB ENC5=1: Night silent 6h/12h ENC5=2: Night silent 8h/10h ENC5=3: Night silent 8h/12h No Silent Mode (ENC5 = 4) Sem modo silencioso — operação plena 24h. Silent Mode (ENC5 = 5, 6, 7) Limita apenas a velocidade máxima do fan (capacidade mantida a 100%)',
};
const F_ENC5_SUPER = {
  campo: 'conteudo_html',
  trecho:
    'Super Silent Mode (ENC5 = 8, 9, A, B) Limita fan E frequência do compressor: ENC5=8: Super silent 1 — capacidade máxima 80% ENC5=9: Super silent 2 — capacidade máxima 70% ENC5=A: Super silent 3 — capacidade máxima 60% ENC5=B: Super silent 4 — capacidade máxima 50%',
};
const F_SAIDA_35 = {
  campo: 'infobox_campo',
  trecho:
    'Se o sistema está em Silent ou Super Silent Mode e a pressão Pc ultrapassa 3.5 MPa, o sistema sai automaticamente do modo silencioso. Se o cliente reclama que "faz barulho à noite mesmo com modo silencioso", pode ser pressão alta (condensador sujo, temperatura extrema).',
};
const F_SUPER_24 = {
  campo: 'infobox_campo',
  trecho:
    'O Super Silent 4 (ENC5=B) limita capacidade a 50%. Em sistema 24HP, máximo disponível é 12HP. Se a carga térmica noturna excede 12HP, o sistema não conseguirá manter temperatura.',
};

export default {
  schema: 1,
  cursoId: 'tvr-pro-co-380v',
  aulaId: '04-01',
  status: 'publicado',
  revisao: {
    tecnica: 'Simon Souza — Padrão C.A.F.É. v2',
    data: '2026-12-05',
  },
  cenario: 'casa-de-maquinas',
  duracaoMin: 11,
  beats: [
    // ── 1. CONFLITO (IN MEDIA RES) ──────────────────────────────────────────
    {
      id: 'cena-1',
      tipo: 'cena',
      texto:
        'Segunda, 10h00 na casa de máquinas de um hotel. O cliente reclamou que o salão não está gelando o bastante. Juninho já posicionou a chavinha no encoder `ENC2` da placa: "Simon, vou girar de 24 pra 30HP pra dar um gás extra!"',
      fonte: [F_ENC2, F_ENC2_TAB],
    },
    {
      id: 'fala-1',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'alerta',
      texto:
        'Congela essa chavinha, maluco! `ENC2` NÃO é acelerador de capacidade — ele vem travado de fábrica (`factory-set`) pro hardware real do gabinete!',
      fonte: F_ENC2,
    },
    {
      id: 'fala-2',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'assustado',
      texto:
        'Eita! Mas se o encoder vai de `0` até `B`, achei que desse pra subir um degrauzinho na potência quando o cliente aperta...',
      fonte: F_ENC2_TAB,
    },
    {
      id: 'fala-3',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'serio',
      texto:
        'Mudar `ENC2` em campo faz o compressor girar em frequências incompatíveis com o tamanho dele — resultado: sobrecorrente `xH4`, descarga fervendo `P4`/`H6` ou compressor morto!',
      fonte: F_ENC2,
    },
    {
      id: 'fala-4',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'didatico',
      texto:
        'A mesma regra vale pros DIP switches reservados (`S5`, `S6-1`, `S7`, `S8-1` e `S8-3`): não tem função pro técnico mexer. Dedo só entra onde o manual manda!',
      fonte: F_RES,
    },
    {
      id: 'fala-5',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'curioso',
      texto:
        'Prometo deixar o `ENC2` quieto! Então quais encoders e switches eu REALMENTE preciso dominar no comissionamento?',
    },

    // ── 2. APOSTA ───────────────────────────────────────────────────────────
    {
      id: 'aposta-1',
      tipo: 'escolha',
      pergunta:
        'Um condomínio vizinho reclamou de ruído noturno, mas a fachada tem carga alta. Você precisa reduzir o ruído do ventilador mantendo **100%** da capacidade do compressor. Qual faixa do `ENC5` você escolhe?',
      fonte: [F_ENC5_NIGHT, F_ENC5_SUPER],
      opcoes: [
        {
          id: 'a',
          texto: 'Night Silent (0–3) ou Silent Mode (5–7) — limita só a velocidade do fan mantendo capacidade a 100%.',
          ideal: true,
          reacao: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto:
                'Cirúrgico! `ENC5` de `0` a `3` (Night Silent, até 15 dB a menos) ou `5` a `7` (Silent Mode 1–3) seguram o ventilador mantendo **100%** de capacidade!',
              fonte: F_ENC5_NIGHT,
            },
          ],
        },
        {
          id: 'b',
          texto: 'Super Silent 4 (ENC5 = B) — silêncio máximo sem nenhuma perda de capacidade.',
          reacao: [
            {
              quem: 'bia',
              emocao: 'ironico',
              texto:
                'Silêncio máximo com hóspede suando! `ENC5 = B` (Super Silent 4) corta a capacidade máxima pela metade (**50%**) porque limita fan E frequência do compressor!',
              fonte: F_ENC5_SUPER,
            },
          ],
        },
        {
          id: 'c',
          texto: 'ENC5 = 4 (No Silent Mode) — o nome engana mas reduz o ruído à noite.',
          reacao: [
            {
              quem: 'simon',
              emocao: 'rindo',
              texto:
                'O nome é literalmente "No Silent"! `ENC5 = 4` é operação plena 24h sem redução acústica nenhuma.',
              fonte: F_ENC5_NIGHT,
            },
          ],
        },
      ],
    },

    // ── 3. ENCODERS & SWITCHES NO GUARDANAPO ────────────────────────────────
    {
      id: 'fala-6',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'didatico',
      texto:
        'Mapa rápido dos encoders liberados: `ENC1` define endereço da ODU (`0`=Master, `1`=Slave 1, `2`=Slave 2 — só UM Master!); `ENC3` + `S12` informam quantas evaporadoras existem (0 a 64); `ENC4` dá endereço de rede (0 a 7).',
      fonte: [F_ENC1, F_ENC3],
    },
    {
      id: 'fala-7',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'confiante',
      texto:
        'Nos DIP switches configuráveis: `S6-2` limpa endereços das IDUs (use só se trocou/adicionou máquinas — gera nova busca de 12 min); `S6-3` escolhe auto ou manual; `S13` escolhe controlador centralizado novo ou antigo.',
      fonte: F_S6_S8,
    },
    {
      id: 'fala-8',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'curioso',
      texto:
        'E o `S8-2`? Ouvi dizer que dá pra cortar aquele atraso de startup de 12 minutos pra 7 minutos!',
      fonte: F_S8_2,
    },
    {
      id: 'fala-9',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'alerta',
      texto:
        'Dá sim — MAS só em sistema já comissionado e estável! Se amanhã alguém acrescentar uma evaporadora no andar, tem que voltar `S8-2` pros 12 minutos pra master achar a máquina nova.',
      fonte: F_S8_2,
    },

    // ── 4. INSPEÇÃO VISUAL & CÁLCULO PRÁTICO ────────────────────────────────
    {
      id: 'insp-1',
      tipo: 'inspecao',
      titulo: 'Inspeção da Main PCB — Chaves, Encoders e Travas de Fábrica',
      imagem: '/images/academia/trane-tvrpro-co/parte-04/topico04-01/infografico.jpg',
      enunciado:
        'Olha o mapa de configuração da placa principal. O síndico reclama: "Você ativou o Silent Mode (`ENC5=6`), mas de madrugada a condensadora voltou a fazer barulho alto!" Qual a causa técnica mais provável?',
      fonte: [F_SAIDA_35, F_ENC2, F_ENC5_NIGHT],
      pontos: [
        {
          id: 'p1',
          rotulo: 'Pressão Pc ultrapassou 3.5 MPa e a placa saiu automaticamente do modo silencioso — checar condensador sujo ou calor extremo',
          correta: true,
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto:
                'Olho de águia! Acima de **3.5 MPa**, a segurança vence o silêncio: a placa abandona o Silent Mode pra proteger o compressor. Limpe a serpentina antes de culpar o `ENC5`!',
              fonte: F_SAIDA_35,
            },
          ],
        },
        {
          id: 'p2',
          rotulo: 'A placa esqueceu o ENC5 e precisa girar o ENC2 uma casa pra cima pra compensar',
          correta: false,
          feedback: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto:
                'Jamais toque no `ENC2` (factory-set)! A saída do Silent Mode acontece por proteção automática quando `Pc` passa de **3.5 MPa**.',
              fonte: [F_ENC2, F_SAIDA_35],
            },
          ],
        },
        {
          id: 'p3',
          rotulo: 'Silent Mode 2 (ENC5=6) só funciona durante o dia e desliga depois da meia-noite',
          correta: false,
          feedback: [
            {
              quem: 'simon',
              emocao: 'ironico',
              texto:
                'Quem usa relógio noturno baseado no pico diurno de `T4` são as posições `0` a `3`! Quando `ENC5=6` dispara o ventilador, olha a pressão `Pc` passando de **3.5 MPa**.',
              fonte: [F_ENC5_NIGHT, F_SAIDA_35],
            },
          ],
        },
      ],
    },
    {
      id: 'calc-1',
      tipo: 'calculadora',
      titulo: 'Conta de Dimensionamento — Teto Real em Super Silent Mode',
      formula: 'Capacidade Real = Capacidade Nominal × (% do ENC5)',
      enunciado:
        'Numa condensadora de **30** HP (`ENC2 = B`), o cliente exige colocar o `ENC5` em posição **A** (`Super Silent 3`, que limita a capacidade máxima a **60%**). Qual a capacidade máxima real (em HP) que essa máquina vai entregar?',
      unidade: 'HP',
      respostaCorreta: 18,
      tolerancia: 0.2,
      leituras: [
        { rotulo: 'Unidade Externa (ENC2 = B)', valor: '30 HP nominais' },
        { rotulo: 'ENC5 = A (Super Silent 3)', valor: 'Limite de 60%' },
        { rotulo: 'Proteção de saída', valor: 'Sai se Pc > 3.5 MPa' },
      ],
      opcoesRapidas: [12, 15, 18, 24],
      fonte: [F_ENC2_TAB, F_ENC5_SUPER, F_SAIDA_35],
      explicacaoSucesso: [
        {
          quem: 'bia',
          emocao: 'animado',
          texto:
            'Na ponta do lápis! **60%** de 30 dá 18 cavalos reais — se o prédio demandar mais que isso à noite, a máquina vai parecer "fraca" sem ter defeito nenhum!',
          fonte: F_ENC5_SUPER,
        },
      ],
      explicacaoErro: [
        {
          quem: 'simon',
          emocao: 'bem-humorado',
          texto:
            'Multiplica os 30 cavalos nominais por **60%** (`30 × 0,60`): o teto cai pra 18 cavalos. Sempre cheque a carga noturna antes de ativar Super Silent!',
          fonte: F_ENC5_SUPER,
        },
      ],
    },

    // ── 5. CAUSO DE OBRA & MITOS ────────────────────────────────────────────
    {
      id: 'causo-1',
      tipo: 'causo',
      titulo: 'O Hotel que Comprou 24HP e Só Recebia 12HP Toda Noite',
      fonte: [F_SUPER_24, F_ENC5_SUPER],
      falas: [
        {
          quem: 'simon',
          emocao: 'bem-humorado',
          texto:
            'Um hotel chamou a gente dizendo que o VRF de **24HP** gelava bem de tarde, mas à noite com os quartos cheios não dava conta. A equipe anterior já queria trocar compressor.',
          fonte: F_SUPER_24,
        },
        {
          quem: 'juninho',
          emocao: 'rindo',
          texto:
            'Aposto meu almoço que alguém girou o `ENC5` pra `B` achando que era só "modo silencioso" sem ver a tabela!',
        },
        {
          quem: 'simon',
          emocao: 'aprovando',
          texto:
            'Ganhou o almoço! Tava cravado em `ENC5 = B` (Super Silent 4 — **50%** de capacidade): a condensadora de **24HP** estava algemada em **12HP** máximos!',
          fonte: F_SUPER_24,
        },
        {
          quem: 'bia',
          emocao: 'confiante',
          texto:
            'Ajustamos pra `ENC5 = 0` (Night Silent — mantém **100%** da capacidade reduzindo só o ventilador), os quartos gelaram e o vizinho continuou dormindo tranquilo!',
          fonte: F_ENC5_NIGHT,
        },
      ],
    },
    {
      id: 'mito-1',
      tipo: 'mitoVerdade',
      afirmacao:
        'Posso girar o encoder ENC2 em campo para uma posição maior caso o cliente precise de mais potência no prédio.',
      verdade: false,
      fonte: F_ENC2,
      explicacao: [
        {
          quem: 'simon',
          emocao: 'alerta',
          texto:
            'Mito perigosíssimo! `ENC2` é factory-set — mexer nele manda frequências erradas ao compressor, gerando `xH4`, `P4`/`H6` e dano permanente!',
          fonte: F_ENC2,
        },
      ],
    },
    {
      id: 'mito-2',
      tipo: 'mitoVerdade',
      afirmacao:
        'Em sistemas multi-módulo, apenas UMA unidade externa pode ficar com ENC1 = 0 (Master); as demais ficam em 1 e 2.',
      verdade: true,
      fonte: F_ENC1,
      explicacao: [
        {
          quem: 'bia',
          emocao: 'aprovando',
          texto:
            'Verdade! Um único Master (`0`), Slave 1 (`1`) e Slave 2 (`2`) — e esses endereços permanecem fixos mesmo durante o Duty Cycling.',
          fonte: F_ENC1,
        },
      ],
    },

    // ── 6. FILOSOFIA DE BALCÃO (GRACE HOPPER) ───────────────────────────────
    {
      id: 'filo-1',
      tipo: 'filosofia',
      titulo: 'Grace Hopper na Placa Principal: Ler a Documentação Antes de Virar Chave',
      principio:
        'Configurar chaves por palpite transforma engenharia de precisão em roleta russa — um único clique no encoder errado invalida toda a mecânica.',
      falas: [
        {
          quem: 'marta',
          emocao: 'filosofico',
          texto:
            'O forno novo da padaria tem seis botões parecidos. Quem sai apertando "no instinto" porque sempre fez assim no forno velho só descobre o botão de limpeza quando torra a fornada inteira.',
        },
        {
          quem: 'simon',
          emocao: 'filosofico',
          texto:
            'A almirante Grace Hopper dizia que a frase mais perigosa da técnica é "sempre fizemos assim". Na placa do TVR Pro CO, respeitar switches reservados, nunca tocar no `ENC2` e saber o limite de cada `ENC5` separa o profissional do curioso.',
          fonte: [F_RES, F_ENC2, F_ENC5_SUPER],
        },
      ],
    },

    // ── 7. QUIZ FINAL ───────────────────────────────────────────────────────
    {
      id: 'desafio-1',
      tipo: 'quiz',
      enunciado:
        'Qual regra de Field Settings na Main PCB está 100% correta segundo o manual?',
      fonte: [F_ENC2, F_ENC3, F_S8_2, F_SAIDA_35],
      opcoes: [
        {
          id: 'a',
          texto:
            'ENC2 é factory-set (intocável); ENC3+S12 definem de 0 a 64 IDUs; S8-2 reduz startup de 12 para 7 min só em obra estável; Pc > 3.5 MPa cancela Silent Mode automaticamente.',
          correta: true,
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto:
                'Gabarito limpo! `ENC2` intocável, `ENC3+S12` (0 a 64 IDUs), `S8-2` (12 → 7 min só em obra estável) e saída automática do Silent Mode acima de **3.5 MPa**!',
              fonte: [F_ENC2, F_ENC3, F_S8_2, F_SAIDA_35],
            },
          ],
        },
        {
          id: 'b',
          texto:
            'ENC2 deve ser ajustado em campo conforme a carga térmica, e S5/S7 definem o número de evaporadoras.',
          feedback: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto:
                'Duplo erro crítico! `ENC2` nunca muda em campo, `S5`/`S7` são switches reservados e quem define nº de IDUs é `ENC3 + S12`.',
              fonte: [F_ENC2, F_RES, F_ENC3],
            },
          ],
        },
        {
          id: 'c',
          texto:
            'Super Silent 4 (ENC5=B) mantém 100% da capacidade e nunca desativa mesmo se a pressão Pc disparar.',
          feedback: [
            {
              quem: 'simon',
              emocao: 'ironico',
              texto:
                '`ENC5=B` derruba a capacidade pra **50%**, e qualquer modo silencioso sai automaticamente se `Pc` passar de **3.5 MPa**!',
              fonte: [F_ENC5_SUPER, F_SAIDA_35],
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
        'Quer a tabela completa de todos os DIP switches, posições do `ENC2` (`0` a `B`) e os 14 modos do `ENC5`? Abre **Tabelas**.',
      alvo: { aba: 'tabelas' },
    },
    {
      id: 'saideira',
      tipo: 'saideira',
      pontos: [
        '**Intocáveis:** switches reservados (`S5`, `S6-1`, `S7`, `S8-1`, `S8-3`) e `ENC2` (capacidade factory-set) nunca devem ser alterados em campo.',
        '**Endereços e startup:** `ENC1` (`0`=Master único, `1`/`2`=Slaves), `ENC3+S12` (0–64 IDUs) e `S8-2` (só mude para 7 min se a obra estiver estável).',
        '**Modos silenciosos (`ENC5`):** `0–3` e `5–7` mantêm **100%** de capacidade; `8–B` derrubam até **50%**; acima de **3.5 MPa**, o sistema sai do modo silencioso sozinho.',
      ],
      proxima:
        'Na Parte 5 (Tópico 05-01) vamos explorar a caixa elétrica de duas camadas, as portas CN e o poder do menu System Check!',
      fonte: [F_RES, F_ENC2, F_ENC1, F_ENC3, F_S8_2, F_ENC5_NIGHT, F_ENC5_SUPER, F_SAIDA_35],
    },
  ],
};
