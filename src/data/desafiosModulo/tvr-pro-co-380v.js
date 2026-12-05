// src/data/desafiosModulo/tvr-pro-co-380v.js
// "Desafios da Rodada" (Boss Quizzes integradores — Padrão C.A.F.É. v2) para o curso tvr-pro-co-380v.
// 100% alinhado à documentação real de src/data/cursoTVRProCO380V.js (Partes 1 a 6).

export const DESAFIOS_MODULO = [
  // ── PARTE 1: CAPACIDADES, NOMENCLATURA E COMBINAÇÕES (01-01, 01-02) ─────
  {
    cursoId: 'tvr-pro-co-380v',
    moduloId: 'parte-01',
    titulo: 'Desafio da Rodada · Parte 1: Capacidades, Nomenclatura e Combinações',
    aulasCobertas: ['01-01', '01-02'],
    contextoInicial:
      'Planta baixa e etiqueta de fábrica na mesa! Cinco casos reais sobre portfólio interno (9 IDUs, FA e HRV), modularidade 8–90HP com kits TODK e decodificação da nomenclatura (Posições 4, 9 e 13).',
    falaSucesso:
      'Olho clínico de engenheiro! Você lê qualquer etiqueta Trane sem confundir TVR Pro CO (H) com TVR Ultra (E) e nunca esquece o kit TODK nem a proteção anticorrosiva (C) no orçamento.',
    falaReforco:
      'Vale revisar a Parte 1: kits obrigatórios TODK02UTHP/TODK03UTHP, única IDU até 56.0 kW (T1), regra de ouro da Posição 9 (H vs E), dupla convenção e Posição 13 (C vs 0).',
    questoes: [
      {
        id: 'p1-q1',
        enunciado:
          'O comprador fechou um sistema combinado de 90HP (30HP + 30HP + 30HP = 255.0 kW) e precisa atender um salão amplo com uma única evaporadora dutada de 20HP (56.0 kW) mais renovação de ar. Qual especificação fecha 100% com o catálogo TVR Pro CO (Tópico 01-01)?',
        opcoes: [
          {
            id: 'a',
            texto:
              'Usar kit TODK02UTHP (que já vem incluso na caixa do módulo Master), evaporadora Q4 de 20HP e HRV com vazão até 500 m³/h.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'alerta',
                texto:
                  'Três deslizes de orçamento! Três módulos exigem **TODK03UTHP** (vendido separadamente), o cassete `Q4` para em 10.0 kW (só `T1` chega a 56.0 kW) e o `HRV` vai até **2000 m³/h**!',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'Comprar separadamente o kit TODK03UTHP para unir os 3 módulos, especificar a evaporadora T1 (única linha até 56.0 kW / 20HP) e escolher FA (12.5–56 kW) ou HRV (200–2000 m³/h).',
            correta: true,
            feedback: [
              {
                quem: 'simon',
                emocao: 'animado',
                texto:
                  'Pedido de compra impecável! **TODK03UTHP** obrigatório fora da caixa, duto **T1** como único gigante até **56.0 kW / 20HP**, além de **FA** e **HRV** dimensionados!',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'Unir os 3 módulos em campo com coletores T soldados em cobre sem kit TODK e aplicar duas unidades FA ligadas isoladamente em paralelo a uma condensadora de 8HP.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'ironico',
                texto:
                  'T de cobre artesanal inviabiliza a comunicação e a hidráulica dos módulos, e uma única `FA` mínima (**12.5 kW**) já come mais da metade de uma **8HP** (**22.4 kW**)!',
              },
            ],
          },
          {
            id: 'd',
            texto:
              'Especificar o sistema em 2 módulos de 45HP com kit TODK02UTHP e evaporadora Q1 de 56.0 kW embutida no corredor.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'didatico',
                texto:
                  'Os módulos individuais vão de **8HP a 30HP** (não existe módulo único de 45HP), e `Q1` é a menor da família (**1.8 a 7.1 kW**) — para **56.0 kW**, só o duto **T1**!',
              },
            ],
          },
        ],
      },
      {
        id: 'p1-q2',
        enunciado:
          'Você sobe na cobertura sem planta e vê 3 gabinetes em linha formando um sistema de 62HP (30HP + 16HP + 16HP = 175.0 kW). Pela regra visual de ventiladores e combinações (Tópico 01-01), o que você encontra ali?',
        opcoes: [
          {
            id: 'a',
            texto:
              'Três gabinetes Classe C idênticos de 2 ventiladores cada, interligados sem necessidade de kit externo.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'didatico',
                texto:
                  'Apenas o módulo de **30HP** é Classe C (2 ventiladores)! Os dois módulos de **16HP** são Classe A (1 ventilador cada), e 3 módulos SEMPRE pedem **TODK03UTHP**.',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'Um gabinete dual-fan (30HP, Classe C) + dois gabinetes single-fan (16HP cada, Classe A), unidos obrigatoriamente pelo kit TODK03UTHP.',
            correta: true,
            feedback: [
              {
                quem: 'bia',
                emocao: 'animado',
                texto:
                  'Olho clínico no telhado! **1 ventilador** denuncia **8–16HP** (Classe A) e **2 ventiladores** denunciam **18–30HP** (Classes B/C); 3 módulos = **TODK03UTHP**!',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'Três gabinetes single-fan unidos pelo kit TODK02UTHP, pois os dois módulos de 16HP compartilham o mesmo header de entrada.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'alerta',
                texto:
                  '30HP é dual-fan (2 ventiladores) e qualquer combinação de 3 gabinetes (**62HP a 90HP**) exige obrigatoriamente **TODK03UTHP**!',
              },
            ],
          },
          {
            id: 'd',
            texto:
              'Dois gabinetes dual-fan de 22HP e um single-fan de 18HP sem kit de junção.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'serio',
                texto:
                  '18HP já é Classe B (dual-fan!), e a combinação oficial de **62HP** (`4TVY0600HE000AA`) é **30HP + 16HP + 16HP** com **TODK03UTHP**.',
              },
            ],
          },
        ],
      },
      {
        id: 'p1-q3',
        enunciado:
          'Chegando a uma casa de máquinas com condensadoras Trane quase idênticas (Tópico 01-02), qual é a PRIMEIRA verificação obrigatória na etiqueta antes de abrir o manual de serviço e mexer em DIP switches?',
        opcoes: [
          {
            id: 'a',
            texto:
              'Conferir a Posição 15 da etiqueta: "A" confirma TVR Pro CO e "B" indica TVR Ultra.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'didatico',
                texto:
                  'As posições 14–15 (`AA`) são apenas sequência de projeto e serviço! Quem define a plataforma da máquina é a **Posição 9**.',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'Conferir apenas se o código começa com "4TV", pois todos os VRF R-410A da Trane compartilham o mesmo manual de DIP switches e erros.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'alerta',
                texto:
                  'Armadilha clássica! Tanto TVR Pro CO quanto TVR Ultra começam com `4TV`, mas têm plataformas, parâmetros e DIP switches totalmente diferentes!',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'Conferir a Posição 9 da ODU: "H" confirma plataforma TVR Pro CO (este manual) e "E" indica TVR Ultra (manual separado) — além de "Y" na Posição 4 confirmando Cooling Only.',
            correta: true,
            feedback: [
              {
                quem: 'simon',
                emocao: 'animado',
                texto:
                  'Regra de ouro da Posição 9 gravada! **`H` = TVR Pro CO**, **`E` = TVR Ultra** (e na evaporadora, `F` = Pro CO vs `E` = Ultra) + **`Y` = Cooling Only**!',
              },
            ],
          },
          {
            id: 'd',
            texto:
              'Conferir a Posição 4: "Y" indica Bomba de Calor reversível e "H" indica Somente Frio.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'serio',
                texto:
                  'Na ODU, **`Y`** na Posição 4 significa **Cooling Only** (apenas refrigeração), e **`H`** fica na Posição 9 identificando a plataforma **TVR Pro CO**!',
              },
            ],
          },
        ],
      },
      {
        id: 'p1-q4',
        enunciado:
          'Você confere três etiquetas na obra (Tópico 01-02): `4TVY0290HE000AA`, `4TVE0007EF000AA` e `TERV0120AB0AA`. Qual leitura acerta as capacidades e a dupla convenção de códigos?',
        opcoes: [
          {
            id: 'a',
            texto:
              'ODU 30HP (290.000 Btu/h) TVR Pro CO; IDU de 7.000 Btu/h tipo E = Cassete 1 via (Q1 na tabela); e HRV de 13 dígitos com vazão nominal de 1200 CFM.',
            correta: true,
            feedback: [
              {
                quem: 'bia',
                emocao: 'animado',
                texto:
                  'Fluente na Pedra de Roseta Trane! `0290` = **30HP**, `0007` = **7.000 Btu/h** (`E` na etiqueta = `Q1` na tabela) e `TERV0120...` = **1200 CFM**!',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'ODU de 29HP TVR Ultra; IDU de 70.000 Btu/h tipo Hi-Wall; e HRV de 15 dígitos com vazão de 120 CFM.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'bem-humorado',
                texto:
                  'Multiplicou errado e trocou a convenção! `290` × 1.000 ≈ **30HP** (`H` = Pro CO), `07` = **7.000 Btu/h** (`E` = Q1, Hi-Wall é `W`), e HRV tem 13 dígitos com `12` = **1200 CFM**.',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'Na etiqueta da interna, a letra "G" na Posição 4 identifica Hi-Wall exatamente como nas tabelas de capacidade do projeto.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'alerta',
                texto:
                  'Caiu na dupla convenção! Na etiqueta da interna, Hi-Wall (`G` na tabela) vira **`W`**, enquanto `G` na etiqueta representa Cassete 2 vias (`Q2`)!',
              },
            ],
          },
          {
            id: 'd',
            texto:
              'A posição 7-8 indica a corrente nominal em ampères (290 A na externa e 7 A na interna) e o HRV usa sempre 15 dígitos.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'didatico',
                texto:
                  'Posições 6-7-8 trazem capacidade em milhares de Btu/h (divida por 9.616 para estimar HP!), e o HRV usa formato compacto de **13 dígitos**!',
              },
            ],
          },
        ],
      },
      {
        id: 'p1-q5',
        enunciado:
          'No recebimento de uma condensadora `4TVY0077HE0C0AA` destinada a um hotel à beira-mar (Tópico 01-02), o que confirma a adequação ao ambiente salino — e o que muda se vier um "0" naquela mesma posição?',
        opcoes: [
          {
            id: 'a',
            texto:
              'A letra "E" na Posição 10 garante tratamento anticorrosivo de fábrica; "0" nessa posição significa apenas 50 Hz.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'didatico',
                texto:
                  'A Posição 10 (`E`) informa alimentação elétrica (`380V / 50-60Hz / 1P`). O acabamento anticorrosivo mora na **Posição 13**!',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'As letras "AA" nas Posições 14–15 confirmam revestimento marítimo duplo para litoral.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'serio',
                texto:
                  '`AA` indica primeira sequência de projeto e serviço — não diz nada sobre corrosão! Olhe sempre a **Posição 13** (`C` vs `0`).',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'A letra "H" na Posição 9 significa "High Corrosion Protection", dispensando qualquer outra verificação de acabamento.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'ironico',
                texto:
                  '`H` na Posição 9 identifica a plataforma **TVR Pro CO**! Quem protege a serpentina contra virar farofa de sal na praia é o **`C` na Posição 13**!',
              },
            ],
          },
          {
            id: 'd',
            texto:
              'A letra "C" na Posição 13 confirma Corrosion treatment (tratamento anticorrosivo); um "0" indica acabamento Standard, sujeito à degradação acelerada das aletas no litoral.',
            correta: true,
            feedback: [
              {
                quem: 'simon',
                emocao: 'animado',
                texto:
                  'Parte 1 fechada com louvor! **`C` na Posição 13** salva a serpentina na maresia; **`0`** é padrão — conferir isso no caminhão evita dor de cabeça em dois verões!',
              },
            ],
          },
        ],
      },
    ],
  },

  // ── PARTE 2: COMPONENTES E DIAGRAMAS DE REFRIGERAÇÃO (02-01 a 02-03) ────
  {
    cursoId: 'tvr-pro-co-380v',
    moduloId: 'parte-02',
    titulo: 'Desafio da Rodada · Parte 2: Layout dos 13 Componentes, Solenoides e Fluxo de Refrigerante',
    aulasCobertas: ['02-01', '02-02', '02-03'],
    contextoInicial:
      'Painel aberto com EPI e LOTO! Cinco casos práticos cobrindo as 3 classes de chassi (A/B/C), o trio de solenoides SV2/SV4/SV7, separador de 99%, pressostato de baixa (10 min) e Oil Return de 300 steps.',
    falaSucesso:
      'Anatomia e circulação frigorígena na ponta dos dedos! Você sabe o que dobra em cada chassi, lê SV2/SV4/SV7 sem condenar peça boa e nunca interrompe um Oil Return de 300 steps.',
    falaReforco:
      'Revise a Parte 2: multiplicidade Classes A (8-16HP), B (18-22HP) e C (24-30HP), tempos da SV4 (200s / 600s / 3 min) e LPS (10 min), e estados 3/4 abrindo 300 steps no Oil Return.',
    questoes: [
      {
        id: 'p2-q1',
        enunciado:
          'Comparando o hardware interno dos 13 componentes universais nas 3 classes de chassi da unidade externa TVR Pro CO (Tópico 02-01), qual tabela de multiplicidade e acesso está 100% correta?',
        opcoes: [
          {
            id: 'a',
            texto:
              'Classe A (8–16HP): 1 comp./1 vent./1 acum.; Classe B (18–22HP): 2 comp./2 vent./1 acum.; Classe C (24–30HP): 2 comp./2 vent./2 acumuladores — e stop valves (9/10) sempre na parte inferior frontal.',
            correta: true,
            feedback: [
              {
                quem: 'simon',
                emocao: 'animado',
                texto:
                  'Anatomia cirúrgica! Classe A (`8–16HP`) = 1/1/1, Classe B (`18–22HP`) = 2/2/1, Classe C (`24–30HP`) = 2/2/2 — e stop valves **9 e 10** sempre na inferior frontal!',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'Unidades de 8 a 18HP têm 1 compressor e 2 ventiladores; de 20 a 30HP têm 2 compressores, 2 ventiladores e 1 único acumulador.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'alerta',
                texto:
                  'Cuidado com os limites reais do manual! **Classe A** é **8–16HP** (1 comp. + 1 vent.), **Classe B** é **18–22HP** (2 comp. + 2 vent. + 1 acum.) e **Classe C** é **24–30HP** (2 acumuladores)!',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'Classe B e Classe C têm os mesmos 2 acumuladores e 2 separadores de óleo, diferindo apenas porque as stop valves (9/10) sobem para a lateral no Classe C.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'didatico',
                texto:
                  'Só o **Classe C (24–30HP)** ganha 2 acumuladores (separador de óleo segue 1 só em todos), e as stop valves 9 e 10 ficam SEMPRE na parte inferior frontal!',
              },
            ],
          },
          {
            id: 'd',
            texto:
              'Nas unidades de 18 a 30HP existe apenas 1 sensor de descarga compartilhado no coletor comum, dispensando checagem individual por compressor.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'alerta',
                texto:
                  'De **18 a 30HP** há **2 sensores de descarga (item 2)** — um por compressor! Trocar o sensor do vizinho é erro clássico de campo.',
              },
            ],
          },
        ],
      },
      {
        id: 'p2-q2',
        enunciado:
          'No Piping Diagram do TVR Pro CO (Tópico 02-02), você analisa o comportamento das solenoides `SV2`, `SV4` e `SV7`. Qual descrição acerta a função e os parâmetros exatos de cada uma?',
        opcoes: [
          {
            id: 'a',
            texto:
              'SV2 faz o retorno de óleo em ciclos de 200s; SV4 injeta líquido na descarga > 100°C; e SV7 bloqueia o condensador durante o standby.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'bem-humorado',
                texto:
                  'Trocou `SV2` com `SV4`! Quem resfria descarga (> **100°C** / < **90°C**) é a **`SV2`**; quem faz retorno de óleo temporizado é a **`SV4`**!',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'SV2 abre > 100°C e fecha < 90°C (injeção de líquido na sucção); SV4 abre 200s pós-partida e cicla 600s fechada / 3 min aberta (óleo); SV7 faz bypass contra short cycling e golpe de líquido.',
            correta: true,
            feedback: [
              {
                quem: 'bia',
                emocao: 'animado',
                texto:
                  'Trio de solenoides dominado! `SV2` (**100°C/90°C**), `SV4` (**200s** → ciclos **600s/3 min**) e `SV7` (bypass contra short cycling e liquid hammer)!',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'SV4 deve permanecer aberta 100% do tempo enquanto o compressor roda — encontrá-la fechada em inspeção prova bobina queimada.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'alerta',
                texto:
                  'Pegadinha que condena válvula boa! A `SV4` é cíclica (passa **600 segundos** fechada entre pulsos de 3 min) — monitore por 25 minutos antes de condenar!',
              },
            ],
          },
          {
            id: 'd',
            texto:
              'SV2 só atua acima de 120°C depois que o compressor já desligou por erro P4, e SV7 controla a velocidade do ventilador DC pelo sensor T4.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'didatico',
                texto:
                  '`SV2` é a Camada 1 aos **100°C** (tentando evitar chegar em 120°C!), e quem controla o ventilador DC é o módulo fan via pressão `Pc` e sensor `T4`.',
              },
            ],
          },
        ],
      },
      {
        id: 'p2-q3',
        enunciado:
          'Após um desarme do Pressostato de Baixa (item 12), o técnico tenta religar o compressor 4 minutos depois e ele não parte; além disso, há óleo visível no visor da tubulação principal (Tópico 02-02). Como interpretar corretamente esses dois fatos?',
        opcoes: [
          {
            id: 'a',
            texto:
              'Compressor queimado (pois o pressostato religa em 30 segundos) e separador de óleo rasgado internamente, exigindo troca imediata de ambos.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'ironico',
                texto:
                  'Calma no orçamento! O pressostato de baixa impõe espera fixa de **10 minutos** (4 min ainda tá na contagem!) e o separador segura **99%** — óleo no visor quase sempre é carga/bitola/declive!',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'É normal aguardar os 10 minutos fixos do pressostato de baixa antes de diagnosticar falha no compressor; e com separador de até 99%, óleo no visor aponta excesso de óleo, bitola inadequada ou horizontal sem declive mínimo de 1%.',
            correta: true,
            feedback: [
              {
                quem: 'simon',
                emocao: 'animado',
                texto:
                  'Paciência técnica + visão sistêmica! Espera fixa de **10 min** no item 12 e investigação de excesso de óleo, diâmetro ou declive **≥ 1%** antes de culpar o separador de **99%**!',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'O timer de 10 minutos do pressostato de baixa pode ser zerado no menu de campo para 1 minuto, e o óleo no visor indica que o separador tem eficiência normal de apenas 60%.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'serio',
                texto:
                  'O reinício de **10 minutos** do Low Pressure Switch é **fixo e não configurável em campo**, e o separador de óleo do TVR Pro CO alcança até **99%** de eficiência!',
              },
            ],
          },
          {
            id: 'd',
            texto:
              'Deve-se jampear o pressostato de baixa durante 10 minutos para testar se a SV4 puxa o óleo de volta para o separador.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'alerta',
                texto:
                  'Jamais jampeie segurança de baixa pressão! Rodar em vácuo ou sem gás destrói o compressor; respeite os **10 minutos** e verifique a causa da baixa pressão no manifold.',
              },
            ],
          },
        ],
      },
      {
        id: 'p2-q4',
        enunciado:
          'Pelo menu de diagnóstico, você nota que evaporadoras DESLIGADAS (`Unit OFF`, Estado 3) e em `Thermostat OFF` (Estado 4) abriram subitamente suas EXVs de 0 para 300 steps (Tópico 02-03). Qual é a leitura e a ação corretas?',
        opcoes: [
          {
            id: 'a',
            texto:
              'Falha de comunicação travando as EXVs abertas — desligar o disjuntor geral imediatamente e forçar as válvulas de volta para 0 steps.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'alerta',
                texto:
                  'Pior reação possível! Derrubar o disjuntor nesse momento aprisiona o óleo nas tubulações de campo e acelera o desgaste do compressor por falta de lubrificação!',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'Modo Cooling normal com perda de economia de 30%–50%, exigindo substituição das placas das evaporadoras inativas.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'didatico',
                texto:
                  'Em Cooling normal os Estados 3 e 4 ficam em **0 steps** (gerando a economia de 30–50%). Abrir **300 steps** nas inativas é a assinatura exata do ciclo automático de **Oil Return**!',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'Ciclo automático de Oil Return em curso: IDUs inativas abrem 300 steps para arrastar óleo de volta ao cárter (Unit OFF mantém fan desligado) — NÃO interrompa nem force para 0 steps!',
            correta: true,
            feedback: [
              {
                quem: 'bia',
                emocao: 'animado',
                texto:
                  'Salvou a lubrificação do prédio! **300 steps** nas unidades inativas é **Oil Return** saudável — deixe concluir sem tocar no disjuntor!',
              },
            ],
          },
          {
            id: 'd',
            texto:
              'Modo de degelo reverso abrindo as EXVs em abertura plena (300 steps é o máximo da válvula) com todos os ventiladores internos no máximo.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'serio',
                texto:
                  'Abertura plena típica de IDU é **480–500 steps** (300 steps é abertura parcial de Oil Return!), e na `Unit OFF` o ventilador permanece desligado!',
              },
            ],
          },
        ],
      },
      {
        id: 'p2-q5',
        enunciado:
          'Fazendo a verificação térmica rápida das tubulações em campo no modo Cooling (Tópico 02-03), você encontra a linha de líquido **fria** e a linha de sucção **coberta de gelo**. O que essas anomalias denunciam frente ao normal?',
        opcoes: [
          {
            id: 'a',
            texto:
              'Operação de máxima eficiência: líquido frio garante alto subresfriamento e gelo na sucção confirma boa evaporação.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'alerta',
                texto:
                  'Armadilha clássica! Linha de líquido fria indica expansão prematura (**flash gas**), e sucção congelando indica superheat baixíssimo com risco de **liquid slugging**!',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'Linha de líquido fria (normal: morna a quente, 35–50°C) indica flash gas na linha de líquido; sucção com gelo (normal: fria com condensação leve) indica superheat muito baixo e risco de liquid slugging.',
            correta: true,
            feedback: [
              {
                quem: 'simon',
                emocao: 'animado',
                texto:
                  'Tato de veterano! Descarga **60–100°C**, líquido **35–50°C** (fria = **flash gas**) e sucção fria sem gelo (gelo = risco de **golpe de líquido**)!',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'Apenas a descarga entre 35–50°C indica problema; linha de líquido deve rodar entre 0°C e 10°C para não aquecer o forro.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'ironico',
                texto:
                  'Inverteu as faixas! Descarga normal roda em **60–100°C** (morna acusa válvulas do compressor) e líquido de alta roda morna a quente em **35–50°C**!',
              },
            ],
          },
          {
            id: 'd',
            texto:
              'Comportamento normal durante os 3 minutos de abertura da SV4, sem relação com superheat ou flash gas.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'serio',
                texto:
                  'A abertura da SV4 não congela a sucção nem resfria a linha de líquido! Gelo na sucção e linha de líquido fria exigem investigação imediata no ciclo.',
              },
            ],
          },
        ],
      },
    ],
  },

  // ── PARTE 3: CONTROLE, OPERAÇÃO E PROTEÇÃO (03-01 a 03-04) ──────────────
  {
    cursoId: 'tvr-pro-co-380v',
    moduloId: 'parte-03',
    titulo: 'Desafio da Rodada · Parte 3: Startup, Operação Normal, Proteções e Controle Especial',
    aulasCobertas: ['03-01', '03-02', '03-03', '03-04'],
    contextoInicial:
      'Entramos no cérebro eletrônico da Main PCB! Cinco casos integrando atrasos de partida (12/7/0 min), modulação assimétrica +1/-2 rps e EXVA 2112 steps, escalonamento H5/H6/C7 e o código "d0" + Duty Cycling.',
    falaSucesso:
      'Você pensa no ritmo da placa principal! Nunca reseta no meio da busca de 12 min, respeita a EXVA em 2112 vs 480 steps, domina H5/H6/C7 e comemora ao ver "d0" no display.',
    falaReforco:
      'Revise a Parte 3: tempos 12 min / 7 min / 0 min pós-Oil Return, Fan Pc (2.1–2.7 MPa), +1/-2 rps, EXVA (2112 standby vs 480 d0), limites P1/P2/P4/PL/LNB53/LNB65 e Duty Cycling.',
    questoes: [
      {
        id: 'p3-q1',
        enunciado:
          'Na primeira energização de um prédio novo (Tópico 03-01), os compressores ficam 6 minutos em silêncio e o engenheiro da obra quer dar reset no disjuntor. Quais são os atrasos reais de partida e a lógica do Fan DC após ligar?',
        opcoes: [
          {
            id: 'a',
            texto:
              'Primeiro boot exige 7 min; reinício após parada exige 12 min (incluindo pós-Oil Return); fan fica fixo por 10s e acelera se Pc ≤ 2.1 MPa.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'bem-humorado',
                texto:
                  'Inverteu os tempos e a física do ventilador! Primeiro boot = **12 min**, reinício = **7 min** (pós-Oil Return = **imediato**), e o fan acelera quando `Pc` SOBE (**≥ 2.7 MPa**)!',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'Primeiro boot (busca de endereços) = 12 min; reinício entre paradas = 7 min (exceção: imediato pós-Oil Return); compressores sobem a 1 rps/s; fan fixo 90s e depois checa Pc a cada 10s (≥ 2.7 MPa sobe / ≤ 2.1 MPa desce).',
            correta: true,
            feedback: [
              {
                quem: 'simon',
                emocao: 'animado',
                texto:
                  'Contagem regressiva de NASA! **12 min** boot, **7 min** reinício (**0 min** pós-Oil Return), rampa **1 rps/s** e Fan DC pós-**90s** na janela **2.1–2.7 MPa**!',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'Se o compressor não partiu em 5 minutos há falha na placa master; dê reset imediato para pular a busca de endereços e partir direto em frequência máxima.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'ironico',
                texto:
                  'Resetar antes dos **12 minutos** só zera o relógio da busca de endereços e te prende no minuto zero a manhã inteira!',
              },
            ],
          },
          {
            id: 'd',
            texto:
              'O fan DC roda em velocidade fixa durante os primeiros 12 minutos inteiros, só passando a ler Pc depois que a SV4 fecha pela primeira vez.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'didatico',
                texto:
                  'A velocidade fixa inicial do fan dura apenas **90 segundos** após a partida — depois disso, ele ajusta a cada **10 segundos** olhando `Pc`!',
              },
            ],
          },
        ],
      },
      {
        id: 'p3-q2',
        enunciado:
          'Durante uma preventiva em Operação Normal (Tópico 03-02), você percebe que o compressor acelera mais devagar do que desacelera, o BP1 sempre parte antes do BP2 e a EXVA marca 2112 steps com todos os módulos parados. Qual avaliação está correta?',
        opcoes: [
          {
            id: 'a',
            texto:
              'Trocar os endereços Master/Slave na placa para balancear desgaste e forçar a EXVA de 2112 para 0 steps em standby total para evitar migração.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'alerta',
                texto:
                  'Dupla armadilha! NUNCA altere endereços Master/Slave (a rotação é automática) e NUNCA force `EXVA` de **2112 steps** (`352×6`) pra 0 em standby total — ela equaliza pressão!',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'Defeito na comunicação entre Main PCB e inverter, pois um inversor saudável acelera a +2 rps/step e desacelera a -1 rps/step.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'didatico',
                texto:
                  'É exatamente o contrário! Acelerar devagar (**+1 rps**) protege contra pico e desacelerar rápido (**-2 rps**) economiza e responde à queda de carga!',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'Comportamento 100% normal: rampa assimétrica (+1 rps sobe / -2 rps desce), prioridade BP1 > BP2 com rotação automática sem alterar endereços, e EXVA em 2112 steps (352×6) em standby total (só fecha em 0 steps se outro módulo rodar).',
            correta: true,
            feedback: [
              {
                quem: 'bia',
                emocao: 'animado',
                texto:
                  'Cibernética dominada! **+1/-2 rps**, **BP1 > BP2** com rotação automática, **EXVA 2112 steps** em standby total (0 se outro roda) e 38 níveis de fan (1100/950 rpm) com histerese!',
              },
            ],
          },
          {
            id: 'd',
            texto:
              'Apenas a EXVA está normal; nos modelos 18–30HP o FANA e o FANB devem ligar e desligar sempre no mesmo índice exato sem histerese.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'serio',
                texto:
                  'Os ventiladores **18–22HP** e **24–30HP** usam **histerese assimétrica** proposital entre 1 e 2 ventiladores para impedir liga-desliga constante do `FANB`!',
              },
            ],
          },
        ],
      },
      {
        id: 'p3-q3',
        enunciado:
          'Pela Tabela Mestra de Proteções (Tópico 03-03), qual combinação acerta os limiares primários (auto-recuperáveis) e o escalonamento para os 3 erros críticos de travamento manual (`H5`, `H6` e `C7`)?',
        opcoes: [
          {
            id: 'a',
            texto:
              'P1 (> 4.4 / < 3.2 MPa) escala 3× para H5; P2 (< 0.05 MPa) escala para H6; P4 (> 120°C) escala para C7 — todos com reset automático após 10 min.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'alerta',
                texto:
                  'Deslocou toda a tabela! `P2` → `H5`, `P4` → `H6`, `PL` → `C7` — e nenhum dos três recupera sozinho; todos são *latching errors* com reset manual!',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'P1 (> 4.4 / < 3.2 MPa); P2 (< 0.05 / > 0.15 MPa) 3× em 60 min → H5; P4 (> 120°C / < 90°C) 3× em 100 min → H6; PL (Tf > 79°C / < 65°C, após redução > 74°C) 3× em 100 min → C7 (todos exigem reset manual).',
            correta: true,
            feedback: [
              {
                quem: 'simon',
                emocao: 'animado',
                texto:
                  'Matriz de proteção impecável! `P1` (**4.4/3.2 MPa**), `P2→H5` (3×/60 min), `P4→H6` (3×/100 min) e `PL→C7` (**>74°C** reduz / **>79°C** para / 3×/100 min)!',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'Quando o dissipador do inverter atinge 74°C já trava em C7, e se a SV2 abriu aos 100°C mas a descarga bateu 120°C (P4), o defeito é certeza na SV2.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'ironico',
                texto:
                  'Aos **74°C** é só Nível 1 (redução suave); `C7` só vem após 3× `PL` (> 79°C)! E se a `SV2` abriu aos 100°C e não segurou, o defeito está a montante (gás, condensador ou fan)!',
              },
            ],
          },
          {
            id: 'd',
            texto:
              'P2 atua em < 0.15 MPa e recupera em > 0.05 MPa; P4 atua em > 100°C e escala para H6 após 10 ocorrências em 24 horas.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'didatico',
                texto:
                  'Inverteu o gatilho com a recuperação do `P2` (atua `< 0.05 MPa`, recupera `> 0.15 MPa`)! E `P4` desliga > **120°C**, escalando pra `H6` em **3× / 100 min**.',
              },
            ],
          },
        ],
      },
      {
        id: 'p3-q4',
        enunciado:
          'Um compressor dispara sobrecorrente `xH4(xL0)` e o alicate amperímetro lê 52 A estáveis (Tópico 03-03). Por que ler a etiqueta do modelo do compressor dentro do gabinete muda completamente o diagnóstico?',
        opcoes: [
          {
            id: 'a',
            texto:
              'Porque se for LNB53 (limite 48.5 A) há sobrecorrente real acima do teto, mas se for LNB65 (limite 59 A) a corrente está dentro do normal e a suspeita vira sensor de corrente descalibrado na placa.',
            correta: true,
            feedback: [
              {
                quem: 'bia',
                emocao: 'animado',
                texto:
                  'Cirurgia pura! **LNB53 = 48.5 A** vs **LNB65 = 59 A** — sem conferir o modelo do compressor, você condena compressor bom ou placa boa no chute!',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'Porque tanto LNB53 quanto LNB65 têm o mesmo limite fixo de 48.5 A, variando apenas a tensão de alimentação entre 220V e 380V.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'alerta',
                texto:
                  'Cada modelo tem seu teto próprio: **LNB53** corta em **48.5 A** e **LNB65** suporta até **59 A**!',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'Porque o LNB53 tem limite de 59 A e o LNB65 tem limite de 48.5 A, exigindo sempre desligar o disjuntor por 30 segundos antes de medir com o alicate.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'bem-humorado',
                texto:
                  'Inverteu os modelos! O número maior (`65`) tem o limite maior: **LNB53 = 48.5 A** e **LNB65 = 59 A**.',
              },
            ],
          },
          {
            id: 'd',
            texto:
              'Porque `xH4` indica apenas temperatura do dissipador, não tendo relação com a corrente medida no alicate amperímetro.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'didatico',
                texto:
                  'Temperatura do dissipador é `PL`/`C7`; `xH4(xL0)` monitora a corrente elétrica contra o `Current_max` do modelo do compressor!',
              },
            ],
          },
        ],
      },
      {
        id: 'p3-q5',
        enunciado:
          'Num domingo à tarde, o plantonista liga assustado: o display exibe `d0`, a `EXVA` travou em 480 steps, as IDUs desligadas abriram em 300 steps (Fan OFF) e depois o Slave 1 partiu antes do Master (Tópico 03-04). Qual é o diagnóstico?',
        opcoes: [
          {
            id: 'a',
            texto:
              'Falha crítica `d0` de falta de óleo exigindo reset imediato do disjuntor e reconfiguração do endereço ENC1 do Slave 1 que tomou o lugar do Master.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'alerta',
                texto:
                  'NÃO resete! **`d0` NÃO é erro** — é o Oil Return automático, e o Slave 1 partir primeiro depois do `d0` é a prova de que o **Duty Cycling** está funcionando!',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'Defeito na EXVA porque ela deveria ir a 2112 steps durante o modo `d0` e só disparar após 140 minutos contínuos sem pausa.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'didatico',
                texto:
                  '**2112 steps** é em standby total — durante o `d0` o valor normal da `EXVA` é **480 steps** fixos, e o timer de **140 min** (e depois **8h**) é **acumulado**, não contínuo!',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'Tudo 100% normal: `d0` é Oil Return automático (140 min acumulados iniciais / depois a cada 8h; BP1/BP2 freq. fixa; EXVA 480 steps; IDUs inativas 300 steps Fan OFF), seguido de Duty Cycling rotacionando prioridade sem alterar endereços.',
            correta: true,
            feedback: [
              {
                quem: 'simon',
                emocao: 'animado',
                texto:
                  'Salvou o churrasco de domingo e a vida dos compressores! **`d0`** (140 min / 8h acumulados, EXVA **480 steps**) + **Duty Cycling** girando prioridade com endereços intactos!',
              },
            ],
          },
          {
            id: 'd',
            texto:
              'O Duty Cycling alterou automaticamente os endereços físicos na placa principal, transformando o Slave 1 no novo Master permanente do barramento.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'serio',
                texto:
                  'Os endereços físicos ("master unit", "slave unit 1", "slave unit 2") **NUNCA mudam**! Só a prioridade operacional alterna após Oil Return, Defrost ou restart por setpoint.',
              },
            ],
          },
        ],
      },
    ],
  },

  // ── PARTE 4: FIELD SETTINGS E CONFIGURAÇÃO (04-01) ──────────────────────
  {
    cursoId: 'tvr-pro-co-380v',
    moduloId: 'parte-04',
    titulo: 'Desafio da Rodada · Parte 4: Field Settings — DIP Switches, Encoders e Modos Silenciosos',
    aulasCobertas: ['04-01'],
    contextoInicial:
      'Chavinha de ajuste na mão — mas só onde o manual autoriza! Cinco casos reais sobre chaves reservadas, o intocável ENC2, endereçamento ENC1/ENC3+S12, S8-2 e os 14 modos silenciosos do ENC5.',
    falaSucesso:
      'Comissionador disciplinado! Você nunca toca no ENC2 nem nos switches reservados, domina ENC1/ENC3+S12/S8-2 e calcula o teto real de capacidade do Super Silent Mode.',
    falaReforco:
      'Revise o Tópico 04-01: ENC2 factory-set, switches reservados (S5, S6-1, S7, S8-1, S8-3), ENC1 (0–2), ENC3+S12 (0–64 IDUs), S8-2 (12→7 min) e saída do Silent Mode acima de 3.5 MPa.',
    questoes: [
      {
        id: 'p4-q1',
        enunciado:
          'Durante um atendimento porque o prédio "não está gelando o bastante", um colega sugere girar o encoder rotativo `ENC2` uma casa para cima (ex.: de 24HP para 28HP) e testar o DIP switch `S7` na placa principal (Tópico 04-01). Qual a regra oficial?',
        opcoes: [
          {
            id: 'a',
            texto:
              'Pode-se subir 1 posição no ENC2 (ganho de +2HP) em dias quentes desde que a corrente fique abaixo de 59 A e S7 permaneça em ON.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'alerta',
                texto:
                  'JAMAIS! `ENC2` define o hardware real da condensadora — mentir capacidade pra placa manda frequências incompatíveis ao compressor e detona tudo (`xH4`, `P4`/`H6`)!',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'ENC2 é configurado em fábrica (factory-set) e NÃO deve ser alterado em campo (gera xH4, P4/H6 e dano permanente), e S5, S6-1, S7, S8-1 e S8-3 são reservados sem função — intocáveis.',
            correta: true,
            feedback: [
              {
                quem: 'bia',
                emocao: 'animado',
                texto:
                  'Disciplina técnica de primeira! **`ENC2`** intocável de fábrica e os 5 switches reservados (**`S5`, `S6-1`, `S7`, `S8-1`, `S8-3`**) sempre parados no lugar!',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'ENC2 só pode ser alterado quando se adiciona mais uma unidade externa Slave no sistema, ajustando-o para a soma total dos módulos.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'didatico',
                texto:
                  'Cada módulo tem seu próprio `ENC2` travado de fábrica (de `0`=8HP a `B`=30HP) para a SUA capacidade individual — a soma modular é calculada pela comunicação entre placas!',
              },
            ],
          },
          {
            id: 'd',
            texto:
              'Apenas S5 e S7 são reservados; S6-1 e S8-1 configuram o modo de degelo e o tipo de refrigerante na placa principal.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'serio',
                texto:
                  'Todos os cinco (`S5`, `S6-1`, `S7`, `S8-1` e `S8-3`) são reservados na Main PCB e não devem ser alterados em campo!',
              },
            ],
          },
        ],
      },
      {
        id: 'p4-q2',
        enunciado:
          'Comissionando um sistema de 3 condensadoras (Master + 2 Slaves) com 42 evaporadoras conectadas a um controlador centralizado (Tópico 04-01), qual função cabe a `ENC1`, `ENC3 + S12` e `ENC4`?',
        opcoes: [
          {
            id: 'a',
            texto:
              'ENC1 define endereço da ODU (0=Master único, 1=Slave 1, 2=Slave 2); ENC3 + S12 configuram a quantidade de evaporadoras (0 a 64); e ENC4 define o endereço de rede (0 a 7) para controlador central.',
            correta: true,
            feedback: [
              {
                quem: 'simon',
                emocao: 'animado',
                texto:
                  'Mapa de encoders limpo! **`ENC1`** (`0`/`1`/`2`), **`ENC3 + S12`** (`0` a `64` IDUs) e **`ENC4`** (`0` a `7` pra múltiplos grupos no controle central)!',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'ENC1 configura a quantidade de IDUs (0 a 64), ENC3 define se a condensadora é Master (0) ou Slave (1/2) e ENC4 escolhe o modo silencioso.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'bem-humorado',
                texto:
                  'Embaralhou os encoders! `ENC1` = endereço ODU (`0–2`), `ENC3+S12` = nº de IDUs (`0–64`), `ENC4` = rede (`0–7`) e `ENC5` = modo silencioso!',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'Em sistemas de 3 módulos, todas as três condensadoras recebem ENC1 = 0 para que o Duty Cycling eleja automaticamente qual será a Master do dia.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'alerta',
                texto:
                  'Apenas UMA unidade pode ser `ENC1 = 0` (Master)! As demais recebem `1` e `2` — e esses endereços não mudam no Duty Cycling!',
              },
            ],
          },
          {
            id: 'd',
            texto:
              'ENC3 sozinho configura até 100 evaporadoras sem uso do DIP switch S12, e ENC4 vai de 0 a F.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'didatico',
                texto:
                  'A quantidade de IDUs usa a combinação **`ENC3` + `S12`** cobrindo **0 a 64** unidades internas, e `ENC4` cobre posições **0 a 7**!',
              },
            ],
          },
        ],
      },
      {
        id: 'p4-q3',
        enunciado:
          'Um prédio já estabilizado teve o DIP switch `S8-2` mudado para acelerar o startup de 12 para 7 minutos, e agora o cliente vai instalar mais 4 evaporadoras novas no térreo (Tópico 04-01). O que precisa ser feito em `S8-2` e `S6-2`?',
        opcoes: [
          {
            id: 'a',
            texto:
              'Manter S8-2 em 7 minutos para agilizar a obra e deixar S6-2 sempre ligado em ON-ON-ON após a partida para atualizar endereços continuamente.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'alerta',
                texto:
                  'Ao acrescentar evaporadoras novas, `S8-2` precisa voltar para **12 minutos** para garantir detecção completa — e `S6-2` volta para OFF (default) após limpar os endereços!',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'Restaurar S8-2 para 12 minutos (default OFF) para garantir a busca das novas evaporadoras e, em reconfiguração completa, usar S6-2 (Clear indoor addresses) seguido da busca de 12 min (e S6-3 em Auto addressing).',
            correta: true,
            feedback: [
              {
                quem: 'simon',
                emocao: 'animado',
                texto:
                  'Manual na veia! **`S8-2`** só fica em 7 min em obra estável; entrou evaporadora nova, volta pra **12 min** e usa **`S6-2`** quando precisar limpar e refazer o endereçamento!',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'Alterar o switch S13 para ON (controlador legado), pois ele é o responsável por liberar o reconhecimento de evaporadoras extras.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'didatico',
                texto:
                  '`S13` seleciona apenas tipo de controlador centralizado (OFF = novo, ON = antigo/legado). Tempo de startup é **`S8-2`** e limpeza de endereços é **`S6-2`**!',
              },
            ],
          },
          {
            id: 'd',
            texto:
              'S8-2 reduz o atraso de reinício de 7 para 2 minutos e não interfere na busca inicial de endereços das evaporadoras.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'serio',
                texto:
                  '`S8-2` atua exatamente no **Start-up time** (12 min → 7 min) e interfere diretamente na busca de endereços quando novas IDUs entram na rede!',
              },
            ],
          },
        ],
      },
      {
        id: 'p4-q4',
        enunciado:
          'Um condomínio exige menor ruído noturno no telhado, mas o hotel tem ocupação máxima à noite (Tópico 04-01). Qual a diferença crítica entre `Night Silent` (`0–3`) / `Silent Mode` (`5–7`) versus `Super Silent Mode` (`8–B`) no `ENC5`?',
        opcoes: [
          {
            id: 'a',
            texto:
              'Silent Mode (5–7) corta a capacidade para 50%, enquanto Super Silent Mode (8–B) mantém 100% da capacidade mudando apenas o ângulo das pás do ventilador.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'ironico',
                texto:
                  'Invertido! Quem mantém **100%** limitando só o ventilador são `0–3` e `5–7`; quem corta a frequência do compressor (e a capacidade de **80% até 50%**) é o **Super Silent (`8–B`)**!',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'ENC5 = 4 (No Silent) é o modo mais silencioso para hotéis, reduzindo até 15 dB mantendo 100% de capacidade.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'rindo',
                texto:
                  '`ENC5 = 4` é literalmente **No Silent Mode** (operação plena 24h)! A redução de até **15 dB** com 100% de capacidade é o **Night Silent (`ENC5 = 0`–`3`)**!',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'Night Silent (0–3) e Silent Mode (5–7) limitam apenas o ventilador mantendo 100% da capacidade; já Super Silent (8–B) limita fan E compressor, derrubando a capacidade máxima para 80%, 70%, 60% ou 50%.',
            correta: true,
            feedback: [
              {
                quem: 'simon',
                emocao: 'animado',
                texto:
                  'Dimensionamento acústico perfeito! Em `ENC5 = B` (Super Silent 4), uma **24HP** fica travada em **12HP** (50%) — por isso cheque a carga noturna antes de escolher `8–B`!',
              },
            ],
          },
          {
            id: 'd',
            texto:
              'Todas as 14 posições do ENC5 mantêm 100% da capacidade frigorífica; a posição F desliga os ventiladores durante a madrugada.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'didatico',
                texto:
                  '`ENC5 = 8, 9, A, B` derrubam a capacidade para **80%, 70%, 60% e 50%**, e `ENC5 = F` delega o modo silencioso ao controlador centralizado!',
              },
            ],
          },
        ],
      },
      {
        id: 'p4-q5',
        enunciado:
          'Você ativou `ENC5 = 6` (Silent Mode 2), mas o síndico reclama que em noites quentes o ventilador volta a acelerar fazendo barulho alto de repente (Tópico 04-01). Qual a explicação técnica exata?',
        opcoes: [
          {
            id: 'a',
            texto:
              'Defeito na memória do encoder ENC5, que perde a posição 6 e volta para a posição 4 (No Silent) após 6 horas.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'bem-humorado',
                texto:
                  'Encoder físico não "esquece" a posição! A placa saiu do modo silencioso de propósito para salvar o compressor de alta pressão!',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'Quando a pressão de descarga Pc ultrapassa 3.5 MPa, o sistema sai automaticamente do modo silencioso para proteger o compressor — sinal para checar sujeira no condensador ou calor extremo.',
            correta: true,
            feedback: [
              {
                quem: 'bia',
                emocao: 'animado',
                texto:
                  'Parte 4 zerada! Acima de **`Pc > 3.5 MPa`**, proteção vence silêncio — limpar o condensador quase sempre devolve a paz sonora do prédio!',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'O Silent Mode 2 só dura 10 horas após o pico de temperatura T4 e depois acelera automaticamente para fazer degelo.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'didatico',
                texto:
                  'Relógio baseado no pico de `T4` (6h/10h, 8h/12h) é do **Night Silent (`0–3`)**! Quando o Silent Mode acelera de repente, o gatilho é **`Pc > 3.5 MPa`**.',
              },
            ],
          },
          {
            id: 'd',
            texto:
              'A máquina saiu do modo silencioso porque a pressão de sucção caiu abaixo de 0.15 MPa, exigindo girar ENC5 para B.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'alerta',
                texto:
                  'O gatilho de saída automática do Silent Mode é alta pressão de descarga (**`Pc > 3.5 MPa`**) — e jogar `ENC5` em `B` ainda cortaria a capacidade pela metade!',
              },
            ],
          },
        ],
      },
    ],
  },

  // ── PARTE 5: ELÉTRICA, PCB E FIAÇÃO (05-01, 05-02) ──────────────────────
  {
    cursoId: 'tvr-pro-co-380v',
    moduloId: 'parte-05',
    titulo: 'Desafio da Rodada · Parte 5: Main PCB, System Check, Módulo Inverter e Fan Module',
    aulasCobertas: ['05-01', '05-02'],
    contextoInicial:
      'Sem notebook — só multímetro, 4 botões na Main PCB e os LEDs da camada de força! Cinco casos cobrindo 485–645V DC nos capacitores, tensões das portas CN, menus n26/n27/n31, System Check e S7/SW1.',
    falaSucesso:
      'Mestre da Caixa Elétrica em 2 Camadas! Você respeita os 485–645V DC nos dois módulos, domina os menus de campo e o System Check, e nunca confunde S7, SW1 ou o belt do Comp B.',
    falaReforco:
      'Revise a Parte 5: 5 min + P-N contra 485–645V DC (Inverter E Fan!), escada de tensões CN, n26 (4 dias) vs n27 (Vacuum R006), fatores ×4 e ×0.1 no System Check e dial switches S7/SW1.',
    questoes: [
      {
        id: 'p5-q1',
        enunciado:
          'Você precisa abrir a caixa elétrica em 2 camadas de uma condensadora `18–30HP` para desconectar `CN30` na Main PCB e substituir o Fan Module na camada inferior (Tópicos 05-01 e 05-02). Qual cuidado de segurança é obrigatório?',
        opcoes: [
          {
            id: 'a',
            texto:
              'Aguardar 5 min só quando mexer no módulo inverter do compressor, pois o Fan Module opera exclusivamente em 18–22V DC seguros.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'alerta',
                texto:
                  'Perigo letal! O Fan Module TAMBÉM recebe **485–645V DC** entre `CN7 (N)` e `CN8 (P)` vindos do barramento DC do inverter (`CN38`)!',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'Desligar o disjuntor principal, aguardar mínimo 5 minutos para descarga dos capacitores (que retêm 485–645V DC tanto no Inverter quanto no Fan Module) e confirmar ausência de tensão DC entre P e N.',
            correta: true,
            feedback: [
              {
                quem: 'simon',
                emocao: 'animado',
                texto:
                  'Protocolo que salva vidas! **Mínimo 5 minutos** + multímetro DC em **P-N** antes de encostar em `CN30`, Módulo Inverter ou Fan Module (**485–645V DC**)!',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'Desconectar CN30 com o disjuntor ligado para derrubar a placa principal mais rápido e descarregar os capacitores em menos de 10 segundos.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'alerta',
                texto:
                  'NUNCA desconecte `CN30` energizado (**220V/380V AC**) — além do arco e risco de choque, os capacitores continuam carregados em **485–645V DC**!',
              },
            ],
          },
          {
            id: 'd',
            texto:
              'Como a camada superior (Top layer) abriga apenas placas de baixa tensão, pode-se desconectar CN30 e CN41 energizados desde que não se encoste na camada inferior.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'alerta',
                texto:
                  'A Top layer tem alimentação principal (`CN30` 220/380V AC), solenoides (`CN41/43/46` 220V AC) e aquecedor de cárter (`CN66/67` 220V AC)! Desligue e aguarde sempre.',
              },
            ],
          },
        ],
      },
      {
        id: 'p5-q2',
        enunciado:
          'Com o multímetro na mão para checar sinais na Main PCB (Tópico 05-01), qual escada de tensões corresponde corretamente às portas de Sensores (`CN1`/`CN4`/`CN17`), Comunicação (`CN22`/`CN26`), `EXVA` (`CN70`) e Solenoides (`CN41`/`CN43`/`CN46`)?',
        opcoes: [
          {
            id: 'a',
            texto:
              'Sensores: 0–5V DC | Comunicação: 2.5–2.7V DC | Drive EXVA (CN70): 0V ou 12V DC | Solenoides SV2/SV4/SV7 (CN41/43/46): 0V ou 220V AC.',
            correta: true,
            feedback: [
              {
                quem: 'bia',
                emocao: 'animado',
                texto:
                  'Escada de tensões cravada! **0–5V DC** (sensores), **2.5–2.7V DC** (comunicação), **0/12V DC** (`EXVA`), **0/220V AC** (solenoides) — zero erro de escala no multímetro!',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'Sensores: 12V DC | Comunicação: 24V AC | Drive EXVA: 220V AC | Solenoides: 0–5V DC.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'alerta',
                texto:
                  'Misturou tudo! Sensores são **0–5V DC**, comunicação **2.5–2.7V DC**, `EXVA` **0/12V DC** e solenoides **0/220V AC** (cuidado com a escala AC!).',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'Todas as 24 portas CN da Main PCB trabalham em 0–5V DC seguros, ficando os 220V AC restritos ao módulo inverter na camada inferior.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'alerta',
                texto:
                  'A Main PCB recebe **220V/380V AC** em `CN30` e chaveia **220V AC** nas solenoides (`CN41/43/46`) e no aquecedor de cárter (`CN66/67`)!',
              },
            ],
          },
          {
            id: 'd',
            texto:
              'Sensores e Comunicação: 0–12V DC | EXVA e Solenoides: 485–645V DC vindos do barramento interno.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'ironico',
                texto:
                  'Jogar 540V DC numa bobina de `EXVA` (**12V DC**) ou solenoide (**220V AC**) virava fogos de artifício instantâneos!',
              },
            ],
          },
        ],
      },
      {
        id: 'p5-q3',
        enunciado:
          'Navegando pelos menus da Main PCB (segurando `SW5 MENU` por 5s, Tópico 05-01), qual combinação descreve sem erro as funções `n26`, `n27`, `n31` e `n41–n47`?',
        opcoes: [
          {
            id: 'a',
            texto:
              'n26 = Vacuum mode por 8h; n27 = Backup run por 4 dias; n31 = Factory reset; n41–n47 = modos silenciosos noturnos.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'bem-humorado',
                texto:
                  'Trocou quase todos! `n26` = **Backup run** (4 dias), `n27` = **Vacuum mode** (`R006`, 8h), `n31` = **10 últimos erros** (reset de fábrica é `n34`) e `n41–n47` = **Power Limitation**!',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'n27 (Vacuum mode) pode ser ligado em operação normal com gás para forçar resfriamento máximo nas salas mais quentes.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'alerta',
                texto:
                  'Risco severo de golpe de líquido! `n27` (`R006`) abre TODAS as solenoides e EXVs ao máximo — uso EXCLUSIVO em manutenção de vácuo ou pressurização!',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'n26 = Backup run de emergência até 4 dias (só 18–30HP); n27 = Vacuum mode (display R006, 8h, só manutenção); n31 = últimos 10 erros; n41–n47 = Power Limitation (100% até 40%).',
            correta: true,
            feedback: [
              {
                quem: 'simon',
                emocao: 'animado',
                texto:
                  'Menu hierárquico na ponta dos dedos! `n26` (4 dias em **18–30HP**), `n27` (`R006` só vácuo/pressurização), `n31` (caixa-preta de **10 erros**) e `n41–n47` (**100%–40%**)!',
              },
            ],
          },
          {
            id: 'd',
            texto:
              'n26 opera indefinidamente em qualquer modelo (8 a 30HP) sem necessidade de programar troca do compressor danificado.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'serio',
                texto:
                  '`n26` (Backup run) só existe nos dual compressor (**18–30HP**) e para automaticamente após **4 dias** — é socorro temporário enquanto o reparo é programado!',
              },
            ],
          },
        ],
      },
      {
        id: 'p5-q4',
        enunciado:
          'Com o sistema rodando há mais de 1 hora, você aperta `SW4` (DOWN) fora do menu para ler o **System Check** (Tópico 05-01). No display aparecem `DSP1=21` → `DSP2=120`, `DSP1=22` → `DSP2=28` e `DSP1=37` → `DSP2=0`. O que você acabou de ler?',
        opcoes: [
          {
            id: 'a',
            texto:
              'EXVA em 120 steps, pressão Pc = 28 MPa e falta crítica de refrigerante (0 = vazio).',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'rindo',
                texto:
                  '28 MPa explodia a tubulação de cobre! Esqueceu os fatores de conversão: `DSP1=21` multiplica por **4** (`480 steps`), `DSP1=22` multiplica por **0.1** (`2.8 MPa`) e `DSP1=37 = 0` significa carga **Normal**!',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'EXVA em 480 steps (120 × 4), pressão de descarga Pc = 2.8 MPa (28 × 0.1) e quantidade de refrigerante Normal (0 em escala 0–5).',
            correta: true,
            feedback: [
              {
                quem: 'bia',
                emocao: 'animado',
                texto:
                  'Tradutor fluente do System Check! `DSP1=21` (**× 4** = **480 steps**), `DSP1=22` (**× 0.1** = **2.8 MPa**) e `DSP1=37 = 0` (**Normal**; 5 seria criticamente insuficiente)!',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'Temperatura ambiente T4 = 120°C, descarga = 28°C e último código de erro = 0.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'didatico',
                texto:
                  '`T4` é `DSP1=13`, descargas são `14/15` e último erro é `DSP1=40` (`--` se limpo). `21` é **EXVA (×4)**, `22` é **Pc (×0.1)** e `37` é **carga de refrigerante**!',
              },
            ],
          },
          {
            id: 'd',
            texto:
              'EXVA em 30 steps (120 ÷ 4), pressão Pc = 0.28 MPa e refrigerante em excesso crítico.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'serio',
                texto:
                  'Multiplique (não divida!) por 4 na `EXVA` (`120 × 4 = 480 steps`), multiplique por `0.1` na pressão (`2.8 MPa`), e `0` no `DSP1=37` indica carga **Normal**!',
              },
            ],
          },
        ],
      },
      {
        id: 'p5-q5',
        enunciado:
          'Você substitui o Módulo Inverter do lado direito (`BP2`) numa condensadora `18–30HP` (Tópico 05-02). Qual combinação de dial switch `S7`/`SW1`, LEDs e identificação do cabo evita conflito na partida?',
        opcoes: [
          {
            id: 'a',
            texto:
              'Manter S7 no default de fábrica (0), conectar qualquer um dos dois chicotes U/V/W e conferir LED1 piscando + LED2 aceso como sinal de operação normal.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'alerta',
                texto:
                  'Três erros fatais! Direita (`BP2`) pede **`S7 = 1`**, o cabo do Comp B tem uma **marca (belt) extra** (nunca troque A com B!) e `LED1` piscando + `LED2` ON é **ERRO**!',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'Ajustar S7 conforme a etiqueta da placa velha mesmo que ela tivesse vindo do lado esquerdo, pois o endereço acompanha o número de série da placa.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'didatico',
                texto:
                  'A regra do manual é clara: configure `S7` e `SW1` pela **posição física** (A = esquerda = `0`, B = direita = `1`), jamais copiando no escuro de um módulo deslocado!',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'Ajustar S7 = 1 (posição física direita → BP2; SW1 segue a mesma lógica para FAN1/FAN2), conferir o belt (faixa extra) no cabo do Comp B e validar LED1 ON fixo + LED2 OFF como operação normal.',
            correta: true,
            feedback: [
              {
                quem: 'simon',
                emocao: 'animado',
                texto:
                  'Parte 5 dominada! **`S7`/`SW1`** pela posição física (`0`=A, `1`=B), **`belt`** no chicote do Comp B e **`LED1` fixo + `LED2` OFF** confirmando operação sadia!',
              },
            ],
          },
          {
            id: 'd',
            texto:
              'No chassi 18–30HP os dois compressores compartilham um único reator e o cabo do Compressor A é o que carrega a marca (belt) extra.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'serio',
                texto:
                  'No **18–30HP** há **2 reatores** (`RA,A` + `RA,B`), 2 módulos inverter, 2 fan modules, porta USB de upgrade — e o **belt extra** identifica o **Compressor B**!',
              },
            ],
          },
        ],
      },
    ],
  },

  // ── PARTE 6: DIAGNÓSTICO E TROUBLESHOOTING AVANÇADO (06-01 a 06-04) ─────
  {
    cursoId: 'tvr-pro-co-380v',
    moduloId: 'parte-06',
    titulo: 'Desafio da Rodada · Parte 6: Troubleshooting Completo, Modo Diodo, P-Traps e Química',
    aulasCobertas: ['06-01', '06-02', '06-03', '06-04'],
    contextoInicial:
      'O desafio Faixa-Preta da Academia! Cinco cenários integrando RS-485 sem ground loop, multímetro e flashes do LED1, NTCs e óleo FV50S, IPM em Modo Diodo + Megger e a química do Copper Plating.',
    falaSucesso:
      'Formatura Faixa-Preta em TVR Pro CO 380V! Você domina do osciloscópio no RS-485 e contagem de flashes do LED1 até o modo diodo do IPM, P-traps a 1.500 FPM e vácuo de 500 mícrons.',
    falaReforco:
      'Revise a Parte 6: aterramento single-ended do shield (≈60Ω), flashes do LED1 (8–17), NTC 10 kΩ vs 55 kΩ, FV50S (4/5/6/9L), modo diodo 0,35–0,70V, Megger > 100 MΩ e vácuo 500 microns.',
    questoes: [
      {
        id: 'p6-q1',
        enunciado:
          'Um prédio novo trava todo dia em `E2` (comunicação ODU ↔ IDUs). O instalador usou cabo 3 vias blindado em daisy chain (< 1200m), mas aterrou a malha (shield) na ODU E em todas as evaporadoras (Tópicos 06-01 e 06-04). Qual o diagnóstico e o padrão saudável?',
        opcoes: [
          {
            id: 'a',
            texto:
              'Aterrar o shield nas duas pontas melhora a blindagem; o erro E2 exige apenas trocar a Main PCB e medir 0 Ω entre P e Q.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'alerta',
                texto:
                  'Aterrar nas duas pontas cria **ground loop** (corrente parasita derrubando o sinal!), e `0 Ω` entre P e Q é curto fechado!',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'Ground loop pelo aterramento duplo do shield! Solução: aterramento Single-Ended (shield aterrado SÓ na ODU master, flutuando nas IDUs), separação de 5–30 cm da força (cruzando só a 90°), R(P↔Q) ≈ 60Ω (2× 120Ω) e P/Q→E = ∞.',
            correta: true,
            feedback: [
              {
                quem: 'simon',
                emocao: 'animado',
                texto:
                  'Sniper de RS-485! **Single-ended só na ODU**, longe da força (**5–30 cm** / 90°), **≈60Ω** com dois terminadores **120Ω** (ou 120Ω numa ponta só) e **P/Q→E = ∞**!',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'O cabo precisa ser refeito em topologia estrela a partir de uma caixa central para encurtar o caminho e eliminar o ruído de modo comum.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'ironico',
                texto:
                  'Derivação em estrela ou "T" é PROIBIDA no RS-485 — cria reflexões destrutivas (ringing no osciloscópio) e piora o `E2`!',
              },
            ],
          },
          {
            id: 'd',
            texto:
              'O código E2 indica tensão de fase abaixo de 165V na alimentação principal da condensadora.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'didatico',
                texto:
                  'Tensão anormal (`< 165V` dispara / `> 180V` recupera) é **`E5`**! `E2` é comunicação ODU Master ↔ IDUs (`P/Q/E`).',
              },
            ],
          },
        ],
      },
      {
        id: 'p6-q2',
        enunciado:
          'Na bancada de troubleshooting dos códigos `E5`, `xE9`, `XF6` e `xH4` (Tópico 06-02), qual conjunto de referências e procedimentos está 100% correto?',
        opcoes: [
          {
            id: 'a',
            texto:
              'Fases E5 = 198–242V; bobinas do compressor = 0,7–1,5 Ω (terra ∞); EXV 5 fios (CN70) = 40–50 Ω par a par; evitar xE9 esperando o display apagar totalmente; e no xH4 ler n31 + contar flashes do LED1 (8=xL0 até 17=xL9).',
            correta: true,
            feedback: [
              {
                quem: 'bia',
                emocao: 'animado',
                texto:
                  'Bancada elétrica gabaritada! **198–242V**, compressor **0,7–1,5 Ω**, EXV **40–50 Ω**, paciência pro display apagar (**`xE9`**) e **flashes do LED1 (8–17)** antes de condenar placa em **`xH4`**!',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'Compressor = 40–50 Ω; EXV = 0,7–1,5 Ω; religar o disjuntor imediatamente resolve xE9; e xH4 significa troca direta do módulo inverter sem checar n31.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'rindo',
                texto:
                  'Inverteu o compressor com a EXV, provocou `xE9` religando com o display aceso e ainda trocou placa boa sem olhar o guarda-chuva `xH4` (`n31` + flashes)!',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'No módulo inverter, LED2 aceso fixo + LED1 piscando 9 vezes indica operação normal de baixa carga no compressor A.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'alerta',
                texto:
                  'Normal é `LED2` apagado + `LED1` aceso fixo! `LED2` aceso + **9 flashes** no `LED1` denuncia **`xL1`** (baixa tensão no barramento DC)!',
              },
            ],
          },
          {
            id: 'd',
            texto:
              'Ao reconectar a bobina da EXV em CN70, o código XF6 desaparece sozinho sem restart manual, e xF1 tolera barramento DC de até 900V.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'serio',
                texto:
                  'Ao reconectar a EXV, `F6` pisca exigindo **restart manual**, e o barramento DC (`xF1`) tem faixa **350–700V**!',
              },
            ],
          },
        ],
      },
      {
        id: 'p6-q3',
        enunciado:
          'Você mede sensores NTC a 25°C, investiga um alarme `PP` e drena óleo PRETO de um compressor queimado numa `24–30HP` (Tópico 06-03). Qual conduta técnica fecha 100% com o manual?',
        opcoes: [
          {
            id: 'a',
            texto:
              'Todos os NTCs medem ~10 kΩ a 25°C; PP indica alta pressão > 4,3 MPa; basta trocar só o compressor queimado completando com 4L de óleo POE genérico.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'alerta',
                texto:
                  'Quatro erros perigosos! Descarga mede **~55 kΩ** a 25°C, `PP` é **superheat insuficiente**, óleo preto exige limpar tudo + trocar separador/acumulador e `24–30HP` usa **9L de FV50S exclusivo**!',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'A 25°C: ambiente/trocador ~55 kΩ e descarga ~10 kΩ; PP indica velocidade baixa do fan (escalando 10× para xH9); óleo escuro exige trocar só o filtro secador com 6L de FV50S.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'didatico',
                texto:
                  'Inverteu os NTCs (**ambiente ~10 kΩ**, **descarga ~55 kΩ**), confundiu `PP` com `xP9→xH9`, e `24–30HP` leva **9L de FV50S** com troca de separadores e acumuladores!',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'A 25°C: ambiente/trocador ~10 kΩ e topo/descarga ~55 kΩ; PP alerta superheat insuficiente (≤ 0°C/20 min ou ≤ 5°C/60 min, risco de líquido); óleo escuro obriga limpar todos os compressores, trocar separadores/acumuladores/filtros e usar só FV50S (9L na 24–30HP).',
            correta: true,
            feedback: [
              {
                quem: 'simon',
                emocao: 'animado',
                texto:
                  'Protocolo cirúrgico! **10 kΩ** vs **55 kΩ** a **25°C**, **`PP`** protegendo contra líquido e limpeza sistêmica completa + **FV50S** exclusivo (`4L`/`5L`/`6L`/`9L`)!',
              },
            ],
          },
          {
            id: 'd',
            texto:
              'Se o óleo do compressor queimado saiu escuro mas o segundo compressor ainda gira, não é preciso verificar o óleo do outro compressor nem abrir o separador.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'alerta',
                texto:
                  'Eles compartilham o mesmo circuito! Óleo preto contamina o sistema inteiro — pular a inspeção dos demais compressores e a troca de separadores/acumuladores mata o compressor novo em semanas.',
              },
            ],
          },
        ],
      },
      {
        id: 'p6-q4',
        enunciado:
          'Para isolar com certeza se um erro `xL0` veio do IPM/Retificador ou do compressor (Tópico 06-04), qual sequência de segurança, escala de medição e valores de aprovação são obrigatórios?',
        opcoes: [
          {
            id: 'a',
            texto:
              'Esperar 2 minutos, deixar U/V/W conectados para testar o conjunto em Ohms (~100 Ω normal) e aplicar o Megger 500V nos bornes P e N do IPM.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'alerta',
                texto:
                  'Nunca aplique Megger no IPM, nunca teste semicondutor em Ohms com U/V/W presos e aguarde **15 minutos** (**450–650V DC**) conferindo `V(P,N)` zerado!',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'Desligar trifásico, aguardar mínimo 15 min (450–650V DC), desconectar U/V/W, testar Retificador (12 medições) e IPM (8 medições) em MODO DIODO (0,35–0,70V direto / OL reverso; P→N IPM 0,7–1,2V) e testar compressor no Megger 500V (> 100 MΩ, mín. ≥ 100 kΩ).',
            correta: true,
            feedback: [
              {
                quem: 'bia',
                emocao: 'animado',
                texto:
                  'Laudo à prova de erro! **15 min**, **U/V/W soltos**, **Modo Diodo (`0,35–0,70V` / `OL`)** e **Megger 500V só no compressor (`> 100 MΩ`, mín. `≥ 100 kΩ`)**!',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'Curto-circuitar P e N com chave de fenda para zerar os 450–650V DC rápido e aceitar 0,00V em modo diodo no IPM como indicação de baixa resistência saudável.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'alerta',
                texto:
                  'Curto direto em `P-N` explode arco voltaico (use espera de 15 min ou resistor `10kΩ/10W` se necessário), e **0V (bip)** no modo diodo condena o IPM em curto!',
              },
            ],
          },
          {
            id: 'd',
            texto:
              'Testar IPM apenas com o multímetro na escala de tensão AC com a condensadora em standby e aprovar qualquer isolação do compressor acima de 10 kΩ.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'serio',
                texto:
                  'Teste de diodo é SEMPRE desenergizado após descarga total, e isolação abaixo de **100 kΩ** no Megger 500V já condena o compressor à substituição!',
              },
            ],
          },
        ],
      },
      {
        id: 'p6-q5',
        enunciado:
          'Fechando as 4 colunas do diagnóstico avançado (Tópico 06-04), por que P-traps em risers verticais e vácuo de 500 mícrons continuam inegociáveis mesmo com Oil Return automático (124 Hz) e óleo PVE (`FV50S`)?',
        opcoes: [
          {
            id: 'a',
            texto:
              'Como o surge de 124 Hz já limpa qualquer riser vertical e o óleo PVE resiste à hidrólise ácida, tanto os P-traps intermediários quanto o vacuômetro abaixo de 500 mícrons são apenas opcionais de luxo.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'alerta',
                texto:
                  'Os dois maiores mitos de obra VRF! 124 Hz **NÃO substitui P-trap**, e mesmo o PVE não impede o **R410A** de decompor acima de **250°C** gerando ácido `HF` e Copper Plating!',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'P-traps servem apenas na linha de líquido a cada 30m, e o Copper Plating só ocorre em sistemas antigos com óleo POE, nunca em sistemas com óleo FV50S.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'didatico',
                texto:
                  'P-trap vai no **riser de sucção** (base + cada **10m**, velocidade ≥ **1.500 FPM**), e o **Copper Plating** ocorre tanto por hidrólise do POE quanto por pirólise do R410A (> **250°C** → `HF`) no PVE!',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'Porque o surge de 124 Hz só funciona em máquinas abaixo de 16HP e o vácuo serve apenas para testar a vedação das válvulas stop valves.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'serio',
                texto:
                  'A causa #1 de morte prematura de compressor VRF é evacuação ruim (ar/umidade pela Lei de Dalton elevam descarga até pirólise), e oil logging sem P-trap atinge qualquer porte!',
              },
            ],
          },
          {
            id: 'd',
            texto:
              'Porque 124 Hz não substitui P-trap na base e a cada 10m no riser de sucção (mín. 1.500 FPM contra oil logging → P4/H6); e sem vácuo ≤ 500 microns (30 min), ar/umidade elevam a descarga > 250°C, geram HF da pirólise do R410A e reação galvânica de Copper Plating (+0,34V / −0,44V) nos scrolls.',
            correta: true,
            feedback: [
              {
                quem: 'simon',
                emocao: 'animado',
                texto:
                  'FAIXA-PRETA FORMADO COM HONRAS! **1.500 FPM + P-traps** contra oil logging e **500 microns (30 min)** contra pirólise > **250°C (`HF`)** e **Copper Plating** — a natureza nunca engana quem domina os primeiros princípios!',
              },
            ],
          },
        ],
      },
    ],
  },
];

export default DESAFIOS_MODULO;
