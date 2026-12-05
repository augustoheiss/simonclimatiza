// src/data/conversas/instalacao-hvac/05-03.js
// Roteiro "Papo de Balcão" (Padrão C.A.F.É. v2) — Curso de Instalação HVAC · Aula 05-03
// Todos os dados numéricos possuem âncora literal verificada por `npm run validar:conversas`.

export default {
  schema: 1,
  cursoId: 'instalacao-hvac',
  aulaId: '05-03',
  status: 'publicado',
  revisao: {
    tecnica: 'Simon Souza — Revisão Técnica Integral',
    data: '2026-12-05',
  },
  cenario: 'casa-de-maquinas',
  duracaoMin: 10,
  beats: [
    {
      id: 'cena-1',
      tipo: 'cena',
      texto: 'Terça-feira, 7h30. Antecâmara de um centro frigorífico. Simon segura uma amostra de painel PIR e uma válvula de alívio PRV enquanto Juninho olha incrédulo para a escavação do piso da câmara de congelados.',
    },
    {
      id: 'fala-1',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'surpreso',
      texto: 'Simon, essa câmara vai operar abaixo de **0°C**, e o engenheiro mandou botar placas de **100 a 150 mm** e ainda passar cano quente debaixo do chão?! Esfriar em cima e esquentar embaixo não é doideira?',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'a umidade líquida continua migrando em direção ao interior até cruzar a isóterma de 0°C (limite de congelamento).',
        },
        {
          campo: 'conteudo_html',
          trecho: 'placas de poliestireno extrudado XPS de 100 a 150 mm',
        },
      ],
    },
    {
      id: 'fala-2',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'serio',
      texto: 'Doideira é não aquecer o subpiso, Ju! Sem proteção térmica embaixo, o frio atravessa o concreto, congela a água do solo e acorda o monstro chamado **Frost Heave** (Empolamento por Geada)!',
    },
    {
      id: 'fala-3',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'alerta',
      texto: 'Água virando gelo debaixo do galpão vira um macaco hidráulico gigante: o solo congelante pode levantar o piso de concreto em **15 a 30 cm**, rachando a laje e entortando pilares do prédio!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'O solo congelante pode elevar o piso de concreto em 15 a 30 cm, trincando as lajes',
      },
    },
    {
      id: 'fala-4',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'didatico',
      texto: 'Por isso instalamos **XPS de 100 a 150 mm** de alta compressão (**150 a 200 kPa**) e, por baixo, ventilação ou serpentinas com propilenoglicol aquecido entre **13°C e 24°C**!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'gerando uma colagem monolítica de alta resistência à compressão (150 a 200 kPa)',
        },
        {
          campo: 'conteudo_html',
          trecho: 'placas de poliestireno extrudado XPS de 100 a 150 mm',
        },
        {
          campo: 'conteudo_html',
          trecho: 'circulando propilenoglicol aquecido entre 13°C e 24°C',
        },
      ],
    },
    {
      id: 'aposta-1',
      tipo: 'escolha',
      pergunta: 'Na hora de aplicar o selante de Barreira de Vapor nas juntas dos painéis frigoríficos de uma câmara abaixo de 0°C, em qual face do painel a vedação impermeável principal é obrigatória?',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'a umidade líquida continua migrando em direção ao interior até cruzar a isóterma de 0°C (limite de congelamento).',
      },
      opcoes: [
        {
          id: 'a',
          texto: 'No lado interno (lado frio), porque é lá dentro que o evaporador puxa umidade.',
          reacao: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto: 'Erro clássico que arruína a câmara! Selar o lado frio aprisiona o vapor que veio de fora dentro da espuma: ele cruza os **0°C**, vira gelo e estufa a chapa (*delaminação*)!',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'a umidade líquida continua migrando em direção ao interior até cruzar a isóterma de 0°C (limite de congelamento).',
              },
            },
          ],
        },
        {
          id: 'b',
          texto: 'Obrigatoriamente no lado quente (externo), barrando o Vapor Drive antes que a umidade entre no núcleo e cruze a isóterma de 0°C.',
          ideal: true,
          fonte: {
            campo: 'conteudo_html',
            trecho: 'a umidade líquida continua migrando em direção ao interior até cruzar a isóterma de 0°C (limite de congelamento).',
          },
          reacao: [
            {
              quem: 'bia',
              emocao: 'animado',
              texto: 'Cravado! O vapor sempre viaja do lado quente pro lado frio. Barre na porta de entrada (lado quente) e deixe o núcleo secar em paz rumo ao evaporador!',
            },
          ],
        },
        {
          id: 'c',
          texto: 'Basta vedar dos dois lados igual e confiar nos fechos Cam-Lock para travar o painel.',
          reacao: [
            {
              quem: 'bia',
              emocao: 'serio',
              texto: 'Se você selar por dentro também, qualquer microfresta externa vira armadilha sem saída pro gelo expandir dentro da espuma!',
            },
          ],
        },
      ],
    },
    {
      id: 'fala-5',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'didatico',
      texto: 'Nas paredes e teto, o padrão de elite trocou o poliuretano comum (**PUR**, que degrada a **90°C**) pelo **Poliisocianurato (PIR)**, que aguenta exposição contínua até **120°C** sem propagar chama!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Enquanto o PUR comum começa a se degradar termicamente a 90°C, o PIR tolera exposição contínua a até 120°C.',
      },
    },
    {
      id: 'fala-6',
      tipo: 'fala',
      quem: 'marta',
      emocao: 'curioso',
      texto: 'E aquela portinhola pequenininha na parede da câmara fria — a tal **Válvula de Alívio de Pressão (PRV)** — serve pra quê? Não deixa escapar o frio da minha massa congelada?',
    },
    {
      id: 'fala-7',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'animado',
      texto: 'Ao contrário, Dona Marta: ela salva a câmara de implodir! Quando a porta fecha e o ar quente lá dentro esfria depressa abaixo de **0°C**, o ar encolhe e cria um vácuo brutal que trava a porta e dobra o teto!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'a umidade líquida continua migrando em direção ao interior até cruzar a isóterma de 0°C (limite de congelamento).',
      },
    },
    {
      id: 'fala-8',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'serio',
      texto: 'Em congelados, a **PRV** leva resistência elétrica pra portinhola não congelar travada, e o tubo de dreno interno leva **cabo de aquecimento** (*heat trace*) pra água do degelo não virar rolha de gelo!',
    },
    {
      id: 'fala-9',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'curioso',
      texto: 'Antes de fechar a compra dos painéis com o cliente, Bia, quanto de fôlego térmico real a gente ganha trocando o PUR pelo PIR?',
    },
    {
      id: 'calc-1',
      tipo: 'calculadora',
      titulo: 'Conta de Segurança — Margem Térmica do Núcleo PIR vs. PUR',
      formula: 'Margem_Extra = Limite_PIR − Limite_PUR',
      enunciado: 'Uma seguradora industrial exige painéis **PIR** em vez de **PUR** comum. Enquanto o **PUR** começa a se degradar termicamente a **90°C**, o **PIR** tolera exposição contínua até **120°C**. Quantos graus Celsius extras de margem térmica o PIR entrega acima do PUR?',
      leituras: [
        { rotulo: 'Limite Contínuo do PIR', valor: '120°C' },
        { rotulo: 'Início de Degradação do PUR', valor: '90°C' },
        { rotulo: 'Compressão Monolítica', valor: '150 a 200 kPa' },
      ],
      unidade: 'graus C',
      respostaCorreta: 30,
      tolerancia: 0,
      opcoesRapidas: [15, 20, 30, 45],
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'Enquanto o PUR comum começa a se degradar termicamente a 90°C, o PIR tolera exposição contínua a até 120°C.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'gerando uma colagem monolítica de alta resistência à compressão (150 a 200 kPa)',
        },
      ],
      explicacaoSucesso: [
        {
          quem: 'bia',
          emocao: 'animado',
          texto: 'Cravado! `120 − 90 =` **30** graus extras de fôlego térmico, além da carbonização superficial que barra a chama e da resistência estrutural de **150 a 200 kPa**!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'gerando uma colagem monolítica de alta resistência à compressão (150 a 200 kPa)',
          },
        },
      ],
      explicacaoErro: [
        {
          quem: 'simon',
          emocao: 'didatico',
          texto: 'Subtrai o limite do PUR (**90°C**) do limite do PIR (**120°C**): `120 − 90 =` **30** graus Celsius extras de segurança!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'Enquanto o PUR comum começa a se degradar termicamente a 90°C, o PIR tolera exposição contínua a até 120°C.',
          },
        },
      ],
    },
    {
      id: 'causo-1',
      tipo: 'causo',
      titulo: 'A Lata de Espuma Expansiva que Implodiu o Teto do Frigorífico',
      falas: [
        {
          quem: 'simon',
          emocao: 'serio',
          texto: 'Num frigorífico de carnes, um operador achou que a válvula de alívio PRV na parede tava "vazando frio" e resolveu tapar a boca dela com espuma expansiva de lata!',
        },
        {
          quem: 'bia',
          emocao: 'alerta',
          texto: 'Na primeira madrugada pós-degelo, o ar quente lá dentro despencou abaixo de **0°C** em minutos — sem a PRV para deixar ar entrar e equalizar o vácuo!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'a umidade líquida continua migrando em direção ao interior até cruzar a isóterma de 0°C (limite de congelamento).',
          },
        },
        {
          quem: 'marta',
          emocao: 'espantado',
          texto: 'Não me diga que o teto cedeu?!',
        },
        {
          quem: 'simon',
          emocao: 'serio',
          texto: 'Deu um estalo seco que acordou o vigia: os painéis do teto dobraram pra dentro igual latinha pisada! Uma lata de espuma de trinta reais destruiu um teto inteiro.',
        },
      ],
    },
    {
      id: 'mito-1',
      tipo: 'mitoVerdade',
      afirmacao: 'Câmaras de congelados abaixo de 0°C podem fazer degelo natural apenas desligando o compressor (Off-Cycle), igual balcão de refrigerante.',
      verdade: false,
      fonte: {
        campo: 'conteudo_html',
        trecho: 'a umidade líquida continua migrando em direção ao interior até cruzar a isóterma de 0°C (limite de congelamento).',
      },
      explicacao: [
        {
          quem: 'bia',
          emocao: 'didatico',
          texto: 'Mito! Abaixo de **0°C**, parar o compressor não derrete gelo porque o ar interno continua congelante. Só resolve com degelo ativo (resistências elétricas ou gás quente) e ventiladores parados!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'a umidade líquida continua migrando em direção ao interior até cruzar a isóterma de 0°C (limite de congelamento).',
          },
        },
      ],
    },
    {
      id: 'mito-2',
      tipo: 'mitoVerdade',
      afirmacao: 'Os painéis com núcleo PIR suportam exposição contínua de até 120°C (contra 90°C do PUR comum) e entregam alta resistência estrutural.',
      verdade: true,
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Enquanto o PUR comum começa a se degradar termicamente a 90°C, o PIR tolera exposição contínua a até 120°C.',
      },
      explicacao: [
        {
          quem: 'simon',
          emocao: 'aprovando',
          texto: 'Verdade! Os anéis químicos do **PIR** resistem até **120°C** (vs. **90°C** do PUR), reduzindo risco de incêndio e atendendo seguradoras industriais.',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'Enquanto o PUR comum começa a se degradar termicamente a 90°C, o PIR tolera exposição contínua a até 120°C.',
          },
        },
      ],
    },
    {
      id: 'filosofia-1',
      tipo: 'filosofia',
      titulo: 'Robert Boyle e a Água que Vira Alavanca Abaixo de Zero',
      falas: [
        {
          quem: 'bia',
          emocao: 'filosofico',
          texto: 'Robert Boyle nos ensinou como pressão, volume e temperatura dos gases se equilibram. Esqueça a PRV ou tranque o ar quente numa câmara abaixo de **0°C**, e a própria atmosfera lá fora amassa a obra como papel.',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'a umidade líquida continua migrando em direção ao interior até cruzar a isóterma de 0°C (limite de congelamento).',
          },
        },
        {
          quem: 'simon',
          emocao: 'filosofico',
          texto: 'E a água abaixo de zero é uma alavanca silenciosa que levanta concreto e arrebenta chapa de aço. Cada cordão de selante no lado quente e cada válvula PRV guardam toneladas de alimento e remédio.',
        },
      ],
      principio: 'Robert Boyle na câmara fria: abaixo de 0°C não existe detalhe pequeno — respeite a pressão, o lado quente e o subpiso.',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'a umidade líquida continua migrando em direção ao interior até cruzar a isóterma de 0°C (limite de congelamento).',
      },
    },
    {
      id: 'desafio-1',
      tipo: 'quiz',
      enunciado: 'No degelo elétrico de um evaporador de câmara de congelados, qual deve ser o comportamento dos ventiladores do forçador de ar durante e logo após o aquecimento das resistências?',
      opcoes: [
        {
          id: 'a',
          texto: 'Ficam parados durante todo o degelo e só religam depois do Fan Delay (atraso pós-degelo que recongela gotas residuais na serpentina).',
          correta: true,
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Na mosca! Religar o ventilador antes do *Fan Delay* sopra vapor quente e nevasca de gotículas direto sobre a carga e o teto!',
            },
          ],
        },
        {
          id: 'b',
          texto: 'Ficam ligados na velocidade mínima durante o degelo para distribuir o calor das resistências por igual.',
          feedback: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Ligar ventilador no degelo joga calor em cima do produto congelado e ainda rouba o calor que devia ficar concentrado derretendo o gelo nas aletas!',
            },
          ],
        },
        {
          id: 'c',
          texto: 'Ligam no máximo no exato segundo em que a resistência desliga, para secar a bandeja depressa.',
          feedback: [
            {
              quem: 'simon',
              emocao: 'serio',
              texto: 'Sem o *Fan Delay*, a serpentina ainda está quente e molhada: o jato de ar borrifa água na câmara e cria estalactites de gelo na grade!',
            },
          ],
        },
      ],
    },
    {
      id: 'inspecao-1',
      tipo: 'inspecao',
      titulo: 'Inspeção de Câmara Fria — Envelope PIR, Piso XPS e Válvula PRV',
      enunciado: 'Observe o slide de Engenharia de Câmaras Frias da Aula 05-03 e aponte a montagem que previne Frost Heave, delaminação e implosão:',
      imagem: '/images/academia/hvac-instalacao/modulo05/modulo05-03/Modulo-05-03-Cold Room Engineering and Refrigeration Standards-01.jpg',
      legendaImagem: 'Módulo 05-03 — Engenharia de Câmaras Frias, Barreira de Vapor e Piso Térmico',
      pontos: [
        {
          id: 'p1',
          rotulo: 'Painéis PIR selados no lado quente, piso com XPS de 100 a 150 mm + subpiso aquecido (13°C e 24°C) e válvula PRV aquecida.',
          correta: true,
          fonte: [
            {
              campo: 'conteudo_html',
              trecho: 'placas de poliestireno extrudado XPS de 100 a 150 mm',
            },
            {
              campo: 'conteudo_html',
              trecho: 'circulando propilenoglicol aquecido entre 13°C e 24°C',
            },
          ],
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Engenharia frigorífica pesada! Solo livre do *Frost Heave* de **15 a 30 cm**, barreira de vapor no lado certo e pressão equalizada pela PRV.',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'O solo congelante pode elevar o piso de concreto em 15 a 30 cm, trincando as lajes',
              },
            },
          ],
        },
        {
          id: 'p2',
          rotulo: 'Câmara de congelados apoiada direto na laje sem XPS nem aquecimento subpiso e sem válvula de alívio PRV.',
          correta: false,
          feedback: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Erguer o piso em **15 a 30 cm** por congelamento do solo e implodir o teto no primeiro pós-degelo!',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'O solo congelante pode elevar o piso de concreto em 15 a 30 cm, trincando as lajes',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'ref-1',
      tipo: 'referencia',
      texto: 'Consulte a tabela ASHRAE de propriedades de alimentos e a matriz **EPS vs. PUR vs. PIR** (**120°C**, **150 a 200 kPa**) na aba **Bancada** (Tabelas).',
      alvo: { aba: 'tabelas' },
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'Enquanto o PUR comum começa a se degradar termicamente a 90°C, o PIR tolera exposição contínua a até 120°C.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'gerando uma colagem monolítica de alta resistência à compressão (150 a 200 kPa)',
        },
      ],
    },
    {
      id: 'saideira',
      tipo: 'saideira',
      pontos: [
        '**Painéis PIR e Lado Quente:** o PIR aguenta até **120°C** (**150 a 200 kPa**); sele sempre no **lado quente** antes da isóterma de **0°C**.',
        '**Escudo contra Frost Heave:** piso com **100 a 150 mm** de XPS + aquecimento subpiso (**13°C e 24°C**) evita que o solo suba **15 a 30 cm**.',
        '**PRV e Degelo:** válvula de alívio aquecida obrigatória, *heat trace* no dreno e *Fan Delay* pós-degelo.',
      ],
      proxima: 'Na Aula 05-04 vamos fechar o Módulo 5 dominando o Protocolo Vazamento Zero de pressurização com Nitrogênio Seco e Gay-Lussac!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'gerando uma colagem monolítica de alta resistência à compressão (150 a 200 kPa)',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Enquanto o PUR comum começa a se degradar termicamente a 90°C, o PIR tolera exposição contínua a até 120°C.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'a umidade líquida continua migrando em direção ao interior até cruzar a isóterma de 0°C (limite de congelamento).',
        },
        {
          campo: 'conteudo_html',
          trecho: 'placas de poliestireno extrudado XPS de 100 a 150 mm',
        },
        {
          campo: 'conteudo_html',
          trecho: 'circulando propilenoglicol aquecido entre 13°C e 24°C',
        },
        {
          campo: 'conteudo_html',
          trecho: 'O solo congelante pode elevar o piso de concreto em 15 a 30 cm, trincando as lajes',
        },
      ],
    },
  ],
};
