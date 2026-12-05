// src/data/conversas/tvr-pro-co-380v/01-02.js
// Roteiro C.A.F.É. v2 — Curso TVR Pro CO 380V · Tópico 01-02
// Decodificação da Nomenclatura (15/13 dígitos), Posição 9 (H vs E), Posição 13 (0 vs C) e Champollion.

const F_IDU_EX = {
  campo: 'conteudo_html',
  trecho:
    'O modelo de uma unidade interna padrão segue o formato de 15 caracteres alfanuméricos. O manual utiliza o exemplo: 4 T V E 0 0 0 7 E F 0 0 0 A A',
};
const F_IDU_CAP = {
  campo: 'conteudo_html',
  trecho:
    'No exemplo, "07" = 7.000 Btu/h. Posição 9 → "E" — Plataforma de Controle: TVR Ultra. O dígito "E" indica a plataforma TVR Ultra. Já o dígito "F" indica a plataforma TVR Pro CO. Posição 10 → "F" — Tensão / Frequência: 380V, 50-60Hz, 1 Fase (1P).',
};
const F_HRV_EX = {
  campo: 'conteudo_html',
  trecho:
    'Os ventiladores de recuperação de calor (Heat Recovery Ventilator) da série AC utilizam um formato de 13 caracteres alfanuméricos: T E R V 0 1 2 0 A B 0 A A',
};
const F_HRV_CAP = {
  campo: 'conteudo_html',
  trecho:
    'Posições 6-7 → "12" — Capacidade (CFM): A vazão de ar nominal. No exemplo, "12" corresponde a 1200 CFM.',
};
const F_ODU_EX = {
  campo: 'conteudo_html',
  trecho:
    'Posição 4 → "Y" — Tipo de Produto: Cooling Only (Apenas Refrigeração). O código "Y" identifica que esta unidade opera exclusivamente no modo de refrigeração, sem bomba de calor (heat pump) reversível.',
};
const F_ODU_77 = {
  campo: 'conteudo_html',
  trecho:
    'Posições 7-8 → "77" — Capacidade (Btu/h × 1000): No exemplo, "77" = 77.000 Btu/h (8HP). Para modelos de maior capacidade, como o 30HP: "290" ocupa as posições 6-7-8, pois o campo se expande.',
};
const F_POS9 = {
  campo: 'infobox_campo',
  trecho:
    'Se o código for "H" → use este manual (TVR Pro CO). Se for "E" → o equipamento pertence à família TVR Ultra e exige um manual de serviço completamente diferente.',
};
const F_POS13 = {
  campo: 'infobox_campo',
  trecho:
    'verifique se a posição 13 da nomenclatura é "C" (Corrosion treatment). Equipamentos sem tratamento anticorrosivo (código "0") instalados em ambientes agressivos sofrerão degradação acelerada das aletas do condensador',
};
const F_DUPLA = {
  campo: 'infobox_campo',
  trecho:
    'Os códigos Q1, Q2, Q4C, Q4, T1, T2, G, DL, F (Tópico 1.1) são usados em tabelas de capacidade e diagramas de projeto. Os códigos E, G, B, C, D, A, W, S/N/U, F são usados na nomenclatura do modelo.',
};
const F_EX2 = {
  campo: 'conteudo_html',
  trecho:
    'Exemplo 2: Decodificando 4TVY0077HE0C0AA Posições 1-4 (4TVY) — R-410A / Trane / VRF / Cooling Only Posições 5-8 (0077) — 77.000 Btu/h (8HP) Posição 9 (H) — TVR Pro CO Posição 10 (E) — 380V / 50-60Hz / 1P Posição 13 (C) — Tratamento anticorrosivo',
};
const F_EX1 = {
  campo: 'conteudo_html',
  trecho:
    'Exemplo 1: Decodificando 4TVY0290HE000AA',
};

export default {
  schema: 1,
  cursoId: 'tvr-pro-co-380v',
  aulaId: '01-02',
  status: 'publicado',
  revisao: {
    tecnica: 'Simon Souza — Padrão C.A.F.É. v2',
    data: '2026-12-05',
  },
  cenario: 'casa-de-maquinas',
  duracaoMin: 10,
  beats: [
    // ── 1. CONFLITO (IN MEDIA RES) ──────────────────────────────────────────
    {
      id: 'cena-1',
      tipo: 'cena',
      texto:
        'Terça, 9h10 numa cobertura de hotel no litoral. Duas condensadoras Trane quase gêmeas lado a lado. Juninho já sacou a chave de fenda pra configurar os DIP switches pelo manual do TVR Pro CO — mas a placa tem cara diferente.',
    },
    {
      id: 'fala-1',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'alerta',
      texto:
        'Tira a mão desse DIP switch, soldado! Antes de encostar numa chave, lê a posição 9 da etiqueta: ali tá `H` ou tá `E`?',
      fonte: F_POS9,
    },
    {
      id: 'fala-2',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'assustado',
      texto:
        'Opa... na máquina da esquerda tá `H`, mas nessa da direita tá `E`! Achei que fosse tudo a mesma família VRF da Trane!',
      fonte: F_POS9,
    },
    {
      id: 'fala-3',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'ironico',
      texto:
        'Quase configurou um TVR Ultra (`E`) com receita de TVR Pro CO (`H`)! São irmãos de sobrenome, mas de plataformas e manuais totalmente diferentes — mexer errado aí dá estrago caro.',
      fonte: F_POS9,
    },
    {
      id: 'fala-4',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'bem-humorado',
      texto:
        'Aquele monte de letra `4TVY0290HE000AA` parece senha de Wi-Fi de banco. Dá mesmo pra ler isso de cabeça em dez segundos?',
      fonte: F_EX1,
    },
    {
      id: 'fala-5',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'confiante',
      texto:
        'Dá e salva tua pele! A etiqueta de 15 dígitos (ou 13 no `HRV`) é o DNA inteiro da máquina: gás, marca, tipo, potência, plataforma, tensão e até se ela aguenta maresia.',
      fonte: [F_IDU_EX, F_HRV_EX, F_POS13],
    },

    // ── 2. APOSTA ───────────────────────────────────────────────────────────
    {
      id: 'aposta-1',
      tipo: 'escolha',
      pergunta:
        'Você bate o olho na etiqueta `4TVY0077HE0C0AA` num prédio à beira-mar. O que denunciam as letras `Y` (pos. 4), `H` (pos. 9) e `C` (pos. 13)?',
      fonte: [F_ODU_EX, F_POS9, F_POS13, F_EX2],
      opcoes: [
        {
          id: 'a',
          texto:
            'Cooling Only (só frio), plataforma TVR Pro CO e acabamento com tratamento anticorrosivo.',
          ideal: true,
          reacao: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto:
                'Cirúrgico! `Y` = Cooling Only (sem bomba de calor), `H` = TVR Pro CO (este manual) e `C` na posição 13 = tratamento anticorrosivo pra enfrentar a maresia!',
              fonte: [F_ODU_EX, F_POS9, F_POS13, F_EX2],
            },
          ],
        },
        {
          id: 'b',
          texto: 'Heat Pump reversível, plataforma TVR Ultra e acabamento padrão.',
          reacao: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto:
                'Inverteu tudo! `Y` é Cooling Only (só frio), `H` é TVR Pro CO (Ultra seria `E`) e `C` é tratamento anticorrosivo (padrão seria `0`).',
              fonte: [F_ODU_EX, F_POS9, F_POS13],
            },
          ],
        },
        {
          id: 'c',
          texto: 'Código de lote da fábrica sem impacto na manutenção de campo.',
          reacao: [
            {
              quem: 'simon',
              emocao: 'ironico',
              texto:
                'Quem trata posição 9 e 13 como "lote" descobre o erro quando a placa trava ou as aletas viram farofa de sal!',
              fonte: [F_POS9, F_POS13],
            },
          ],
        },
      ],
    },

    // ── 3. DNA DA ETIQUETA NO GUARDANAPO ────────────────────────────────────
    {
      id: 'fala-6',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'didatico',
      texto:
        'Decorou a cabeça do código `4TVY`? `4` = R-410A, `T` = Trane, `V` = VRF, `Y` = Cooling Only. Nas posições 5 a 8 mora a potência em mil Btu/h: `0077` = **8HP**, `0290` = **30HP**.',
      fonte: [F_ODU_77, F_EX2],
    },
    {
      id: 'fala-7',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'alerta',
      texto:
        'Agora a pegadinha que derruba veterano: nas internas, a posição 4 usa outra letra! O `G` da tabela (Hi-Wall) vira `W` na etiqueta, o `Q4` vira `C`, o `T2` vira `D`, o `T1` vira `A` e o `Q1` vira `E`!',
      fonte: F_DUPLA,
    },
    {
      id: 'fala-8',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'rindo',
      texto:
        'Uau, quem inventou duas siglas pro mesmo equipamento devia amar palavra cruzada! E na posição 9 da evaporadora também é `H`?',
    },
    {
      id: 'fala-9',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'confiante',
      texto:
        'Boa pergunta! Na externa, TVR Pro CO é `H`; na evaporadora, TVR Pro CO é `F` (e `E` segue sendo TVR Ultra). Já o `HRV` tem só 13 dígitos (`TERV0120AB0AA`), onde `12` indica **1200 CFM**.',
      fonte: [F_IDU_CAP, F_HRV_EX, F_HRV_CAP, F_POS9],
    },

    // ── 4. INSPEÇÃO VISUAL & CÁLCULO PRÁTICO ────────────────────────────────
    {
      id: 'insp-1',
      tipo: 'inspecao',
      titulo: 'Inspeção da Etiqueta — DNA da ODU TVR Pro CO',
      imagem: '/images/academia/trane-tvrpro-co/parte-01/topico01-02/infografico.jpg',
      enunciado:
        'Analisa o guia visual de decodificação da condensadora. Qual leitura aponta a verificação nº 1 obrigatória antes de abrir qualquer painel ou manual?',
      fonte: [F_POS9, F_POS13, F_DUPLA],
      pontos: [
        {
          id: 'p1',
          rotulo: 'Posição 9 em vermelho: H confirma TVR Pro CO; E exige manual do TVR Ultra',
          correta: true,
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto:
                'Regra de ouro cravada! Posição 9 = `H` confirma TVR Pro CO; se der `E`, fecha este manual e abre o do TVR Ultra imediatamente.',
              fonte: F_POS9,
            },
          ],
        },
        {
          id: 'p2',
          rotulo: 'Posição 13 igual a 0 significa proteção máxima contra maresia litorânea',
          correta: false,
          feedback: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto:
                'É o oposto! `0` é acabamento padrão; tratamento anticorrosivo para ambiente costeiro ou industrial é a letra `C` na posição 13.',
              fonte: F_POS13,
            },
          ],
        },
        {
          id: 'p3',
          rotulo: 'Na posição 4 da interna, a letra G significa Hi-Wall igual na tabela',
          correta: false,
          feedback: [
            {
              quem: 'simon',
              emocao: 'ironico',
              texto:
                'Caiu na dupla convenção! Na etiqueta, `W` é Hi-Wall (`G` na tabela), enquanto `G` na etiqueta é Cassete 2 vias (`Q2`).',
              fonte: F_DUPLA,
            },
          ],
        },
      ],
    },
    {
      id: 'calc-1',
      tipo: 'calculadora',
      titulo: 'Conta de Etiqueta — Quantas Internas Cabem na Condensadora?',
      formula: 'Qtd = Capacidade ODU (Btu/h) ÷ Capacidade IDU (Btu/h)',
      enunciado:
        'Você decodificou na etiqueta uma condensadora `4TVY0077HE0C0AA` (**77.000** Btu/h) e evaporadoras `4TVE0007EF000AA` (**7.000** Btu/h cada). Para fechar exatos 100% nominais, quantas evaporadoras iguais equivalem a essa condensadora?',
      unidade: 'unidades',
      respostaCorreta: 11,
      tolerancia: 0.1,
      leituras: [
        { rotulo: 'ODU (pos. 7-8 = "77")', valor: '77.000 Btu/h (8HP)' },
        { rotulo: 'IDU (pos. 7-8 = "07")', valor: '7.000 Btu/h' },
        { rotulo: 'Relação alvo', valor: '100% nominal' },
      ],
      opcoesRapidas: [7, 8, 11, 14],
      fonte: [F_ODU_77, F_IDU_CAP],
      explicacaoSucesso: [
        {
          quem: 'bia',
          emocao: 'animado',
          texto:
            'Direto da etiqueta pro bolso! `77` mil dividido por `7` mil dá 11 evaporadoras exatas — sem precisar abrir catálogo nenhum na escada.',
          fonte: [F_ODU_77, F_IDU_CAP],
        },
      ],
      explicacaoErro: [
        {
          quem: 'simon',
          emocao: 'bem-humorado',
          texto:
            'Olha os dígitos 7 e 8 de cada código: `"77"` vale `77.000` e `"07"` vale `7.000`. Divide 77 por 7 e chega em 11 unidades!',
          fonte: [F_ODU_77, F_IDU_CAP],
        },
      ],
    },

    // ── 5. CAUSO DE OBRA & MITOS ────────────────────────────────────────────
    {
      id: 'causo-1',
      tipo: 'causo',
      titulo: 'A Condensadora de Praia Sem a Letra "C" que Durou Dois Verões',
      fonte: [F_POS13, F_EX2],
      falas: [
        {
          quem: 'simon',
          emocao: 'serio',
          texto:
            'Fui chamado num hotel frente ao mar onde a condensadora de **8HP** estava desarmando por alta pressão com menos de dois anos. Quando tirei a grade, as aletas esfarelavam só de encostar o dedo.',
          fonte: [F_POS13, F_EX2],
        },
        {
          quem: 'juninho',
          emocao: 'surpreso',
          texto:
            'Dois anos e já virou pó? Mas condensadora Trane não aguenta litoral?',
        },
        {
          quem: 'simon',
          emocao: 'ironico',
          texto:
            'Aguenta quando o projeto pede a posição 13 com `C` de Corrosion treatment! A que instalaram lá tinha `0` (acabamento padrão) pra baratear o pedido.',
          fonte: F_POS13,
        },
        {
          quem: 'bia',
          emocao: 'aprovando',
          texto:
            'Uma única letra na etiqueta decidiu se a serpentina ia durar quinze anos ou dois verões. Conferir a posição 13 no recebimento custa cinco segundos.',
          fonte: F_POS13,
        },
      ],
    },
    {
      id: 'mito-1',
      tipo: 'mitoVerdade',
      afirmacao:
        'Se a posição 9 da condensadora Trane mostrar a letra "E", posso usar o mesmo manual de DIP switches do TVR Pro CO.',
      verdade: false,
      fonte: F_POS9,
      explicacao: [
        {
          quem: 'bia',
          emocao: 'alerta',
          texto:
            'Mito perigosíssimo! `E` na posição 9 é família TVR Ultra (manual separado). Só usa este manual quando a posição 9 da externa é `H`.',
          fonte: F_POS9,
        },
      ],
    },
    {
      id: 'mito-2',
      tipo: 'mitoVerdade',
      afirmacao:
        'A letra "Y" na posição 4 da condensadora (4TVY...) confirma que ela é Cooling Only, operando apenas em refrigeração.',
      verdade: true,
      fonte: F_ODU_EX,
      explicacao: [
        {
          quem: 'simon',
          emocao: 'aprovando',
          texto:
            'Verdade! `Y` significa Cooling Only — só refrigeração, sem bomba de calor reversível. Evita perder horas procurando válvula de 4 vias onde não existe!',
          fonte: F_ODU_EX,
        },
      ],
    },

    // ── 6. FILOSOFIA DE BALCÃO (CHAMPOLLION) ────────────────────────────────
    {
      id: 'filo-1',
      tipo: 'filosofia',
      titulo: 'Champollion na Casa de Máquinas: A Pedra de Roseta da Etiqueta',
      principio:
        'Quem não lê o nome exato do equipamento trabalha às cegas — uma letra ignorada na etiqueta custa um dia inteiro de diagnóstico errado.',
      falas: [
        {
          quem: 'marta',
          emocao: 'filosofico',
          texto:
            'Na padaria, sal e açúcar parecem idênticos no pote branco. Quem não lê o rótulo antes de jogar na massa só descobre o estrago quando o cliente morde o bolo.',
        },
        {
          quem: 'simon',
          emocao: 'filosofico',
          texto:
            'Champollion decifrou os hieróglifos porque prestou atenção em cada símbolo da Pedra de Roseta. Na casa de máquinas, a placa de identificação é a nossa Pedra de Roseta: `H` ou `E`, `0` ou `C` contam toda a história antes da primeira ferramenta.',
          fonte: [F_POS9, F_POS13],
        },
      ],
    },

    // ── 7. QUIZ FINAL ───────────────────────────────────────────────────────
    {
      id: 'desafio-1',
      tipo: 'quiz',
      enunciado:
        'Você recebe na obra uma etiqueta `4TVY0077HE0C0AA` e um `TERV0120AB0AA`. Qual tradução técnica está 100% correta?',
      fonte: [F_EX2, F_HRV_EX, F_HRV_CAP],
      opcoes: [
        {
          id: 'a',
          texto:
            'ODU R-410A, Cooling Only, 8HP (77.000 Btu/h), TVR Pro CO (H), 380V com tratamento anticorrosivo (C) + HRV de 1200 CFM.',
          correta: true,
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto:
                'Fluente em Trane! **8HP** Cooling Only TVR Pro CO **380V** com proteção anticorrosiva `C`, mais o HRV de 13 dígitos com vazão nominal de **1200 CFM**.',
              fonte: [F_EX2, F_HRV_EX, F_HRV_CAP],
            },
          ],
        },
        {
          id: 'b',
          texto:
            'ODU TVR Ultra de 77HP sem tratamento anticorrosivo + evaporadora Hi-Wall de 12.000 Btu/h.',
          feedback: [
            {
              quem: 'bia',
              emocao: 'rindo',
              texto:
                '77HP num gabinete só ia precisar de guindaste de porto! `0077` é `77.000` Btu/h (**8HP**), `H` é TVR Pro CO, `C` é anticorrosivo e `TERV0120...` é HRV de **1200 CFM**.',
              fonte: [F_EX2, F_HRV_CAP],
            },
          ],
        },
        {
          id: 'c',
          texto:
            'ODU bomba de calor de 8HP TVR Pro CO padrão + HRV de 120 CFM.',
          feedback: [
            {
              quem: 'simon',
              emocao: 'serio',
              texto:
                'Quase! `Y` é Cooling Only (só frio), `C` na posição 13 é anticorrosivo (não padrão), e `12` no HRV corresponde a **1200 CFM**!',
              fonte: [F_EX2, F_HRV_CAP],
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
        'Precisa conferir posição por posição das 3 nomenclaturas (Interna, HRV e Externa) e a tabela de dupla convenção? Abre **Tabelas**.',
      alvo: { aba: 'tabelas' },
    },
    {
      id: 'saideira',
      tipo: 'saideira',
      pontos: [
        '**Posição 9 (regra de ouro):** na externa, `H` = TVR Pro CO e `E` = TVR Ultra; na interna, `F` = TVR Pro CO e `E` = TVR Ultra.',
        '**Posição 4 & 13 na ODU:** `Y` confirma Cooling Only (só refrigeração); `C` na posição 13 confirma tratamento anticorrosivo (`0` = padrão).',
        '**Dupla convenção e HRV:** interna usa letras diferentes da tabela (`W`=`G`, `C`=`Q4`/`DL`, `D`=`T2`, `A`=`T1`); `HRV` tem 13 dígitos e vazão em CFM (`12` = **1200 CFM**).',
      ],
      proxima:
        'No Tópico 02-01 vamos abrir o gabinete e mapear os 13 componentes internos nas 3 classes de chassi — com inspeção de cima para baixo!',
      fonte: [F_POS9, F_ODU_EX, F_POS13, F_DUPLA, F_HRV_CAP],
    },
  ],
};
