// src/data/conversas/instalacao-hvac/05-04.js
// Roteiro "Papo de Balcão" (Padrão C.A.F.É. v2) — Curso de Instalação HVAC · Aula 05-04
// Todos os dados numéricos possuem âncora literal verificada por `npm run validar:conversas`.

export default {
  schema: 1,
  cursoId: 'instalacao-hvac',
  aulaId: '05-04',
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
      texto: 'Quarta-feira, 8h00. Cobertura técnica de um prédio comercial. Simon checa o regulador de duplo estágio no cilindro de nitrogênio seco enquanto Juninho conta a "dica milagrosa" que ouviu no elevador de serviço.',
    },
    {
      id: 'fala-1',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'bem-humorado',
      texto: 'Simon, o instalador da torre vizinha me riu na cara! Falou que não gasta um centavo com nitrogênio: puxa **500 mícrons** na bomba de vácuo e, se segurar, já libera o gás. Isso cola?',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Quando o sistema é evacuado a um vácuo profundo de 500 mícrons, a pressão interna da tubulação aproxima-se de zero absoluto. Enquanto isso, a pressão atmosférica externa sobre as paredes de cobre permanece estática a aproximadamente 14,7 PSI (1 bar).',
      },
    },
    {
      id: 'fala-2',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'ironico',
      texto: 'Cola tanto quanto testar freio de caminhão empurrando com a mão, Ju! A **500 mícrons**, a atmosfera lá fora só empurra o tubo com **14,7 PSI (1 bar)** de fora pra dentro — força que até comprime junta frouxa e esconde poro!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Quando o sistema é evacuado a um vácuo profundo de 500 mícrons, a pressão interna da tubulação aproxima-se de zero absoluto. Enquanto isso, a pressão atmosférica externa sobre as paredes de cobre permanece estática a aproximadamente 14,7 PSI (1 bar).',
      },
    },
    {
      id: 'fala-3',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'alerta',
      texto: 'Em operação real com **R-410A** ou R-32, o VRF empurra mais de **550 PSIG** de dentro pra fora — quase quarenta vezes mais pressão na direção oposta! E vácuo em tubo furado ainda chupa ar úmido pro óleo POE/PVE.',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Um sistema VRF operando com fluido R-410A ou R-32 trabalha com pressões de descarga superiores a 550 PSIG direcionadas de dentro para fora.',
      },
    },
    {
      id: 'fala-4',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'didatico',
      texto: 'Por isso cada fabricante crava sua régua de **24 horas**: **Daikin VRV** pede **550 PSIG (3.8 MPa)** (ou **450 PSIG** com FXTQ) e **Mitsubishi City Multi** exige **600 PSIG (4.15 MPa)**!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'Daikin VRV: 550 PSIG (3.8 MPa) por 24 horas (reduzir para 450 PSIG caso contenha unidades internas FXTQ',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Mitsubishi City Multi: 600 PSIG (4.15 MPa) por 24 horas',
        },
      ],
    },
    {
      id: 'aposta-1',
      tipo: 'escolha',
      pergunta: 'Você acoplou o regulador de nitrogênio seco na rede VRF pronta. Como deve subir a pressão no protocolo Vazamento Zero?',
      opcoes: [
        {
          id: 'a',
          texto: 'Subir direto de zero até 550-600 PSIG de uma vez para economizar tempo e já iniciar o cronômetro das 24 horas.',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'Estágio 3 (550-600 PSIG por 24 horas): Submete a rede ao limite máximo de estresse de fadiga.',
          },
          reacao: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto: 'Perigoso e caro! Se houver uma porca esquecida frouxa, abrir direto na pressão máxima pode chicotear a tubulação e desperdiçar um cilindro inteiro em segundos!',
            },
          ],
        },
        {
          id: 'b',
          texto: 'Subir em 3 estágios: 150 PSIG por 5 minutos, 300-325 PSIG por 15 minutos e só então 550-600 PSIG por 24 horas com EEVs abertas.',
          ideal: true,
          fonte: [
            {
              campo: 'conteudo_html',
              trecho: 'Estágio 1 (150 PSIG por 5 minutos): Projetado para localizar vazamentos massivos e óbvios',
            },
            {
              campo: 'conteudo_html',
              trecho: 'Estágio 2 (300-325 PSIG por 15 minutos): Investigação intermediária',
            },
            {
              campo: 'conteudo_html',
              trecho: 'Estágio 3 (550-600 PSIG por 24 horas): Submete a rede ao limite máximo de estresse de fadiga.',
            },
          ],
          reacao: [
            {
              quem: 'bia',
              emocao: 'animado',
              texto: 'Padrão ouro! **150 PSIG por 5 minutos** acha fuga grossa, **300-325 PSIG por 15 minutos** limpa fugas médias e **550-600 PSIG por 24 horas** homologa o sistema!',
              fonte: [
                {
                  campo: 'conteudo_html',
                  trecho: 'Estágio 1 (150 PSIG por 5 minutos): Projetado para localizar vazamentos massivos e óbvios',
                },
                {
                  campo: 'conteudo_html',
                  trecho: 'Estágio 2 (300-325 PSIG por 15 minutos): Investigação intermediária',
                },
                {
                  campo: 'conteudo_html',
                  trecho: 'Estágio 3 (550-600 PSIG por 24 horas): Submete a rede ao limite máximo de estresse de fadiga.',
                },
              ],
            },
          ],
        },
        {
          id: 'c',
          texto: 'Usar nitrogênio até 300-325 PSIG e, se o cilindro acabar no fim do dia, completar o resto com ar comprimido do compressor da obra.',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'Estágio 2 (300-325 PSIG por 15 minutos): Investigação intermediária',
          },
          reacao: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto: 'Pelo amor de Deus, jamais! Ar comprimido tem oxigênio e água: oxigênio pressurizado em contato com óleo mineral ou PVE/POE explode como bomba!',
              fonte: {
                campo: 'infobox_campo',
                trecho: 'O oxigênio sob alta pressão misturado a vestígios de óleo lubrificante sintético mineral ou PVE/POE do compressor forma uma mistura altamente inflamável e explosiva capaz de causar explosões severas.',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'fala-5',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'didatico',
      texto: 'E se a rede vazar mesmo após descontar temperatura? Nada de detergente de louça (cheio de amônia e cloreto que corroem latão)! Use gel viscoelástico próprio, **Detector Ultrassônico (40 kHz)** ou **Gás Formador (95% nitrogênio e 5% hidrogênio)**.',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'Gás Formador (Forming Gas 95/5): Utiliza uma mistura segura de 95% de nitrogênio e 5% de hidrogênio (ISO 10156).',
        },
        {
          campo: 'tabelas_html',
          trecho: 'Detector Ultrassônico (40 kHz) Vazamentos de alta pressão em soldas e curvas',
        },
      ],
    },
    {
      id: 'fala-5b',
      tipo: 'fala',
      quem: 'marta',
      emocao: 'risada',
      texto: 'Ainda bem que você avisou, Simon! Já tava vendo o Juninho descer lá na cozinha da padaria pra pegar meu detergente de limão e dar banho nos flanges!',
    },
    {
      id: 'fala-6',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'curioso',
      texto: 'Bia, e aquela história de deixar a rede pressurizada às três da tarde no sol e voltar na manhã seguinte no friozinho? Como eu sei se a queda no manômetro é vazamento ou só o frio?',
    },
    {
      id: 'fala-7',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'animado',
      texto: 'Pela Lei de Gay-Lussac, a pressão do nitrogênio varia cerca de **0,80 PSI para cada 1°F** (ou **~0,1 bar por 1°C**). Vamos fazer a conta da manhã fria pra você nunca sair cortando tubo à toa!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'a pressão do nitrogênio varia aproximadamente 0,80 PSI para cada 1°F de alteração na temperatura ambiente (ou ~0,1 bar por 1°C)',
      },
    },
    {
      id: 'fala-8',
      tipo: 'fala',
      quem: 'marta',
      emocao: 'bem-humorado',
      texto: 'Manda ver na continha, Juninho! Em vinte segundos você economiza dois dias de retrabalho no sol do telhado!',
    },
    {
      id: 'calc-1',
      tipo: 'calculadora',
      titulo: 'Conta de Manhã Fria — Compensação de Gay-Lussac a 600 PSIG',
      formula: 'P_manhã = P_inicial − (ΔT_°F × 0,80 PSI/°F)',
      enunciado: 'Você pressurizou um Mitsubishi City Multi com **600 PSIG** à tarde. Na manhã seguinte, a temperatura ambiente caiu exatamente **10** graus Fahrenheit. Pela regra de **0,80 PSI para cada 1°F**, qual leitura em **PSIG** prova que a rede está 100% estanque?',
      leituras: [
        { rotulo: 'Pressão Inicial (Mitsubishi 24h)', valor: '600 PSIG (4.15 MPa)' },
        { rotulo: 'Queda Térmica Noturna', valor: '10 graus Fahrenheit' },
        { rotulo: 'Fator de Campo Gay-Lussac', valor: '0,80 PSI / 1°F' },
      ],
      unidade: 'PSIG',
      respostaCorreta: 592,
      tolerancia: 0.5,
      opcoesRapidas: [550, 586, 592, 599.2],
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'Mitsubishi City Multi: 600 PSIG (4.15 MPa) por 24 horas',
        },
        {
          campo: 'conteudo_html',
          trecho: 'a pressão do nitrogênio varia aproximadamente 0,80 PSI para cada 1°F de alteração na temperatura ambiente (ou ~0,1 bar por 1°C)',
        },
      ],
      explicacaoSucesso: [
        {
          quem: 'simon',
          emocao: 'animado',
          texto: 'Cravado! Dez graus Fahrenheit vezes **0,80 PSI** dão oito PSI de queda térmica: `600 − 8 =` **592**! Rede estanque e café tranquilo na padaria!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'a pressão do nitrogênio varia aproximadamente 0,80 PSI para cada 1°F de alteração na temperatura ambiente',
          },
        },
      ],
      explicacaoErro: [
        {
          quem: 'bia',
          emocao: 'didatico',
          texto: 'Multiplica a queda (`10`) por **0,80 PSI** (`10 × 0,80 = 8`) e subtrai de **600 PSIG**: o manômetro estanque marca **592**!',
          fonte: [
            {
              campo: 'conteudo_html',
              trecho: 'Mitsubishi City Multi: 600 PSIG (4.15 MPa) por 24 horas',
            },
            {
              campo: 'conteudo_html',
              trecho: 'a pressão do nitrogênio varia aproximadamente 0,80 PSI para cada 1°F de alteração na temperatura ambiente',
            },
          ],
        },
      ],
    },
    {
      id: 'causo-1',
      tipo: 'causo',
      titulo: 'O Vazamento Fantasma que Fez a Equipe Serrar Três Caixas Perfeitas',
      falas: [
        {
          quem: 'simon',
          emocao: 'serio',
          texto: 'Num hotel de beira-mar, a equipe pressurizou o VRF no sol escaldante das três da tarde. Na manhã fria seguinte, o ponteiro estava abaixo da linha de partida e entraram em pânico!',
        },
        {
          quem: 'bia',
          emocao: 'alerta',
          texto: 'Sem aplicar a regra de **0,80 PSI para cada 1°F** (ou **~0,1 bar por 1°C**), juraram que havia microfuro e cortaram três caixas de distribuição pra refazer soldas que estavam impecáveis!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'a pressão do nitrogênio varia aproximadamente 0,80 PSI para cada 1°F de alteração na temperatura ambiente (ou ~0,1 bar por 1°C)',
          },
        },
        {
          quem: 'marta',
          emocao: 'risada',
          texto: 'Dois dias de retrabalho por não anotar a temperatura no caderninho! É o tipo de erro que dói no bolso mas nunca mais se esquece.',
        },
      ],
    },
    {
      id: 'mito-1',
      tipo: 'mitoVerdade',
      afirmacao: 'Nunca se deve pressurizar tubulações frigorígenas com oxigênio ou ar comprimido, pois oxigênio sob pressão em contato com óleo mineral ou PVE/POE pode causar explosões severas.',
      verdade: true,
      fonte: {
        campo: 'infobox_campo',
        trecho: 'O oxigênio sob alta pressão misturado a vestígios de óleo lubrificante sintético mineral ou PVE/POE do compressor forma uma mistura altamente inflamável e explosiva capaz de causar explosões severas.',
      },
      explicacao: [
        {
          quem: 'simon',
          emocao: 'alerta',
          texto: 'Verdade absoluta! Oxigênio pressurizado + vestígio de óleo vira detonador instantâneo. Pressurização só se faz com **nitrogênio seco**!',
          fonte: {
            campo: 'infobox_campo',
            trecho: 'O oxigênio sob alta pressão misturado a vestígios de óleo lubrificante sintético mineral ou PVE/POE do compressor forma uma mistura altamente inflamável e explosiva capaz de causar explosões severas.',
          },
        },
      ],
    },
    {
      id: 'mito-2',
      tipo: 'mitoVerdade',
      afirmacao: 'O Gás Formador (Forming Gas 95/5) mistura 95% de nitrogênio com 5% de hidrogênio (ISO 10156) para localizar microporos invisíveis com detector eletrônico.',
      verdade: true,
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Gás Formador (Forming Gas 95/5): Utiliza uma mistura segura de 95% de nitrogênio e 5% de hidrogênio (ISO 10156).',
      },
      explicacao: [
        {
          quem: 'bia',
          emocao: 'aprovando',
          texto: 'Verdade! É seguro, não inflamável e a molécula minúscula de hidrogênio vaza por furos onde bolha de sabão nunca aparece.',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'Gás Formador (Forming Gas 95/5): Utiliza uma mistura segura de 95% de nitrogênio e 5% de hidrogênio (ISO 10156).',
          },
        },
      ],
    },
    {
      id: 'filosofia-1',
      tipo: 'filosofia',
      titulo: 'Gay-Lussac no Balão e o Sono Tranquilo das 24 Horas',
      falas: [
        {
          quem: 'bia',
          emocao: 'filosofico',
          texto: 'Joseph-Louis Gay-Lussac subiu sete quilômetros num balão de hidrogênio em 1804 pra entender como gases respondem ao frio e ao calor. Duzentos anos depois, a lei dele é quem decide se a sua linha vazou ou só esfriou.',
        },
        {
          quem: 'simon',
          emocao: 'filosofico',
          texto: 'Um sistema que vaza nunca foi entregue. Tentar provar com **14,7 PSI (1 bar)** de vácuo o que vai rodar acima de **550 PSIG** é ilusão: o cilindro de nitrogênio e o relógio de **24 horas** são o travesseiro mais macio da engenharia.',
          fonte: [
            {
              campo: 'conteudo_html',
              trecho: 'Quando o sistema é evacuado a um vácuo profundo de 500 mícrons, a pressão interna da tubulação aproxima-se de zero absoluto. Enquanto isso, a pressão atmosférica externa sobre as paredes de cobre permanece estática a aproximadamente 14,7 PSI (1 bar).',
            },
            {
              campo: 'conteudo_html',
              trecho: 'Um sistema VRF operando com fluido R-410A ou R-32 trabalha com pressões de descarga superiores a 550 PSIG direcionadas de dentro para fora.',
            },
            {
              campo: 'conteudo_html',
              trecho: 'Mitsubishi City Multi: 600 PSIG (4.15 MPa) por 24 horas',
            },
          ],
        },
      ],
      principio: 'Gay-Lussac na cobertura: 550–600 PSIG por 24 horas provam estanqueidade; 500 mícrons desidratam — nunca confunda os dois.',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'Quando o sistema é evacuado a um vácuo profundo de 500 mícrons',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Estágio 3 (550-600 PSIG por 24 horas): Submete a rede ao limite máximo de estresse de fadiga.',
        },
      ],
    },
    {
      id: 'desafio-1',
      tipo: 'quiz',
      enunciado: 'Antes de pressurizar uma rede VRF com nitrogênio seco, em qual posição devem ficar as EEVs das evaporadoras e as válvulas de serviço da condensadora pré-carregada?',
      opcoes: [
        {
          id: 'a',
          texto: 'EEVs abertas (testando todas as serpentinas internas) e válvulas de serviço da condensadora fechadas (protegendo a carga de fábrica e o compressor scroll).',
          correta: true,
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Cirúrgico! EEV fechada esconde vazamento na evaporadora, e abrir a condensadora sob alta pressão externa contamina a carga e força as vedações do scroll!',
            },
          ],
        },
        {
          id: 'b',
          texto: 'EEVs fechadas para isolar o teste apenas nos tubos do corredor, com válvulas da condensadora fechadas.',
          feedback: [
            {
              quem: 'bia',
              emocao: 'serio',
              texto: 'Se as EEVs ficarem fechadas, você deixa justamente os flanges e serpentinas das evaporadoras sem teste!',
            },
          ],
        },
        {
          id: 'c',
          texto: 'EEVs abertas e válvulas de serviço da condensadora abertas para testar o sistema completo de uma só vez.',
          feedback: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Abrir a ODU pré-carregada mistura nitrogênio ao refrigerante de fábrica e danifica o compressor!',
            },
          ],
        },
      ],
    },
    {
      id: 'inspecao-1',
      tipo: 'inspecao',
      titulo: 'Inspeção de Ensaio de Pressão — Padrão Vazamento Zero',
      enunciado: 'Observe o slide de Teste de Estanqueidade da Aula 05-04 e selecione o procedimento que cumpre a engenharia Vazamento Zero:',
      imagem: '/images/academia/hvac-instalacao/modulo06/modulo06-01/Modulo-06-01-Nitrogen Leak Testing_ Zero-Leak Standard-01.jpg',
      legendaImagem: 'Módulo 05-04 — Ensaio de Estanqueidade em 3 Estágios e Compensação de Gay-Lussac',
      pontos: [
        {
          id: 'p1',
          rotulo: 'Pressurização em 3 estágios (150 PSIG, 300-325 PSIG e 550-600 PSIG por 24 horas) com nitrogênio seco e compensação de 0,80 PSI por 1°F.',
          correta: true,
          fonte: [
            {
              campo: 'conteudo_html',
              trecho: 'Estágio 1 (150 PSIG por 5 minutos): Projetado para localizar vazamentos massivos e óbvios',
            },
            {
              campo: 'conteudo_html',
              trecho: 'Estágio 2 (300-325 PSIG por 15 minutos): Investigação intermediária',
            },
            {
              campo: 'conteudo_html',
              trecho: 'Estágio 3 (550-600 PSIG por 24 horas): Submete a rede ao limite máximo de estresse de fadiga.',
            },
            {
              campo: 'conteudo_html',
              trecho: 'a pressão do nitrogênio varia aproximadamente 0,80 PSI para cada 1°F de alteração na temperatura ambiente (ou ~0,1 bar por 1°C)',
            },
          ],
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Padrão Vazamento Zero! Rede provada a **550-600 PSIG por 24 horas** antes de sequer encostar na bomba de vácuo.',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'Estágio 3 (550-600 PSIG por 24 horas): Submete a rede ao limite máximo de estresse de fadiga.',
              },
            },
          ],
        },
        {
          id: 'p2',
          rotulo: 'Trocar o teste positivo por vácuo de 14,7 PSI (1 bar) e conferir juntas com detergente de louça.',
          correta: false,
          fonte: {
            campo: 'conteudo_html',
            trecho: 'Quando o sistema é evacuado a um vácuo profundo de 500 mícrons, a pressão interna da tubulação aproxima-se de zero absoluto. Enquanto isso, a pressão atmosférica externa sobre as paredes de cobre permanece estática a aproximadamente 14,7 PSI (1 bar).',
          },
          feedback: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Só **14,7 PSI (1 bar)** de fora pra dentro esconde microfissuras que vão estourar acima de **550 PSIG**!',
              fonte: [
                {
                  campo: 'conteudo_html',
                  trecho: 'estática a aproximadamente 14,7 PSI (1 bar).',
                },
                {
                  campo: 'conteudo_html',
                  trecho: 'pressões de descarga superiores a 550 PSIG direcionadas de dentro para fora.',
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
      texto: 'Consulte a matriz de gases de teste (**Gás Formador 95/5**) e o **Detector Ultrassônico (40 kHz)** na aba **Bancada** (Tabelas).',
      alvo: { aba: 'tabelas' },
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'Gás Formador (Forming Gas 95/5): Utiliza uma mistura segura de 95% de nitrogênio e 5% de hidrogênio (ISO 10156).',
        },
        {
          campo: 'tabelas_html',
          trecho: 'Detector Ultrassônico (40 kHz) Vazamentos de alta pressão em soldas e curvas',
        },
      ],
    },
    {
      id: 'saideira',
      tipo: 'saideira',
      pontos: [
        '**Falácia do vácuo:** **500 mícrons** só aplicam **14,7 PSI (1 bar)** externo — jamais simula os mais de **550 PSIG** internos do **R-410A** e R-32.',
        '**Escada de 3 estágios:** **150 PSIG por 5 minutos**, **300-325 PSIG por 15 minutos** e **550-600 PSIG por 24 horas** (nitrogênio seco exclusivo!).',
        '**Gay-Lussac e caça-fugas:** compense **0,80 PSI para cada 1°F** (**~0,1 bar por 1°C**) e use **Ultrassom (40 kHz)** ou **Gás Formador (95/5)**.',
      ],
      proxima: 'Agora sim, com a rede estanque, vamos ao Módulo 6 (Aula 06-01) dominar a Mestria do Vácuo Profundo e o Vacuum Decay Test!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'Quando o sistema é evacuado a um vácuo profundo de 500 mícrons, a pressão interna da tubulação aproxima-se de zero absoluto. Enquanto isso, a pressão atmosférica externa sobre as paredes de cobre permanece estática a aproximadamente 14,7 PSI (1 bar).',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Um sistema VRF operando com fluido R-410A ou R-32 trabalha com pressões de descarga superiores a 550 PSIG direcionadas de dentro para fora.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'a pressão do nitrogênio varia aproximadamente 0,80 PSI para cada 1°F de alteração na temperatura ambiente (ou ~0,1 bar por 1°C)',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Estágio 1 (150 PSIG por 5 minutos): Projetado para localizar vazamentos massivos e óbvios',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Estágio 2 (300-325 PSIG por 15 minutos): Investigação intermediária',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Estágio 3 (550-600 PSIG por 24 horas): Submete a rede ao limite máximo de estresse de fadiga.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Gás Formador (Forming Gas 95/5): Utiliza uma mistura segura de 95% de nitrogênio e 5% de hidrogênio (ISO 10156).',
        },
        {
          campo: 'tabelas_html',
          trecho: 'Detector Ultrassônico (40 kHz) Vazamentos de alta pressão em soldas e curvas',
        },
      ],
    },
  ],
};
