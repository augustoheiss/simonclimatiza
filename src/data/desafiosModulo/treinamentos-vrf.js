// src/data/desafiosModulo/treinamentos-vrf.js
// "Desafios da Rodada" (Boss Quizzes integradores — Padrão C.A.F.É. v2) para Sistema VRF e TVR Pro DC Inverter.

export const DESAFIOS_MODULO = [
  // ── CURSO 3: SISTEMA VRF (TVR ULTRA) ──────────────────────────────────────
  {
    cursoId: 'sistemavrf',
    moduloId: 'certificacao-vrf',
    titulo: 'Desafio da Rodada · Certificação Sistema VRF',
    aulasCobertas: ['1', '2', '3', '4', '5', '6', '7', '8'],
    contextoInicial:
      'Sexta-feira no balcão! Hora de carimbar sua Certificação Sistema VRF (TVR Ultra) com 5 casos reais de campo cobrindo modulação DC Inverter, tubulação/vácuo, arbitragem de Erro E0, Mapa das 4 Famílias e teste de termistores.',
    falaSucesso:
      'Gabarito de Mestre do VRF! Você domina desde os 480 passos da EEV e a escada de 4.2 MPa até a leitura das 4 famílias elétricas e o confronto ôhmico na tabela do fabricante.',
    falaReforco:
      'Quase lá! Revise os guardanapos do Sistema VRF: trio DC Inverter/BLDC/EEV, limites de desnível e estanqueidade, prioridade VIP contra Erro E0 e teste ôhmico de sensores.',
    questoes: [
      {
        id: 'q1',
        enunciado:
          'Num retrofit corporativo, o diretor financeiro pergunta de onde vêm os até 40% de economia de energia do sistema VRF (TVR Ultra) frente a equipamentos de velocidade fixa (Aulas 01 e 02). Qual explicação técnica fecha a conta?',
        opcoes: [
          {
            id: 'a',
            texto:
              'O sistema desliga automaticamente metade das evaporadoras acima de 25°C externos e usa tubos capilares calibrados para travar a vazão de refrigerante nos horários de pico.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'ironico',
                texto:
                  'Desligar sala de diretoria no calor não é economia, é demissão! O VRF mantém todas as salas atendidas modulando frequência e fluxo de forma contínua.',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'A harmonia entre Compressor DC Inverter (modulação contínua), Motor BLDC sem escovas e Válvula de Expansão Eletrônica EEV de 480 passos, somada à simultaneidade de até 130%.',
            correta: true,
            feedback: [
              {
                quem: 'bia',
                emocao: 'animado',
                texto:
                  'Argumento de engenharia que fecha contrato! **DC Inverter + Motor BLDC + EEV de 480 passos** entregam exatamente o fluido que cada sala pede — sem desperdício.',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'Compressores On/Off alternados em cascata com condensação evaporativa e limitação fixa de no máximo 8 evaporadoras por circuito frigorígeno.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'didatico',
                texto:
                  'Nada de On/Off nem limite de 8 salas! O TVR Ultra escala até **64 unidades internas** modulando continuamente via DC Inverter e EEVs de 480 passos.',
              },
            ],
          },
        ],
      },
      {
        id: 'q2',
        enunciado:
          'Durante a execução e o comissionamento de uma rede VRF com R410A (Aulas 03 e 04), qual pacote de procedimentos respeita rigorosamente os limites geométricos, o retorno de óleo e a integridade química?',
        opcoes: [
          {
            id: 'a',
            texto:
              'Respeitar até 1000m totais (175m real / 200m equiv.), instalar sifão a cada 10m de subida, pressurizar em degraus até 4.2 MPa/24h (0.01 MPa/°C), evacuar a -755 mmHg e carregar R410A líquido na balança.',
            correta: true,
            feedback: [
              {
                quem: 'simon',
                emocao: 'animado',
                texto:
                  'Padrão ouro de engenharia! Sifão a cada **10m**, escada **0.3 / 1.5 / 4.2 MPa** compensada, vácuo **-755 mmHg** e **R410A** em fase líquida na balança!',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'Trabalhar com até 60m de desnível entre evaporadoras, pressurizar direto em 4.2 MPa por 2 horas sem compensação térmica e completar R410A em fase vapor conferindo o manômetro.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'alerta',
                texto:
                  'Três violações graves! Desnível máximo entre internas é **40m**, estanqueidade pede **24h** com correção **0.01 MPa/°C** e **R410A** entra SEMPRE líquido por peso!',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'Dispensar a purga de nitrogênio em juntas verticais, fazer vácuo rápido até -650 mmHg e confiar na resistência natural do óleo POE à umidade residual.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'alerta',
                texto:
                  'O óleo **POE** é altamente higroscópico e vira ácido com umidade, e brasagem sem N₂ gera carepa de cobre nas EEVs! Vácuo a **-755 mmHg** e N₂ passante são inegociáveis.',
              },
            ],
          },
        ],
      },
      {
        id: 'q3',
        enunciado:
          'Num edifício comercial com VRF de 2 tubos (Aula 05), metade das salas está em Resfriamento quando a sala de diretoria pede Aquecimento — disparando "Erro E0" (Conflito de Modo). Como resolver corretamente na PCB principal?',
        opcoes: [
          {
            id: 'a',
            texto:
              'Desconectar o barramento P-Q-E da sala de diretoria e ligá-la em modo autônomo local para que ela opere em aquecimento independente do restante do andar.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'ironico',
                texto:
                  'Em VRF de 2 tubos, o mesmo par de tubos não leva frio e calor ao mesmo tempo — soltar o cabo P-Q-E só adiciona um Erro E2 em cima do E0!',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'Aumentar a carga de R410A em 15% e abrir a válvula EEV da sala de diretoria manualmente para permitir refrigeração e aquecimento simultâneos nos dois tubos.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'didatico',
                texto:
                  'Frio e calor simultâneos exigem sistema de 3 tubos (Heat Recovery)! No sistema de 2 tubos, o conflito de modo (`E0`) é arbitrado eletronicamente na PCB.',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'Configurar via botões físicos e chaves seletoras da PCB principal a regra de prioridade inteligente do prédio (Maioria, Só Frio ou Modo VIP para a sala prioritária).',
            correta: true,
            feedback: [
              {
                quem: 'bia',
                emocao: 'animado',
                texto:
                  'Arbitragem inteligente! A **PCB principal** encerra a briga do **Erro E0** definindo prioridade por **Maioria**, **Só Frio** ou **Modo VIP**!',
              },
            ],
          },
        ],
      },
      {
        id: 'q4',
        enunciado:
          'Aplicando o método Detetive TVR Ultra das 4 famílias lógicas do diagrama elétrico (Aulas 06 e 07), o display exibe "Erro E2". Qual família está no centro da investigação e onde o multímetro deve ir primeiro?',
        opcoes: [
          {
            id: 'a',
            texto:
              'Família da Visão (sensores termistores T3/T4), checando se há desvio de resistência ôhmica que travou a placa principal.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'didatico',
                texto:
                  'Sensores moram na Família da Visão (que gera erros de sensor como E4/E7). O **Erro E2** é silêncio no barramento de comunicação (**Família da Fala**)!',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'Família da Fala (comunicação), rastreando continuidade, polaridade, topologia e blindagem dos cabos P, Q e E entre condensadora e unidades internas.',
            correta: true,
            feedback: [
              {
                quem: 'simon',
                emocao: 'animado',
                texto:
                  'Detetive de elite! **Erro E2** mora na **Família da Fala** — antes de condenar placa, vasculhe os cabos **P, Q e E**, emendas e afastamento da força!',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'Família dos Músculos e Sopro (EEVs e motores BLDC), substituindo primeiro a placa inversora do ventilador externo.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'alerta',
                texto:
                  'Trocar módulo de ventilador por causa de **Erro E2** é atirar no escuro! As 4 famílias (Visão, Músculos, Sopro e Fala) existem justamente pra ir direto ao culpado: cabos **P, Q, E**.',
              },
            ],
          },
        ],
      },
      {
        id: 'q5',
        enunciado:
          'O display pisca códigos críticos como P1 ou PL e você suspeita que um termistor da Família da Visão esteja enviando temperatura falsa à placa (Aula 08). Qual é a "Arma Secreta" que separa sensor ruim de placa ruim?',
        opcoes: [
          {
            id: 'a',
            texto:
              'Medir a resistência do termistor ainda conectado na placa energizada e trocar a PCB principal caso a leitura oscile mais de 1 kΩ.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'alerta',
                texto:
                  'Medir Ohms em placa energizada distorce o valor pelo circuito em paralelo e arrisca queimar o multímetro! Sempre desconecte o sensor da placa antes.',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'Substituir a PCB principal primeiro por segurança e depois recolocar os mesmos termistores antigos caso o código desapareça no reset.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'ironico',
                texto:
                  'Trocar uma placa de milhares de reais antes de gastar dois minutos com o multímetro num sensor barato é o prejuízo mais caro da refrigeração!',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'Desconectar o sensor da placa, medir sua resistência ôhmica isolada no multímetro junto à temperatura real e confrontar com a tabela Ohm × Temperatura do fabricante.',
            correta: true,
            feedback: [
              {
                quem: 'bia',
                emocao: 'animado',
                texto:
                  'Certificação VRF garantida! **Termistor desconectado + multímetro + tabela oficial do fabricante** desmascaram sensor mentiroso em dois minutos sem desperdiçar placa boa!',
              },
            ],
          },
        ],
      },
    ],
  },

  // ── CURSO 4: TVR PRO DC INVERTER ──────────────────────────────────────────
  {
    cursoId: 'tvrpro',
    moduloId: 'certificacao-tvrpro',
    titulo: 'Desafio da Rodada · Certificação Linha TVR Pro',
    aulasCobertas: ['1', '2', '3', '4', '5', '6', '7', '8'],
    contextoInicial:
      'Hora da verdade no canteiro Trane TVR Pro! Cinco casos práticos cobrindo recebimento/içamento, modularidade e base de 200mm, tubulação e brasagem N₂, comissionamento Nível Master e elétrica/partida.',
    falaSucesso:
      'Certificação Linha TVR Pro conquistada com louvor! Você domina as 5 Leis da Instalação Impecável — das cintas ≤ 20mm até as 12h de cárter e 50h de amaciamento!',
    falaReforco:
      'Faltou pouco! Revise os números críticos do TVR Pro: 5 min (< 36V DC), base ≥ 200mm com M12 (3 roscas), brasagem 0.02–0.03 MPa, vácuo -0.1 MPa (+2h), > 500mm / 120Ω e 12h + 50h.',
    questoes: [
      {
        id: 'q1',
        enunciado:
          'No recebimento e preparo inicial do Trane TVR Pro na obra (Aulas 01 e 08), qual pacote de ações garante a integridade física da equipe e evita perda imediata da garantia?',
        opcoes: [
          {
            id: 'a',
            texto:
              'Içar com cabos de aço direto no chassi inclinando até 30° se o vão for estreito, abrir o painel logo após baixar o disjuntor e manter a placa protetora do condensador até o startup.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'alerta',
                texto:
                  'Tripla violação! A condensadora sobe **100% vertical** com cintas **≤ 20mm** e calços, exige **5 min (< 36V DC)** antes de mexer no painel e a placa protetora tem de sair antes de ligar!',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'Ventilar áreas fechadas (R410A asfixiante), esperar 5 min pós-desligamento e medir < 36V DC, içar vertical com cintas ≤ 20mm + calços (CG assimétrico), tirar as 4 porcas do palete e remover a placa protetora do condensador.',
            correta: true,
            feedback: [
              {
                quem: 'simon',
                emocao: 'animado',
                texto:
                  'Recebimento de manual! Cintas **≤ 20mm** com calços, **5 minutos** até **< 36V DC**, **4 porcas** fora e **placa protetora removida**!',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'Manter as 4 porcas do palete de madeira como calço antivibratório provisório, medir apenas tensão alternada na entrada e içar sempre em ângulo simétrico pelo centro geométrico.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'serio',
                texto:
                  'O centro de gravidade (CG) da ODU é **assimétrico** (compressores pesam num lado), as **4 porcas** do palete saem obrigatoriamente e os capacitores exigem leitura em **DC (< 36V DC)**!',
              },
            ],
          },
        ],
      },
      {
        id: 'q2',
        enunciado:
          'Um engenheiro projeta um TVR Pro para atender um Data Center 24h e precisa especificar simultaneidade, espaço frontal e fundação da condensadora (Aulas 02 e 04). Qual especificação está 100% certa?',
        opcoes: [
          {
            id: 'a',
            texto:
              'Aplicar 130% de simultaneidade também no Data Center para ganhar reserva, manter frente livre de 500 mm e fixar direto na laje impermeabilizada com chumbadores M8.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'alerta',
                texto:
                  'Em Data Center / carga constante 24h, **130% derruba o sistema** — o teto é obrigatoriamente **≤ 100%**! Além disso, frente livre pede **> 1m** e base **≥ 200mm** com **M12**!',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'Combinar até 90HP (até 64 IDUs), limitar simultaneidade a ≤ 100% no Data Center (130% só com diversidade), frente livre > 1m e base de concreto ≥ 200mm com borracha e 4 M12 (3 roscas visíveis).',
            correta: true,
            feedback: [
              {
                quem: 'bia',
                emocao: 'animado',
                texto:
                  'Projeto à prova de crise! **≤ 100%** no Data Center, frente **> 1m**, base **≥ 200mm** e **4 chumbadores M12** deixando exatas **3 roscas visíveis**!',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'Voltar a entrada de ar de frente para o vento predominante para ajudar o ventilador, dispensar defletores de vento e apoiar a condensadora sobre base de 100mm.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'alerta',
                texto:
                  'Vento forte contra a entrada/descarga desequilibra a condensação e trava o ventilador! Nunca encare o vento principal, use defletores quando necessário e base mínima de **200mm**.',
              },
            ],
          },
        ],
      },
      {
        id: 'q3',
        enunciado:
          'Na rede frigorígena e na brasagem do TVR Pro (Aulas 03, 04 e 08), qual pacote técnico evita falta de óleo, má divisão de fases nos refnets e contaminação química do POE?',
        opcoes: [
          {
            id: 'a',
            texto:
              'Até 1.000m totais (175m real / 200m equiv.), sifões de óleo a cada 10m no tubo de gás se ODU acima com desnível > 20m, refnets nivelados dentro de ±10° e brasagem BCUP sem fluxo sob N₂ a 0.02–0.03 MPa.',
            correta: true,
            feedback: [
              {
                quem: 'bia',
                emocao: 'animado',
                texto:
                  'Tolerância zero cumprida! Sifões a cada **10m** (ODU acima > **20m**), refnets em **≤ 10°**, **N₂ 0.02–0.03 MPa** e **BCUP sem fluxo** (zero cloro/flúor no POE)!',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'Estender de 40m para 90m após o 1º refnet mantendo a bitola padrão sem size-up, nivelar refnets até 30° de inclinação e aplicar pasta de fluxo com flúor na união cobre-cobre.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'alerta',
                texto:
                  'Passar de **40m pra 90m** exige **size-up** obrigatório, refnet fora de **±10°** desbalanceia líquido/gás e fluxo com cloro/flúor destrói o óleo POE!',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'Instalar sifões de óleo na linha de líquido a cada 20m e pressurizar a tubulação a 0.5 MPa com nitrogênio fechado enquanto executa a brasagem.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'serio',
                texto:
                  'Sifão vai na **linha de gás** (a cada **10m** quando desnível > 20m), e `0.5 MPa` é pra limpeza (Golpe de Aríete) — na brasagem o N₂ corre suave a **0.02–0.03 MPa**!',
              },
            ],
          },
        ],
      },
      {
        id: 'q4',
        enunciado:
          'Qual sequência das 4 etapas do Comissionamento Físico Nível Master do TVR Pro (Aulas 05 e 08) libera a tubulação com 100% de segurança antes da partida elétrica?',
        opcoes: [
          {
            id: 'a',
            texto:
              '1) Vácuo rápido de 30 min; 2) Pressurização em 1.5 MPa por 2h; 3) Limpeza com ar comprimido seco; 4) Carga adicional de R410A em fase vapor conferindo a pressão de sucção.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'alerta',
                texto:
                  'Ordem e procedimentos perigosos! Nunca use ar comprimido, a estanqueidade vai até **4.2 MPa por 24h**, o vácuo vem DEPOIS da estanqueidade e R410A entra **líquido na balança**!',
              },
            ],
          },
          {
            id: 'b',
            texto:
              '1) Limpeza N₂ a 0.5 MPa; 2) Estanqueidade a 4.2 MPa por 4h sem correção de temperatura; 3) Vácuo a -0.1 MPa usando bomba comum sem válvula de retenção; 4) Carga líquida.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'alerta',
                texto:
                  'Quase, mas duas falhas caras: estanqueidade pede **24h** com compensação (**0.01 MPa/°C**) e a bomba de vácuo exige **válvula de retenção** + **+2 horas** extras após atingir -0.1 MPa!',
              },
            ],
          },
          {
            id: 'c',
            texto:
              '1) Golpe de Aríete com N₂ a 0.5 MPa; 2) Estanqueidade em degraus até 4.2 MPa/24h (0.01 MPa/°C); 3) Vácuo a -0.1 MPa (-756 mmHg) +2h com bomba de retenção; 4) Carga R410A líquido na balança.',
            correta: true,
            feedback: [
              {
                quem: 'simon',
                emocao: 'animado',
                texto:
                  'Nível Master cravado! **0.5 MPa** limpeza, degraus até **4.2 MPa (24h)**, vácuo **-0.1 MPa (+2h)** com retenção e **R410A líquido** pesado na balança!',
              },
            ],
          },
        ],
      },
      {
        id: 'q5',
        enunciado:
          'Na reta final de cabeamento, configuração da Main Board e partida do TVR Pro (Aulas 06, 07 e 08), qual checklist garante rede sem EMI e compressores protegidos desde o primeiro minuto?',
        opcoes: [
          {
            id: 'a',
            texto:
              'Afastar dados > 500mm da força (>10A e <50A), cabo blindado 3 vias ≥ 0,75 mm² (≤ 1200m) em Daisy Chain + 120Ω no fim, ajustar ENC1 e S12+ENC3, Megger > 2 MΩ (500V DC), abrir válvulas 100%, 12h de cárter e 50h de amaciamento.',
            correta: true,
            feedback: [
              {
                quem: 'bia',
                emocao: 'animado',
                texto:
                  'Certificação Linha TVR Pro merecidíssima! **> 500mm**, **Daisy Chain + 120Ω**, **ENC1 + S12/ENC3**, **> 2 MΩ (500V DC)**, **12h de cárter** e **50h de amaciamento**!',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'Afastar dados 50mm da força, derivar P/Q/E em Estrela sem resistor terminador, medir isolação com Megger 1000V nas placas ligadas e partir o compressor após 1 hora de aquecimento de cárter.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'alerta',
                texto:
                  'Quatro tiros no pé! Afastamento é **> 500mm**, topologia é **Daisy Chain + 120Ω**, Megger é **500V DC** só fora das placas (**> 2 MΩ**) e cárter pede **12 horas**!',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'Usar cabo paralelo sem blindagem em Daisy Chain até 1500m, interligar H1/H2/E junto com P/Q/E para economizar fiação e rodar as 50h iniciais com as válvulas de serviço meio abertas.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'alerta',
                texto:
                  'Nunca! Limite é **1200m** em cabo blindado 3 vias, `H1/H2/E` (ODU-ODU) e `P/Q/E` (ODU-IDU) são barramentos separados e as stop valves abrem **100%** antes da partida!',
              },
            ],
          },
        ],
      },
    ],
  },
];

export default DESAFIOS_MODULO;
