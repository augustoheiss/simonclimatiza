// src/data/conversas/tvrpro/1.js
// Roteiro "Papo de Balcão" (Padrão C.A.F.É. v2) — Instalação e Comissionamento TVR Pro DC Inverter · Aula 01
// Todos os dados numéricos possuem âncora literal verificada por `npm run validar:conversas`.

export default {
  schema: 1,
  cursoId: 'tvrpro',
  aulaId: '1',
  status: 'publicado',
  revisao: {
    tecnica: 'Simon Souza — Revisão Técnica Integral',
    data: '2026-12-05',
  },
  cenario: 'casa-de-maquinas',
  duracaoMin: 11,
  beats: [
    {
      id: 'cena-1',
      tipo: 'cena',
      texto: 'Segunda-feira, 7h15. Doca de descarga de uma obra corporativa. O operador do caminhão Munck já ia deitar a condensadora TVR Pro na carroceria "pra caber mais fácil" e passar uma cinta larga direto na carenagem, enquanto Simon corre apitando pra parar tudo.',
    },
    {
      id: 'fala-1',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'alerta',
      texto: 'PARA TUDO! Máquina **TVR Pro** viaja **100%** na vertical com a frente pra cima — deitar o chassi arranca calços internos do compressor e condena a garantia antes mesmo de subir pro telhado!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'A unidade deve permanecer em posição vertical e com a frente voltada para cima durante 100% do transporte.',
      },
    },
    {
      id: 'fala-2',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'serio',
      texto: 'E atenção redobrada no içamento: o **centro de gravidade (CG)** do TVR Pro é **assimétrico** (o lado dos compressores pesa muito mais)! Use sempre correias de no máximo **20 mm** de largura com calços protetores pra não amassar a carenagem nem tombar no ar!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'A máquina possui o centro de gravidade (CG) assimétrico, e ignorar isso pode causar tombamento durante a elevação. ◦ É obrigatório o uso de correias que não ultrapassem 20 mm de largura e o uso de calços protetores para não amassar a carenagem.',
      },
    },
    {
      id: 'fala-3',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'curioso',
      texto: 'E na segurança de casa de máquinas fechada? Se vazar **R410A** num subsolo, pelo menos não tem cheiro forte nem é tóxico, né?',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Vazamento de R410A: Este gás não é tóxico, mas é asfixiante.',
      },
    },
    {
      id: 'fala-4',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'alerta',
      texto: 'É justamente aí que mora o perigo silencioso! O **R410A** não é tóxico, mas é mais pesado que o ar: ele desce pro nível do piso, expulsa o oxigênio e causa **anoxia silenciosa**! Em área fechada, ventilação imediata sempre!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Vazamento de R410A: Este gás não é tóxico, mas é asfixiante. Por ser mais pesado que o ar, ele se acumula no nível do solo, expulsando o oxigênio respirável e podendo causar anoxia silenciosa em espaços confinados.',
      },
    },
    {
      id: 'fala-5',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'serio',
      texto: 'E na elétrica, desligar o disjuntor NÃO libera o toque imediato: aguarde exatos **5 minutos** após desligar a energia e só encoste nas placas quando o multímetro comprovar menos de **36V** DC no barramento!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'É obrigatório aguardar exatos 5 minutos após o desligamento da energia principal antes de abrir o quadro elétrico e tocar nas placas. O contato físico só é liberado quando o multímetro registrar uma tensão inferior a 36V DC.',
      },
    },
    {
      id: 'aposta-1',
      tipo: 'escolha',
      pergunta: 'A condensadora TVR Pro já foi içada e pousou na base de concreto. O ajudante retirou as 4 porcas do suporte traseiro de madeira do palete, mas sugeriu deixar a placa de proteção do condensador no lugar "pra proteger as aletas contra poeira da obra". Qual a sua ordem?',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'É necessário retirar as 4 porcas do suporte traseiro de madeira que prendem o chassi ao palete. ◦ É absolutamente obrigatório remover a placa de proteção do condensador antes do posicionamento final.',
      },
      opcoes: [
        {
          id: 'a',
          texto: 'Remover obrigatoriamente a placa de proteção do condensador antes do posicionamento final! Deixá-la bloqueia o fluxo de ar, paralisa a troca térmica, superaquece e quebra o compressor anulando a garantia.',
          ideal: true,
          reacao: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Decisão de chefe de obra! Essa placa é só armadura de transporte — se alguém esquece ela atrás do gabinete contra a parede, o condensador sufoca e a garantia evapora na hora!',
            },
          ],
        },
        {
          id: 'b',
          texto: 'Deixar a placa de proteção instalada durante os primeiros meses e retirar somente na primeira manutenção preventiva anual.',
          reacao: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Não dura nem um dia! Com a placa tampando o condensador, a pressão de descarga dispara e destrói o compressor sem nenhuma cobertura de garantia!',
            },
          ],
        },
        {
          id: 'c',
          texto: 'Retirar a placa do condensador, mas manter as 4 porcas do suporte de madeira do palete presas por baixo para servir de amortecedor.',
          reacao: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto: 'Palete de madeira apodrece, deforma e nunca substitui borracha antivibração nem chumbador M12! As 4 porcas e o rack de transporte precisam sair totalmente!',
            },
          ],
        },
      ],
    },
    {
      id: 'fala-6',
      tipo: 'fala',
      quem: 'marta',
      emocao: 'serio',
      texto: 'Olha o peso financeiro da chegada na obra: um único deslize no içamento, no palete ou na placa traseira compromete a garantia de fábrica inteira de uma máquina que vale o preço de um carro!',
    },
    {
      id: 'fala-7',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'didatico',
      texto: 'E descarte sempre os sacos plásticos da embalagem com segurança longe de circulação e tomadas de ar, além de conferir visualmente se não chegou amassado de transportadora antes de assinar a nota!',
    },
    {
      id: 'fala-8',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'curioso',
      texto: 'Confere no infográfico oficial da Aula 01 os três pilares da chegada "Zero-Defeitos" (segurança, içamento e desembalagem) — e depois faz a conta de cronômetro pra nunca abrir o quadro elétrico antes da hora!',
    },
    {
      id: 'fala-9',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'bem-humorado',
      texto: 'Ninguém quer levar choque de capacitor carregado nem derrubar máquina do guindaste no primeiro dia de obra! Bora pro infográfico e pro cronômetro!',
    },
    {
      id: 'inspecao-1',
      tipo: 'inspecao',
      titulo: 'Inspeção de Recebimento — Içamento, Segurança e Desembalagem TVR Pro',
      enunciado: 'Observe o infográfico técnico da Aula 01 e marque a leitura **correta** dos requisitos obrigatórios de manuseio e segurança:',
      imagem: '/images/academia/tvrpro/aula01/infografico.jpg',
      legendaImagem: 'Infográfico Aula 01 — Guia Técnico TVR Pro: Recebimento e Manuseio Seguro',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'correias que não ultrapassem 20 mm de largura',
      },
      pontos: [
        {
          id: 'p1',
          rotulo: 'Correias ≤ 20 mm respeitando o CG assimétrico, transporte 100% vertical, remoção das 4 porcas do rack e da placa de proteção do condensador, e espera > 5 min antes de abrir o quadro elétrico.',
          correta: true,
          fonte: [
            {
              campo: 'conteudo_html',
              trecho: 'correias que não ultrapassem 20 mm de largura',
            },
            {
              campo: 'conteudo_html',
              trecho: '100% do transporte.',
            },
          ],
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Chegada "Zero-Defeitos"! Máquina intacta na base, fluxo de ar livre e equipe protegida contra choque e asfixia!',
            },
          ],
        },
        {
          id: 'p2',
          rotulo: 'O transporte pode ser feito deitado com a tampa voltada para baixo, desde que se usem correias largas acima de 20 mm.',
          correta: false,
          feedback: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Duplo erro fatal! Olhe a base esquerda do infográfico: posição vertical **100%** do tempo (nunca deitada!) e correias no máximo **20 mm** com calços!',
              fonte: [
                {
                  campo: 'conteudo_html',
                  trecho: '100% do transporte.',
                },
                {
                  campo: 'conteudo_html',
                  trecho: 'não ultrapassem 20 mm de largura',
                },
              ],
            },
          ],
        },
        {
          id: 'p3',
          rotulo: 'Basta desligar o disjuntor e aguardar 10 segundos para abrir o painel, mantendo a placa de proteção do condensador instalada.',
          correta: false,
          feedback: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto: 'Dez segundos deixam o barramento DC letal! Obrigatório esperar **5 minutos** e validar **< 36V** DC — e retirar a placa do condensador!',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'aguardar exatos 5 minutos após o desligamento da energia principal antes de abrir o quadro elétrico e tocar nas placas. O contato físico só é liberado quando o multímetro registrar uma tensão inferior a 36V DC.',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'calc-1',
      tipo: 'calculadora',
      titulo: 'Cronômetro de Segurança Elétrica — Espera para Descarga Capacitiva',
      formula: 'Tempo em Segundos = Minutos Obrigatórios × 60',
      enunciado: 'Antes de abrir o quadro elétrico do TVR Pro e medir abaixo de **36V** DC no multímetro, você precisa respeitar exatamente **5** minutos após desligar a energia geral. A quantos **segundos** equivale essa espera obrigatória?',
      leituras: [
        { rotulo: 'Espera Obrigatória Pós-Desligamento', valor: '5 minutos exatos' },
        { rotulo: 'Tensão Segura de Liberação', valor: '< 36V DC no multímetro' },
        { rotulo: 'Risco ao Apressar', valor: 'Choque de alta tensão nos capacitores' },
      ],
      unidade: 'segundos',
      respostaCorreta: 300,
      tolerancia: 1,
      opcoesRapidas: [60, 180, 300, 600],
      fonte: {
        campo: 'conteudo_html',
        trecho: 'É obrigatório aguardar exatos 5 minutos após o desligamento da energia principal antes de abrir o quadro elétrico e tocar nas placas. O contato físico só é liberado quando o multímetro registrar uma tensão inferior a 36V DC.',
      },
      explicacaoSucesso: [
        {
          quem: 'bia',
          emocao: 'animado',
          texto: 'Exatos `5 × 60 = 300` segundos no relógio — e mesmo depois dos 300 segundos, a confirmação final é SEMPRE na ponta de prova do multímetro (**< 36V** DC)!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'tensão inferior a 36V DC.',
          },
        },
      ],
      explicacaoErro: [
        {
          quem: 'simon',
          emocao: 'didatico',
          texto: 'Multiplique `5` minutos por `60` segundos: são `300` segundos inteiros de espera antes de abrir o painel e confirmar **< 36V** DC!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'tensão inferior a 36V DC.',
          },
        },
      ],
    },
    {
      id: 'causo-1',
      tipo: 'causo',
      titulo: 'O Condensador Zero-Quilômetro Que Morreu Com a Armadura Nas Costas',
      falas: [
        {
          quem: 'simon',
          emocao: 'serio',
          texto: 'Fomos acionados numa obra recém-entregue onde o **TVR Pro** novo em folha desarmava por alta pressão cinco minutos depois de ligar!',
        },
        {
          quem: 'bia',
          emocao: 'ironico',
          texto: 'Quando demos a volta atrás da máquina — apertada perto da mureta da cobertura — estava lá a **placa de proteção do condensador** intacta, tampando a tomada de ar todinha!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'remover a placa de proteção do condensador antes do posicionamento final.',
          },
        },
        {
          quem: 'marta',
          emocao: 'pensativo',
          texto: 'Tiveram que afastar o gabinete inteiro com caminhão guincho só pra tirar uma chapa que devia ter saído no primeiro dia. Desembalagem sem pressa sai muito mais barato!',
        },
      ],
    },
    {
      id: 'mito-1',
      tipo: 'mitoVerdade',
      afirmacao: 'Como o R410A não é tóxico, um vazamento grande dentro de uma casa de máquinas fechada sem ventilação não oferece risco à vida do técnico.',
      verdade: false,
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Vazamento de R410A: Este gás não é tóxico, mas é asfixiante.',
      },
      explicacao: [
        {
          quem: 'simon',
          emocao: 'alerta',
          texto: 'Mito mortal! Por ser mais pesado que o ar, o **R410A** se acumula no piso, expulsa o oxigênio e causa asfixia silenciosa (*anoxia*) — ventilação imediata é obrigatória!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'Vazamento de R410A: Este gás não é tóxico, mas é asfixiante. Por ser mais pesado que o ar, ele se acumula no nível do solo, expulsando o oxigênio respirável e podendo causar anoxia silenciosa em espaços confinados.',
          },
        },
      ],
    },
    {
      id: 'mito-2',
      tipo: 'mitoVerdade',
      afirmacao: 'Por possuir centro de gravidade assimétrico, o içamento do TVR Pro exige posicionamento cuidadoso das correias (máximo 20 mm) com calços protetores e manutenção vertical 100% do tempo.',
      verdade: true,
      fonte: {
        campo: 'conteudo_html',
        trecho: 'A unidade deve permanecer em posição vertical e com a frente voltada para cima durante 100% do transporte. ◦ A máquina possui o centro de gravidade (CG) assimétrico, e ignorar isso pode causar tombamento durante a elevação. ◦ É obrigatório o uso de correias que não ultrapassem 20 mm de largura e o uso de calços protetores',
      },
      explicacao: [
        {
          quem: 'bia',
          emocao: 'aprovando',
          texto: 'Verdade! Respeitar o CG assimétrico e limitar a correia a **20 mm** evita tombamento no içamento e protege a estrutura da máquina!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'não ultrapassem 20 mm de largura',
          },
        },
      ],
    },
    {
      id: 'filosofia-1',
      tipo: 'filosofia',
      titulo: 'Isaac Newton, o Centro de Gravidade e o Respeito Desde a Doca',
      falas: [
        {
          quem: 'bia',
          emocao: 'filosofico',
          texto: 'Isaac Newton não negocia com pressa de obra: se o centro de gravidade é assimétrico e você amarra a cinta no meio geométrico da caixa, a gravidade cobra a conta no primeiro metro de içamento.',
        },
        {
          quem: 'simon',
          emocao: 'filosofico',
          texto: 'Uma instalação "Zero-Defeitos" começa na doca de descarga — ventilando áreas fechadas, esperando os 5 minutos dos capacitores, içando com técnica e retirando as 4 porcas e a proteção do condensador.',
        },
      ],
      principio: 'Isaac Newton no içamento: respeite o centro de gravidade, a descarga elétrica e o fluxo de ar antes mesmo de puxar um único metro de cobre.',
    },
    {
      id: 'desafio-1',
      tipo: 'quiz',
      enunciado: 'Você está coordenando o recebimento e a preparação elétrica/mecânica de uma condensadora TVR Pro nova na cobertura. Qual pacote de procedimentos protege vidas e preserva 100% da garantia?',
      fonte: {
        campo: 'conteudo_html',
        trecho: '100% do transporte.',
      },
      opcoes: [
        {
          id: 'a',
          texto: 'Transporte 100% vertical, içamento com correias ≤ 20 mm e calços compensando o CG assimétrico, remoção das 4 porcas do palete e da placa do condensador, ventilação contra asfixia por R410A e espera de 5 min (< 36V DC) antes de tocar nas placas.',
          correta: true,
          fonte: [
            {
              campo: 'conteudo_html',
              trecho: '100% do transporte.',
            },
            {
              campo: 'conteudo_html',
              trecho: 'não ultrapassem 20 mm de largura',
            },
            {
              campo: 'conteudo_html',
              trecho: 'Vazamento de R410A: Este gás não é tóxico, mas é asfixiante.',
            },
            {
              campo: 'conteudo_html',
              trecho: 'tensão inferior a 36V DC.',
            },
          ],
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Chegada padrão ouro! Três pilares blindados: segurança de vida, física do içamento e desembalagem completa!',
            },
          ],
        },
        {
          id: 'b',
          texto: 'Deitar a máquina no elevador de carga, usar cintas largas acima do limite sem calço e abrir a placa logo após baixar o disjuntor.',
          feedback: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Deitar danifica o compressor, cinta larga sem calço amassa a carenagem e abrir sem esperar 5 minutos (**< 36V** DC) gera risco grave de choque!',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'tensão inferior a 36V DC.',
              },
            },
          ],
        },
        {
          id: 'c',
          texto: 'Manter a placa de proteção no condensador durante o teste inicial e fechar todas as janelas da casa de máquinas em caso de vazamento de R410A.',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'Vazamento de R410A',
          },
          feedback: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto: 'Fechar o ambiente com vazamento de **R410A** cria armadilha de asfixia, e manter a placa do condensador quebra o compressor anulando a garantia!',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'Vazamento de R410A: Este gás não é tóxico, mas é asfixiante.',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'ref-1',
      tipo: 'referencia',
      texto: 'Revise os 15 slides ilustrados de recebimento, içamento e segurança da Aula 01 na aba **Conteúdo Técnico**.',
      alvo: { aba: 'conteudo' },
    },
    {
      id: 'saideira',
      tipo: 'saideira',
      pontos: [
        '**Segurança Crítica:** **R410A** é asfixiante (ventile ambientes confinados!) e quadro elétrico exige **5 minutos** de espera + multímetro **< 36V** DC.',
        '**Içamento Sem Tombamento:** transporte **100%** vertical frente pra cima, respeite o **CG assimétrico** e use correias **≤ 20 mm** com calços protetores.',
        '**Desembalagem Completa:** retire as **4 porcas** do suporte de madeira do palete e remova obrigatoriamente a **placa de proteção do condensador**!',
      ],
      proxima: 'Na Aula 02 vamos dominar a Arquitetura da Escala do TVR Pro: modularidade de alta potência, até 64 internas, regra da simultaneidade e a base de concreto estrutural!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'Vazamento de R410A: Este gás não é tóxico, mas é asfixiante.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'tensão inferior a 36V DC.',
        },
        {
          campo: 'conteudo_html',
          trecho: '100% do transporte.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'não ultrapassem 20 mm de largura',
        },
      ],
    },
  ],
};
