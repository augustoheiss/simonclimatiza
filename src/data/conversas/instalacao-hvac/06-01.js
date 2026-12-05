// src/data/conversas/instalacao-hvac/06-01.js
// Roteiro "Papo de Balcão" (Padrão C.A.F.É. v2) — Curso de Instalação HVAC · Aula 06-01
// Todos os dados numéricos possuem âncora literal verificada por `npm run validar:conversas`.

export default {
  schema: 1,
  cursoId: 'instalacao-hvac',
  aulaId: '06-01',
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
      texto: 'Quinta-feira, 7h30. Casa de máquinas VRF. Simon ajeita uma bomba de vácuo, mangueira grossa dedicada de 1/2", duas VCRTs e vacuômetro digital, enquanto Juninho olha pro relógio de pulso.',
    },
    {
      id: 'fala-1',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'bem-humorado',
      texto: 'Simon, já marquei no cronômetro: deixo a bomba ligada duas horinhas puxando água líquida lá de dentro do cano e tá pronto! É assim que a bomba "chupa" a umidade, né?',
    },
    {
      id: 'fala-2',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'risada',
      texto: 'Bomba de vácuo não é aspirador de pó de piscina, Ju! Ao nível do mar a atmosfera pesa **14,696 PSIA (760.000 mícrons)** sobre a água. Pra ferver a umidade sem aquecer o cobre a **100°C**, a gente tira esse peso de cima dela!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'Ao nível do mar, a atmosfera exerce uma pressão absoluta de 14,696 PSIA (760.000 mícrons).',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Para induzir a fervura da água dentro de um sistema real sem aquecer a tubulação predial a 100°C, reduz-se a pressão absoluta interna do sistema.',
        },
      ],
    },
    {
      id: 'fala-3',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'animado',
      texto: 'A **500 mícrons** você removeu **99,93%** da atmosfera (**759.968 mícrons**) e a água ferve a **-23,9°C**! Já num dia frio de **10°C**, parar em **10.000 mícrons** não ferve uma gota sequer.',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'A atmosfera ao nível do mar equivale a 759.968 mícrons, de modo que atingir 500 mícrons representa remover 99,93% da atmosfera interna.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Se a temperatura ambiente externa for de 10°C em um dia frio, realizar vácuo até 10.000 mícrons é ineficiente porque a água interna não ferve a essa pressão. A 500 mícrons, o ponto de ebulição da água desaba para -23,9°C',
        },
      ],
    },
    {
      id: 'fala-4',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'alerta',
      texto: 'E com **R-410A** e R-32, o óleo **POE** retém até **2.500 ppm** de água (**100 vezes** mais que os **25 ppm** do óleo mineral!), mas o fabricante exige abaixo de **100 ppm** pra evitar hidrólise ácida no compressor!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Os refrigerantes modernos HFC/A2L (como R-410A e R-32) utilizam lubrificantes sintéticos POE (Polyolester) ou PVE (Polyvinyl Ether). O óleo mineral antigo saturava com apenas 25 ppm de água. O óleo POE, por sua polaridade eletrônica, é altamente higroscópico, atraindo umidade e retendo até 2.500 ppm de água (100 vezes mais). As fabricantes de compressores exigem um limite de umidade estrito abaixo de 100 ppm.',
      },
    },
    {
      id: 'aposta-1',
      tipo: 'escolha',
      pergunta: 'Um técnico investiu numa bomba gigante de 10 CFM, mas continua puxando vácuo por mangueira comum de 1/4" com a válvula Schrader no lugar. Quanto da capacidade da bomba ele realmente está aproveitando?',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Uma mangueira comum de 1/4" restringe e estrangula o fluxo de sucção a cerca de 0,2 CFM, enquanto uma mangueira de 3/8" oferece fluxo 5 vezes maior, e uma mangueira dedicada de 1/2" oferece fluxo 16 vezes maior que a de 1/4". Ligar uma bomba potente de 10 CFM com mangueira de 1/4" faz o técnico usar apenas 10% da sua capacidade.',
      },
      opcoes: [
        {
          id: 'a',
          texto: 'Apenas cerca de 10% da bomba (estrangulada em 0,20 CFM), enquanto sacar o miolo via VCRT com mangueira de 1/2" libera 3,50 CFM.',
          ideal: true,
          fonte: [
            {
              campo: 'conteudo_html',
              trecho: 'Ligar uma bomba potente de 10 CFM com mangueira de 1/4" faz o técnico usar apenas 10% da sua capacidade.',
            },
            {
              campo: 'tabelas_html',
              trecho: 'Mangueira de 1/4" padrão Válvula Schrader intacta + depressor de pino 0,20 CFM',
            },
            {
              campo: 'tabelas_html',
              trecho: 'Mangueira de 1/2" a vácuo Sem núcleo Schrader (Uso de VCRT) 3,50 CFM (Fluxo máximo desimpedido)',
            },
          ],
          reacao: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Pura Lei de Hagen-Poiseuille (`d⁴`)! O pino Schrader aperta o canal pra **5 mm**. Sem ele e com mangueira de **1/2"**, a vazão salta de **0,20 CFM** pra **3,50 CFM**!',
              fonte: [
                {
                  campo: 'conteudo_html',
                  trecho: 'O pino interno, a mola e o vedador reduzem a abertura livre a meros 5 mm',
                },
                {
                  campo: 'tabelas_html',
                  trecho: 'Mangueira de 1/4" padrão Válvula Schrader intacta + depressor de pino 0,20 CFM',
                },
                {
                  campo: 'tabelas_html',
                  trecho: 'Mangueira de 1/2" a vácuo Sem núcleo Schrader (Uso de VCRT) 3,50 CFM (Fluxo máximo desimpedido)',
                },
              ],
            },
          ],
        },
        {
          id: 'b',
          texto: 'Cerca de 75% da bomba, perdendo um pouquinho só por causa das curvas da mangueira.',
          reacao: [
            {
              quem: 'bia',
              emocao: 'ironico',
              texto: 'Quem dera! Na física do vácuo, a condutância cai na quarta potência do diâmetro: a mangueira de **1/4"** com Schrader joga quase **90%** da bomba fora!',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'Uma mangueira comum de 1/4" restringe e estrangula o fluxo de sucção a cerca de 0,2 CFM',
              },
            },
          ],
        },
        {
          id: 'c',
          texto: '100% da bomba, porque o vacuômetro digital compensa a restrição automaticamente.',
          reacao: [
            {
              quem: 'simon',
              emocao: 'didatico',
              texto: 'Vacuômetro só lê pressão — não empurra gás! Quem liberta a bomba é tirar a Schrader com **VCRT** e abrir a passagem pra **1/2"**.',
            },
          ],
        },
      ],
    },
    {
      id: 'fala-5',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'alerta',
      texto: 'Regra de instalação do vacuômetro: jamais plugue direto na boca da bomba! Coloque na **VCRT oposta** à sucção pra medir a pressão real lá no fundo do circuito, e não o vácuo fácil da própria bomba.',
    },
    {
      id: 'fala-5b',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'ironico',
      texto: 'Ih, confesso: eu botava o vacuômetro do ladinho da bomba só pra ver o número cair bonito e me sentir um astronauta! Tava medindo a bomba, não o sistema...',
    },
    {
      id: 'fala-6',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'serio',
      texto: 'E cuidado no inverno abaixo de **4°C** com o **Flash Freezing**: puxar rápido com água líquida congela gotículas dentro do tubo! A **-40°C** o gelo marca **96 mícrons** e engana o vacuômetro em **150 mícrons**.',
      fonte: [
        {
          campo: 'infobox_campo',
          trecho: 'Em instalações externas sob temperaturas ambientes abaixo de 4°C, o teste de vácuo de etapa única pode ocultar lentes de gelo espessas devido ao fenômeno do flash freezing acelerado.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'A -40°C, a pressão de vapor de sublimação do gelo cai a 96 mícrons. O vacuômetro registrará 150 mícrons e o técnico julgará que o sistema está desidratado, mas na verdade abriga blocos de gelo dormentes.',
        },
      ],
    },
    {
      id: 'fala-7',
      tipo: 'fala',
      quem: 'marta',
      emocao: 'bem-humorado',
      texto: 'Olha o poder de trocar aquele canudinho fino pela mangueira grossa sem pino: na tabela de vocês sai de **0,20 CFM** pra **3,50 CFM**. Faz a divisão pra ver quantas vezes mais rápido isso é!',
      fonte: [
        {
          campo: 'tabelas_html',
          trecho: 'Mangueira de 1/4" padrão Válvula Schrader intacta + depressor de pino 0,20 CFM',
        },
        {
          campo: 'tabelas_html',
          trecho: 'Mangueira de 1/2" a vácuo Sem núcleo Schrader (Uso de VCRT) 3,50 CFM (Fluxo máximo desimpedido)',
        },
      ],
    },
    {
      id: 'fala-8',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'animado',
      texto: 'Agora vou ver no papel o tamanho do prejuízo que eu tava levando usando mangueira de 1/4" com o pino Schrader trancando tudo!',
    },
    {
      id: 'calc-1',
      tipo: 'calculadora',
      titulo: 'Conta de Condutância — Quantas Vezes a VCRT + 1/2" Multiplica o Fluxo',
      formula: 'Ganho_de_Vazão = Vazão_(1/2" + VCRT) ÷ Vazão_(1/4" + Schrader)',
      enunciado: 'Pela tabela de condutância da aula, a mangueira de **1/4"** com Schrader intacta estrangula o fluxo a **0,20 CFM**, enquanto a mangueira de **1/2"** com **VCRT** (sem Schrader) libera **3,50 CFM**. Quantas vezes maior é a vazão do setup de elite?',
      leituras: [
        { rotulo: '1/4" + Schrader Intacta', valor: '0,20 CFM' },
        { rotulo: '1/2" + VCRT (Sem Schrader)', valor: '3,50 CFM' },
        { rotulo: 'Meta Final (Decay Test)', valor: '< 500 mícrons (15 min)' },
      ],
      unidade: 'vezes',
      respostaCorreta: 17.5,
      tolerancia: 0.2,
      opcoesRapidas: [2, 5, 10, 17.5],
      fonte: [
        {
          campo: 'tabelas_html',
          trecho: 'Mangueira de 1/4" padrão Válvula Schrader intacta + depressor de pino 0,20 CFM',
        },
        {
          campo: 'tabelas_html',
          trecho: 'Mangueira de 1/2" a vácuo Sem núcleo Schrader (Uso de VCRT) 3,50 CFM (Fluxo máximo desimpedido)',
        },
        {
          campo: 'tabelas_html',
          trecho: 'Estabiliza abaixo de 500 mícrons por 15 minutos Sistema Seco e Hermético (Pass)',
        },
      ],
      explicacaoSucesso: [
        {
          quem: 'bia',
          emocao: 'animado',
          texto: 'De cair o queixo, né?! `3,50 ÷ 0,20 =` **17,5** vezes mais vazão real! É por isso que uma bomba média bem montada dá banho numa bomba gigante estrangulada no manifold.',
        },
      ],
      explicacaoErro: [
        {
          quem: 'simon',
          emocao: 'didatico',
          texto: 'Divide **3,50 CFM** por **0,20 CFM** (ou multiplica `3,50 × 5`): o setup de **1/2"** com VCRT entrega **17,5** vezes mais fluxo!',
          fonte: [
            {
              campo: 'tabelas_html',
              trecho: 'Mangueira de 1/4" padrão Válvula Schrader intacta + depressor de pino 0,20 CFM',
            },
            {
              campo: 'tabelas_html',
              trecho: 'Mangueira de 1/2" a vácuo Sem núcleo Schrader (Uso de VCRT) 3,50 CFM (Fluxo máximo desimpedido)',
            },
          ],
        },
      ],
    },
    {
      id: 'causo-1',
      tipo: 'causo',
      titulo: 'O Vácuo Relâmpago na Serra que Estava Escondendo Gelo',
      falas: [
        {
          quem: 'simon',
          emocao: 'serio',
          texto: 'Numa manhã gelada abaixo de **4°C** na serra, um colega ligou uma bomba enorme numa rede úmida. Em cinco minutos o vacuômetro despencou abaixo de **200 mícrons** e ele já ia comemorar!',
          fonte: {
            campo: 'infobox_campo',
            trecho: 'Em instalações externas sob temperaturas ambientes abaixo de 4°C, o teste de vácuo de etapa única pode ocultar lentes de gelo espessas devido ao fenômeno do flash freezing acelerado. Se a pressão despencar rápido e estabilizar abaixo de 200 mícrons de forma suspeita, quebre o vácuo com nitrogênio seco a 5 PSI e aguarde 15 minutos.',
          },
        },
        {
          quem: 'bia',
          emocao: 'alerta',
          texto: 'Desconfiamos de *flash freezing* na hora! Quebramos o vácuo com nitrogênio seco a **5 PSI** e esperamos **15 minutos** pro calor do nitrogênio derreter o gelo oculto.',
          fonte: {
            campo: 'infobox_campo',
            trecho: 'quebre o vácuo com nitrogênio seco a 5 PSI e aguarde 15 minutos.',
          },
        },
        {
          quem: 'simon',
          emocao: 'bem-humorado',
          texto: 'Quando reabrimos a bomba, o gelo derretido ferveu e a leitura disparou pra **1.500 mícrons**! Só depois da Tríplice Evacuação a linha secou de verdade.',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'Evacuar inicialmente até 1.500 mícrons e isolar a bomba.',
          },
        },
      ],
    },
    {
      id: 'mito-1',
      tipo: 'mitoVerdade',
      afirmacao: 'Com um bom manômetro analógico de Bourdon calibrado dá para diferenciar 5.000 mícrons de 500 mícrons sem gastar com vacuômetro digital.',
      verdade: false,
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Diferenciar 5.000 de 500 mícrons no ponteiro é impossível, induzindo o técnico a aceitar sistemas repletos de água líquida.',
      },
      explicacao: [
        {
          quem: 'bia',
          emocao: 'alerta',
          texto: 'Mito! No ponteiro analógico, o espaço entre **1.000 e 500 mícrons** é menor que **0,4 mm** — menos que a espessura da própria agulha! Vácuo sem vacuômetro digital é chute no escuro.',
          fonte: [
            {
              campo: 'conteudo_html',
              trecho: '(a distância do ponteiro entre 1.000 e 500 mícrons é menor que 0,4 mm).',
            },
            {
              campo: 'conteudo_html',
              trecho: 'Diferenciar 5.000 de 500 mícrons no ponteiro é impossível, induzindo o técnico a aceitar sistemas repletos de água líquida.',
            },
          ],
        },
      ],
    },
    {
      id: 'mito-2',
      tipo: 'mitoVerdade',
      afirmacao: 'No Vacuum Decay Test com a bomba isolada, se a leitura subir rápido e estacionar num plateau entre 1.000 e 2.000 mícrons, o culpado é umidade residual evaporando.',
      verdade: true,
      fonte: {
        campo: 'tabelas_html',
        trecho: 'Sobe rápido e estabiliza em plateau entre 1.000 e 2.000 mícrons Presença de Umidade Residual (Fail)',
      },
      explicacao: [
        {
          quem: 'simon',
          emocao: 'aprovando',
          texto: 'Verdade! Umidade estabiliza em *plateau* entre **1.000 e 2.000 mícrons**; já vazamento físico real sobe em linha reta sem parar até a atmosfera.',
          fonte: {
            campo: 'tabelas_html',
            trecho: 'Sobe rápido e estabiliza em plateau entre 1.000 e 2.000 mícrons Presença de Umidade Residual (Fail)',
          },
        },
      ],
    },
    {
      id: 'filosofia-1',
      tipo: 'filosofia',
      titulo: 'Evangelista Torricelli e a Ilusão do "Vácuo no Relógio"',
      falas: [
        {
          quem: 'bia',
          emocao: 'filosofico',
          texto: 'Em 1643, Evangelista Torricelli provou que vivemos no fundo de um oceano de ar pesando sobre nós. O vácuo não "puxa" nada por mágica — você só tira o peso desse oceano pra água se libertar em vapor.',
        },
        {
          quem: 'simon',
          emocao: 'filosofico',
          texto: 'Por isso quem fala "deixei duas horas na bomba" com mangueira de **1/4"** está só gastando luz e fazendo barulho. Vácuo mede-se em mícrons estáveis (**< 500 mícrons por 15 minutos**), nunca em horas no pulso.',
          fonte: [
            {
              campo: 'conteudo_html',
              trecho: 'Uma mangueira comum de 1/4" restringe e estrangula o fluxo de sucção a cerca de 0,2 CFM',
            },
            {
              campo: 'tabelas_html',
              trecho: 'Estabiliza abaixo de 500 mícrons por 15 minutos Sistema Seco e Hermético (Pass)',
            },
          ],
        },
        {
          quem: 'marta',
          emocao: 'bem-humorado',
          texto: 'Relógio serve pra saber a hora do almoço, não se o tubo secou! Deixa o vacuômetro falar.',
        },
      ],
      principio: 'Evangelista Torricelli na bancada: relógio mede tempo, não desidratação — exija VCRT, 1/2" e < 500 mícrons isolado.',
      fonte: {
        campo: 'tabelas_html',
        trecho: 'Estabiliza abaixo de 500 mícrons por 15 minutos Sistema Seco e Hermético (Pass)',
      },
    },
    {
      id: 'desafio-1',
      tipo: 'quiz',
      enunciado: 'No Teste de Declínio de Vácuo (*Vacuum Decay Test*), com as válvulas esfera das VCRTs fechadas isolando a bomba, qual resultado aprova a linha como Seca e Hermética (Pass)?',
      opcoes: [
        {
          id: 'a',
          texto: 'A leitura permanece estável abaixo de 500 mícrons por 15 minutos em estado de isolamento.',
          correta: true,
          fonte: {
            campo: 'tabelas_html',
            trecho: 'Estabiliza abaixo de 500 mícrons por 15 minutos Sistema Seco e Hermético (Pass)',
          },
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Aprovado! Segurar abaixo de **500 mícrons por 15 minutos** sem ajuda da bomba prova linha seca e óleo POE seguro abaixo de **100 ppm**.',
              fonte: [
                {
                  campo: 'tabelas_html',
                  trecho: 'Estabiliza abaixo de 500 mícrons por 15 minutos Sistema Seco e Hermético (Pass)',
                },
                {
                  campo: 'conteudo_html',
                  trecho: 'As fabricantes de compressores exigem um limite de umidade estrito abaixo de 100 ppm.',
                },
              ],
            },
          ],
        },
        {
          id: 'b',
          texto: 'O vacuômetro bater 500 mícrons por 15 minutos enquanto a bomba continua ligada puxando.',
          fonte: {
            campo: 'tabelas_html',
            trecho: 'Estabiliza abaixo de 500 mícrons por 15 minutos Sistema Seco e Hermético (Pass)',
          },
          feedback: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Com a bomba ligada você está lendo sucção dinâmica, que mascara tanto umidade quanto microvazamento! Só vale com a bomba isolada!',
            },
          ],
        },
        {
          id: 'c',
          texto: 'Descer para menos de 200 mícrons em cinco minutos num dia de inverno e fechar sem esperar o decay.',
          fonte: {
            campo: 'infobox_campo',
            trecho: 'Se a pressão despencar rápido e estabilizar abaixo de 200 mícrons de forma suspeita, quebre o vácuo com nitrogênio seco a 5 PSI e aguarde 15 minutos.',
          },
          feedback: [
            {
              quem: 'simon',
              emocao: 'serio',
              texto: 'Queda relâmpago abaixo de **200 mícrons** no frio é suspeita de *flash freezing* (gelo preso)! Quebre com nitrogênio a **5 PSI**!',
              fonte: {
                campo: 'infobox_campo',
                trecho: 'Se a pressão despencar rápido e estabilizar abaixo de 200 mícrons de forma suspeita, quebre o vácuo com nitrogênio seco a 5 PSI e aguarde 15 minutos.',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'inspecao-1',
      tipo: 'inspecao',
      titulo: 'Inspeção de Evacuação — VCRT, Mangueira 1/2" e Decay Test',
      enunciado: 'Observe o slide de Mestria em Vácuo da Aula 06-01 e aponte a montagem de alta condutância e leitura honesta:',
      imagem: '/images/academia/hvac-instalacao/modulo06/modulo06-01/Modulo-06-02-Elite HVAC Vacuum Mastery Masterclass-01.jpg',
      legendaImagem: 'Módulo 06-01 — Evacuação de Alta Condutância (VCRT + 1/2") e Curvas do Decay Test',
      pontos: [
        {
          id: 'p1',
          rotulo: 'Núcleos Schrader sacados via VCRT, mangueira de 1/2" (3,50 CFM), vacuômetro no ponto oposto e Decay Test < 500 mícrons por 15 minutos.',
          correta: true,
          fonte: [
            {
              campo: 'tabelas_html',
              trecho: 'Estabiliza abaixo de 500 mícrons por 15 minutos Sistema Seco e Hermético (Pass)',
            },
            {
              campo: 'tabelas_html',
              trecho: 'Mangueira de 1/2" a vácuo Sem núcleo Schrader (Uso de VCRT) 3,50 CFM (Fluxo máximo desimpedido)',
            },
          ],
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Setup de mestre! Fluxo desimpedido de **3,50 CFM** e confirmação estática abaixo de **500 mícrons por 15 minutos**.',
              fonte: [
                {
                  campo: 'tabelas_html',
                  trecho: 'Estabiliza abaixo de 500 mícrons por 15 minutos Sistema Seco e Hermético (Pass)',
                },
                {
                  campo: 'tabelas_html',
                  trecho: 'Mangueira de 1/2" a vácuo Sem núcleo Schrader (Uso de VCRT) 3,50 CFM (Fluxo máximo desimpedido)',
                },
              ],
            },
          ],
        },
        {
          id: 'p2',
          rotulo: 'Mangueira de 1/4" sobre válvula Schrader intacta (0,20 CFM) acompanhando o vácuo pelo ponteiro analógico.',
          correta: false,
          fonte: {
            campo: 'tabelas_html',
            trecho: 'Mangueira de 1/4" padrão Válvula Schrader intacta + depressor de pino 0,20 CFM',
          },
          feedback: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Estrangula a bomba em **0,20 CFM** (só **10%** de uma bomba de **10 CFM**) e deixa o óleo POE bebendo umidade!',
              fonte: [
                {
                  campo: 'conteudo_html',
                  trecho: 'Ligar uma bomba potente de 10 CFM com mangueira de 1/4" faz o técnico usar apenas 10% da sua capacidade.',
                },
                {
                  campo: 'tabelas_html',
                  trecho: 'Mangueira de 1/4" padrão Válvula Schrader intacta + depressor de pino 0,20 CFM',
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
      texto: 'Consulte a **Matriz Diagnóstica do Decay Test** e a tabela de condutância (**0,20 CFM** vs. **3,50 CFM**) na aba **Bancada** (Tabelas).',
      alvo: { aba: 'tabelas' },
      fonte: [
        {
          campo: 'tabelas_html',
          trecho: 'Mangueira de 1/4" padrão Válvula Schrader intacta + depressor de pino 0,20 CFM',
        },
        {
          campo: 'tabelas_html',
          trecho: 'Mangueira de 1/2" a vácuo Sem núcleo Schrader (Uso de VCRT) 3,50 CFM (Fluxo máximo desimpedido)',
        },
      ],
    },
    {
      id: 'saideira',
      tipo: 'saideira',
      pontos: [
        '**Física dos 500 Mícrons:** remove **99,93%** da atmosfera (**759.968 mícrons**), faz a água ferver a **-23,9°C** e mantém o óleo POE abaixo de **100 ppm**.',
        '**VCRT + 1/2":** tirar a Schrader (**5 mm**) multiplica o fluxo de **0,20 CFM** para **3,50 CFM**.',
        '**Decay Test & Tríplice Evacuação:** previne *flash freezing* (abaixo de **4°C**) e só aprova abaixo de **500 mícrons por 15 minutos** isolado.',
      ],
      proxima: 'Módulo 6 vencido! Vamos ao Módulo 7 (Aula 07-01) dominar Carga de Refrigerante em Balança e Startup Elétrico NEMA MG-1!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'A atmosfera ao nível do mar equivale a 759.968 mícrons, de modo que atingir 500 mícrons representa remover 99,93% da atmosfera interna.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Se a temperatura ambiente externa for de 10°C em um dia frio, realizar vácuo até 10.000 mícrons é ineficiente porque a água interna não ferve a essa pressão. A 500 mícrons, o ponto de ebulição da água desaba para -23,9°C',
        },
        {
          campo: 'conteudo_html',
          trecho: 'As fabricantes de compressores exigem um limite de umidade estrito abaixo de 100 ppm.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'O pino interno, a mola e o vedador reduzem a abertura livre a meros 5 mm',
        },
        {
          campo: 'tabelas_html',
          trecho: 'Estabiliza abaixo de 500 mícrons por 15 minutos Sistema Seco e Hermético (Pass)',
        },
        {
          campo: 'tabelas_html',
          trecho: 'Mangueira de 1/4" padrão Válvula Schrader intacta + depressor de pino 0,20 CFM',
        },
        {
          campo: 'tabelas_html',
          trecho: 'Mangueira de 1/2" a vácuo Sem núcleo Schrader (Uso de VCRT) 3,50 CFM (Fluxo máximo desimpedido)',
        },
        {
          campo: 'infobox_campo',
          trecho: 'Em instalações externas sob temperaturas ambientes abaixo de 4°C, o teste de vácuo de etapa única pode ocultar lentes de gelo espessas devido ao fenômeno do flash freezing acelerado.',
        },
      ],
    },
  ],
};
