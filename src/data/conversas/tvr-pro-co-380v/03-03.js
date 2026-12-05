// src/data/conversas/tvr-pro-co-380v/03-03.js
// Roteiro C.A.F.É. v2 — Curso TVR Pro CO 380V · Tópico 03-03
// Protection Control: P1, P2→H5, SV2+P4→H6, LNB53/LNB65 (xH4), PL→C7 e Modelo do Queijo Suíço (James Reason).

const F_P1_TAB = {
  campo: 'tabelas_html',
  trecho: 'P1 Alta Pressão Pc > 4.4 MPa < 3.2 MPa',
};
const F_P2_REC = {
  campo: 'conteudo_html',
  trecho: 'Limiar de recuperação: Pe > 0.15 MPa Histerese: 0.10 MPa',
};
const F_H5_TAB = {
  campo: 'tabelas_html',
  trecho: 'H5 P2 (Low pressure) 3 ocorrências 60 minutos Reinício manual (reset/disjuntor)',
};
const F_P4_TAB = {
  campo: 'tabelas_html',
  trecho: 'P4 Temp. Descarga Td > 120°C < 90°C → H6 (3× em 100 min)',
};
const F_PL_TAB = {
  campo: 'tabelas_html',
  trecho: 'PL Temp. Inverter Tf > 79°C < 65°C → C7 (3× em 100 min)',
};
const F_INV_N1 = {
  campo: 'tabelas_html',
  trecho: 'Nível 1 Tf > 74°C Saída do compressor reduzida Tf < 71°C',
};
const F_INV_N2 = {
  campo: 'tabelas_html',
  trecho: 'Nível 2 Tf > 79°C Compressor para — Erro PL Tf < 65°C',
};
const F_INV_N3 = {
  campo: 'tabelas_html',
  trecho: 'Nível 3 PL 3× em 100 min Erro crítico C7 — reinício manual',
};
const F_LATCH = {
  campo: 'infobox_campo',
  trecho:
    'Os erros críticos H5 (baixa pressão repetida), H6 (superaquecimento repetido) e C7 (inverter superaquecido repetido) são "latching errors" — o sistema trava e NÃO retorna automaticamente. É necessário desligar o disjuntor principal, aguardar 30 segundos, e religar. Antes de fazer o reset, o técnico DEVE investigar a causa raiz',
};
const F_P2_INFO = {
  campo: 'infobox_campo',
  trecho:
    'O erro P2 (Pe < 0.05 MPa) frequentemente indica falta de refrigerante. Antes de fazer reset: (1) Conectar o manifold nas stop valves (9/10), (2) Verificar a pressão de sucção real, (3) Se a pressão é zero ou muito baixa → verificar vazamento antes de recarregar.',
};
const F_CAMADAS = {
  campo: 'infobox_campo',
  trecho:
    'A proteção por temperatura de descarga tem duas camadas: a SV2 atua primeiro (a 100°C) tentando corrigir automaticamente. Se não funcionar, o compressor desliga a 120°C. Se o técnico observa que a SV2 abre mas a temperatura não cai, a SV2 está funcionando corretamente — o problema é a montante (falta de refrigerante, condensador sujo, ventilador parado).',
};
const F_CORRENTE = {
  campo: 'infobox_campo',
  trecho:
    'O código xH4(xL0) indica sobrecorrente. Para verificar, o técnico precisa saber o modelo: LNB53 (limite 48.5A) ou LNB65 (limite 59A). O modelo está na etiqueta do compressor dentro do gabinete.',
};
const F_P1_HIST = {
  campo: 'conteudo_html',
  trecho:
    'Limiar de atuação: Pc > 4.4 MPa Código de erro: P1 Ação: Compressores param Limiar de recuperação: Pc Histerese: 1.2 MPa (4.4 - 3.2)',
};

export default {
  schema: 1,
  cursoId: 'tvr-pro-co-380v',
  aulaId: '03-03',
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
        'Quarta, 13h50 no telhado. O display crava `H5` travado. O zelador chega todo orgulhoso com a mão na alavanca do disjuntor: "Relaxa, rapaz, deu `P2` duas vezes hoje e eu já sei resetar — terceira vez que eu baixo e subo!"',
      fonte: F_LATCH,
    },
    {
      id: 'fala-1',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'alerta',
      texto:
        'Segura esse disjuntor, seu Carlos! `H5` significa que o erro `P2` (baixa pressão abaixo de **0.05 MPa**) já bateu 3 vezes em 60 minutos — resetar sem medir pressão é rodar compressor seco até fundir!',
      fonte: [F_P2_INFO, F_H5_TAB],
    },
    {
      id: 'fala-2',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'curioso',
      texto:
        'Opa, então existe uma escadinha entre erro que volta sozinho e erro que tranca a máquina de vez?',
    },
    {
      id: 'fala-3',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'didatico',
      texto:
        'Exato! Os primários (`P1`, `P2`, `P4`, `PL`) são auto-recuperáveis. Mas se repetirem 3 vezes na janela crítica, viram "latching errors" (`H5`, `H6`, `C7`) — só voltam com reset manual de 30s após corrigir a causa raiz!',
      fonte: F_LATCH,
    },
    {
      id: 'fala-4',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'confiante',
      texto:
        'Anota o trio de travamento: `P2` 3× em 60 min vira `H5`; `P4` (descarga > **120°C**) 3× em 100 min vira `H6`; `PL` (dissipador do inverter > **79°C**) 3× em 100 min vira `C7`!',
      fonte: [F_H5_TAB, F_P4_TAB, F_PL_TAB],
    },
    {
      id: 'fala-5',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'pensativo',
      texto:
        'E quando dá `H6` (descarga passando de **120°C**), se eu ouvir a `SV2` abrindo aos **100°C**, isso quer dizer que a `SV2` tá quebrada e eu troco ela logo?',
      fonte: F_CAMADAS,
    },

    // ── 2. APOSTA ───────────────────────────────────────────────────────────
    {
      id: 'aposta-1',
      tipo: 'escolha',
      pergunta:
        'A descarga passa de **100°C**, você confirma que a `SV2` abriu e injetou líquido, mas mesmo assim a temperatura continua subindo até **120°C** e desarma `P4`. Onde está o defeito?',
      fonte: F_CAMADAS,
      opcoes: [
        {
          id: 'a',
          texto:
            'A SV2 está cumprindo o papel dela — a causa está a montante (falta de gás, condensador sujo ou ventilador parado).',
          ideal: true,
          reacao: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto:
                'Raciocínio limpo! A `SV2` é a Camada 1 (**100°C**) tentando apagar o fogo; se não deu conta e chegou em **120°C** (`P4`), trocar a `SV2` boa não resolve — resolva falta de gás, sujeira ou ventilador!',
              fonte: F_CAMADAS,
            },
          ],
        },
        {
          id: 'b',
          texto: 'A SV2 está defeituosa e deve ser trocada imediatamente antes de olhar o resto.',
          reacao: [
            {
              quem: 'bia',
              emocao: 'ironico',
              texto:
                'É igual demitir o bombeiro porque a casa pegou fogo demais! Se a `SV2` abriu aos **100°C** e não segurou até **120°C**, o incêndio vem de antes dela (gás, condensador ou fan).',
              fonte: F_CAMADAS,
            },
          ],
        },
        {
          id: 'c',
          texto: 'O sensor de descarga está lendo errado e basta fazer reset no disjuntor.',
          reacao: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto:
                'Resetar `P4` sem checar causa raiz empurra a máquina pra `H6` (3× em 100 min) e frita o compressor!',
              fonte: [F_P4_TAB, F_LATCH],
            },
          ],
        },
      ],
    },

    // ── 3. LIMIARES & CORRENTE NO GUARDANAPO ────────────────────────────────
    {
      id: 'fala-6',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'didatico',
      texto:
        'Olha os dois extremos de pressão: `P1` (alta) desarma acima de **4.4 MPa** e só volta abaixo de **3.2 MPa** (histerese de **1.2 MPa**). `P2` (baixa) desarma abaixo de **0.05 MPa** e volta acima de **0.15 MPa**.',
      fonte: [F_P1_TAB, F_P1_HIST, F_P2_INFO, F_P2_REC],
    },
    {
      id: 'fala-7',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'confiante',
      texto:
        'No lado elétrico, o código `xH4(xL0)` acusa sobrecorrente — mas antes de cravar diagnóstico, leia a etiqueta do compressor! `LNB53` tem teto de **48.5A**; `LNB65` aguenta até **59A**.',
      fonte: F_CORRENTE,
    },
    {
      id: 'fala-8',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'curioso',
      texto:
        'E o módulo inverter também tem proteção em etapas igual a descarga, ou já desliga de uma vez no `PL`?',
    },
    {
      id: 'fala-9',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'didatico',
      texto:
        'Três degraus perfeitos no dissipador (`Tf`): Nível 1 (> **74°C**) só reduz a saída (recupera < **71°C**); Nível 2 (> **79°C**) para o compressor com `PL` (recupera < **65°C**); 3 `PL` em 100 min = `C7` travado!',
      fonte: [F_INV_N1, F_INV_N2, F_INV_N3],
    },

    // ── 4. INSPEÇÃO VISUAL & CÁLCULO PRÁTICO ────────────────────────────────
    {
      id: 'insp-1',
      tipo: 'inspecao',
      titulo: 'Inspeção dos Escudos de Proteção — Limiares e Escalonamento',
      imagem: '/images/academia/trane-tvrpro-co/parte-03/topico03-03/infografico.jpg',
      enunciado:
        'Olha o guia de proteções do TVR Pro CO. Você mede com alicate amperímetro uma corrente acima de **48.5A**, mas abaixo de **59A**, num compressor que disparou `1H4`. Qual verificação decide o diagnóstico?',
      fonte: [F_CORRENTE, F_P2_INFO],
      pontos: [
        {
          id: 'p1',
          rotulo: 'Checar etiqueta do compressor: se for LNB53 (limite 48.5A) é sobrecorrente real; se for LNB65 (59A), suspeitar de sensor de corrente descalibrado',
          correta: true,
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto:
                'Cirurgia pura! **48.5A** no `LNB53` vs **59A** no `LNB65` mudam tudo: se o alicate lê abaixo do teto do modelo real, a pista vira calibração do sensor de corrente da placa!',
              fonte: F_CORRENTE,
            },
          ],
        },
        {
          id: 'p2',
          rotulo: 'Ignorar o modelo do compressor porque todos os TVR Pro CO desarmam no mesmo limite de 48.5A',
          correta: false,
          feedback: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto:
                'Cada modelo tem seu teto! `LNB53` limita em **48.5A** e `LNB65` em **59A** — conferir a etiqueta dentro do gabinete é obrigatório.',
              fonte: F_CORRENTE,
            },
          ],
        },
        {
          id: 'p3',
          rotulo: 'Desligar o disjuntor por 30s sem olhar manifold nem etiqueta, pois H5 e xH4 são só bug de software',
          correta: false,
          feedback: [
            {
              quem: 'simon',
              emocao: 'serio',
              texto:
                'Reset cego é o caminho mais curto pra condenar compressor! Sempre valide a grandeza física (manifold, termômetro ou alicate) antes de religar.',
              fonte: [F_LATCH, F_P2_INFO],
            },
          ],
        },
      ],
    },
    {
      id: 'calc-1',
      tipo: 'calculadora',
      titulo: 'Conta de Proteção — Banda de Resfriamento do Inverter (PL)',
      formula: 'Histerese PL = Tf_disparo − Tf_recuperacao',
      enunciado:
        'No Nível 2 de proteção do módulo inverter, o compressor desliga com erro `PL` quando o dissipador passa de **79°C** e só libera a recuperação automática abaixo de **65°C**. Quantos graus Celsius o dissipador precisa esfriar pra liberar o retorno?',
      unidade: '°C',
      respostaCorreta: 14,
      tolerancia: 0.2,
      leituras: [
        { rotulo: 'Gatilho de parada (PL)', valor: 'Tf > 79°C' },
        { rotulo: 'Limiar de recuperação', valor: 'Tf < 65°C' },
        { rotulo: 'Escalation (3× em 100 min)', valor: 'Erro crítico C7' },
      ],
      opcoesRapidas: [3, 10, 14, 30],
      fonte: F_INV_N2,
      explicacaoSucesso: [
        {
          quem: 'bia',
          emocao: 'animado',
          texto:
            'Acertou! De **79°C** até **65°C** são 14 graus de folga térmica — garantindo que o dissipador realmente resfriou (limpo e ventilado) antes de tentar partir de novo.',
          fonte: F_INV_N2,
        },
      ],
      explicacaoErro: [
        {
          quem: 'simon',
          emocao: 'bem-humorado',
          texto:
            'Pega os dois números do Nível 2 (`PL`): desarma em **79°C** e só volta abaixo de **65°C**. A diferença é 14 graus!',
          fonte: F_INV_N2,
        },
      ],
    },

    // ── 5. CAUSO DE OBRA & MITOS ────────────────────────────────────────────
    {
      id: 'causo-1',
      tipo: 'causo',
      titulo: 'O Reset de Segunda a Sexta que Custou um Compressor Inteiro',
      fonte: [F_LATCH, F_P2_INFO],
      falas: [
        {
          quem: 'simon',
          emocao: 'serio',
          texto:
            'Numa loja de rua, o display começou a travar em `H5` toda semana. Em vez de chamar técnico com manifold, o gerente descobriu que desligar o disjuntor por 30 segundos apagava o erro por umas horas.',
          fonte: F_LATCH,
        },
        {
          quem: 'juninho',
          emocao: 'assustado',
          texto:
            'Não me diga que ele ficou resetando `H5` com vazamento de gás na linha?!',
        },
        {
          quem: 'simon',
          emocao: 'ironico',
          texto:
            'Durante um mês inteiro! Cada reset forçava o compressor a rodar quase sem gás (abaixo de **0.05 MPa**), sem retorno de óleo e sem resfriamento do motor. Quando me chamaram, o compressor já estava travado!',
          fonte: F_P2_INFO,
        },
        {
          quem: 'bia',
          emocao: 'aprovando',
          texto:
            'Bastava plugar o manifold nas stop valves 9/10 no primeiro `P2`, achar o vazamento numa porca flare e a história teria custado um reparo simples.',
          fonte: F_P2_INFO,
        },
      ],
    },
    {
      id: 'mito-1',
      tipo: 'mitoVerdade',
      afirmacao:
        'Erros críticos como H5, H6 e C7 são "latching errors" que nunca voltam sozinhos: exigem investigação da causa raiz e reset manual (disjuntor desligado por 30 segundos).',
      verdade: true,
      fonte: F_LATCH,
      explicacao: [
        {
          quem: 'simon',
          emocao: 'aprovando',
          texto:
            'Verdade! `H5`, `H6` e `C7` travam de propósito pra obrigar um técnico humano a olhar a máquina antes de religar!',
          fonte: F_LATCH,
        },
      ],
    },
    {
      id: 'mito-2',
      tipo: 'mitoVerdade',
      afirmacao:
        'Quando o dissipador do inverter passa de 74°C (ainda abaixo de 79°C), a máquina já dispara o erro crítico C7 e exige reset manual.',
      verdade: false,
      fonte: [F_INV_N1, F_INV_N2, F_INV_N3],
      explicacao: [
        {
          quem: 'bia',
          emocao: 'didatico',
          texto:
            'Mito! Acima de **74°C** (Nível 1) ela só reduz a saída; `PL` só dispara > **79°C**; e `C7` só trava se `PL` ocorrer 3× em 100 minutos!',
          fonte: [F_INV_N1, F_INV_N2, F_INV_N3],
        },
      ],
    },

    // ── 6. FILOSOFIA DE BALCÃO (JAMES REASON) ───────────────────────────────
    {
      id: 'filo-1',
      tipo: 'filosofia',
      titulo: 'James Reason e o Queijo Suíço: Proteção Não Existe Pra Ser Bypasseada',
      principio:
        'Quando múltiplas camadas de proteção falham em sequência até o travamento final, desligar e religar sem corrigir a causa é perfurar o último escudo.',
      falas: [
        {
          quem: 'marta',
          emocao: 'filosofico',
          texto:
            'Se a panela de pressão apitou, o pino subiu e a borracha de segurança ainda saltou, ninguém amarra a tampa com arame pra continuar cozinhando — você desliga o fogo e vê o que entupiu!',
        },
        {
          quem: 'simon',
          emocao: 'filosofico',
          texto:
            'O psicólogo industrial James Reason chamava isso de modelo do Queijo Suíço: `SV2` (**100°C**) → `P4` (**120°C**) → `H6` (3× em 100 min) são fatias de defesa em série. Quem reseta sem achar a causa raiz está alinhando os furos pro desastre passar!',
          fonte: [F_CAMADAS, F_P4_TAB],
        },
      ],
    },

    // ── 7. QUIZ FINAL ───────────────────────────────────────────────────────
    {
      id: 'desafio-1',
      tipo: 'quiz',
      enunciado:
        'Qual mapeamento entre erro primário e erro crítico (latching) está 100% correto na matriz do TVR Pro CO?',
      fonte: [F_P1_TAB, F_P2_INFO, F_H5_TAB, F_P4_TAB, F_PL_TAB],
      opcoes: [
        {
          id: 'a',
          texto:
            'P2 (< 0.05 MPa) 3× em 60 min → H5 | P4 (> 120°C) 3× em 100 min → H6 | PL (> 79°C) 3× em 100 min → C7.',
          correta: true,
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto:
                'Matriz na ponta da língua! `P2` (< **0.05 MPa**) → `H5` (60 min), `P4` (> **120°C**) → `H6` (100 min) e `PL` (> **79°C**) → `C7` (100 min)!',
              fonte: [F_P2_INFO, F_H5_TAB, F_P4_TAB, F_PL_TAB],
            },
          ],
        },
        {
          id: 'b',
          texto:
            'P1 (> 4.4 MPa) → H5 | P2 (< 0.05 MPa) → H6 | P4 (> 120°C) → C7.',
          feedback: [
            {
              quem: 'bia',
              emocao: 'bem-humorado',
              texto:
                'Deslocou uma casa pra baixo! `P1` (> **4.4 MPa**) não escala pra `H5`; é `P2` → `H5`, `P4` → `H6` e `PL` → `C7`!',
              fonte: [F_P1_TAB, F_H5_TAB, F_P4_TAB, F_PL_TAB],
            },
          ],
        },
        {
          id: 'c',
          texto:
            'H5, H6 e C7 escalam após 10 ocorrências em 24 horas e recuperam automaticamente.',
          feedback: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto:
                'São 3 ocorrências em 60 min (`H5`) ou 100 min (`H6`/`C7`) — e NENHUM dos três recupera sozinho; todos exigem reset manual após reparo!',
              fonte: [F_H5_TAB, F_P4_TAB, F_PL_TAB, F_LATCH],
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
        'Quer a Tabela Mestra de todas as proteções, janelas de escalonamento e limites `LNB53`/`LNB65` no bolso? Abre **Tabelas**.',
      alvo: { aba: 'tabelas' },
    },
    {
      id: 'saideira',
      tipo: 'saideira',
      pontos: [
        '**Pressões:** `P1` (> **4.4 MPa** / recupera < **3.2 MPa**) e `P2` (< **0.05 MPa** / recupera > **0.15 MPa**, 3× em 60 min → `H5`).',
        '**Térmicas:** descarga tem 2 camadas (`SV2` **100°C** → `P4` > **120°C** → `H6`); inverter tem 3 níveis (> **74°C** reduz → > **79°C** `PL` → `C7`).',
        '**Corrente e travamento:** `xH4(xL0)` depende do compressor (`LNB53` **48.5A** / `LNB65` **59A**); `H5`/`H6`/`C7` exigem causa raiz resolvida + 30s no disjuntor.',
      ],
      proxima:
        'No Tópico 03-04 fechamos a Parte 3 com Controle Especial: Duty Cycling entre módulos e tudo sobre o famoso código d0 no display!',
      fonte: [F_P1_TAB, F_P2_INFO, F_P2_REC, F_CAMADAS, F_P4_TAB, F_INV_N1, F_INV_N2, F_CORRENTE, F_LATCH],
    },
  ],
};
