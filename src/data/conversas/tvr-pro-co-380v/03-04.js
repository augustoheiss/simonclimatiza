// src/data/conversas/tvr-pro-co-380v/03-04.js
// Roteiro C.A.F.É. v2 — Curso TVR Pro CO 380V · Tópico 03-04
// Controle Especial: Duty Cycling (3 ciclos sem trocar endereços), Oil Return "d0" (140 min / 8h), EXVA 480 vs 2112 steps e Deming.

const F_DUTY = {
  campo: 'conteudo_html',
  trecho:
    'Em sistemas com múltiplas unidades externas (2 ou 3 módulos), o Duty Cycling é um mecanismo automático que alterna a prioridade operacional entre os módulos para prevenir a queima do compressor por desbalanceamento nos níveis de óleo.',
};
const F_DUTY_ROT = {
  campo: 'conteudo_html',
  trecho:
    'Exemplo com Master, Slave 1, Slave 2: Ciclo 1: Master=Prioridade 1, S1=2, S2=3 Ciclo 2: Master=3, S1=1, S2=2 Ciclo 3: Master=2, S1=3, S2=1 Ciclo 4: Volta ao Ciclo 1 (rotação completa) Regra fundamental: Os endereços na placa principal ("master unit", "slave unit 1", "slave unit 2") NÃO mudam. Apenas a prioridade operacional é rotacionada.',
};
const F_TRIGGERS = {
  campo: 'tabelas_html',
  trecho:
    'Triggers para Duty Cycling Trigger Descrição Após Oil Return Imediatamente após conclusão do ciclo de retorno de óleo Após Defrost Imediatamente após degelo (se aplicável) Após restart por setpoint Quando compressor reinicia após parada por temperatura atingida',
};
const F_D0_TIMER = {
  campo: 'conteudo_html',
  trecho:
    'Primeiro disparo: Quando o tempo de operação acumulado atinge 140 minutos Disparos subsequentes: A cada 8 horas de operação acumulada Abrangência: Executada para TODAS as unidades, incluindo as em standby Indicação no display: Código "d0" — NÃO é erro Timer: Acumulado, não contínuo (se opera 60min + para + opera 80min = 140min)',
};
const F_D0_INFO = {
  campo: 'infobox_campo',
  trecho:
    'O código "d0" exibido no display digital da unidade externa indica Oil Return automático. O técnico NÃO deve desligar o sistema, fazer reset, ou reportar como falha. A operação dura poucos minutos e é essencial para a longevidade dos compressores.',
};
const F_140_INFO = {
  campo: 'infobox_campo',
  trecho:
    'O timer de 140 minutos é acumulado. Se o cliente opera por períodos curtos (30 min de manhã + 30 min à tarde), o primeiro Oil Return só ocorre quando a soma total atingir 140 min. Pode levar vários dias em uso intermitente.',
};
const F_EXVA_480 = {
  campo: 'infobox_campo',
  trecho:
    'Não confundir as posições: EXVA a 480 steps é o valor durante Oil Return (módulos operando em frequência fixa). EXVA a 2112 steps é quando TODOS os módulos estão em standby completo. Se o técnico verificar EXVA em 480 steps com display mostrando "d0", tudo está normal.',
};
const F_IDU_OIL = {
  campo: 'tabelas_html',
  trecho:
    'Controle IDU durante Oil Return (Table 3-6.2) Estado IDU Fan EXV Thermo on (demandando) Conforme controle remoto Normal control Standby (em espera) Off 300 steps Thermo off (setpoint atingido) Off 300 steps',
};
const F_ODU_OIL = {
  campo: 'tabelas_html',
  trecho:
    'Inverter compressor A BP1 ✔ ✔ ✔ ✔ Frequência fixa Inverter compressor B BP2 — — ✔ ✔ Frequência fixa DC fan motor A FAN1 ✔ ✔ ✔ ✔ Por pressão de descarga (Pc) DC fan motor B FAN2 — — ✔ ✔ Por pressão de descarga (Pc) EXV A EXVA ✔ ✔ ✔ ✔ 480 steps (fixa)',
};
const F_CHECK_DUTY = {
  campo: 'infobox_campo',
  trecho:
    'Para confirmar que o Duty Cycling está ativo em sistema multi-módulo: (1) Antes de um Oil Return, anotar qual módulo liga primeiro em carga parcial. (2) Após o Oil Return (quando "d0" desaparece), observar qual liga primeiro na próxima demanda. Se a ordem mudou, Duty Cycling funciona.',
};

export default {
  schema: 1,
  cursoId: 'tvr-pro-co-380v',
  aulaId: '03-04',
  status: 'publicado',
  revisao: {
    tecnica: 'Simon Souza — Padrão C.A.F.É. v2',
    data: '2026-12-05',
  },
  cenario: 'resenha-pos-obra',
  duracaoMin: 11,
  beats: [
    // ── 1. CONFLITO (IN MEDIA RES) ──────────────────────────────────────────
    {
      id: 'cena-1',
      tipo: 'cena',
      texto:
        'Sexta, 18h10 na resenha pós-obra. O celular de Juninho toca desesperado: é o plantonista do prédio jurando que o VRF entrou em "erro d0", travou os compressores em frequência fixa e colou a EXVA em 480 steps.',
      fonte: [F_D0_INFO, F_EXVA_480],
    },
    {
      id: 'fala-1',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'assustado',
      texto:
        'Simon, mando o plantonista derrubar o disjuntor ou pego a maleta e corro pro prédio? Ele falou que o display tá piscando `d0` e a `EXVA` travou em 480 steps!',
      fonte: [F_D0_INFO, F_EXVA_480],
    },
    {
      id: 'fala-2',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'rindo',
      texto:
        'Senta aí e termina teu pastel! Fala pro plantonista tirar a mão do disjuntor e comemorar: `d0` NÃO é erro, é o **Oil Return automático** trabalhando bonitinho!',
      fonte: F_D0_INFO,
    },
    {
      id: 'fala-3',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'confiante',
      texto:
        'E os sintomas que ele descreveu são a assinatura exata do `d0`: compressores `BP1`/`BP2` em frequência fixa pra gerar arraste constante e `EXVA` travada em 480 steps. Só dura poucos minutos!',
      fonte: [F_ODU_OIL, F_EXVA_480, F_D0_INFO],
    },
    {
      id: 'fala-4',
      tipo: 'fala',
      quem: 'marta',
      emocao: 'bem-humorado',
      texto:
        'É igual cliente novo olhando a máquina de café fazer a limpeza automática e gritando que tá vazando água. Quem não conhece o aviso acha que tudo que pisca é tragédia.',
    },
    {
      id: 'fala-5',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'curioso',
      texto:
        'Ufa, salvei minha sexta-feira! Mas o plantonista também perguntou por que o sistema novo levou dois dias pra mostrar o primeiro `d0` se ele só liga a loja meia hora de manhã e meia hora à tarde.',
      fonte: F_140_INFO,
    },

    // ── 2. APOSTA ───────────────────────────────────────────────────────────
    {
      id: 'aposta-1',
      tipo: 'escolha',
      pergunta:
        'Qual é a regra de temporização do Oil Return (`d0`) no TVR Pro CO — tanto no primeiro disparo quanto nos ciclos seguintes?',
      fonte: [F_D0_TIMER, F_140_INFO],
      opcoes: [
        {
          id: 'a',
          texto:
            '1º disparo aos 140 minutos acumulados (não contínuos); depois, a cada 8 horas de operação acumulada, incluindo unidades em standby.',
          ideal: true,
          reacao: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto:
                'Na mosca! O timer é **acumulado** (60 min + parada + 80 min = 140 min). Depois do primeiro `d0`, repete a cada 8 horas acumuladas pra TODAS as unidades!',
              fonte: F_D0_TIMER,
            },
          ],
        },
        {
          id: 'b',
          texto: 'Só dispara se o compressor ficar 140 minutos seguidos sem parar nem um segundo.',
          reacao: [
            {
              quem: 'bia',
              emocao: 'bem-humorado',
              texto:
                'Se fosse contínuo, clínica de uso intermitente nunca faria Oil Return! O relógio soma os trechos (ex.: 30 min + 30 min por dia) até fechar 140 minutos acumulados.',
              fonte: F_140_INFO,
            },
          ],
        },
        {
          id: 'c',
          texto: 'Dispara a cada 20 minutos exatos, somente nas condensadoras que estiverem em 100% de carga.',
          reacao: [
            {
              quem: 'simon',
              emocao: 'ironico',
              texto:
                '20 minutos é o ciclo da válvula `SV4`! O modo especial `d0` dispara aos 140 min acumulados e depois a cada 8 horas acumuladas — valendo até pros módulos em standby.',
              fonte: F_D0_TIMER,
            },
          ],
        },
      ],
    },

    // ── 3. CONTROLE ESPECIAL NO GUARDANAPO ──────────────────────────────────
    {
      id: 'fala-6',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'didatico',
      texto:
        'Anota o retrato completo durante o `d0`: na condensadora, `BP1`/`BP2` ficam em frequência fixa, `EXVA` vai pra 480 steps fixos, fans seguem por `Pc` e `SV2`/`SV4`/`SV7` em controle normal.',
      fonte: F_ODU_OIL,
    },
    {
      id: 'fala-7',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'didatico',
      texto:
        'E dentro das salas: quem tá em Thermo on segue normal; quem tá em Standby ou Thermo off fica com Fan OFF e abre a EXV em 300 steps pra arrastar o óleo retido!',
      fonte: F_IDU_OIL,
    },
    {
      id: 'fala-8',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'pensativo',
      texto:
        'E o outro algoritmo da Parte 3 — o **Duty Cycling** em sistemas de 2 ou 3 módulos — quando ele gira a prioridade e como eu provo pro cliente que tá funcionando?',
    },
    {
      id: 'fala-9',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'confiante',
      texto:
        'Ele roda logo após Oil Return, após Defrost ou após restart por setpoint! Pra testar em campo: anota quem liga 1º antes do `d0`, espera o `d0` acabar e vê quem liga 1º depois — a prioridade muda sem nunca mudar os endereços Master/Slaves!',
      fonte: [F_TRIGGERS, F_DUTY_ROT, F_CHECK_DUTY],
    },

    // ── 4. INSPEÇÃO DE CAMPO & CÁLCULO PRÁTICO ──────────────────────────────
    {
      id: 'insp-1',
      tipo: 'inspecao',
      titulo: 'Inspeção de Campo — Checklist do Bloco Special Control (d0 + Duty Cycling)',
      enunciado:
        'Você acompanha um sistema de 3 módulos (Master, Slave 1 e Slave 2) no telhado. O display acabou de sair de `d0` e, na próxima carga parcial, o Slave 1 partiu antes do Master. Qual leitura está correta?',
      fonte: [F_DUTY_ROT, F_CHECK_DUTY, F_D0_INFO],
      pontos: [
        {
          id: 'p1',
          rotulo: 'Duty Cycling funcionando perfeitamente: a prioridade rotacionou após o Oil Return mantendo Master e Slaves com os mesmos endereços',
          correta: true,
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto:
                'Prova de campo concluída! Do Ciclo 1 (Master=1, S1=2, S2=3) passou pro Ciclo 2 (S1=1, S2=2, Master=3) — óleo equilibrado e endereços intactos!',
              fonte: [F_DUTY_ROT, F_CHECK_DUTY],
            },
          ],
        },
        {
          id: 'p2',
          rotulo: 'Erro de endereçamento na placa: o Master sempre tem obrigação de ligar primeiro em todos os ciclos',
          correta: false,
          feedback: [
            {
              quem: 'bia',
              emocao: 'bem-humorado',
              texto:
                'Não! O Master continua Master pra comunicação, mas na rotação do Duty Cycling ele pode perfeitamente virar prioridade 2 ou 3 pra equalizar óleo e horas de uso!',
              fonte: F_DUTY_ROT,
            },
          ],
        },
        {
          id: 'p3',
          rotulo: 'Falha grave causada pelo erro d0 — precisa resetar o disjuntor dos três módulos',
          correta: false,
          feedback: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto:
                '`d0` não é erro — é o Oil Return automático que acabou de disparar a troca de turno do Duty Cycling!',
              fonte: [F_D0_INFO, F_TRIGGERS],
            },
          ],
        },
      ],
    },
    {
      id: 'calc-1',
      tipo: 'calculadora',
      titulo: 'Conta de Diagnóstico — EXVA em Standby Total vs. Oil Return (d0)',
      formula: 'Diferença (steps) = EXVA_standby − EXVA_oil_return',
      enunciado:
        'No menu de diagnóstico, a `EXVA` mostra **2112** steps quando todos os módulos estão em standby total, mas cai para uma posição fixa de **480** steps durante o modo `d0` (Oil Return). Qual a diferença exata de abertura (em steps) entre esses dois estados?',
      unidade: 'steps',
      respostaCorreta: 1632,
      tolerancia: 1,
      leituras: [
        { rotulo: 'EXVA — Standby Total', valor: '2112 steps (352×6)' },
        { rotulo: 'EXVA — Oil Return (d0)', valor: '480 steps (fixa)' },
        { rotulo: 'Sinal no display', valor: 'd0 = Oil Return ativo' },
      ],
      opcoesRapidas: [300, 1632, 1812, 2112],
      fonte: F_EXVA_480,
      explicacaoSucesso: [
        {
          quem: 'bia',
          emocao: 'animado',
          texto:
            'Bateu no step! `2112 − 480` = 1.632 steps de diferença — nunca mais confunde standby total (2112) com `d0` rodando em frequência fixa (480)!',
          fonte: F_EXVA_480,
        },
      ],
      explicacaoErro: [
        {
          quem: 'simon',
          emocao: 'bem-humorado',
          texto:
            'Subtrai a abertura fixa do `d0` (480 steps) da abertura de standby total (2112 steps): `2112 − 480` = 1.632 steps!',
          fonte: F_EXVA_480,
        },
      ],
    },

    // ── 5. CAUSO DE OBRA & MITOS ────────────────────────────────────────────
    {
      id: 'causo-1',
      tipo: 'causo',
      titulo: 'O Chamado de Emergência de Domingo por Causa do "Erro d0"',
      fonte: [F_D0_INFO, F_EXVA_480],
      falas: [
        {
          quem: 'simon',
          emocao: 'rindo',
          texto:
            'Domingo à tarde, churrasco aceso, toca o plantão urgente de um shopping: "Simon, o VRF deu erro `d0` no telhado, a EXVA caiu pra 480 steps e as salas fechadas tão fazendo barulho de gás!"',
          fonte: [F_D0_INFO, F_EXVA_480],
        },
        {
          quem: 'juninho',
          emocao: 'rindo',
          texto:
            'E você precisou cruzar a cidade de carro ou resolveu pelo telefone em trinta segundos?',
        },
        {
          quem: 'simon',
          emocao: 'confiante',
          texto:
            'Pedi pro operador NÃO tocar no disjuntor e olhar o relógio por cinco minutos. Antes de eu virar a picanha na grelha, ele mandou foto: o `d0` apagou sozinho e o sistema voltou pro Cooling normal!',
          fonte: F_D0_INFO,
        },
        {
          quem: 'bia',
          emocao: 'aprovando',
          texto:
            'Conhecer o código `d0` economiza deslocamento de domingo, evita reset indevido e mantém o óleo onde ele tem que estar: dentro do cárter!',
          fonte: F_D0_INFO,
        },
      ],
    },
    {
      id: 'mito-1',
      tipo: 'mitoVerdade',
      afirmacao:
        'O código "d0" no display da condensadora é um código de falha e exige desligar o disjuntor imediatamente.',
      verdade: false,
      fonte: F_D0_INFO,
      explicacao: [
        {
          quem: 'simon',
          emocao: 'alerta',
          texto:
            'Mito! `d0` é status de Oil Return automático — nunca desligue, não resete e não reporte como defeito!',
          fonte: F_D0_INFO,
        },
      ],
    },
    {
      id: 'mito-2',
      tipo: 'mitoVerdade',
      afirmacao:
        'No Duty Cycling com 3 módulos, o ciclo gira a prioridade entre Master, Slave 1 e Slave 2 para evitar desbalanceamento de óleo — sem mudar os endereços na placa.',
      verdade: true,
      fonte: [F_DUTY, F_DUTY_ROT],
      explicacao: [
        {
          quem: 'bia',
          emocao: 'aprovando',
          texto:
            'Verdade! Em 3 ciclos todos assumem a prioridade 1, igualando óleo e desgaste, enquanto Master, Slave 1 e Slave 2 mantêm seus endereços fixos.',
          fonte: [F_DUTY, F_DUTY_ROT],
        },
      ],
    },

    // ── 6. FILOSOFIA DE BALCÃO (W. EDWARDS DEMING) ──────────────────────────
    {
      id: 'filo-1',
      tipo: 'filosofia',
      titulo: 'Deming no Telhado: Interferir no Que Está Certo Cria o Defeito',
      principio:
        'A pior intervenção em engenharia é tratar uma rotina saudável de autocontrole como anomalia — quem mexe no que o sistema faz para se proteger fabrica a quebra.',
      falas: [
        {
          quem: 'marta',
          emocao: 'filosofico',
          texto:
            'Todo mundo já viu cozinheiro nervoso mexendo na tampa do arroz de minuto em minuto — o arroz ia ficar soltinho sozinho, mas o excesso de zelo virou papa.',
        },
        {
          quem: 'simon',
          emocao: 'filosofico',
          texto:
            'W. Edwards Deming chamava isso de "tampering": interferir num processo sob controle piora o resultado. Quando você vê `d0`, `EXVA` em 480 steps ou o Slave ligando antes do Master no Duty Cycling, a maior prova de maestria é deixar a engenharia trabalhar.',
          fonte: [F_D0_INFO, F_EXVA_480, F_DUTY_ROT],
        },
      ],
    },

    // ── 7. QUIZ FINAL ───────────────────────────────────────────────────────
    {
      id: 'desafio-1',
      tipo: 'quiz',
      enunciado:
        'Qual resumo fecha corretamente o bloco Special Control (Oil Return + Duty Cycling) do TVR Pro CO?',
      fonte: [F_D0_TIMER, F_ODU_OIL, F_IDU_OIL, F_TRIGGERS, F_DUTY_ROT],
      opcoes: [
        {
          id: 'a',
          texto:
            'Display "d0" não é erro; 1º disparo em 140 min acumulados e depois a cada 8h; BP1/BP2 em freq. fixa, EXVA em 480 steps, IDUs inativas 300 steps (Fan OFF); Duty Cycling gira prioridade sem mudar endereços.',
          correta: true,
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto:
                'Parte 3 fechada com chave de ouro! `d0` (140 min / 8h acumulados), `EXVA` 480 steps, IDUs inativas 300 steps (Fan OFF) e Duty Cycling rotacionando prioridade intacta!',
              fonte: [F_D0_TIMER, F_ODU_OIL, F_IDU_OIL, F_DUTY_ROT],
            },
          ],
        },
        {
          id: 'b',
          texto:
            'Display "d0" é erro de falta de óleo; exige 140 min contínuos sem pausa; EXVA vai a 2112 steps durante o ciclo.',
          feedback: [
            {
              quem: 'bia',
              emocao: 'rindo',
              texto:
                'Três pegadinhas numa tacada! `d0` não é erro, o timer de 140 min é acumulado (não contínuo) e no `d0` a `EXVA` vai pra 480 steps (2112 é standby total)!',
              fonte: [F_D0_TIMER, F_EXVA_480],
            },
          ],
        },
        {
          id: 'c',
          texto:
            'Duty Cycling troca fisicamente os endereços Master e Slave na placa após cada ciclo de Oil Return.',
          feedback: [
            {
              quem: 'simon',
              emocao: 'serio',
              texto:
                'Os endereços Master/Slave 1/Slave 2 nunca mudam — só a ordem de prioridade operacional alterna após Oil Return, Defrost ou restart por setpoint.',
              fonte: [F_DUTY_ROT, F_TRIGGERS],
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
        'Quer o comparativo completo da `EXVA` nos 4 modos (Standby, Cooling, Oil Return e Startup) e os triggers do Duty Cycling? Abre **Tabelas**.',
      alvo: { aba: 'tabelas' },
    },
    {
      id: 'saideira',
      tipo: 'saideira',
      pontos: [
        '**Oil Return (`d0`):** NÃO é erro! 1º disparo aos 140 min acumulados e depois a cada 8 horas acumuladas, incluindo unidades em standby.',
        '**Assinatura do `d0`:** `BP1`/`BP2` em frequência fixa, `EXVA` em 480 steps (não confundir com 2112 de standby total) e IDUs inativas em 300 steps com Fan OFF.',
        '**Duty Cycling:** gira a prioridade entre módulos após Oil Return, Defrost ou restart por setpoint — equilibrando óleo sem alterar os endereços Master/Slaves.',
      ],
      proxima:
        'Na Parte 4 (Tópico 04-01) vamos para a bancada elétrica: ler diagramas de fiação, potência trifásica, comunicação e interligação completa!',
      fonte: [F_D0_TIMER, F_EXVA_480, F_ODU_OIL, F_IDU_OIL, F_TRIGGERS, F_DUTY_ROT],
    },
  ],
};
