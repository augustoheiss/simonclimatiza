// src/data/conversas/tvrpro/6.js
// Roteiro "Papo de Balcão" (Padrão C.A.F.É. v2) — Instalação e Comissionamento TVR Pro DC Inverter · Aula 06
// Todos os dados numéricos possuem âncora literal verificada por `npm run validar:conversas`.

export default {
  schema: 1,
  cursoId: 'tvrpro',
  aulaId: '6',
  status: 'publicado',
  revisao: {
    tecnica: 'Simon Souza — Revisão Técnica Integral',
    data: '2026-12-05',
  },
  cenario: 'obra-forro',
  duracaoMin: 11,
  beats: [
    {
      id: 'cena-1',
      tipo: 'cena',
      texto: 'Sexta-feira, 9h20. Eletrocalha do entreforro. O eletricista da construtora acabou de amarrar com abraçadeira plástica o cabo de comunicação P, Q, E colado no cabo trifásico de potência — e ainda fechou a rede em anel voltando pra condensadora.',
    },
    {
      id: 'fala-1',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'alerta',
      texto: 'SOLTA ESSAS ABRAÇADEIRAS JÁ! Potência (**380-415V**) e comunicação (**P, Q, E / H1, H2, E**) são **inimigas mortais** — jamais dividem o mesmo conduíte! Pra correntes entre **>10A e <50A**, o afastamento mínimo é **> 500mm**!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'Uma rede de força bruta (380-415V) que alimenta compressores e ventiladores',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Para correntes de potência entre >10A e <50A, é obrigatório manter uma distância física maior que 500mm dos cabos de comunicação.',
        },
      ],
    },
    {
      id: 'fala-2',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'serio',
      texto: 'E corta esse retorno que fechou o anel! A única topologia aprovada no **TVR Pro** é **Daisy Chain (em cadeia linear)** — ligação em **Estrela (Star)** ou **Loop Fechado** destrói a integridade dos pacotes de dados!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'O único método aprovado para as conexões é o Daisy Chain (Em Cadeia), onde o sinal flui de unidade para unidade linearmente. Instalações em "Estrela" (Star) ou "Loop Fechado" são totalmente proibidas',
      },
    },
    {
      id: 'fala-3',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'didatico',
      texto: 'Separe bem os dois barramentos: **H1, H2, E** é exclusivo pra comunicação entre **Unidades Externas (ODU–ODU)**; já **P, Q, E** conecta a **Unidade Mestre às Internas (ODU–IDU)**!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Os bornes H1, H2, E são exclusivos para a comunicação entre Unidades Externas (ODU - ODU). Para conectar a Unidade Mestre às Unidades Internas (ODU - IDU), utiliza-se os bornes periféricos P, Q, E.',
      },
    },
    {
      id: 'fala-4',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'animado',
      texto: 'Na especificação do cabo de sinal: use obrigatoriamente **cabo blindado de 3 vias** com bitola mínima de **0,75 mm²**, aterramento correto, extensão máxima de **1200 metros** e um **Resistor de 120 Ohms** na última evaporadora contra eco de sinal!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'É estritamente obrigatório o uso de cabo blindado de 3 vias com bitola mínima de 0,75 mm² e aterramento correto, não podendo ultrapassar a extensão máxima de 1200 metros. Além disso, a última unidade interna da rede deve receber um Resistor de 120 Ohms para evitar o "eco" ou reflexão de sinal',
      },
    },
    {
      id: 'fala-5',
      tipo: 'fala',
      quem: 'marta',
      emocao: 'alerta',
      texto: 'E o alerta que faz qualquer dono de obra perder o sono: JAMAIS encoste cabo de força **380V** nos bornes de comunicação **P, Q, E** — queima TODAS as placas conectadas em cadeia num único estalo!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Jamais conecte os cabos de potência de 380V nos bornes de comunicação. Essa ação resultará na queima imediata de todas as placas conectadas em cadeia, gerando um prejuízo irreversível.',
      },
    },
    {
      id: 'aposta-1',
      tipo: 'escolha',
      pergunta: 'Após o comissionamento de um andar com 12 evaporadoras TVR Pro ligadas em Daisy-Chain, o barramento apresenta erros intermitentes de comunicação. Ao abrir a última evaporadora da linha, você percebe que não há nenhum resistor instalado entre P e Q. Qual é o efeito físico?',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'a última unidade interna da rede deve receber um Resistor de 120 Ohms para evitar o "eco" ou reflexão de sinal, que paralisaria o sistema.',
      },
      opcoes: [
        {
          id: 'a',
          texto: 'Sem o Resistor de 120 Ohms na última unidade interna, o pulso digital bate no final aberto do cabo e volta gerando "eco" (reflexão de sinal) que corrompe e paralisa a comunicação da rede.',
          ideal: true,
          reacao: [
            {
              quem: 'bia',
              emocao: 'animado',
              texto: 'Física de linha de transmissão dominada! Um componente de poucos reais (**Resistor de 120 Ohms** na ponta final) absorve a onda e estabiliza o prédio inteiro!',
            },
          ],
        },
        {
          id: 'b',
          texto: 'Falta fechar o cabo saindo da última evaporadora de volta aos bornes P, Q, E da condensadora mestre formando um anel.',
          reacao: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto: 'NUNCA feche em anel (**Loop Fechado**)! Isso destrói a integridade dos pacotes — a linha termina aberta na última IDU fechada pelo **Resistor de 120 Ohms**!',
            },
          ],
        },
        {
          id: 'c',
          texto: 'Substituir o cabo blindado 0,75 mm² por fio paralelo fino sem blindagem correndo junto com os cabos de 380V.',
          fonte: [
            {
              campo: 'conteudo_html',
              trecho: '0,75 mm²',
            },
            {
              campo: 'conteudo_html',
              trecho: '380V',
            },
          ],
          reacao: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Aí você soma perda de blindagem com ruído EMI de **380V** — o barramento morre de vez!',
              fonte: {
                campo: 'conteudo_html',
                trecho: '380V',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'fala-6',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'didatico',
      texto: 'E mais um detalhe sutil do infográfico: evite encostar os cabos elétricos ou de sinal diretamente na **tubulação de cobre** quente/fria! Calor excessivo resseca o isolamento e condensação traz umidade pros conectores!',
    },
    {
      id: 'fala-7',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'curioso',
      texto: 'Se o prédio for bem grande e tiver vários andares, eu preciso somar todo o comprimento do cabo **P, Q, E** pra garantir que não estoure o teto de **1200 metros**, né?',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'não podendo ultrapassar a extensão máxima de 1200 metros.',
      },
    },
    {
      id: 'fala-8',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'animado',
      texto: 'Exato! Vamos primeiro conferir o mapa visual completo de fiação da Aula 06 (com a trena dos **500mm**, **Daisy-Chain**, **H1/H2/E**, **P/Q/E** e o resistor na última IDU) e depois calcular a folga de cabo num prédio de 8 andares!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'distância física maior que 500mm',
      },
    },
    {
      id: 'fala-9',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'bem-humorado',
      texto: 'Trena na mão e cabo blindado separado da força — bora checar esse esquema!',
    },
    {
      id: 'inspecao-1',
      tipo: 'inspecao',
      titulo: 'Inspeção Elétrica e de Sinal — Regra dos 500mm, Daisy-Chain e 120 Ohms',
      enunciado: 'Observe o guia técnico de conexões da Aula 06 e marque a leitura **correta**:',
      imagem: '/images/academia/tvrpro/aula06/infografico.jpg',
      legendaImagem: 'Infográfico Aula 06 — Guia Técnico de Conexões Elétricas e Comunicação TVR Pro',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'maior que 500mm',
        },
        {
          campo: 'conteudo_html',
          trecho: '0,75 mm²',
        },
        {
          campo: 'conteudo_html',
          trecho: '1200 metros',
        },
      ],
      pontos: [
        {
          id: 'p1',
          rotulo: 'H1/H2/E liga externas, P/Q/E liga mestre às internas em Daisy-Chain (sem estrela nem loop), cabo blindado 3 vias ≥ 0,75 mm² até 1200m, afastamento > 500mm da potência e resistor de 120 Ohms na última IDU.',
          correta: true,
          feedback: [
            {
              quem: 'bia',
              emocao: 'animado',
              texto: 'Mapa nervoso impecável! Protegido contra EMI, livre de reflexão de onda e pronto pro comissionamento!',
            },
          ],
        },
        {
          id: 'p2',
          rotulo: 'Após a última evaporadora, deve-se voltar com o cabo P, Q, E até a unidade mestre fechando um anel e dispensando o resistor de terminação.',
          correta: false,
          feedback: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto: 'Olhe o selo "Prevenção de Loops de Sinal" no canto inferior esquerdo: a fiação NUNCA retorna à mestre! Termina na última IDU com resistor de **120 Ohms**!',
            },
          ],
        },
        {
          id: 'p3',
          rotulo: 'Passar cabos de sinal P, Q, E no mesmo conduíte dos cabos de potência de 10A a 50A economiza infraestrutura sem causar interferência.',
          correta: false,
          fonte: {
            campo: 'conteudo_html',
            trecho: 'entre >10A e <50A',
          },
          feedback: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Para potência entre **>10A e <50A**, exige conduíte separado e zona de exclusão **> 500mm** contra ruído EMI!',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'entre >10A e <50A, é obrigatório manter uma distância física maior que 500mm',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'calc-1',
      tipo: 'calculadora',
      titulo: 'Orçamento de Barramento — Margem até o Limite de 1200 Metros',
      formula: 'Folga Restante (m) = 1200 m − (Nº de Andares × Metragem por Andar)',
      enunciado: 'Você vai lançar o cabo blindado de 3 vias (**0,75 mm²**) em **Daisy-Chain** por **8** andares comerciais, gastando exatamente **120** metros de cabo por andar. Quantos **metros** de folga ainda restam até o limite máximo de **1200** metros do TVR Pro?',
      leituras: [
        { rotulo: 'Limite Máximo do Barramento', valor: '1200 metros (cabo blindado 0,75 mm²)' },
        { rotulo: 'Extensão Planejada na Obra', valor: '8 andares × 120 metros/andar' },
        { rotulo: 'Finalização na Última IDU', valor: 'Resistor de 120 Ohms entre P e Q' },
      ],
      unidade: 'metros',
      respostaCorreta: 240,
      tolerancia: 1,
      opcoesRapidas: [120, 240, 500, 960],
      fonte: {
        campo: 'conteudo_html',
        trecho: 'cabo blindado de 3 vias com bitola mínima de 0,75 mm² e aterramento correto, não podendo ultrapassar a extensão máxima de 1200 metros.',
      },
      explicacaoSucesso: [
        {
          quem: 'simon',
          emocao: 'animado',
          texto: 'Cravado! `8 × 120 = 960` metros usados; `1200 − 960 = 240` metros de folga segura pro trecho de cobertura e subidas de shaft! Sem risco de atenuação de sinal!',
        },
      ],
      explicacaoErro: [
        {
          quem: 'bia',
          emocao: 'didatico',
          texto: 'Primeiro calcule o total usado (`8 × 120 = 960` metros) e subtraia do teto de `1200` metros: restam exatamente `240` metros de folga!',
        },
      ],
    },
    {
      id: 'causo-1',
      tipo: 'causo',
      titulo: 'O Estalo de Alta Tensão Que Apagou Dezoito Placas Numa Única Manhã',
      falas: [
        {
          quem: 'simon',
          emocao: 'serio',
          texto: 'Numa obra apressada de sexta-feira, um instalador não identificou as anilhas dos cabos e ligou a alimentação trifásica de **380V** direto nos bornes **P, Q, E** de comunicação!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'Jamais conecte os cabos de potência de 380V nos bornes de comunicação. Essa ação resultará na queima imediata de todas as placas conectadas em cadeia',
          },
        },
        {
          quem: 'bia',
          emocao: 'alerta',
          texto: 'No segundo em que subiram o disjuntor, a alta tensão percorreu toda a cadeia **Daisy-Chain** queimando em série a placa mestre e todas as dezoito evaporadoras do andar!',
        },
        {
          quem: 'marta',
          emocao: 'pensativo',
          texto: 'Dois minutos conferindo com multímetro e anilhando cada cabo antes de energizar teriam salvado dezenas de milhares de reais em placas eletrônicas.',
        },
      ],
    },
    {
      id: 'mito-1',
      tipo: 'mitoVerdade',
      afirmacao: 'Ligar as unidades internas em topologia "Estrela" (Star) saindo vários cabos juntos da condensadora ou em "Loop Fechado" melhora a redundância do sinal no TVR Pro.',
      verdade: false,
      explicacao: [
        {
          quem: 'bia',
          emocao: 'alerta',
          texto: 'Mito! Estrela e Loop Fechado são estritamente proibidos porque criam colisões e reflexões de pacotes — só **Daisy Chain** (em cadeia linear) é aprovado!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'O único método aprovado para as conexões é o Daisy Chain (Em Cadeia), onde o sinal flui de unidade para unidade linearmente. Instalações em "Estrela" (Star) ou "Loop Fechado" são totalmente proibidas',
          },
        },
      ],
    },
    {
      id: 'mito-2',
      tipo: 'mitoVerdade',
      afirmacao: 'No TVR Pro, os bornes H1, H2, E são exclusivos para comunicação entre condensadoras (ODU–ODU), enquanto P, Q, E conectam a unidade mestre às evaporadoras (ODU–IDU).',
      verdade: true,
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Os bornes H1, H2, E são exclusivos para a comunicação entre Unidades Externas (ODU - ODU). Para conectar a Unidade Mestre às Unidades Internas (ODU - IDU), utiliza-se os bornes periféricos P, Q, E.',
      },
      explicacao: [
        {
          quem: 'simon',
          emocao: 'aprovando',
          texto: 'Verdade! Nunca misture os dois barramentos — cada via tem função dedicada e precisa de cabo blindado **0,75 mm²** bem aterrado!',
          fonte: {
            campo: 'conteudo_html',
            trecho: '0,75 mm²',
          },
        },
      ],
    },
    {
      id: 'filosofia-1',
      tipo: 'filosofia',
      titulo: 'Michael Faraday e a Proteção Invisível Contra Campos Eletromagnéticos',
      falas: [
        {
          quem: 'bia',
          emocao: 'filosofico',
          texto: 'Em 1831, Michael Faraday provou que toda corrente elétrica variável cria um campo magnético capaz de induzir corrente em fios vizinhos — e inventou a gaiola de blindagem pra domar esse efeito.',
        },
        {
          quem: 'simon',
          emocao: 'filosofico',
          texto: 'Quando você afasta **> 500mm** a força (**380-415V**) dos nervos (**P, Q, E**), usa cabo blindado aterrado e fecha com **120 Ohms**, está colocando a física de Faraday pra trabalhar a favor da sua obra.',
          fonte: [
            {
              campo: 'conteudo_html',
              trecho: 'maior que 500mm',
            },
            {
              campo: 'conteudo_html',
              trecho: '380-415V',
            },
          ],
        },
      ],
      principio: 'Michael Faraday no forro: separe potência e sinal (> 500mm), use cabo blindado em Daisy-Chain, instale 120 Ohms na ponta e confira antes de ligar 380V.',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'maior que 500mm',
        },
        {
          campo: 'conteudo_html',
          trecho: '380V',
        },
      ],
    },
    {
      id: 'desafio-1',
      tipo: 'quiz',
      enunciado: 'Você está auditando a infraestrutura elétrica e de comunicação de um TVR Pro antes de ligar o disjuntor geral. Qual configuração recebe o seu "aprovado" imediato?',
      opcoes: [
        {
          id: 'a',
          texto: 'Conduítes segregados com afastamento > 500mm da potência (10A–50A), cabo blindado 3 vias ≥ 0,75 mm² (≤ 1200m) em Daisy-Chain separando H1/H2/E (ODUs) de P/Q/E (IDUs), resistor de 120 Ohms na última interna e zero chance de 380V nos bornes de sinal.',
          correta: true,
          fonte: [
            {
              campo: 'conteudo_html',
              trecho: 'entre >10A e <50A, é obrigatório manter uma distância física maior que 500mm',
            },
            {
              campo: 'conteudo_html',
              trecho: '0,75 mm²',
            },
            {
              campo: 'conteudo_html',
              trecho: '380V',
            },
          ],
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Sistema nervoso blindado! Sinal limpo, zero ruído fantasma e placas 100% protegidas pra decolagem da Aula 07!',
            },
          ],
        },
        {
          id: 'b',
          texto: 'Cabos P, Q, E e força de 380V na mesma eletrocalha sem divisória, ligação em Estrela a partir da cobertura e sem resistor de terminação.',
          fonte: {
            campo: 'conteudo_html',
            trecho: '380V',
          },
          feedback: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Três violações graves de uma vez: EMI da potência, topologia Estrela proibida e reflexão de sinal por falta dos 120 Ohms!',
            },
          ],
        },
        {
          id: 'c',
          texto: 'Conectar as evaporadoras nos bornes H1, H2, E com cabo de 1500 metros encostado diretamente no tubo de cobre de descarga.',
          feedback: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto: '**H1, H2, E** é exclusivo entre condensadoras, o teto é **1200 metros** e cabo jamais deve encostar na tubulação de cobre!',
            },
          ],
        },
      ],
    },
    {
      id: 'ref-1',
      tipo: 'referencia',
      texto: 'Revise os 12 slides de segregação eletromagnética, topologia Daisy-Chain e bornes P/Q/E e H1/H2/E na aba **Conteúdo Técnico**.',
      alvo: { aba: 'conteudo' },
    },
    {
      id: 'saideira',
      tipo: 'saideira',
      pontos: [
        '**Segregação EMI:** força (**380-415V**) e sinal nunca dividem conduíte — pra **>10A a <50A**, mantenha **> 500mm** de afastamento e longe do cobre.',
        '**Topologia & Barramentos:** **H1, H2, E** (ODU–ODU) e **P, Q, E** (ODU–IDU) exclusivamente em **Daisy Chain** (nunca Estrela nem Loop!), cabo blindado **≥ 0,75 mm²** (**≤ 1200m**).',
        '**Finalização & Alerta Fatal:** instale o **Resistor de 120 Ohms** na última IDU contra eco — e JAMAIS ligue **380V** em comunicação!',
      ],
      proxima: 'Na Aula 07 entramos no Centro de Controle pra dar vida ao TVR Pro: Main Board, ENC1/ENC2/ENC3+S12, DSP1/DSP2, Megger 500V (> 2 MΩ), Regra das 12h e 50h de amaciamento!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: '380-415V',
        },
        {
          campo: 'conteudo_html',
          trecho: 'entre >10A e <50A, é obrigatório manter uma distância física maior que 500mm',
        },
        {
          campo: 'conteudo_html',
          trecho: '0,75 mm²',
        },
        {
          campo: 'conteudo_html',
          trecho: '380V',
        },
      ],
    },
  ],
};
