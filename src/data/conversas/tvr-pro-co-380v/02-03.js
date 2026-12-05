// src/data/conversas/tvr-pro-co-380v/02-03.js
// Roteiro C.A.F.É. v2 — Curso TVR Pro CO 380V · Tópico 02-03
// Fluxo de Refrigerante (Cooling vs Oil Return), 3 Estados, 4 Estados IDUs, 300 Steps e Heráclito.

const F_MODOS = {
  campo: 'conteudo_html',
  trecho:
    'Cooling Operation (Operação de Refrigeração): O modo normal de trabalho. O refrigerante percorre o ciclo completo: compressão → condensação → expansão → evaporação → retorno ao compressor. Oil Return Operation in Cooling Mode (Retorno de Óleo): Um modo periódico e automático que o sistema executa para garantir que o óleo lubrificante retorne das evaporadoras e tubulações de campo para o compressor.',
};
const F_ESTADOS_IDU = {
  campo: 'conteudo_html',
  trecho:
    'Estado 3 — Unit OFF: A unidade está desligada. A EXV fecha completamente (0 steps), impedindo passagem de refrigerante. O ventilador para. Estado 4 — Unit ON / Thermostat OFF: O ambiente atingiu a temperatura de setpoint. O termostato desativa a refrigeração, mas o ventilador continua ligado para circulação de ar. A EXV fecha completamente.',
};
const F_OIL_300 = {
  campo: 'conteudo_html',
  trecho:
    'Estado 3 (Unit OFF): A EXV abre para 300 steps (parcialmente). O ventilador permanece desligado. O objetivo não é climatizar, mas circular refrigerante para arrastar o óleo. Estado 4 (Thermostat OFF): A EXV abre para 300 steps. O ventilador permanece ligado, pois a unidade está nominalmente "ligada".',
};
const F_STEPS = {
  campo: 'conteudo_html',
  trecho:
    '0 steps = Válvula completamente fechada 300 steps = Abertura parcial específica para retorno de óleo 480-500 steps (típico) = Abertura plena durante refrigeração máxima',
};
const F_NAO_INTERR = {
  campo: 'infobox_campo',
  trecho:
    'Se o técnico desligar o sistema durante um ciclo de Oil Return (identificável pela abertura das EXVs a 300 steps em unidades inativas), o óleo que estava sendo retornado ficará retido na tubulação de campo.',
};
const F_300_NORMAL = {
  campo: 'infobox_campo',
  trecho:
    'Se durante uma inspeção o técnico observa (via menu de diagnóstico da placa) que as EXVs de unidades desligadas estão com abertura de 300 steps, isso é comportamento normal durante o ciclo de Oil Return. NÃO tente "corrigir" forçando a EXV para 0 steps.',
};
const F_VRF_ECON = {
  campo: 'infobox_campo',
  trecho:
    'Em um sistema com 10 evaporadoras, se apenas 3 estão demandando refrigeração (estados 1/2), as outras 7 fecham suas EXVs (estados 3/4) e o compressor reduz automaticamente sua frequência (via inverter) para produzir apenas o volume necessário. Isso resulta em economia de energia de 30-50% em comparação com sistemas de capacidade fixa.',
};
const F_TEMPS = {
  campo: 'infobox_campo',
  trecho:
    'Tubulação de descarga (estado 1): Deve estar QUENTE (60-100°C) — se estiver morna, o compressor pode estar com válvulas danificadas. Tubulação de líquido (estado 2): Deve estar MORNA a QUENTE (35-50°C) — se estiver fria, indica flash gas na linha de líquido. Tubulação de sucção (estado 3): Deve estar FRIA com condensação superficial — se estiver gelada com gelo, indica superheat muito baixo e risco de liquid slugging.',
};
const F_CHASSI_24 = {
  campo: 'conteudo_html',
  trecho:
    '24-30HP (Figures 2-3.5 e 2-3.6) Cooling: 2 compressores + 2 acumuladores (11, 11). Cada compressor tem seu próprio acumulador de proteção.',
};

export default {
  schema: 1,
  cursoId: 'tvr-pro-co-380v',
  aulaId: '02-03',
  status: 'publicado',
  revisao: {
    tecnica: 'Simon Souza — Padrão C.A.F.É. v2',
    data: '2026-12-05',
  },
  cenario: 'obra-forro',
  duracaoMin: 11,
  beats: [
    // ── 1. CONFLITO (IN MEDIA RES) ──────────────────────────────────────────
    {
      id: 'cena-1',
      tipo: 'cena',
      texto:
        'Sexta, 15h40 num edifício corporativo. Juninho lê o menu de diagnóstico da condensadora e arregala os olhos: "Simon, tem sete evaporadoras desligadas nos andares vazios e TODAS abriram a EXV em 300 steps! Vou derrubar o disjuntor!"',
      fonte: F_300_NORMAL,
    },
    {
      id: 'fala-1',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'alerta',
      texto:
        'Tira o dedo desse disjuntor agora! Se você derrubar a máquina no meio de um Oil Return, todo o óleo que tava voltando pro cárter fica preso no meio da tubulação!',
      fonte: F_NAO_INTERR,
    },
    {
      id: 'fala-2',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'surpreso',
      texto:
        'Espera... então evaporadora **desligada** abrir a `EXV` em 300 steps não é placa maluca? Achei que máquina desligada ficava sempre em 0 steps!',
      fonte: [F_ESTADOS_IDU, F_300_NORMAL],
    },
    {
      id: 'fala-3',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'didatico',
      texto:
        'No modo Cooling normal, sim: unidade desligada (Estado 3) ou em termostato off (Estado 4) fecha a EXV em 0 steps. Mas no modo **Oil Return**, o jogo muda de propósito!',
      fonte: [F_ESTADOS_IDU, F_OIL_300],
    },
    {
      id: 'fala-4',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'bem-humorado',
      texto:
        'Em linhas VRF longas, o óleo vai se escondendo nas salas paradas. Aí a placa manda abrir a EXV dessas salas em 300 steps só pra passar um jato de refrigerante e varrer o óleo de volta pro compressor!',
      fonte: F_OIL_300,
    },
    {
      id: 'fala-5',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'rindo',
      texto:
        'Nossa, quase fiz um "serviço de utilidade negativa" derrubando o disjuntor! E o ventilador da sala desligada liga junto pra gelar o cliente fantasma?',
    },

    // ── 2. APOSTA ───────────────────────────────────────────────────────────
    {
      id: 'aposta-1',
      tipo: 'escolha',
      pergunta:
        'Durante o ciclo de **Oil Return**, o que acontece com uma evaporadora no Estado 3 (`Unit OFF`) versus uma no Estado 4 (`Unit ON / Thermostat OFF`)?',
      fonte: [F_OIL_300, F_ESTADOS_IDU],
      opcoes: [
        {
          id: 'a',
          texto:
            'Ambas abrem a EXV para 300 steps; na Unit OFF o ventilador segue OFF, e na Thermostat OFF o ventilador segue ON.',
          ideal: true,
          reacao: [
            {
              quem: 'bia',
              emocao: 'animado',
              texto:
                'Cirúrgico! O objetivo é arrastar óleo, não climatizar sala vazia: as duas abrem 300 steps, mas o ventilador respeita quem está desligado (OFF) e quem estava circulando ar (ON).',
              fonte: F_OIL_300,
            },
          ],
        },
        {
          id: 'b',
          texto: 'Ambas ficam travadas em 0 steps enquanto só as salas ligadas fazem o retorno de óleo.',
          reacao: [
            {
              quem: 'simon',
              emocao: 'ironico',
              texto:
                'Se ficassem em 0 steps, o óleo preso justamente nas salas inativas nunca mais voltava pro cárter! No Oil Return, Estados 3 e 4 abrem para 300 steps.',
              fonte: F_OIL_300,
            },
          ],
        },
        {
          id: 'c',
          texto: 'Ambas abrem 500 steps com ventilador no máximo para congelar a sala.',
          reacao: [
            {
              quem: 'bia',
              emocao: 'rindo',
              texto:
                'Abertura plena (480-500 steps) é refrigeração máxima! No Oil Return, as inativas abrem parcialmente em 300 steps e a `Unit OFF` mantém o ventilador desligado.',
              fonte: [F_OIL_300, F_STEPS],
            },
          ],
        },
      ],
    },

    // ── 3. FÍSICA DO FLUXO NO GUARDANAPO ────────────────────────────────────
    {
      id: 'fala-6',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'didatico',
      texto:
        'Relembra o coração do VRF em Cooling normal: 10 salas instaladas, só 3 pedindo frio? As outras 7 fecham a EXV (0 steps) e o inverter reduz a frequência — economia de **30-50%** frente a sistema fixo!',
      fonte: [F_VRF_ECON, F_ESTADOS_IDU],
    },
    {
      id: 'fala-7',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'confiante',
      texto:
        'E dá pra diagnosticar o ciclo no tato técnico das temperaturas: descarga quente (**60-100°C**), linha de líquido morna a quente (**35-50°C**) e sucção fria suando sem virar picolé.',
      fonte: F_TEMPS,
    },
    {
      id: 'fala-8',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'pensativo',
      texto:
        'E se eu encostar o termômetro na linha de líquido e ela estiver **fria** em vez de **35-50°C**? É sinal de que tá gelando demais e tá ótimo?',
      fonte: F_TEMPS,
    },
    {
      id: 'fala-9',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'alerta',
      texto:
        'Pelo contrário! Linha de líquido fria denuncia **flash gas** (expansão prematura antes da hora). E sucção com gelo denuncia superheat baixo demais e risco de golpe de líquido no compressor!',
      fonte: F_TEMPS,
    },

    // ── 4. INSPEÇÃO VISUAL & CÁLCULO PRÁTICO ────────────────────────────────
    {
      id: 'insp-1',
      tipo: 'inspecao',
      titulo: 'Inspeção de Fluxo — Cooling Normal vs. Oil Return',
      imagem: '/images/academia/trane-tvrpro-co/parte-02/topico02-03/infografico.jpg',
      enunciado:
        'Compara os dois lados do diagrama (Cooling à esquerda e Oil Return à direita). Você pega a sucção cheia de gelo e a descarga só morna numa unidade **24-30HP**. Qual leitura está correta?',
      fonte: [F_TEMPS, F_CHASSI_24, F_300_NORMAL],
      pontos: [
        {
          id: 'p1',
          rotulo: 'Sucção com gelo = superheat muito baixo (risco de golpe de líquido); descarga morna = suspeitar de válvulas do compressor',
          correta: true,
          feedback: [
            {
              quem: 'bia',
              emocao: 'animado',
              texto:
                'Leitura clínica perfeita! Descarga normal roda em **60-100°C** (morna acusa perda de compressão/válvulas) e sucção com gelo alerta superheat baixíssimo e risco de liquid slugging!',
              fonte: F_TEMPS,
            },
          ],
        },
        {
          id: 'p2',
          rotulo: 'Sucção congelada é sinal positivo de que o ciclo de Oil Return (300 steps) está funcionando bem',
          correta: false,
          feedback: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto:
                'Jamais! Sucção deve ficar fria com condensação leve; gelo na sucção indica superheat muito baixo e risco de liquid slugging.',
              fonte: F_TEMPS,
            },
          ],
        },
        {
          id: 'p3',
          rotulo: 'Basta forçar as EXVs de 300 steps para 0 steps no menu durante o Oil Return',
          correta: false,
          feedback: [
            {
              quem: 'bia',
              emocao: 'serio',
              texto:
                'Nunca force 300 steps para 0 steps durante Oil Return — essa abertura parcial é vital para salvar a lubrificação dos compressores!',
              fonte: F_300_NORMAL,
            },
          ],
        },
      ],
    },
    {
      id: 'calc-1',
      tipo: 'calculadora',
      titulo: 'Conta de Diagnóstico — Abertura Total nas Inativas em Oil Return',
      formula: 'Steps totais (inativas) = (IDUs totais − IDUs ativas) × 300',
      enunciado:
        'Num andar com **10** evaporadoras, apenas **3** estão demandando refrigeração (Estados 1/2). O sistema dispara um ciclo de **Oil Return** e abre cada evaporadora inativa para **300** steps. Qual a soma de steps comandados só nas unidades inativas?',
      unidade: 'steps',
      respostaCorreta: 2100,
      tolerancia: 1,
      leituras: [
        { rotulo: 'Total de evaporadoras', valor: '10 unidades' },
        { rotulo: 'Ativas (Normal control)', valor: '3 unidades' },
        { rotulo: 'Abertura por IDU inativa', valor: '300 steps' },
      ],
      opcoesRapidas: [900, 1500, 2100, 3000],
      fonte: [F_VRF_ECON, F_OIL_300],
      explicacaoSucesso: [
        {
          quem: 'simon',
          emocao: 'animado',
          texto:
            'Na mosca! `10 − 3 = 7` unidades inativas × `300` steps = 2.100 steps somados no barramento só pra arrastar o óleo de volta pro cárter!',
          fonte: [F_VRF_ECON, F_OIL_300],
        },
      ],
      explicacaoErro: [
        {
          quem: 'bia',
          emocao: 'bem-humorado',
          texto:
            'Primeiro acha as inativas: `10 − 3 = 7` evaporadoras em Estado 3/4. Cada uma abre `300` steps no Oil Return: `7 × 300` = 2.100 steps!',
          fonte: [F_VRF_ECON, F_OIL_300],
        },
      ],
    },

    // ── 5. CAUSO DE OBRA & MITOS ────────────────────────────────────────────
    {
      id: 'causo-1',
      tipo: 'causo',
      titulo: 'O Zelador que Resetava o VRF Toda Tarde Quando Ouvia o Gás Chiando na Sala Vazia',
      fonte: [F_NAO_INTERR, F_OIL_300],
      falas: [
        {
          quem: 'simon',
          emocao: 'bem-humorado',
          texto:
            'Numa clínica, o compressor começou a bater metal seco em menos de um ano. Ninguém entendia — carga certa, vácuo lindo, sensores perfeitos.',
        },
        {
          quem: 'juninho',
          emocao: 'curioso',
          texto:
            'Ué, se tava tudo certo na instalação, como é que o compressor ficou sem óleo?',
        },
        {
          quem: 'simon',
          emocao: 'ironico',
          texto:
            'Fui conversar com o zelador: toda vez que ele ouvia chiado de refrigerante nas salas desligadas (as EXVs abrindo a 300 steps no Oil Return!), ele achava que o sistema tinha "bugado" e desligava o disjuntor!',
          fonte: [F_NAO_INTERR, F_OIL_300],
        },
        {
          quem: 'bia',
          emocao: 'aprovando',
          texto:
            'Ele interrompia o Oil Return todo dia e deixava o óleo aprisionado no forro. Explicamos o ciclo, colamos um aviso no quadro e o problema desapareceu!',
          fonte: F_NAO_INTERR,
        },
      ],
    },
    {
      id: 'mito-1',
      tipo: 'mitoVerdade',
      afirmacao:
        'Ver EXVs de evaporadoras desligadas em 300 steps no menu de diagnóstico é defeito e exige forçar o fechamento para 0 steps.',
      verdade: false,
      fonte: F_300_NORMAL,
      explicacao: [
        {
          quem: 'bia',
          emocao: 'alerta',
          texto:
            'Mito! Durante o ciclo de Oil Return, 300 steps nas unidades desligadas é comportamento normal e protege o compressor contra falta de lubrificação.',
          fonte: F_300_NORMAL,
        },
      ],
    },
    {
      id: 'mito-2',
      tipo: 'mitoVerdade',
      afirmacao:
        'Uma linha de líquido fria ao toque (em vez de morna a quente entre 35-50°C) indica flash gas na linha de líquido.',
      verdade: true,
      fonte: F_TEMPS,
      explicacao: [
        {
          quem: 'simon',
          emocao: 'aprovando',
          texto:
            'Verdade! O estado 2 (líquido de alta) deve ficar entre **35-50°C**; se ficou frio antes da evaporadora, está expandindo prematuramente (flash gas)!',
          fonte: F_TEMPS,
        },
      ],
    },

    // ── 6. FILOSOFIA DE BALCÃO (HERÁCLITO) ──────────────────────────────────
    {
      id: 'filo-1',
      tipo: 'filosofia',
      titulo: 'Heráclito na Linha Frigorígena: Tudo Flui — Menos Óleo Parado no Forro',
      principio:
        'Em sistemas dinâmicos, movimento periódico não é desperdício: é o que impede a estagnação silenciosa que destrói a máquina por dentro.',
      falas: [
        {
          quem: 'marta',
          emocao: 'filosofico',
          texto:
            'O fermento natural na geladeira parece parado, mas se você nunca mexe nem alimenta, ele morre caladinho sem avisar. Coisa viva precisa circular.',
        },
        {
          quem: 'simon',
          emocao: 'filosofico',
          texto:
            'Heráclito dizia que tudo flui, Dona Marta. No VRF, o segredo da economia de **30-50%** é fechar fluxo onde ninguém precisa — mas o segredo da vida longa é o Oil Return abrir 300 steps pra nada ficar estagnado no cobre.',
          fonte: [F_VRF_ECON, F_OIL_300],
        },
      ],
    },

    // ── 7. QUIZ FINAL ───────────────────────────────────────────────────────
    {
      id: 'desafio-1',
      tipo: 'quiz',
      enunciado:
        'Qual diagnóstico combina corretamente os estados do refrigerante e a lógica do Oil Return no TVR Pro CO?',
      fonte: [F_TEMPS, F_OIL_300, F_NAO_INTERR],
      opcoes: [
        {
          id: 'a',
          texto:
            'Descarga 60-100°C, líquido 35-50°C, sucção fria sem gelo; no Oil Return, IDUs inativas abrem 300 steps e o ciclo nunca deve ser interrompido.',
          correta: true,
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto:
                'Nota 10! Descarga (**60-100°C**), líquido (**35-50°C**), sucção fria sem gelo, e Oil Return intocável abrindo 300 steps nas inativas!',
              fonte: [F_TEMPS, F_OIL_300, F_NAO_INTERR],
            },
          ],
        },
        {
          id: 'b',
          texto:
            'Descarga 35-50°C, líquido congelando, sucção 60-100°C; no Oil Return, todas as IDUs fecham em 0 steps.',
          feedback: [
            {
              quem: 'bia',
              emocao: 'rindo',
              texto:
                'Essa máquina tá trabalhando ao contrário! Descarga é **60-100°C**, líquido é **35-50°C**, sucção é fria sem gelo e Oil Return abre 300 steps nas inativas.',
              fonte: [F_TEMPS, F_OIL_300],
            },
          ],
        },
        {
          id: 'c',
          texto:
            'Sempre desligar o disjuntor ao ver 300 steps em unidade OFF para economizar energia.',
          feedback: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto:
                'Receita pra fundir compressor! Desligar durante o Oil Return aprisiona o óleo nas evaporadoras e tubulações de campo.',
              fonte: F_NAO_INTERR,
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
        'Quer a tabela completa dos 4 estados das unidades internas (Cooling vs. Oil Return) e a faixa de abertura em steps? Abre **Tabelas**.',
      alvo: { aba: 'tabelas' },
    },
    {
      id: 'saideira',
      tipo: 'saideira',
      pontos: [
        '**Cooling Normal:** IDUs ativas modulam a EXV; inativas (Estados 3 e 4) fecham em 0 steps, gerando economia de **30-50%**.',
        '**Oil Return:** IDUs inativas abrem a EXV para 300 steps (sem ligar o fan da Unit OFF) para arrastar o óleo de volta — nunca interrompa!',
        '**Termômetro de campo:** descarga **60-100°C**, líquido **35-50°C** (fria = flash gas) e sucção fria sem gelo (gelo = risco de liquid slugging).',
      ],
      proxima:
        'Na Parte 3 (Tópico 03-01) entramos no cérebro eletrônico da placa: sequência de partida, tempos de atraso e controle do ventilador por pressão!',
      fonte: [F_VRF_ECON, F_ESTADOS_IDU, F_OIL_300, F_NAO_INTERR, F_TEMPS],
    },
  ],
};
