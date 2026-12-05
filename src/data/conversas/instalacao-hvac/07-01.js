// src/data/conversas/instalacao-hvac/07-01.js
// Roteiro "Papo de Balcão" (Padrão C.A.F.É. v2) — Curso de Instalação HVAC · Aula 07-01
// Todos os dados numéricos possuem âncora literal verificada por `npm run validar:conversas`.

export default {
  schema: 1,
  cursoId: 'instalacao-hvac',
  aulaId: '07-01',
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
      texto: 'Sexta-feira, 8h00. Partida técnica de uma central VRF. Cilindro de refrigerante sobre balança digital calibrada, termopares com pasta térmica abraçados ao cobre e alicate True-RMS pronto no quadro.',
    },
    {
      id: 'fala-1',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'bem-humorado',
      texto: 'Simon, vou confessar uma nostalgia: o tio que me ensinou o básico jurava que carregar gás até a sucção ficar igual latinha gelada (**1,7°C a 4,4°C**) nunca falhava! Por que em VRF isso vira tragédia?',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'a avaliação do fluxo pelo tato na linha de sucção (esperando algo em torno de 1,7°C a 4,4°C) funcionava apenas devido à grande tolerância dessas máquinas antigas.',
      },
    },
    {
      id: 'fala-2',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'serio',
      texto: 'Porque no VRF inverter as EEVs modulam o tempo inteiro pra segurar o superaquecimento! Se você ficar jogando gás esperando o cano gelar (**1,7°C a 4,4°C**), a EEV vai fechando e você inunda o condensador inteiro!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'a avaliação do fluxo pelo tato na linha de sucção (esperando algo em torno de 1,7°C a 4,4°C) funcionava apenas devido à grande tolerância dessas máquinas antigas.',
      },
    },
    {
      id: 'fala-3',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'alerta',
      texto: 'Resultado: descarga passando de **121°C / 250°F**, quebra térmica do óleo POE/PVE, golpe de líquido e queima dos módulos IGBT! Em VRF, carga adicional se calcula pelo **Comprimento Equivalente** e se pesa na balança!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'superaquecimento do compressor (>121°C / 250°F), degradação e quebra térmica do lubrificante sintético (POE/PVE)',
      },
    },
    {
      id: 'fala-4',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'didatico',
      texto: 'Na balança, somamos o comprimento real mais o equivalente das conexões (ex.: **0,55 oz/ft** em tubos **3/8"** — onde cada cotovelo 90° soma **0,5 ft** e cada T ramal soma **1,5 ft**) mais a carga fixa (ex.: **53 oz** até **27.000 BTUs**)!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'Para obter a carga total de projeto, soma-se a carga fracionada calculada da tubulação (ex: multiplicando o $L_{eff}$ pelo fator de peso por pé, como 0,55 oz/ft para tubos de 3/8") à carga fixa baseada na capacidade térmica acumulada das evaporadoras conectadas (ex: adicionando 53 oz para capacidades de até 27.000 BTUs).',
        },
        {
          campo: 'tabelas_html',
          trecho: '3/8" (9,52 mm) 0,5 ft (0,15 m) 0,3 ft (0,09 m) 0,5 ft (0,15 m) 1,5 ft (0,46 m) 0,5 ft (0,15 m)',
        },
      ],
    },
    {
      id: 'aposta-1',
      tipo: 'escolha',
      pergunta: 'Antes de abrir o registro da balança para injetar a carga pesada, quais são os três degraus oficiais da Tríplice Evacuação com quebras de nitrogênio seco?',
      opcoes: [
        {
          id: 'a',
          texto: '1ª etapa até 4.000 mícrons, 2ª etapa até 1.500 mícrons (quebrando ambas com nitrogênio a 2 a 3 PSIG) e 3ª etapa até 500 mícrons ou menos com decay test de 1 hora.',
          ideal: true,
          fonte: [
            {
              campo: 'conteudo_html',
              trecho: 'Primeira Etapa: Evacuar o sistema até que a leitura digital estabilize em 4.000 mícrons. Fechar os registros e quebrar o vácuo introduzindo nitrogênio seco até atingir uma pressão positiva leve de 2 a 3 PSIG.',
            },
            {
              campo: 'conteudo_html',
              trecho: 'Segunda Etapa: Reiniciar a bomba e evacuar até 1.500 mícrons. Repetir a quebra de vácuo com nitrogênio seco a 2-3 PSIG, aguardando de 10 a 15 minutos',
            },
            {
              campo: 'conteudo_html',
              trecho: 'Terceira Etapa: Evacuação final até atingir 500 mícrons ou menos. O teste de estanqueidade digital (decay test) monitora a sustentação da pressão absoluta em isolamento por 1 hora',
            },
          ],
          reacao: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Cirúrgico! **4.000 mícrons**, **1.500 mícrons** (com quebras a **2 a 3 PSIG** esperando **10 a 15 minutos**) e fechamento a **500 mícrons** sustentados por **1 hora**!',
              fonte: [
                {
                  campo: 'conteudo_html',
                  trecho: 'Primeira Etapa: Evacuar o sistema até que a leitura digital estabilize em 4.000 mícrons. Fechar os registros e quebrar o vácuo introduzindo nitrogênio seco até atingir uma pressão positiva leve de 2 a 3 PSIG.',
                },
                {
                  campo: 'conteudo_html',
                  trecho: 'Segunda Etapa: Reiniciar a bomba e evacuar até 1.500 mícrons. Repetir a quebra de vácuo com nitrogênio seco a 2-3 PSIG, aguardando de 10 a 15 minutos',
                },
                {
                  campo: 'conteudo_html',
                  trecho: 'Terceira Etapa: Evacuação final até atingir 500 mícrons ou menos. O teste de estanqueidade digital (decay test) monitora a sustentação da pressão absoluta em isolamento por 1 hora',
                },
              ],
            },
          ],
        },
        {
          id: 'b',
          texto: 'Quebrar o vácuo dando um pequeno sopro do próprio refrigerante do cilindro para arrastar a umidade antes do vácuo final.',
          reacao: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Nunca quebre vácuo com refrigerante! É proibido ambientalmente, desperdiça produto e ainda fraciona misturas — só se usa nitrogênio seco a **2 a 3 PSIG**!',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'introduzindo nitrogênio seco até atingir uma pressão positiva leve de 2 a 3 PSIG.',
              },
            },
          ],
        },
        {
          id: 'c',
          texto: 'Fazer uma única puxada rápida até 1.500 mícrons se a linha já tiver passado no teste de estanqueidade.',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'Segunda Etapa: Reiniciar a bomba e evacuar até 1.500 mícrons.',
          },
          reacao: [
            {
              quem: 'simon',
              emocao: 'serio',
              texto: 'Parar em **1.500 mícrons** deixa umidade presa no óleo POE! O protocolo completo desce até **500 mícrons** com *decay test* de **1 hora**.',
              fonte: [
                {
                  campo: 'conteudo_html',
                  trecho: 'Segunda Etapa: Reiniciar a bomba e evacuar até 1.500 mícrons.',
                },
                {
                  campo: 'conteudo_html',
                  trecho: 'Terceira Etapa: Evacuação final até atingir 500 mícrons ou menos. O teste de estanqueidade digital (decay test) monitora a sustentação da pressão absoluta em isolamento por 1 hora',
                },
              ],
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
      texto: 'Na validação termodinâmica da partida, o **Delta-T** ideal de bulbo seco na evaporadora fica em **16°F a 20°F (8,9K a 11,1K)** e na condensadora entre **15°F e 25°F (8,3K a 13,9K)** — sempre com termopares isolados e pasta térmica!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'Evaporador (Indoor Coil): O diferencial de bulbo seco ideal situa-se no intervalo de 16°F a 20°F (8,9K a 11,1K).',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Condensador (Outdoor Coil): A temperatura diferencial de bulbo seco do exaustor superior deve situar-se entre 15°F e 25°F (8,3K a 13,9K).',
        },
      ],
    },
    {
      id: 'fala-6',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'alerta',
      texto: 'E respeito absoluto ao **DC Bus**: mesmo em rede **220V**, os capacitores da inversora seguram mais de **300 VDC**! Desligou a força, marque no mínimo **10 minutos** antes de encostar na placa.',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'a tensão AC trifásica da rede é convertida por retificadores em uma linha contínua de alta tensão (DC Bus), que atinge valores acima de 300 VDC em redes de 220V.',
        },
        {
          campo: 'infobox_campo',
          trecho: 'Ao efetuar testes elétricos na placa inversora do compressor VRF, certifique-se de aguardar no mínimo 10 minutos após o desligamento da alimentação geral antes de interagir com componentes internos. Os capacitores de eletrólise do barramento contínuo DC retêm altas tensões perigosas (excedendo 300 VDC)',
        },
      ],
    },
    {
      id: 'fala-6b',
      tipo: 'fala',
      quem: 'marta',
      emocao: 'bem-humorado',
      texto: 'Eu adoro norma de segurança que combina com a padaria: desligou o disjuntor, tem **10 minutos** oficiais de intervalo pro café enquanto o capacitor esvazia!',
      fonte: {
        campo: 'infobox_campo',
        trecho: 'certifique-se de aguardar no mínimo 10 minutos após o desligamento da alimentação geral',
      },
    },
    {
      id: 'fala-7',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'curioso',
      texto: 'E na medição elétrica das três fases na partida, Simon: por que a norma **NEMA MG-1** pega tão pesado limitando o desequilíbrio de tensão a **1%**?',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'A norma NEMA MG-1 define que a assimetria ou desequilíbrio entre as tensões de linha aplicadas nas três fases não deve superar o limite de 1%.',
      },
    },
    {
      id: 'fala-8',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'animado',
      texto: 'Porque o aquecimento interno das bobinas cresce ao quadrado pela equação `ΔT% = 2 × (% Desequilíbrio)²`! Antes de eu te contar o estrago, calcula você mesmo o que míseros **3%** de desequilíbrio fazem no motor!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'O aumento da temperatura interna dos enrolamentos de um motor sob assimetria de tensão é modelado pela expressão: $\\Delta T\\% = 2 \\times (\\% \\text{ Desequilíbrio de Tensão})^2$.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Uma assimetria de 3% eleva em 18% a temperatura interna',
        },
      ],
    },
    {
      id: 'calc-1',
      tipo: 'calculadora',
      titulo: 'Conta NEMA MG-1 — O Que 3% de Desequilíbrio Fazem no Enrolamento',
      formula: 'ΔT% = 2 × (% Desequilíbrio de Tensão)²',
      enunciado: 'Pela norma NEMA MG-1 (limite **1%**), a sobretemperatura do enrolamento segue `ΔT% = 2 × (% Desequilíbrio)²`. Se o quadro trifásico apresentar **3%** de desequilíbrio, em quantos **%** dispara a temperatura interna do motor?',
      leituras: [
        { rotulo: 'Teto NEMA MG-1', valor: '1% de desequilíbrio' },
        { rotulo: 'Desequilíbrio Medido', valor: '3% entre fases' },
        { rotulo: 'Regra Quadrática', valor: '2 × (% Desequilíbrio)²' },
      ],
      unidade: '%',
      respostaCorreta: 18,
      tolerancia: 0,
      opcoesRapidas: [3, 6, 9, 18],
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'A norma NEMA MG-1 define que a assimetria ou desequilíbrio entre as tensões de linha aplicadas nas três fases não deve superar o limite de 1%.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'O aumento da temperatura interna dos enrolamentos de um motor sob assimetria de tensão é modelado pela expressão: $\\Delta T\\% = 2 \\times (\\% \\text{ Desequilíbrio de Tensão})^2$.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Uma assimetria de 3% eleva em 18% a temperatura interna, degradando logaritmicamente o isolamento elétrico das bobinas do compressor e levando ao curto-circuito interno.',
        },
      ],
      explicacaoSucesso: [
        {
          quem: 'bia',
          emocao: 'animado',
          texto: 'Viu o perigo?! `3² = 9`; vezes `2` = **18%** de sobretemperatura assando o verniz do compressor! É por isso que acima de **1%** a gente para e equaliza a rede.',
          fonte: [
            {
              campo: 'conteudo_html',
              trecho: 'A norma NEMA MG-1 define que a assimetria ou desequilíbrio entre as tensões de linha aplicadas nas três fases não deve superar o limite de 1%.',
            },
            {
              campo: 'conteudo_html',
              trecho: 'Uma assimetria de 3% eleva em 18% a temperatura interna',
            },
          ],
        },
      ],
      explicacaoErro: [
        {
          quem: 'simon',
          emocao: 'didatico',
          texto: 'Não multiplica direto por 2! Primeiro eleva **3%** ao quadrado (`3 × 3 = 9`), depois multiplica por 2 → **18%** de elevação térmica!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'Uma assimetria de 3% eleva em 18% a temperatura interna',
          },
        },
      ],
    },
    {
      id: 'causo-1',
      tipo: 'causo',
      titulo: 'A Faísca Azul do Barramento DC com o Disjuntor Desligado',
      falas: [
        {
          quem: 'simon',
          emocao: 'serio',
          texto: 'Num comissionamento de sexta à tarde, um técnico apressado desligou o disjuntor geral da condensadora VRF e, sem esperar um minuto, encostou a ponta da chave perto da placa inversora.',
        },
        {
          quem: 'bia',
          emocao: 'alerta',
          texto: 'Deu um estouro seco com clarão azul que pulverizou o módulo IPM! Os capacitores do **DC Bus** ainda guardavam mais de **300 VDC** porque ele pulou os **10 minutos** mínimos de descarga!',
          fonte: {
            campo: 'infobox_campo',
            trecho: 'Ao efetuar testes elétricos na placa inversora do compressor VRF, certifique-se de aguardar no mínimo 10 minutos após o desligamento da alimentação geral antes de interagir com componentes internos. Os capacitores de eletrólise do barramento contínuo DC retêm altas tensões perigosas (excedendo 300 VDC)',
          },
        },
        {
          quem: 'marta',
          emocao: 'bem-humorado',
          texto: 'Nesses **10 minutos** esperando o capacitor descarregar, passa lá no balcão, toma um cafezinho e volta inteiro — e com o módulo IPM vivo!',
          fonte: {
            campo: 'infobox_campo',
            trecho: 'certifique-se de aguardar no mínimo 10 minutos após o desligamento da alimentação geral',
          },
        },
      ],
    },
    {
      id: 'mito-1',
      tipo: 'mitoVerdade',
      afirmacao: 'Durante a partida técnica de um sistema em regime estável, o diferencial de bulbo seco (Delta-T) ideal da evaporadora fica entre 16°F a 20°F (8,9K a 11,1K).',
      verdade: true,
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Evaporador (Indoor Coil): O diferencial de bulbo seco ideal situa-se no intervalo de 16°F a 20°F (8,9K a 11,1K).',
      },
      explicacao: [
        {
          quem: 'bia',
          emocao: 'aprovando',
          texto: 'Verdade! **16°F a 20°F (8,9K a 11,1K)** no evaporador e **15°F e 25°F (8,3K a 13,9K)** no condensador confirmam troca térmica saudável na baseline.',
          fonte: [
            {
              campo: 'conteudo_html',
              trecho: 'Evaporador (Indoor Coil): O diferencial de bulbo seco ideal situa-se no intervalo de 16°F a 20°F (8,9K a 11,1K).',
            },
            {
              campo: 'conteudo_html',
              trecho: 'Condensador (Outdoor Coil): A temperatura diferencial de bulbo seco do exaustor superior deve situar-se entre 15°F e 25°F (8,3K a 13,9K).',
            },
          ],
        },
      ],
    },
    {
      id: 'mito-2',
      tipo: 'mitoVerdade',
      afirmacao: 'Em sistemas VRF com EEVs e compressores inverter, o jeito mais rápido de acertar a carga adicional é ir soltando gás até a sucção ficar geladinha no tato (1,7°C a 4,4°C).',
      verdade: false,
      fonte: {
        campo: 'conteudo_html',
        trecho: 'a avaliação do fluxo pelo tato na linha de sucção (esperando algo em torno de 1,7°C a 4,4°C) funcionava apenas devido à grande tolerância dessas máquinas antigas.',
      },
      explicacao: [
        {
          quem: 'simon',
          emocao: 'alerta',
          texto: 'Mito fatal! Em VRF a EEV compensa a abertura e esconde o excesso até você inundar o condensador; só vale carga pesada em balança pelo comprimento equivalente!',
        },
      ],
    },
    {
      id: 'filosofia-1',
      tipo: 'filosofia',
      titulo: 'Galileu Galilei na Balança Eletrônica',
      falas: [
        {
          quem: 'bia',
          emocao: 'filosofico',
          texto: 'Galileu Galilei inaugurou a ciência moderna com um lema simples: "meça o que é mensurável e torne mensurável o que não é". Quatro séculos depois, ainda tem gente querendo pesar gás com a palma da mão (**1,7°C a 4,4°C**)!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'a avaliação do fluxo pelo tato na linha de sucção (esperando algo em torno de 1,7°C a 4,4°C)',
          },
        },
        {
          quem: 'simon',
          emocao: 'filosofico',
          texto: 'A Certidão de Nascimento de uma central VRF nasce da trena, da tabela de conexões equivalentes, da balança eletrônica e da simetria elétrica abaixo de **1%**. Sem baseline medido, não existe partida técnica.',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'A norma NEMA MG-1 define que a assimetria ou desequilíbrio entre as tensões de linha aplicadas nas três fases não deve superar o limite de 1%.',
          },
        },
      ],
      principio: 'Galileu no startup: aposente o chute da mão — pese a carga na balança e registre a baseline elétrica e térmica.',
    },
    {
      id: 'desafio-1',
      tipo: 'quiz',
      enunciado: 'No startup VRF em *Forced Test Mode*, o manifold digital acusa Subresfriamento exagerado (> 30°F / 16,6K) somado a pressão de alta elevada. Qual é o diagnóstico e a ação certa?',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'inundação do condensador, subresfriamento excessivo (>30°F / 16,6K), elevação da pressão de alta (SCT)',
      },
      opcoes: [
        {
          id: 'a',
          texto: 'Condensador inundado por sobrecarga de fluido (overcharge): recolher o excesso gradualmente com estação recolhedora e balança.',
          correta: true,
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Cirúrgico! Fluido sobrando empilha líquido no condensador, disparando o subresfriamento acima de **30°F / 16,6K** e a pressão de alta.',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'inundação do condensador, subresfriamento excessivo (>30°F / 16,6K), elevação da pressão de alta (SCT)',
              },
            },
          ],
        },
        {
          id: 'b',
          texto: 'Subcarga leve no circuito: injetar pequenas doses extras em fase líquida para baixar o subresfriamento.',
          feedback: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Injetar mais gás vai piorar a inundação! Subresfriamento acima de **30°F / 16,6K** grita excesso de carga (*overcharge*)!',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'inundação do condensador, subresfriamento excessivo (>30°F / 16,6K), elevação da pressão de alta (SCT)',
              },
            },
          ],
        },
        {
          id: 'c',
          texto: 'Comportamento normal em dias quentes: basta baixar a rotação do ventilador externo pra equalizar.',
          feedback: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto: 'Baixar ventilação do condensador sobe ainda mais a pressão de alta e joga a descarga pra cima de **121°C / 250°F**!',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'superaquecimento do compressor (>121°C / 250°F)',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'inspecao-1',
      tipo: 'inspecao',
      titulo: 'Inspeção de Partida Técnica — Balanço de Massa e Baseline',
      enunciado: 'Observe o slide de Carga de Refrigerante e Startup da Aula 07-01 e identifique o protocolo que gera uma baseline confiável:',
      imagem: '/images/academia/hvac-instalacao/modulo07/modulo07-01/Modulo-07-01-Elite Refrigerant Charging and Startup Protocols-01.jpg',
      legendaImagem: 'Módulo 07-01 — Carga por Comprimento Equivalente, NEMA MG-1 e Baseline Termodinâmica',
      pontos: [
        {
          id: 'p1',
          rotulo: 'Carga pesada por comprimento equivalente (0,55 oz/ft em 3/8"), desequilíbrio < 1% (NEMA MG-1) e Delta-T no evaporador de 16°F a 20°F.',
          correta: true,
          fonte: [
            {
              campo: 'conteudo_html',
              trecho: 'Para obter a carga total de projeto, soma-se a carga fracionada calculada da tubulação (ex: multiplicando o $L_{eff}$ pelo fator de peso por pé, como 0,55 oz/ft para tubos de 3/8")',
            },
            {
              campo: 'conteudo_html',
              trecho: 'A norma NEMA MG-1 define que a assimetria ou desequilíbrio entre as tensões de linha aplicadas nas três fases não deve superar o limite de 1%.',
            },
            {
              campo: 'conteudo_html',
              trecho: 'Evaporador (Indoor Coil): O diferencial de bulbo seco ideal situa-se no intervalo de 16°F a 20°F (8,9K a 11,1K).',
            },
          ],
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Partida técnica impecável! Massa pesada na balança, rede simétrica (**< 1%**) e troca térmica cravada (**16°F a 20°F**).',
              fonte: [
                {
                  campo: 'conteudo_html',
                  trecho: 'A norma NEMA MG-1 define que a assimetria ou desequilíbrio entre as tensões de linha aplicadas nas três fases não deve superar o limite de 1%.',
                },
                {
                  campo: 'conteudo_html',
                  trecho: 'Evaporador (Indoor Coil): O diferencial de bulbo seco ideal situa-se no intervalo de 16°F a 20°F (8,9K a 11,1K).',
                },
              ],
            },
          ],
        },
        {
          id: 'p2',
          rotulo: 'Completar fluido no tato (1,7°C a 4,4°C) e abrir a placa inversora sem aguardar os 10 minutos de descarga DC.',
          correta: false,
          fonte: [
            {
              campo: 'conteudo_html',
              trecho: 'a avaliação do fluxo pelo tato na linha de sucção (esperando algo em torno de 1,7°C a 4,4°C) funcionava apenas devido à grande tolerância dessas máquinas antigas.',
            },
            {
              campo: 'infobox_campo',
              trecho: 'certifique-se de aguardar no mínimo 10 minutos após o desligamento da alimentação geral antes de interagir com componentes internos.',
            },
          ],
          feedback: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Inunda o condensador (> **30°F / 16,6K** de subresfriamento) e ainda expõe o técnico a mais de **300 VDC**!',
              fonte: [
                {
                  campo: 'conteudo_html',
                  trecho: 'inundação do condensador, subresfriamento excessivo (>30°F / 16,6K), elevação da pressão de alta (SCT)',
                },
                {
                  campo: 'infobox_campo',
                  trecho: 'Os capacitores de eletrólise do barramento contínuo DC retêm altas tensões perigosas (excedendo 300 VDC)',
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'ref-1',
      tipo: 'referencia',
      texto: 'Consulte a **Tabela de Comprimento Equivalente** (**3/8"** = **0,5 ft** por cotovelo 90°) e a **Matriz de Partida VRF** na aba **Bancada** (Tabelas).',
      alvo: { aba: 'tabelas' },
      fonte: {
        campo: 'tabelas_html',
        trecho: '3/8" (9,52 mm) 0,5 ft (0,15 m) 0,3 ft (0,09 m) 0,5 ft (0,15 m) 1,5 ft (0,46 m) 0,5 ft (0,15 m)',
      },
    },
    {
      id: 'saideira',
      tipo: 'saideira',
      pontos: [
        '**Carga por Balanço de Massa:** aposente o tato (**1,7°C a 4,4°C**); some `L_real + ΣL_eq` (ex.: **0,55 oz/ft** em **3/8"**) e pese na balança.',
        '**Tríplice Evacuação:** **4.000 mícrons**, **1.500 mícrons** (quebras a **2 a 3 PSIG**) e **500 mícrons** estáveis por **1 hora**.',
        '**Elétrica & Baseline:** desequilíbrio máximo de **1%** (**3%** sobe **18%** de calor), esperar **10 minutos** (**> 300 VDC**) e Delta-T de **16°F a 20°F**.',
      ],
      proxima: 'Na Aula 07-02 vamos fechar o curso inteiro com Telemetria OEM, Birth Certificate Digital e Contrato PMOC recorrente!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'a avaliação do fluxo pelo tato na linha de sucção (esperando algo em torno de 1,7°C a 4,4°C) funcionava apenas devido à grande tolerância dessas máquinas antigas.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Para obter a carga total de projeto, soma-se a carga fracionada calculada da tubulação (ex: multiplicando o $L_{eff}$ pelo fator de peso por pé, como 0,55 oz/ft para tubos de 3/8")',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Primeira Etapa: Evacuar o sistema até que a leitura digital estabilize em 4.000 mícrons. Fechar os registros e quebrar o vácuo introduzindo nitrogênio seco até atingir uma pressão positiva leve de 2 a 3 PSIG.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Segunda Etapa: Reiniciar a bomba e evacuar até 1.500 mícrons.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Terceira Etapa: Evacuação final até atingir 500 mícrons ou menos. O teste de estanqueidade digital (decay test) monitora a sustentação da pressão absoluta em isolamento por 1 hora',
        },
        {
          campo: 'conteudo_html',
          trecho: 'A norma NEMA MG-1 define que a assimetria ou desequilíbrio entre as tensões de linha aplicadas nas três fases não deve superar o limite de 1%.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Uma assimetria de 3% eleva em 18% a temperatura interna',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Evaporador (Indoor Coil): O diferencial de bulbo seco ideal situa-se no intervalo de 16°F a 20°F (8,9K a 11,1K).',
        },
        {
          campo: 'infobox_campo',
          trecho: 'Ao efetuar testes elétricos na placa inversora do compressor VRF, certifique-se de aguardar no mínimo 10 minutos após o desligamento da alimentação geral antes de interagir com componentes internos. Os capacitores de eletrólise do barramento contínuo DC retêm altas tensões perigosas (excedendo 300 VDC)',
        },
      ],
    },
  ],
};
