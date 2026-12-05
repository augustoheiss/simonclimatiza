// src/data/conversas/tvr-pro-co-380v/03-01.js
// Roteiro C.A.F.É. v2 — Curso TVR Pro CO 380V · Tópico 03-01
// 5 Blocos de Controle, Atraso 12 min / 7 min / 0 min pós-Oil Return, Rampa 1 rps/s, Fan Pc e Gene Kranz.

const F_BLOCOS = {
  campo: 'tabelas_html',
  trecho:
    'Os 5 Blocos de Controle do Sistema Bloco Nome Função 1 Stop Operation Condições de parada e permanência em parada 2 Startup Control Sequência de inicialização dos componentes 3 Normal Operation Control Controle em regime permanente 4 Protection Control Monitoramento de limites e acionamento de proteções 5 Special Control Oil return e duty cycling',
};
const F_STOP = {
  campo: 'conteudo_html',
  trecho:
    'O sistema NÃO reinicia automaticamente em caso de erro grave (H5, H6, C7). 2. System stops (Parada por setpoint): A temperatura configurada foi atingida em todas as unidades internas ativas. Não há erro — reinicia automaticamente quando a temperatura sobe acima do setpoint + histerese.',
};
const F_12MIN = {
  campo: 'infobox_campo',
  trecho:
    'Quando o sistema TVR Pro CO é energizado pela primeira vez (ou após um reset completo da placa master), os compressores NÃO iniciam por 12 minutos. Isso é comportamento normal — a placa master está fazendo a busca de endereços (address search) para mapear todas as unidades internas conectadas ao barramento.',
};
const F_7MIN = {
  campo: 'infobox_campo',
  trecho:
    'Após qualquer parada do compressor (por erro, por setpoint atingido, ou por redução de carga), o sistema impõe um atraso mínimo de 7 minutos antes de religar. Isso é para equalizar a pressão no circuito frigorígeno e evitar partida com alta pressão diferencial, que pode danificar o compressor. A única exceção é o reinício após oil return, que é imediato.',
};
const F_RAMPA = {
  campo: 'conteudo_html',
  trecho:
    'BP1/BP2 (Inverter compressors): Controlados conforme a demanda de carga. Frequência aumentada em incrementos de 1 step/s (1 rps por segundo).',
};
const F_EXVA = {
  campo: 'infobox_campo',
  trecho:
    'A válvula de expansão eletrônica principal (EXVA) opera em um range de 0 steps (totalmente fechada) a 3000 steps (totalmente aberta). Durante a partida, a posição é controlada pela temperatura de descarga.',
};
const F_FAN_PC = {
  campo: 'tabelas_html',
  trecho:
    'Limiares de Pressão de Descarga para Controle de Fan Condição Limiar (Pc) Ação no Fan Pressão alta Pc ≥ 2.7 MPa +1 step velocidade Pressão normal 2.1 < Pc < 2.7 MPa Sem alteração Pressão baixa Pc ≤ 2.1 MPa -1 step velocidade',
};
const F_FAN_90S = {
  campo: 'infobox_campo',
  trecho:
    'Após a partida do sistema, nos primeiros 90 segundos os ventiladores operam em velocidade fixa. Depois dos 90s, o técnico deve perceber mudanças sutis de velocidade a cada ~10 segundos enquanto o sistema ajusta com base na pressão Pc.',
};
const F_TIMELINE = {
  campo: 'tabelas_html',
  trecho:
    'Busca de endereços (primeiro boot) 12 min Master busca todas as IDUs Atraso mínimo de reinício 7 min Após qualquer parada (exceto oil return) SV4 — primeiro open após partida 200 s (3 min 20 s) Timer fixo Fan — velocidade fixa inicial 90 s Antes de entrar em controle por Pc Fan — intervalo de verificação de Pc 10 s Após os 90s iniciais',
};

export default {
  schema: 1,
  cursoId: 'tvr-pro-co-380v',
  aulaId: '03-01',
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
        'Segunda, 11h00 no startup de um prédio novo. Disjuntor ligado há exatos cinco minutos. Silêncio absoluto na condensadora. O engenheiro da construtora já bate o pé impaciente: "Essa máquina veio queimada da fábrica!"',
    },
    {
      id: 'fala-1',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'assustado',
      texto:
        'Simon, o cliente tá me fuzilando com o olhar! Já fazem cinco minutos que subi o disjuntor, tem tensão nos bornes e o compressor nem ronca. Reseto a placa de novo?',
    },
    {
      id: 'fala-2',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'ironico',
      texto:
        'Se você resetar agora, zera o relógio e vai ficar olhando pra cara do engenheiro mais 12 minutos! Na primeira energização, o TVR Pro CO trava a partida por 12 minutos pra fazer a busca de endereços das IDUs!',
      fonte: F_12MIN,
    },
    {
      id: 'fala-3',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'bem-humorado',
      texto:
        'Pior inimigo do comissionamento é o técnico ansioso: cada vez que ele desliga e liga o disjuntor "pra dar um tranco", a placa master começa a chamada escolar do zero!',
      fonte: F_12MIN,
    },
    {
      id: 'fala-4',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'didatico',
      texto:
        'A placa principal trabalha em 5 blocos bem claros: Stop Operation, Startup Control, Normal Operation, Protection Control e Special Control. Todo diagnóstico começa sabendo em qual bloco a máquina está.',
      fonte: F_BLOCOS,
    },
    {
      id: 'fala-5',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'curioso',
      texto:
        'Beleza, 12 minutos no primeiro boot já entendi. E depois que a máquina já está rodando e para por setpoint, ela também espera 12 minutos pra religar?',
    },

    // ── 2. APOSTA ───────────────────────────────────────────────────────────
    {
      id: 'aposta-1',
      tipo: 'escolha',
      pergunta:
        'O sistema parou por atingir o setpoint (ou por erro leve). Qual é o atraso mínimo de reinício do compressor e qual a ÚNICA exceção em que ele religa imediatamente?',
      fonte: F_7MIN,
      opcoes: [
        {
          id: 'a',
          texto: 'Mínimo de 7 minutos para equalizar pressões — exceção única: reinício após Oil Return (imediato).',
          ideal: true,
          reacao: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto:
                'Cravou! 7 minutos de equalização pra não partir contra pressão diferencial alta — e a única exceção sem espera é o reinício logo após Oil Return!',
              fonte: F_7MIN,
            },
          ],
        },
        {
          id: 'b',
          texto: 'Mínimo de 12 minutos em todas as paradas, sem exceção.',
          reacao: [
            {
              quem: 'bia',
              emocao: 'bem-humorado',
              texto:
                '12 minutos é só na primeira energização (ou reset total) para busca de endereços! Nas paradas comuns o mínimo é 7 minutos — e zero espera após Oil Return.',
              fonte: [F_12MIN, F_7MIN],
            },
          ],
        },
        {
          id: 'c',
          texto: '30 segundos em qualquer parada, desde que o cliente aperte o controle remoto.',
          reacao: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto:
                'Partir compressor em 30 segundos contra pressão alta é atestado de óbito do enrolamento! A placa impõe 7 minutos fixos (só libera imediato após Oil Return).',
              fonte: F_7MIN,
            },
          ],
        },
      ],
    },

    // ── 3. SEQUÊNCIA DE PARTIDA NO GUARDANAPO ───────────────────────────────
    {
      id: 'fala-6',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'didatico',
      texto:
        'Deu os 12 minutos e chegou o comando "Thermo on"? A coreografia é limpa: `BP1`/`BP2` aceleram em rampa suave de 1 rps por segundo, e a `EXVA` se posiciona (range de 0 a 3000 steps) olhando a descarga.',
      fonte: [F_12MIN, F_RAMPA, F_EXVA],
    },
    {
      id: 'fala-7',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'confiante',
      texto:
        'Olho no ouvido nos ventiladores DC (`FAN1`/`FAN2`): nos primeiros 90 segundos eles rodam em velocidade fixa. Depois dos 90 segundos, a placa checa a pressão de descarga `Pc` a cada 10 segundos!',
      fonte: F_FAN_90S,
    },
    {
      id: 'fala-8',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'pensativo',
      texto:
        'E qual é o gatilho da pressão `Pc` pra placa acelerar ou frear a hélice do condensador?',
    },
    {
      id: 'fala-9',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'didatico',
      texto:
        'Super lógico: `Pc` ≥ **2.7 MPa** sobe +1 step de velocidade pra rejeitar calor; `Pc` ≤ **2.1 MPa** baixa -1 step pra segurar condensação; entre **2.1** e **2.7 MPa** ela não mexe em nada!',
      fonte: F_FAN_PC,
    },

    // ── 4. INSPEÇÃO VISUAL & CÁLCULO PRÁTICO ────────────────────────────────
    {
      id: 'insp-1',
      tipo: 'inspecao',
      titulo: 'Inspeção da Sequência de Startup — Cronologia e Limiares',
      imagem: '/images/academia/trane-tvrpro-co/parte-03/topico03-01/infografico.jpg',
      enunciado:
        'Conferindo o guia de partida na tela: o compressor já partiu há 4 minutos, mas o ventilador DC não mudou um milímetro de rotação desde o início. O que suspeitar?',
      fonte: [F_FAN_90S, F_EXVA, F_STOP],
      pontos: [
        {
          id: 'p1',
          rotulo: 'Após 90s ele já devia modular a cada ~10s por Pc — checar sensor de alta pressão (3) ou circuito do motor DC',
          correta: true,
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto:
                'Ouvido clínico! Só os primeiros 90 segundos são em rotação fixa; depois de 2 a 3 minutos travado sem modular a cada 10s, investiga o transdutor de alta pressão (3) e o controle do motor DC!',
              fonte: F_FAN_90S,
            },
          ],
        },
        {
          id: 'p2',
          rotulo: 'É normal: o ventilador fica em velocidade fixa por 12 minutos inteiros',
          correta: false,
          feedback: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto:
                '12 minutos é o atraso de busca de endereços antes da partida! Depois que liga, a velocidade fixa do fan dura só 90 segundos.',
              fonte: [F_12MIN, F_FAN_90S],
            },
          ],
        },
        {
          id: 'p3',
          rotulo: 'A EXVA travada em 0 steps durante a partida é sinal de operação perfeita',
          correta: false,
          feedback: [
            {
              quem: 'simon',
              emocao: 'serio',
              texto:
                'Negativo! A `EXVA` tem range de 0 a 3000 steps e modula pela descarga — travada em 0 steps denuncia motor de passo ou placa!',
              fonte: F_EXVA,
            },
          ],
        },
      ],
    },
    {
      id: 'calc-1',
      tipo: 'calculadora',
      titulo: 'Conta de Controle — Banda Morta do Ventilador DC (Pc)',
      formula: 'Banda Morta = Pc_alta − Pc_baixa',
      enunciado:
        'Após os 90 segundos iniciais, o ventilador DC sobe +1 step se `Pc` ≥ **2.7 MPa** e reduz -1 step se `Pc` ≤ **2.1 MPa**. Entre esses dois limites ele mantém a rotação estável. Qual a largura (em MPa) dessa zona neutra?',
      unidade: 'MPa',
      respostaCorreta: 0.6,
      tolerancia: 0.05,
      leituras: [
        { rotulo: 'Gatilho aceleração (+1 step)', valor: 'Pc ≥ 2.7 MPa' },
        { rotulo: 'Gatilho redução (-1 step)', valor: 'Pc ≤ 2.1 MPa' },
        { rotulo: 'Intervalo de amostragem', valor: 'A cada 10 s (pós-90 s)' },
      ],
      opcoesRapidas: [0.3, 0.6, 1.2, 2.7],
      fonte: [F_FAN_PC, F_TIMELINE],
      explicacaoSucesso: [
        {
          quem: 'bia',
          emocao: 'animado',
          texto:
            'Perfeito! Entre **2.1 MPa** e **2.7 MPa** existe uma janela tranquila de 0,6 megapascais onde o ventilador não fica caçando rotação à toa.',
          fonte: F_FAN_PC,
        },
      ],
      explicacaoErro: [
        {
          quem: 'simon',
          emocao: 'bem-humorado',
          texto:
            'Conta de régua: tira **2.1 MPa** de **2.7 MPa** — dá exatamente 0,6 megapascais de banda morta pro motor DC trabalhar sem soluçar!',
          fonte: F_FAN_PC,
        },
      ],
    },

    // ── 5. CAUSO DE OBRA & MITOS ────────────────────────────────────────────
    {
      id: 'causo-1',
      tipo: 'causo',
      titulo: 'O Startup de Quatro Horas que Era Só 12 Minutos de Paciência',
      fonte: F_12MIN,
      falas: [
        {
          quem: 'simon',
          emocao: 'rindo',
          texto:
            'Uma equipe me ligou em pânico dizendo que o VRF novo não partia havia quase quatro horas. Perguntei o que eles estavam fazendo enquanto esperavam.',
        },
        {
          quem: 'juninho',
          emocao: 'curioso',
          texto:
            'Deixa eu adivinhar: a cada dez minutos eles desligavam e religavam o disjuntor geral pra "dar um reset"!',
        },
        {
          quem: 'simon',
          emocao: 'ironico',
          texto:
            'Acertou em cheio! Resetavam a placa master antes de fechar os 12 minutos da busca de endereços. Fizeram a máquina ficar presa no minuto zero a manhã inteira!',
          fonte: F_12MIN,
        },
        {
          quem: 'bia',
          emocao: 'aprovando',
          texto:
            'Mandei tirar a mão do quadro e ir tomar um café. Doze minutos depois, os compressores subiram redondinhos em rampa de 1 rps por segundo.',
          fonte: [F_12MIN, F_RAMPA],
        },
      ],
    },
    {
      id: 'mito-1',
      tipo: 'mitoVerdade',
      afirmacao:
        'Na primeira energização (ou após reset total da placa master), o compressor ficar 12 minutos sem partir é falha grave de placa.',
      verdade: false,
      fonte: F_12MIN,
      explicacao: [
        {
          quem: 'simon',
          emocao: 'bem-humorado',
          texto:
            'Mito clássico de startup! Esses 12 minutos são a busca obrigatória de endereços das evaporadoras no barramento. Aguarde antes de tocar no disjuntor.',
          fonte: F_12MIN,
        },
      ],
    },
    {
      id: 'mito-2',
      tipo: 'mitoVerdade',
      afirmacao:
        'Mesmo depois de um erro grave como H5, H6 ou C7, a placa sempre reinicia o sistema sozinha em 7 minutos.',
      verdade: false,
      fonte: [F_STOP, F_7MIN],
      explicacao: [
        {
          quem: 'bia',
          emocao: 'alerta',
          texto:
            'Mito perigoso! Em erros graves (`H5`, `H6`, `C7`), o sistema NÃO reinicia automaticamente — trava esperando investigação da causa raiz e reset manual.',
          fonte: F_STOP,
        },
      ],
    },

    // ── 6. FILOSOFIA DE BALCÃO (GENE KRANZ) ─────────────────────────────────
    {
      id: 'filo-1',
      tipo: 'filosofia',
      titulo: 'Gene Kranz no Comissionamento: A Contagem Regressiva Existe Pra Salvar o Voo',
      principio:
        'Temporizadores de partida e equalização não são burocracia da placa — são a engenharia protegendo o equipamento contra a pressa humana.',
      falas: [
        {
          quem: 'marta',
          emocao: 'filosofico',
          texto:
            'Pão francês precisa crescer o tempo dele antes de ir pro forno. Se eu abrir a estufa antes da hora porque a fila tá grande, só vou entregar sola de sapato.',
        },
        {
          quem: 'simon',
          emocao: 'filosofico',
          texto:
            'Gene Kranz, diretor de voo da Apollo, nunca pulava um segundo da contagem regressiva — porque a pressa na rampa destrói o foguete. Os 12 minutos de busca, os 7 de equalização e a rampa de 1 rps/s são o nosso checklist de lançamento.',
          fonte: [F_12MIN, F_7MIN, F_RAMPA],
        },
      ],
    },

    // ── 7. QUIZ FINAL ───────────────────────────────────────────────────────
    {
      id: 'desafio-1',
      tipo: 'quiz',
      enunciado:
        'Qual combinação descreve com precisão a sequência de partida (Startup Control) do TVR Pro CO?',
      fonte: [F_12MIN, F_7MIN, F_FAN_90S, F_FAN_PC, F_RAMPA],
      opcoes: [
        {
          id: 'a',
          texto:
            '12 min no primeiro boot, 7 min entre paradas (0 min pós-Oil Return), rampa de 1 rps/s, fan fixo 90s e depois modulado por Pc (≥ 2.7 MPa sobe / ≤ 2.1 MPa desce).',
          correta: true,
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto:
                'Decolagem autorizada! 12 min (busca), 7 min (equalização), 0 min pós-Oil Return, 1 rps/s e fan controlando `Pc` entre **2.1 MPa** e **2.7 MPa** após 90s!',
              fonte: [F_12MIN, F_7MIN, F_FAN_90S, F_FAN_PC, F_RAMPA],
            },
          ],
        },
        {
          id: 'b',
          texto:
            'Partida imediata ao energizar, rampa instantânea para frequência máxima e fan fixo em alta rotação o tempo todo.',
          feedback: [
            {
              quem: 'bia',
              emocao: 'rindo',
              texto:
                'Isso é compressor antigo de oficina, não VRF inverter! No TVR Pro CO tem 12 min de boot, 7 min de reinício, 1 rps/s e fan modulado por `Pc` (**2.1** a **2.7 MPa**).',
              fonte: [F_12MIN, F_7MIN, F_FAN_PC, F_RAMPA],
            },
          ],
        },
        {
          id: 'c',
          texto:
            '7 min no primeiro boot, 12 min pós-Oil Return, e fan acelera quando Pc cai abaixo de 2.1 MPa.',
          feedback: [
            {
              quem: 'simon',
              emocao: 'serio',
              texto:
                'Trocou os tempos e inverteu a física! Primeiro boot = 12 min, reinício pós-Oil Return = imediato, e `Pc` ≤ **2.1 MPa** REDUZ o fan (-1 step) pra não derrubar pressão.',
              fonte: [F_12MIN, F_7MIN, F_FAN_PC],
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
        'Quer a tabela de tempos de atraso, limiares de `Pc` do ventilador e os 5 blocos de controle sempre à mão? Abre **Tabelas**.',
      alvo: { aba: 'tabelas' },
    },
    {
      id: 'saideira',
      tipo: 'saideira',
      pontos: [
        '**Relógios do startup:** 12 min na primeira energização (busca de endereços), 7 min mínimo entre paradas — exceção única: imediato pós-Oil Return.',
        '**Rampa e EXVA:** compressores sobem a 1 rps/s; `EXVA` vai de 0 a 3000 steps controlada pela temperatura de descarga; `SV4` faz 1ª abertura em 200s.',
        '**Fan DC por Pc:** 90s em velocidade fixa, depois checa `Pc` a cada 10s (`Pc` ≥ **2.7 MPa** acelera +1 step; `Pc` ≤ **2.1 MPa** reduz -1 step).',
      ],
      proxima:
        'No Tópico 03-02 saímos da partida pra Operação Normal: modulação assimétrica do inverter, prioridade BP1/BP2, EXVA em standby e histerese dos ventiladores!',
      fonte: [F_12MIN, F_7MIN, F_RAMPA, F_EXVA, F_TIMELINE, F_FAN_PC],
    },
  ],
};
