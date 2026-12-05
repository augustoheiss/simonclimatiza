// src/data/conversas/instalacao-hvac/03-03.js
// Roteiro "Papo de Balcão" (Padrão C.A.F.É. v2) — Curso de Instalação HVAC · Aula 03-03
// Todos os dados numéricos possuem âncora literal verificada por `npm run validar:conversas`.

export default {
  schema: 1,
  cursoId: 'instalacao-hvac',
  aulaId: '03-03',
  status: 'publicado',
  revisao: {
    tecnica: 'Simon Souza — Revisão Técnica Integral',
    data: '2026-12-05',
  },
  cenario: 'obra-forro',
  duracaoMin: 10,
  beats: [
    {
      id: 'cena-1',
      tipo: 'cena',
      texto: 'Segunda-feira, 7h30. Corredor técnico da obra. Juninho já vestiu a espuma elastomérica de célula fechada na sucção e saca do bolso um punhado de enforca-gatos pretos com cara de quem vai "deixar tudo bem firme".',
    },
    {
      id: 'fala-1',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'animado',
      texto: 'Simon, vou dar um aperto bonito com enforca-gato a cada meio metro nessa espuma preta! Fica com cara de obra organizada, né?',
    },
    {
      id: 'fala-2',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'ironico',
      texto: 'Fica parecendo linguiça calabresa pronta pra pingar no gesso, Ju! Quem isola o calor não é a borracha da espuma — é o gás preso dentro das milhões de microcélulas fechadas!',
    },
    {
      id: 'fala-3',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'alerta',
      texto: 'Olha o estrago na tabela: esmagar um isolante elastomérico de **25 mm** (R-4,2) pra **6 mm** (R-1,1) com abraçadeira plástica provoca **73,8%** de perda térmica naquele anel!',
      fonte: {
        campo: 'tabelas_html',
        trecho: '1,00 polegada (25 mm) R-4,2 0,25 polegada (6 mm) R-1,1 73,8% de perda térmica',
      },
    },
    {
      id: 'fala-4',
      tipo: 'fala',
      quem: 'marta',
      emocao: 'bem-humorado',
      texto: 'É igual vestir casaco de inverno de pluma e enrolar fita crepe apertando o corpo inteiro: se você esmaga o ar que estava dentro, passa frio do mesmo jeito!',
    },
    {
      id: 'aposta-1',
      tipo: 'escolha',
      pergunta: 'Você precisa emendar dois trechos de isolante elastomérico de célula fechada sobre a linha fria de sucção. Qual técnica garante vedação eterna sem abrir fresta quando o tubo gelar?',
      opcoes: [
        {
          id: 'a',
          texto: 'Esticar a espuma até encostar na próxima barra e envolver a emenda com duas voltas firmes de fita PVC.',
          reacao: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto: 'Espuma esticada encolhe quando o cobre bate **40°F** (**4,4°C**)! A emenda abre por baixo da fita e o forro vira piscina!',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'um tubo de cobre de sucção operando a 40°F (4,4°C) condensará umidade externa intensamente',
              },
            },
          ],
        },
        {
          id: 'b',
          texto: 'Cortar as espumas 5 a 10 mm mais longas (compressão longitudinal / bunching positivo) e fazer solda química de contato (Wet Seal) em todas as faces.',
          ideal: true,
          fonte: {
            campo: 'conteudo_html',
            trecho: 'Corte as espumas 5 a 10 mm mais longas e empurre-as sob compressão lateral (bunching positivo)',
          },
          reacao: [
            {
              quem: 'bia',
              emocao: 'animado',
              texto: 'Cirúrgico! Os **5 a 10 mm** extras mantêm a junta comprimida sob retração térmica, e a colagem *Wet Seal* funde a barreira de vapor numa peça única!',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'Corte as espumas 5 a 10 mm mais longas e empurre-as sob compressão lateral (bunching positivo)',
              },
            },
          ],
        },
        {
          id: 'c',
          texto: 'Passar uma única espuma mais grossa abraçando a linha de líquido e a de sucção juntas pra ganhar espessura de parede.',
          reacao: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Misturar linha quente de líquido com linha fria de sucção na mesma espuma cria um trocador de calor indesejado que superaquece o retorno do compressor!',
            },
          ],
        },
      ],
    },
    {
      id: 'fala-5',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'serio',
      texto: 'E tem o perigo que mata o compressor sem fazer barulho: ele é resfriado pelo próprio gás frio que volta na sucção! Se a linha roubar calor no forro, a descarga explode.',
    },
    {
      id: 'fala-6',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'alerta',
      texto: 'Grava a **Regra dos 225°F (107°C) de Sobrevivência**: a descarga a **15 cm** do compressor não pode passar de **225°F** (**107°C**), senão a placa de válvulas bate **300°F** (**149°C**) e acima de **350°F** o óleo POE quebra!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'A Regra dos 225°F (107°C) de Sobrevivência: A temperatura da linha de descarga, medida a 15 cm da saída do compressor, nunca deve ultrapassar 225°F (107°C). Se atingir esse patamar, as partes internas na placa de válvulas estarão a 300°F (149°C) ou mais.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Acima de 350°F, os lubrificantes sintéticos (como o POE) quebram quimicamente, perdendo a viscosidade.',
        },
      ],
    },
    {
      id: 'fala-7',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'didatico',
      texto: 'E no Brasil, com **75%** de umidade média e ponto de orvalho em **59°F** (**15°C**), o **Vapor Drive** empurra vapor d’água por qualquer fresta até o tubo a **40°F** (**4,4°C**). Por isso colamos até as pontas nas válvulas!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'cuja umidade média é de 75% e o ponto de orvalho situa-se frequentemente em 59°F (15°C) —, um tubo de cobre de sucção operando a 40°F (4,4°C) condensará umidade externa intensamente',
      },
    },
    {
      id: 'fala-8',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'pensativo',
      texto: 'Então quando eu aperto uma abraçadeira plástica no elastômero, eu praticamente arranco quase toda a resistência térmica daquele ponto?',
    },
    {
      id: 'fala-9',
      tipo: 'fala',
      quem: 'marta',
      emocao: 'ironico',
      texto: 'Faz essa continha de R-Value agora, Juninho, pra ver quanto dinheiro do cliente você esmaga com um enforca-gato de dez centavos!',
    },
    {
      id: 'calc-1',
      tipo: 'calculadora',
      titulo: 'Conta de Bancada — Quanto de R-Value o Enforca-Gato Destrói',
      formula: 'ΔR_Perdido = R_Original − R_Esmagado',
      enunciado: 'Pela tabela da aula, um isolante elastomérico de **25 mm** entrega resistência térmica **R-4,2**. Ao esmagá-lo para **6 mm** com enforca-gato, o valor despenca para **R-1,1** (perda de **73,8%**). Quantos pontos de **R-Value** foram destruídos nesse único aperto?',
      leituras: [
        { rotulo: 'Elastômero 25 mm (Nominal)', valor: 'R-4,2' },
        { rotulo: 'Esmagado para 6 mm', valor: 'R-1,1' },
        { rotulo: 'Queda Percentual', valor: '73,8% de perda térmica' },
      ],
      unidade: 'R-Value',
      respostaCorreta: 3.1,
      tolerancia: 0.1,
      opcoesRapidas: [1.1, 2.5, 3.1, 4.2],
      fonte: {
        campo: 'tabelas_html',
        trecho: '1,00 polegada (25 mm) R-4,2 0,25 polegada (6 mm) R-1,1 73,8% de perda térmica',
      },
      explicacaoSucesso: [
        {
          quem: 'bia',
          emocao: 'animado',
          texto: 'Cravado! `4,2 − 1,1 =` **3,1** pontos de R-Value jogados no lixo num único clique de abraçadeira plástica! O que sobra (`R-1,1`) vira ponte térmica garantida pra suar no gesso.',
        },
      ],
      explicacaoErro: [
        {
          quem: 'simon',
          emocao: 'didatico',
          texto: 'Subtrai o R-Value final (`1,1`) do original (`4,2`): `4,2 − 1,1 =` **3,1** pontos destruídos pelo esmagamento de **25 mm** para **6 mm**!',
          fonte: {
            campo: 'tabelas_html',
            trecho: '1,00 polegada (25 mm) R-4,2 0,25 polegada (6 mm) R-1,1 73,8% de perda térmica',
          },
        },
      ],
    },
    {
      id: 'causo-1',
      tipo: 'causo',
      titulo: 'O Elastômero Preto ao Sol que Virou Farinha em Oito Meses',
      falas: [
        {
          quem: 'simon',
          emocao: 'serio',
          texto: 'Na cobertura de uma clínica médica, deixaram dez metros de linha frigorífica ao relento vestida só com a espuma preta nua — sem jaqueta mecânica nem pintura UV.',
        },
        {
          quem: 'marta',
          emocao: 'ironico',
          texto: 'Sol de meio-dia + bem-te-vi procurando material pro ninho: combinação imbatível pra virar farelo preto na laje!',
        },
        {
          quem: 'bia',
          emocao: 'alerta',
          texto: 'Em menos de um ano o cobre de sucção estava pelado no sol. O superaquecimento disparou, a descarga a **15 cm** do compressor passou fácil de **225°F** (**107°C**) e o óleo POE carbonizou!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'A Regra dos 225°F (107°C) de Sobrevivência: A temperatura da linha de descarga, medida a 15 cm da saída do compressor, nunca deve ultrapassar 225°F (107°C).',
          },
        },
      ],
    },
    {
      id: 'mito-1',
      tipo: 'mitoVerdade',
      afirmacao: 'Nos pontos de abraçadeira metálica de suporte, vale a pena rasgar o isolante e encostar o cobre direto no aço pra linha ficar mais firme.',
      verdade: false,
      explicacao: [
        {
          quem: 'simon',
          emocao: 'alerta',
          texto: 'Mito! Contato cobre-ferro cria uma **Ponte Térmica** (*Thermal Bridge*) que gela o tirante metálico, rompe a barreira de vapor e goteja direto no forro. Use calços isolantes rígidos de alta densidade!',
        },
      ],
    },
    {
      id: 'mito-2',
      tipo: 'mitoVerdade',
      afirmacao: 'Comprimir uma manta de fibra de vidro de 158 mm (R-19) para caber numa cavidade de 89 mm (R-13) faz perder 31,5% da eficiência térmica.',
      verdade: true,
      fonte: {
        campo: 'tabelas_html',
        trecho: '6,25 polegadas (158 mm) R-19 3,50 polegadas (89 mm) R-13 31,5% de perda térmica',
      },
      explicacao: [
        {
          quem: 'bia',
          emocao: 'aprovando',
          texto: 'Verdade! Na tabela de compressão da aula, espremer de **158 mm** (R-19) para **89 mm** (R-13) expulsa o ar estagnado e sacrifica **31,5%** da resistência térmica.',
          fonte: {
            campo: 'tabelas_html',
            trecho: '6,25 polegadas (158 mm) R-19 3,50 polegadas (89 mm) R-13 31,5% de perda térmica',
          },
        },
      ],
    },
    {
      id: 'filosofia-1',
      tipo: 'filosofia',
      titulo: 'Joseph Fourier e a Armadura da Energia Conquistada',
      falas: [
        {
          quem: 'bia',
          emocao: 'filosofico',
          texto: 'Joseph Fourier provou matematicamente que o calor nunca descansa: enquanto houver diferença de temperatura e um caminho fino, o fluxo térmico invade o tubo sem pedir licença.',
        },
        {
          quem: 'simon',
          emocao: 'filosofico',
          texto: 'Cada BTU que você arrancou da sala custou projeto, cobre e conta de luz. Deixar esse calor voltar pela sucção por causa de um enforca-gato apertado ou uma emenda sem cola é jogar seu próprio suor fora.',
        },
        {
          quem: 'juninho',
          emocao: 'animado',
          texto: 'Entendido: isolante não é roupinha de acabamento, é o colete à prova de balas do compressor contra os **225°F** (**107°C**)!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'A Regra dos 225°F (107°C) de Sobrevivência: A temperatura da linha de descarga, medida a 15 cm da saída do compressor, nunca deve ultrapassar 225°F (107°C).',
          },
        },
      ],
      principio: 'Joseph Fourier na tubulação: o calor sempre acha a fresta — proteja o retorno para salvar o compressor e o gesso.',
    },
    {
      id: 'desafio-1',
      tipo: 'quiz',
      enunciado: 'Quando o isolamento da linha de sucção se degrada num entreforro quente de verão, qual é a consequência termodinâmica direta dentro do compressor?',
      opcoes: [
        {
          id: 'a',
          texto: 'O vapor de retorno chega superaquecido e menos denso, perde capacidade de resfriar o motor e empurra a descarga acima de 225°F (107°C).',
          correta: true,
          fonte: {
            campo: 'conteudo_html',
            trecho: 'A Regra dos 225°F (107°C) de Sobrevivência: A temperatura da linha de descarga, medida a 15 cm da saída do compressor, nunca deve ultrapassar 225°F (107°C).',
          },
          feedback: [
            {
              quem: 'bia',
              emocao: 'animado',
              texto: 'Exato! Gás quente e rarefeito não resfria o enrolamento: a descarga passa de **225°F** (**107°C**) e a placa de válvulas ferve acima de **300°F** (**149°C**)!',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'A Regra dos 225°F (107°C) de Sobrevivência: A temperatura da linha de descarga, medida a 15 cm da saída do compressor, nunca deve ultrapassar 225°F (107°C). Se atingir esse patamar, as partes internas na placa de válvulas estarão a 300°F (149°C) ou mais.',
              },
            },
          ],
        },
        {
          id: 'b',
          texto: 'O gás chega mais seco, o que melhora a lubrificação do compressor e reduz a corrente elétrica.',
          feedback: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto: 'Superaquecimento exagerado na sucção destrói a densidade do gás, derruba a vazão mássica e superaquece tanto o motor quanto o óleo POE!',
            },
          ],
        },
        {
          id: 'c',
          texto: 'Afeta apenas o consumo energético em cerca de 1%, sem nenhum risco mecânico para o compressor.',
          feedback: [
            {
              quem: 'bia',
              emocao: 'serio',
              texto: 'É risco mecânico direto! Acima de **350°F** na descarga interna, o óleo POE quebra quimicamente e perde a viscosidade.',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'Acima de 350°F, os lubrificantes sintéticos (como o POE) quebram quimicamente, perdendo a viscosidade.',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'inspecao-1',
      tipo: 'inspecao',
      titulo: 'Inspeção de Blindagem Térmica e Barreira de Vapor',
      enunciado: 'Observe o slide de Isolamento Térmico da Aula 03-03 e aponte a execução que protege o compressor e elimina a condensação:',
      imagem: '/images/academia/hvac-instalacao/modulo03/modulo03-03/Module03-03-Elite HVAC Insulation Masterclass Draft-01.jpg',
      legendaImagem: 'Módulo 03-03 — Armadura Térmica, Vapor Drive e Regra dos 225°F (107°C)',
      pontos: [
        {
          id: 'p1',
          rotulo: 'Linhas isoladas separadamente com sobrecomprimento de 5 a 10 mm, colagem Wet Seal contínua, suporte com calço rígido e proteção UV externa.',
          correta: true,
          fonte: {
            campo: 'conteudo_html',
            trecho: 'Corte as espumas 5 a 10 mm mais longas e empurre-as sob compressão lateral (bunching positivo)',
          },
          feedback: [
            {
              quem: 'bia',
              emocao: 'animado',
              texto: 'Blindagem nota 10! Barreira de vapor fechada contra **75%** de umidade e descarga segura abaixo de **225°F** (**107°C**).',
              fonte: [
                {
                  campo: 'conteudo_html',
                  trecho: 'cuja umidade média é de 75% e o ponto de orvalho situa-se frequentemente em 59°F (15°C)',
                },
                {
                  campo: 'conteudo_html',
                  trecho: 'nunca deve ultrapassar 225°F (107°C).',
                },
              ],
            },
          ],
        },
        {
          id: 'p2',
          rotulo: 'Isolante estrangulado com abraçadeiras plásticas (6 mm, 73,8% de perda) e emendas encostadas a seco sem cola.',
          correta: false,
          fonte: {
            campo: 'tabelas_html',
            trecho: '1,00 polegada (25 mm) R-4,2 0,25 polegada (6 mm) R-1,1 73,8% de perda térmica',
          },
          feedback: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto: 'Estrangulamento + fresta seca = convite VIP pro *Vapor Drive* encharcar a linha e manchar o forro!',
            },
          ],
        },
      ],
    },
    {
      id: 'ref-1',
      tipo: 'referencia',
      texto: 'Consulte a tabela de **Perda por Compressão** (**73,8%** no elastômero esmagado) e espessuras mínimas ASHRAE 90.1 na aba **Bancada** (Tabelas).',
      alvo: { aba: 'tabelas' },
      fonte: {
        campo: 'tabelas_html',
        trecho: '1,00 polegada (25 mm) R-4,2 0,25 polegada (6 mm) R-1,1 73,8% de perda térmica',
      },
    },
    {
      id: 'saideira',
      tipo: 'saideira',
      pontos: [
        '**Regra dos 225°F (107°C):** mantenha a descarga a **15 cm** do compressor abaixo de **225°F** (**107°C**), blindando o gás de sucção.',
        '**Zero enforca-gato na espuma:** esmagar **25 mm** para **6 mm** rouba **73,8%** da eficiência térmica e cria goteira certa.',
        '**Bunching + Wet Seal + UV:** corte **5 a 10 mm** a mais, sele todas as emendas e pontas na cola de contato e proteja contra o sol na área externa.',
      ],
      proxima: 'Módulo 3 concluído! Encare o Desafio do Módulo 3 e prepare o multímetro True-RMS para o Módulo 4 (Rigor Elétrico e Dados)!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'A Regra dos 225°F (107°C) de Sobrevivência: A temperatura da linha de descarga, medida a 15 cm da saída do compressor, nunca deve ultrapassar 225°F (107°C).',
        },
        {
          campo: 'tabelas_html',
          trecho: '1,00 polegada (25 mm) R-4,2 0,25 polegada (6 mm) R-1,1 73,8% de perda térmica',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Corte as espumas 5 a 10 mm mais longas e empurre-as sob compressão lateral (bunching positivo)',
        },
      ],
    },
  ],
};
