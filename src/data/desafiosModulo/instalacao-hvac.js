// src/data/desafiosModulo/instalacao-hvac.js
// "Desafios da Rodada" (Boss Quizzes integradores — Padrão C.A.F.É. v2) para o curso instalacao-hvac.

export const DESAFIOS_MODULO = [
  // ── MÓDULO 1 ──────────────────────────────────────────────────────────────
  {
    cursoId: 'instalacao-hvac',
    moduloId: 'mod-01',
    titulo: 'Desafio da Rodada · Módulo 1: Fundamentos, Psicrometria e Engenharia de Campo',
    aulasCobertas: ['apresentacao', '01-01', '01-02', '01-03', '01-04'],
    contextoInicial:
      'Café coado e prancheta na mão! Cinco casos reais de campo testando superaquecimento/subresfriamento, psicrometria (SHR), acústica logarítmica, segurança NR-10/NR-35 e ventilação de condensadora.',
    falaSucesso:
      'Fundação de rocha! Você domina SH/SC, Ponto de Orvalho, soma logarítmica de decibéis e bloqueio LOTO/NR-35 sem cair em palpite de obra.',
    falaReforco:
      'Vale revisar os guardanapos do Módulo 1: relembre o papel de SH e SC, por que superdimensionar sabota a desumidificação, a regra dos +3 dB e o protocolo LOTO.',
    questoes: [
      {
        id: 'm1-q1',
        enunciado:
          'Comissionando um split em regime estável (Aula 01-01), você mede a linha de sucção e a linha de líquido com termopares de pinça e manifold digital. O que o Superaquecimento (SH) e o Subresfriamento (SC) asseguram fisicamente no ciclo?',
        opcoes: [
          {
            id: 'a',
            texto:
              'O SH assegura líquido puro na entrada da válvula de expansão (evitando flash gas), enquanto o SC assegura vapor seco na entrada do compressor (evitando golpe de líquido).',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'bem-humorado',
                texto:
                  'Trocou os lados do ciclo! Quem garante vapor seco na sucção do compressor é o **Superaquecimento (SH)**; quem garante 100% líquido antes da expansão é o **Subresfriamento (SC)**.',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'O SH assegura vapor seco entrando no compressor (prevenindo golpe de líquido), enquanto o SC assegura coluna 100% líquida antes da expansão (evitando flash gas).',
            correta: true,
            feedback: [
              {
                quem: 'simon',
                emocao: 'animado',
                texto:
                  'Cirúrgico! **SH** guarda o compressor contra retorno de líquido e **SC** garante líquido sólido entrando no dispositivo de expansão sem flash gas.',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'Ambos devem ficar próximos de 0°C para maximizar a densidade do refrigerante na sucção e garantir a maior vazão mássica possível no condensador.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'alerta',
                texto:
                  'SH = 0°C significa líquido entrando direto no compressor (*liquid slugging*) e SC = 0°C significa vapor (flash gas) roubando capacidade na válvula!',
              },
            ],
          },
        ],
      },
      {
        id: 'm1-q2',
        enunciado:
          'Numa sala comercial úmida no litoral (Aula 01-02), o cliente reclama de cheiro de mofo e ambiente "pegajoso", embora o termostato marque 22°C. A máquina foi superdimensionada e cicla rápido com ventilador no máximo. O que aconteceu na Carta Psicrométrica?',
        opcoes: [
          {
            id: 'a',
            texto:
              'A máquina removeu calor latente demais e derrubou a umidade relativa abaixo de 20%, causando sensação de ar pesado pela baixa pressão de vapor.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'ironico',
                texto:
                  'Quem dera fosse falta de umidade no litoral! O problema é justamente o oposto: a máquina desligou rápido antes de condensar água suficiente na serpentina.',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'O excesso de capacidade congelou o dreno e fez a água da bandeja reevaporar no insuflamento, mantendo a temperatura de bulbo úmido em 22°C.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'didatico',
                texto:
                  'Com ventilador no talo e ciclos curtos a serpentina nem congela — ela fica quente demais (acima do Ponto de Orvalho) e só derruba temperatura sensível.',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'O fluxo de ar alto e os ciclos curtos mantiveram a serpentina próxima ou acima do Ponto de Orvalho, derrubando a remoção de calor latente e elevando o SHR.',
            correta: true,
            feedback: [
              {
                quem: 'bia',
                emocao: 'animado',
                texto:
                  'Leitura de carta psicrométrica na veia! Sem tempo de contato abaixo do **Ponto de Orvalho**, sobe o **SHR** — a sala esfria no termômetro, mas continua úmida!',
              },
            ],
          },
        ],
      },
      {
        id: 'm1-q3',
        enunciado:
          'Você vai instalar duas condensadoras idênticas de 50 dB(A) lado a lado perto da janela de um quarto (Aula 01-03). Como se comportam a soma sonora, a atenuação por distância em campo livre e a transmissão pela laje?',
        opcoes: [
          {
            id: 'a',
            texto:
              'A escala dB é logarítmica: duas fontes de 50 dB somam ~53 dB (+3 dB), dobrar a distância reduz ~6 dB e calços elastoméricos bloqueiam a vibração estrutural.',
            correta: true,
            feedback: [
              {
                quem: 'simon',
                emocao: 'animado',
                texto:
                  'Acertou o ouvido e a conta! Duas de 50 dB dão **53 dB**, dobrar a distância tira **6 dB** e os calços impedem a laje de virar tambor.',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'Duas fontes de 50 dB somam linearmente para 100 dB, dobrar a distância reduz exatamente metade (50 dB) e chumbamento rígido na viga elimina a ressonância.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'bem-humorado',
                texto:
                  '100 dB é britadeira na janela! Decibéis somam em logaritmo (**+3 dB** ao dobrar fontes iguais), e metal direto na viga cria ponte acústica pro prédio inteiro!',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'Duas fontes idênticas somam +6 dB (56 dB), dobrar a distância reduz apenas 3 dB e molas metálicas sem borracha eliminam 100% do ruído aéreo do ventilador.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'didatico',
                texto:
                  'Inverteu o +3 com o -6! Duas fontes idênticas somam **+3 dB**, e dobrar a distância em campo livre atenua **6 dB**.',
              },
            ],
          },
        ],
      },
      {
        id: 'm1-q4',
        enunciado:
          'Antes de iniciar uma instalação externa em fachada (acima de 2 m) com intervenção no quadro elétrico trifásico (Aula 01-04), qual combinação cumpre rigorosamente NR-10, LOTO e NR-35?',
        opcoes: [
          {
            id: 'a',
            texto:
              'Desligar a unidade pelo controle remoto, avisar o zelador para não mexer no quadro e ancorar o cinto no suporte metálico recém-chumbado da condensadora.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'alerta',
                texto:
                  'Controle remoto deixa a placa energizada em standby e ancorar no próprio suporte da máquina é armadilha mortal! Exija LOTO e ponto certificado independente.',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'Aplicar bloqueio e etiqueta individual (LOTO) no disjuntor, testar ausência de tensão com instrumento e ancorar talabarte duplo com absorvedor em linha de vida independente.',
            correta: true,
            feedback: [
              {
                quem: 'bia',
                emocao: 'animado',
                texto:
                  'Protocolo que leva todo mundo inteiro pra casa! Cadeado individual (**LOTO**), teste real de tensão e ancoragem certificada **NR-35**.',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'Abaixar o disjuntor com fita crepe de aviso no painel, usar luva de vaqueta comum para medir 380V e trabalhar com cinto abdominal preso na grade da janela.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'alerta',
                texto:
                  'Fita crepe não impede ninguém de religar, vaqueta não isola tensão elétrica e cinto abdominal é proibido na **NR-35** (use paraquedista com absorvedor)!',
              },
            ],
          },
        ],
      },
      {
        id: 'm1-q5',
        enunciado:
          'Um arquiteto insiste em enclausurar a condensadora num nicho de marcenaria fechado sem duto de descarga para "não aparecer na varanda". Qual é a cadeia física exata do colapso?',
        opcoes: [
          {
            id: 'a',
            texto:
              'A falta de ar resfria demais o condensador, derrubando a pressão de alta até o pressostato de baixa desarmar o sistema por falta de diferencial na expansão.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'ironico',
                texto:
                  'Enclausurar o condensador não esfria nada — pelo contrário! O ar quente que sai volta pra entrada e transforma o nicho numa sauna de alta pressão.',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'O sistema opera normalmente se a linha de cobre tiver menos de 5 metros, consumindo apenas cerca de 5% a mais de energia pelo ruído aerodinâmico.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'serio',
                texto:
                  'Comprimento curto não compensa condensador sufocado! Em poucos minutos o ar recirculado estoura a pressão de condensação e desarma o compressor.',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'Há curto-circuito de ar quente na serpentina, elevando a pressão de condensação e a corrente do compressor, derrubando o subresfriamento útil até o desarme térmico.',
            correta: true,
            feedback: [
              {
                quem: 'simon',
                emocao: 'animado',
                texto:
                  'Argumento irrefutável na mesa do arquiteto! Sem rejeição livre de calor, sobe pressão e corrente, despenca o rendimento e o compressor desarma.',
              },
            ],
          },
        ],
      },
    ],
  },

  // ── MÓDULO 2 ──────────────────────────────────────────────────────────────
  {
    cursoId: 'instalacao-hvac',
    moduloId: 'mod-02',
    titulo: 'Desafio da Rodada · Módulo 2: Tubulações de Cobre, Brasagem e Fluidos A2L',
    aulasCobertas: ['02-01', '02-02', '02-03'],
    contextoInicial:
      'Hora de testar metalurgia e segurança química! Cinco casos reais sobre flanges SAE 45° no torquímetro, brasagem com nitrogênio passante, proteção de EEVs e fluidos A2L/A3.',
    falaSucesso:
      'Metalurgia cirúrgica! Suas linhas ficam espelhadas por dentro sem óxido cúprico, com flanges no torque exato e domínio total de R-32 e R-290.',
    falaReforco:
      'Revise os guardanapos do Módulo 2: escariamento + torquímetro em flanges, vazão laminar de nitrogênio (2–3 SCFH) e classificação ASHRAE 34 para A2L e A3.',
    questoes: [
      {
        id: 'm2-q1',
        enunciado:
          'Ao executar conexões flangeadas SAE 45° em tubulação de cobre ASTM B280 para R-410A ou R-32 (Aula 02-01), qual rotina garante vedação metal-metal sem trinca nem vazamento futuro?',
        opcoes: [
          {
            id: 'a',
            texto:
              'Aplicar duas voltas de fita veda-rosca PTFE na rosca macho de latão, formar o flange com ferramenta cônica comum e apertar no limite máximo do braço.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'alerta',
                texto:
                  'No flange SAE 45° quem veda é o cone metal-metal, nunca a rosca! Fita PTFE falseia o torque e aperto no "braçômetro" esmaga a parede de cobre até rachar.',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'Cortar no esquadro sem esmagar, escariar com a boca virada para baixo, moldar em flangeador excêntrico com embreagem e apertar no torquímetro de estalo em N·m.',
            correta: true,
            feedback: [
              {
                quem: 'simon',
                emocao: 'animado',
                texto:
                  'Acabamento de relojoaria! Zero limalha dentro do tubo, cone espelhado no excêntrico e estalo exato do **torquímetro**.',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'Escariar levemente com a ponta para cima para ver melhor a rebarba, aplicar pasta selante rígida no cone de cobre e conferir o aperto apenas com chave ajustável.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'ironico',
                texto:
                  'Escariar com a boca pra cima é entregar limalha de cobre de presente pra agulha da EEV! Sempre boca virada pro chão e aperto calibrado no torquímetro.',
              },
            ],
          },
        ],
      },
      {
        id: 'm2-q2',
        enunciado:
          'Durante a brasagem oxiacetilênica em uma linha VRF (Aula 02-02), o ajudante acha que não precisa purgar nitrogênio porque "a chama só esquenta por fora da luva". Qual o efeito real dentro do tubo?',
        opcoes: [
          {
            id: 'a',
            texto:
              'O calor conduzido pela parede de cobre acima de 700°C reage com o oxigênio interno formando carepa de óxido cúprico (CuO), que se solta no óleo POE e entope filtros e EEVs.',
            correta: true,
            feedback: [
              {
                quem: 'bia',
                emocao: 'animado',
                texto:
                  'Na mosca! O cobre é excelente condutor térmico: sem nitrogênio por dentro, a parede interna oxida na hora e gera a famosa "neve negra" que entope EEVs!',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'A oxidação ocorre apenas se a vareta foscoper encostar diretamente na parte interna do tubo; com chama neutra externa o interior permanece limpo.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'serio',
                texto:
                  'Mesmo com chama neutra perfeita por fora, o cobre conduz calor até o oxigênio interno e cria escamas pretas de CuO! Só o nitrogênio seco impede isso.',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'A película escura interna se dissolve completamente no óleo sintético POE nas primeiras 24 horas e fica retida sem dano no acumulador de sucção.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'alerta',
                texto:
                  'O óleo POE tem efeito detergente: ele ARRANCA a carepa abrasiva e carrega direto para as telas (strainers), agulhas das EEVs e mancais do compressor!',
              },
            ],
          },
        ],
      },
      {
        id: 'm2-q3',
        enunciado:
          'Como deve ser regulado o nitrogênio seco durante a brasagem das juntas de cobre (Aula 02-02) para expulsar o oxigênio sem abrir poros na poça de solda?',
        opcoes: [
          {
            id: 'a',
            texto:
              'Manter pressão estática travada entre 30 e 50 PSIG na linha fechada para garantir que nenhum ar ambiente entre pela folga da luva.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'alerta',
                texto:
                  'Linha travada sob pressão durante brasagem cria furo/bolha na prata derretida — e com pressão maior chega a estourar o cobre amolecido!',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'Purgar com jato alto de 20 SCFH durante toda a soldagem para resfriar o interior do tubo e impedir superaquecimento do cobre.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'bem-humorado',
                texto:
                  '20 SCFH é tufão dentro do tubo: sopra a liga líquida pra fora e impede o cobre de atingir temperatura de brasagem! Use purga inicial e depois **2 a 3 SCFH**.',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'Fluxo laminar contínuo e suave de 2 a 3 SCFH (1 a 3 PSIG) com extremidade oposta aberta para escoamento livre, sem pressurizar a poça de fusão.',
            correta: true,
            feedback: [
              {
                quem: 'simon',
                emocao: 'animado',
                texto:
                  'Vazão de cirurgião! **2 a 3 SCFH** com saída livre mantém atmosfera inerte lá dentro e deixa a liga correr por capilaridade sem abrir poro.',
              },
            ],
          },
        ],
      },
      {
        id: 'm2-q4',
        enunciado:
          'Um cliente pergunta se dá para usar a recolhedora antiga de motor com escovas num sistema com R-32 ou R-290 (Aula 02-03). Como a ASHRAE 34 classifica esses fluidos e o que isso exige?',
        opcoes: [
          {
            id: 'a',
            texto:
              'R-32 é A2L (levemente inflamável) e R-290 é A3 (alta inflamabilidade); ambos exigem bomba de vácuo, recolhedora e detector certificados antifaísca (brushless / seguros).',
            correta: true,
            feedback: [
              {
                quem: 'bia',
                emocao: 'animado',
                texto:
                  'Segurança atualizada! **R-32 (A2L)** e **R-290 (A3)** não aceitam faísca de escova ou relé comum — use ferramental certificado e respeite área mínima do ambiente.',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'Apenas o R-290 exige equipamento antifaísca por ser A3; o R-32 é classificado como A1 e pode usar as mesmas bombas de vácuo e recolhedoras do R-410A.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'alerta',
                texto:
                  'Pegadinha perigosa! O **R-32** é **A2L** (não A1!) — é levemente inflamável e também exige equipamentos certificados para A2L sem fonte de centelha!',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'Como o R-32 já compõe 50% da mistura do R-410A, pode-se completar pequenos vazamentos de R-410A com R-32 usando a mesma recolhedora padrão.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'serio',
                texto:
                  'Jamais misture R-32 em máquina de R-410A! Altera pressão de descarga, invalida a classificação A1 do equipamento e viola norma de segurança.',
              },
            ],
          },
        ],
      },
      {
        id: 'm2-q5',
        enunciado:
          'Você precisa substituir e brasar uma Válvula de Expansão Eletrônica (EEV) numa condensadora (Aula 02-02). Além da purga de nitrogênio, qual proteção térmica salva a válvula nova?',
        opcoes: [
          {
            id: 'a',
            texto:
              'Manter a bobina encaixada para servir de dissipador metálico e resfriar a junta mergulhando o corpo em água fria logo após a fusão.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'alerta',
                texto:
                  'A bobina derrete no primeiro minuto de maçarico, e choque térmico imediato na junta recém-fundida abre microtrincas na brasagem!',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'Retirar a bobina eletrônica, envolver o corpo da válvula em pasta térmica ou pano úmido e apontar a chama para longe do corpo, deixando esfriar naturalmente antes de limpar.',
            correta: true,
            feedback: [
              {
                quem: 'simon',
                emocao: 'animado',
                texto:
                  'Mão firme de veterano! Bobina fora, corpo abaixo do limite térmico e chama apontando pra fora salvam os anéis internos e a agulha calibrada.',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'Usar maçarico de bico grande com chama oxidante para aquecer rápido o centro do corpo da válvula e derreter a liga em menos de cinco segundos.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'ironico',
                texto:
                  'Em cinco segundos você também derrete as vedações internas de Teflon da EEV! Aqueça a ponta da conexão, mantendo o corpo sempre protegido e frio.',
              },
            ],
          },
        ],
      },
    ],
  },

  // ── MÓDULO 3 ──────────────────────────────────────────────────────────────
  {
    cursoId: 'instalacao-hvac',
    moduloId: 'mod-03',
    titulo: 'Desafio da Rodada · Módulo 3: Drenagem de Condensado, Isolamento e Furação Estrutural',
    aulasCobertas: ['03-01', '03-02', '03-03'],
    contextoInicial:
      'Água pingando no gesso e furo errado em viga destroem reputação mais rápido que compressor queimado! Cinco casos práticos de drenagem, difusão de vapor e travessia estrutural.',
    falaSucesso:
      'Zero retorno de gesso manchado! Seus drenos respiram sem Air Lock, seu isolamento barra o Vapor Drive e nenhuma estrutura corre risco na sua broca.',
    falaReforco:
      'Revise o Módulo 3: bloqueio por duplo sifão (Air Lock), altura de sifão em pressão negativa, célula fechada + colagem nas juntas e regras para vigas e sleeves.',
    questoes: [
      {
        id: 'm3-q1',
        enunciado:
          'Numa rede de dreno por gravidade recém-montada (Aula 03-01), o cano está limpo e com caimento de 2%, mas a bandeja transborda. Ao abrir o forro, você encontra um sifão na saída da máquina e outro sifão lá embaixo antes da prumada. Qual o fenômeno físico?',
        opcoes: [
          {
            id: 'a',
            texto:
              'Aceleração excessiva da coluna d’água por efeito Venturi, que rompe o selo hídrico superior e suga o esgoto de volta para a bandeja.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'didatico',
                texto:
                  'A coluna d’água da bandeja tem poucos centímetros — ela nem consegue acelerar. O que trava tudo é o bolsão de ar preso entre os dois sifões!',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'Bloqueio pneumático (Air Lock): o bolsão de ar aprisionado entre os dois sifões em série cria contrapressão que a baixa altura d’água da bandeja não vence.',
            correta: true,
            feedback: [
              {
                quem: 'simon',
                emocao: 'animado',
                texto:
                  'Na mosca! **Double trapping** cria **Air Lock** até em cano novinho — elimine o segundo sifão ou instale respiro atmosférico após o primeiro!',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'Caimento exagerado acima de 1%, que faz a água deslizar rápido demais e deixar ar acumulado na saída da bandeja.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'bem-humorado',
                texto:
                  'Caimento de 2% é excelente para condensado limpo! O vilão ali foi empilhar dois sifões em série sem respiro entre eles.',
              },
            ],
          },
        ],
      },
      {
        id: 'm3-q2',
        enunciado:
          'Um fan-coil dutado trabalha com a bandeja na sucção do ventilador (pressão estática negativa, Aula 03-01). O instalador ligou o tubo de dreno reto, sem sifão. Qual sintoma clássico aparece em campo?',
        opcoes: [
          {
            id: 'a',
            texto:
              'A depressão interna aspira ar externo pelo tubo de dreno, segurando a água na bandeja enquanto o motor gira e derramando tudo de uma vez ao desligar.',
            correta: true,
            feedback: [
              {
                quem: 'bia',
                emocao: 'animado',
                texto:
                  'Sintoma de livro! Em pressão negativa, o sifão dimensionado acima da depressão em mmca (com folga) é obrigatório pra água vencer a sucção do ventilador.',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'A sucção do ventilador puxa a água para fora do tubo com o dobro da velocidade normal, dispensando o caimento de 1% no trecho horizontal.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'ironico',
                texto:
                  'A sucção puxa pra DENTRO da máquina, não pra fora! Sem sifão hidráulico, o ventilador transforma o cano de dreno em canudinho de ar.',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'Só há risco de retorno de odor da rede predial; o escoamento da bandeja funciona normalmente enquanto o ventilador está ligado.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'alerta',
                texto:
                  'Mesmo longe de esgoto, a depressão interna impede a água de sair durante a operação até a bandeja transbordar no forro!',
              },
            ],
          },
        ],
      },
      {
        id: 'm3-q3',
        enunciado:
          'Seis meses após a entrega, o forro mancha de água ao longo das linhas de cobre (Aula 03-02). O instalador usou espuma barata de célula aberta e deixou frestas nas emendas, além de juntar líquido e sucção no mesmo tubo esponjoso. Qual o mecanismo físico?',
        opcoes: [
          {
            id: 'a',
            texto:
              'A pressão interna do R-410A faz o refrigerante microtranspirar pelas paredes do cobre e condensar na face externa da espuma.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'bem-humorado',
                texto:
                  'Cobre não transpira refrigerante! A água vem da umidade do próprio ar do entreforro atravessando o isolamento ruim até encostar no tubo gelado.',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'O problema é só estético: bastaria enrolar fita PVC branca apertada por cima da mesma espuma para estancar a condensação.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'alerta',
                texto:
                  'Esmagar espuma com fita PVC diminui a espessura isolante e piora o suor! E juntar líquido com sucção ainda transfere calor entre as linhas.',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'O Vapor Drive empurra umidade do ar quente até o cobre frio; é obrigatório isolar as linhas separadas em borracha elastomérica de célula fechada (alto fator μ) com juntas coladas.',
            correta: true,
            feedback: [
              {
                quem: 'simon',
                emocao: 'animado',
                texto:
                  'Física aplicada! Linhas separadas, **célula fechada** (alto fator μ) e emendas coladas com adesivo de policloropreno mantêm a superfície acima do Ponto de Orvalho.',
              },
            ],
          },
        ],
      },
      {
        id: 'm3-q4',
        enunciado:
          'Para passar as linhas por uma estrutura de concreto armado (Aula 03-03), o encarregado da obra sugere furar perto do encontro da viga com o pilar "porque fica escondido atrás da cortina". Qual é a conduta estrutural correta?',
        opcoes: [
          {
            id: 'a',
            texto:
              'Aceitar o furo junto ao apoio da viga desde que a serra-copo tenha menos de 75 mm e o vergalhão atingido seja recoberto com tinta anticorrosiva.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'alerta',
                texto:
                  'Perigo estrutural gravíssimo! O terço junto ao apoio concentra o maior esforço cortante da viga, e jamais se corta vergalhão sem projeto do calculista!',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'Nunca furar pilares nem lajes protendidas; qualquer furo em viga exige liberação do calculista (fora dos terços de apoio e da armadura de tração), scanner e perfuratriz diamantada inclinada 2°–5° para fora.',
            correta: true,
            feedback: [
              {
                quem: 'bia',
                emocao: 'animado',
                texto:
                  'Responsabilidade civil e técnica! Scanner antes da broca diamantada, zero furo em pilar/protensão, autorização do calculista em viga e caimento pra fora contra chuva.',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'Furar no centro do pilar com martelete rotativo e inclinar o furo 5° para dentro da sala para facilitar a curva do dreno de condensado.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'alerta',
                texto:
                  'Pilar nunca se fura! E furo inclinado para dentro traz água da chuva da fachada direto pra dentro da parede do cliente!',
              },
            ],
          },
        ],
      },
      {
        id: 'm3-q5',
        enunciado:
          'Ao atravessar uma parede corta-fogo ou fachada externa com a linha frigorígena (Aula 03-03), qual acabamento de travessia (Sleeve) evita infiltração, corrosão e propagação de fumaça?',
        opcoes: [
          {
            id: 'a',
            texto:
              'Passar camisa protetora (sleeve), manter o elastômero contínuo sem esmagamento, aplicar selo intumescente (firestop) em parede corta-fogo e vedar a fachada com selante PU/silicone.',
            correta: true,
            feedback: [
              {
                quem: 'simon',
                emocao: 'animado',
                texto:
                  'Acabamento padrão hospitalar! O **sleeve** protege o isolamento do atrito da alvenaria, o **firestop** preserva a compartimentação e o selante barra chuva e pragas.',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'Retirar o elastômero só no trecho dentro do bloco para o furo ficar menor e preencher o espaço entre o cobre e o tijolo com argamassa de cimento.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'alerta',
                texto:
                  'Cobre nu no cimento gera condensação dentro da alvenaria e corrosão química severa — o isolamento tem que atravessar contínuo dentro do sleeve!',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'Preencher o vão apenas com espuma expansiva comum de poliuretano sem sleeve, pois ela já atua como barreira corta-fogo certificada.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'serio',
                texto:
                  'Espuma PU comum não é corta-fogo (muitas propagam chama e fumaça tóxica!) e esmaga o elastômero se expandida direto sobre o tubo.',
              },
            ],
          },
        ],
      },
    ],
  },

  // ── MÓDULO 4 ──────────────────────────────────────────────────────────────
  {
    cursoId: 'instalacao-hvac',
    moduloId: 'mod-04',
    titulo: 'Desafio da Rodada · Módulo 4: Engenharia Elétrica, NBR 5410, Aterramento e Inversores',
    aulasCobertas: ['04-01', '04-02', '04-03'],
    contextoInicial:
      'Metade das placas inverter condenadas morre antes de completar um ano por elétrica mal feita! Cinco casos de NBR 5410, aterramento/DPS/IDR, EMI de PWM e Megômetro.',
    falaSucesso:
      'Elétrica padrão norma! Você dimensiona cabo e disjuntor por MCA/MOCP, blinda contra surtos e EMI, e nunca queima uma placa no megômetro.',
    falaReforco:
      'Revise o Módulo 4: critérios simultâneos da NBR 5410, proibição do jumper Neutro-Terra, coordenação DPS + IDR e protocolo do Megômetro fora das placas.',
    questoes: [
      {
        id: 'm4-q1',
        enunciado:
          'Ao dimensionar o circuito dedicado de uma condensadora segundo a ABNT NBR 5410 (Aula 04-01), quais critérios devem ser atendidos simultaneamente para definir bitola do cabo e disjuntor?',
        opcoes: [
          {
            id: 'a',
            texto:
              'Escolher a bitola apenas pela corrente nominal de catálogo sem fatores de correção e instalar disjuntor Curva B superdimensionado para evitar qualquer desarme.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'alerta',
                texto:
                  'Ignorar temperatura/agrupamento aquece o cabo e disjuntor maior que o cabo deixa o fio derreter antes de desarmar! E motores/inversores pedem **Curva C**.',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'Capacidade de condução corrigida por temperatura e agrupamento (MCA = 125% do maior motor + demais cargas), queda de tensão dentro do limite e disjuntor Curva C (conforme MOCP) dedicado.',
            correta: true,
            feedback: [
              {
                quem: 'simon',
                emocao: 'animado',
                texto:
                  'NBR 5410 na ponta do lápis! Corrente corrigida + **MCA**, queda de tensão controlada e disjuntor **Curva C** casado com o **MOCP** do fabricante.',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'Compartilhar o circuito de tomadas de uso geral quando a condensadora for Inverter, pois o soft-start eletrônico elimina a exigência de circuito exclusivo.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'serio',
                texto:
                  'Mesmo Inverter precisa de circuito exclusivo dedicado com terminais ilhós adequados — dividir circuito gera queda de tensão e erro de subtensão na placa!',
              },
            ],
          },
        ],
      },
      {
        id: 'm4-q2',
        enunciado:
          'Na casa do cliente não existe fio terra no ponto da condensadora, e o eletricista local sugere fazer um "jumper" do borne Neutro (N) para o borne Terra (PE) dentro da máquina (Aula 04-02). Qual o perigo real?',
        opcoes: [
          {
            id: 'a',
            texto:
              'A solução atende ao esquema TN-C da NBR 5410 para circuitos terminais, apresentando apenas leve ruído de áudio na evaporadora.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'alerta',
                texto:
                  'Esquema TN-C é estritamente PROIBIDO em circuitos terminais e cabos finos! Jamais una Neutro e Terra na máquina!',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'Não traz risco de choque se o quadro tiver disjuntor termomagnético, apenas faz o relógio de energia marcar um pouco mais de consumo.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'ironico',
                texto:
                  'Disjuntor termomagnético não protege pessoa contra choque! Se o neutro abrir na rua, a carcaça vira uma fase viva esperando alguém encostar.',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'É proibido pela NBR 5410: se o neutro se romper na rede, a carcaça metálica fica energizada na tensão de fase (choque letal), além de injetar ruído harmônico na placa inverter.',
            correta: true,
            feedback: [
              {
                quem: 'simon',
                emocao: 'animado',
                texto:
                  'Defesa inegociável da vida! Jumper N-PE na máquina é armadilha mortal em rompimento de neutro e destrói a referência limpa do filtro EMI da inverter.',
              },
            ],
          },
        ],
      },
      {
        id: 'm4-q3',
        enunciado:
          'Para proteger simultaneamente a placa inverter contra surtos de manobra/descargas atmosféricas e as pessoas contra fuga de corrente na carcaça (Aula 04-02), qual dupla deve estar no quadro elétrico?',
        opcoes: [
          {
            id: 'a',
            texto:
              'DPS coordenado com o barramento de equipotencialização (BEP) para desviar sobretensões transitórias, e IDR (≤ 30 mA) compatível com cargas retificadas inverter.',
            correta: true,
            feedback: [
              {
                quem: 'bia',
                emocao: 'animado',
                texto:
                  'Escudo duplo perfeito! **DPS + BEP** segura os picos da rede e o **IDR ≤ 30 mA** (adequado a inverter) protege a vida humana contra fuga à terra.',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'Disjuntor termomagnético Curva D acompanhado de relé falta de fase simples, dispensando o IDR porque o equipamento já possui carcaça pintada.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'alerta',
                texto:
                  'Tinta não é isolação certificada e disjuntor não enxerga fuga de 30 mA! Só o **IDR** protege pessoas e só o **DPS** desvia surtos transitórios.',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'Estabilizador de computador na tomada da evaporadora e desconexão do fio terra durante tempestades para impedir que surtos cheguem à placa.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'ironico',
                texto:
                  'Desligar o terra deixa o DPS sem caminho de escoamento e a carcaça desprotegida! Aterramento equipotencial + DPS é o que salva a placa.',
              },
            ],
          },
        ],
      },
      {
        id: 'm4-q4',
        enunciado:
          'Numa placa Inverter com PFC ativo e módulo IPM (Aula 04-03), por que passar o cabo de comunicação serial junto aos cabos de potência do compressor derruba a comunicação com erros intermitentes?',
        opcoes: [
          {
            id: 'a',
            texto:
              'Porque a tensão da rede 220V AC vai direto do disjuntor para o compressor em 60 Hz, aquecendo o plástico do cabo de dados vizinho.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'didatico',
                texto:
                  'Na inverter a energia não vai direto em 60 Hz! Ela passa por retificador + PFC para o Barramento DC e é chaveada em alta frequência (PWM) pelo IPM.',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'Porque o chaveamento em alta frequência (PWM) do módulo IPM sobre o Barramento DC (~310–380 VDC) irradia ruído eletromagnético (EMI) que corrompe os pacotes seriais sem separação/blindagem.',
            correta: true,
            feedback: [
              {
                quem: 'simon',
                emocao: 'animado',
                texto:
                  'Física de eletrônica de potência! O PWM rápido do **IPM** sobre o **Barramento DC** vira transmissor de **EMI** se o cabo de dados correr colado na força.',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'Porque o cabo de comunicação drena corrente do circuito PFC e derruba a tensão do Barramento DC abaixo de 150 VDC.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'bem-humorado',
                texto:
                  'Quem sofre é o sinal fraco de dados recebendo indução do PWM de potência, não o contrário! Separe os eletrodutos e use cabo blindado.',
              },
            ],
          },
        ],
      },
      {
        id: 'm4-q5',
        enunciado:
          'Você suspeita de fuga à massa no compressor de uma máquina Inverter e pega o Megômetro na escala de 500 VDC (Aula 04-03). Qual erro destrói instantaneamente a placa eletrônica nesse teste?',
        opcoes: [
          {
            id: 'a',
            texto:
              'Medir entre os bornes U, V e W do compressor desconectado e a tubulação de cobre aterrada da carcaça.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'aprovando',
                texto:
                  'Opa, isso aí é o JEITO CERTO! A pergunta pediu o erro que destrói a placa — desconectar totalmente da placa antes de aplicar 500 VDC é obrigatório.',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'Aguardar a descarga dos capacitores do Barramento DC antes de desconectar o chicote do compressor.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'didatico',
                texto:
                  'Aguardar a descarga dos capacitores é regra de ouro de segurança! O erro que queima a placa é aplicar o megômetro sem isolar as PCBs.',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'Aplicar os 500 VDC do megômetro sem desconectar previamente os cabos das placas eletrônicas (PCBs e módulo IPM), perfurando os semicondutores na hora.',
            correta: true,
            feedback: [
              {
                quem: 'bia',
                emocao: 'animado',
                texto:
                  'Salvou uma placa cara! Megômetro **500 VDC** só entra em enrolamentos de compressor ou cabos totalmente desconectados das PCBs e do **IPM**!',
              },
            ],
          },
        ],
      },
    ],
  },

  // ── MÓDULO 5 ──────────────────────────────────────────────────────────────
  {
    cursoId: 'instalacao-hvac',
    moduloId: 'mod-05',
    titulo: 'Desafio da Rodada · Módulo 5: Split, VRF, Câmaras Frias e Estanqueidade Zero Leak',
    aulasCobertas: ['05-01', '05-02', '05-03', '05-04'],
    contextoInicial:
      'Do Split costas com costas até VRF com Refnets, câmara de congelados e estanqueidade de 24h! Cinco casos onde a física separa instalação profissional de retorno de obra.',
    falaSucesso:
      'Execução Zero Leak! Você respeita comprimento mínimo, nivelamento de Refnets, barreira de vapor de câmara fria e compensação de Gay-Lussac no nitrogênio.',
    falaReforco:
      'Revise o Módulo 5: função dos 3 m mínimos no Split, tolerância de ±15° e trecho reto de 500 mm nos Refnets, Frost Heave e conta térmica de 0,80 PSI/°F.',
    questoes: [
      {
        id: 'm5-q1',
        enunciado:
          'Numa instalação Split Inverter costas com costas (60 cm entre evaporadora e condensadora, Aula 05-01), por que os fabricantes exigem manter o mínimo de 3 metros de tubulação de cobre (acomodados na horizontal)?',
        opcoes: [
          {
            id: 'a',
            texto:
              'Para criar múltiplos sifões verticais atrás da condensadora e forçar o óleo a acumular fora do compressor.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'alerta',
                texto:
                  'Enrolar voltas verticais cria armadilha de óleo! A sobra dos 3 metros deve ficar em laço horizontal suave (nunca vertical).',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'Para atuar como amortecedor acústico das pulsações do compressor rotativo e garantir volume interno de equalização e estabilidade da expansão sem ruído na sala.',
            correta: true,
            feedback: [
              {
                quem: 'simon',
                emocao: 'animado',
                texto:
                  'Engenharia pura! Os **3 metros mínimos** absorvem pulsações de descarga/sucção, preservam a carga de fábrica equilibrada e livram o quarto de vibração.',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'Porque a carga de fábrica vem calculada para evaporar dentro dos 3 metros de cobre antes de entrar na serpentina interna.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'didatico',
                texto:
                  'O tubo serve para conduzir e amortecer pulsações/volume interno — quem evapora é a serpentina da unidade interna.',
              },
            ],
          },
        ],
      },
      {
        id: 'm5-q2',
        enunciado:
          'Na montagem de derivadores Y (Refnets) numa rede VRF comercial (Aula 05-02), quais duas regras geométricas impedem separação gravitacional de fases e má divisão de óleo entre ramais?',
        opcoes: [
          {
            id: 'a',
            texto:
              'Instalar no plano horizontal dentro de ±15° (ou rigorosamente na vertical) e garantir no mínimo 500 mm de tubo reto antes da entrada da bifurcação.',
            correta: true,
            feedback: [
              {
                quem: 'bia',
                emocao: 'animado',
                texto:
                  'Geometria de livro! Nivelamento em **±15°** (ou vertical pura) + **500 mm** de trecho reto garantem fluxo homogêneo nos dois braços do Refnet.',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'Instalar inclinado a 45° para ajudar o óleo a escorrer pro ramal de baixo e soldar uma curva de 90° logo na entrada para misturar o fluido por turbulência.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'alerta',
                texto:
                  'Receita pro desastre! Inclinação de 45° inunda um lado e seca o outro, e curva colada na entrada joga o líquido todo por força centrífuga pra um único braço!',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'Substituir os Refnets originais por conexões T hidráulicas simétricas de cobre, mantendo apenas 150 mm de trecho reto antes do T.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'serio',
                texto:
                  'T hidráulico gera perda de carga severa e turbulência destrutiva em VRF! Use sempre o Refnet homologado com mínimo de **500 mm** retos antes da entrada.',
              },
            ],
          },
        ],
      },
      {
        id: 'm5-q3',
        enunciado:
          'Numa câmara fria de congelados operando abaixo de 0°C (Aula 05-03), onde vai a Barreira de Vapor nos painéis PIR e o que evita o empolamento do piso (Frost Heave de 15 a 30 cm)?',
        opcoes: [
          {
            id: 'a',
            texto:
              'Barreira de Vapor no lado frio interno para segurar a umidade dos produtos e piso de concreto direto sobre o solo sem isolamento XPS.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'alerta',
                texto:
                  'Barreira de vapor no lado frio aprisiona umidade dentro do painel PIR, e piso sem proteção congela o subsolo até estufar e trincar toda a estrutura (**Frost Heave**)!',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'Barreira de Vapor selada no lado quente (externo), subpiso com XPS (100–150 mm) + aquecimento ativo de solo (glicol 13°C–24°C ou cabos) e válvula PRV aquecida.',
            correta: true,
            feedback: [
              {
                quem: 'simon',
                emocao: 'animado',
                texto:
                  'Câmara construída pra durar décadas! Barreira no **lado quente**, **XPS + aquecimento de subsolo** contra **Frost Heave** e **PRV aquecida** contra colapso por pressão.',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'Barreira de Vapor nos dois lados do painel para vedação dupla e fechamento definitivo da válvula PRV com silicone para evitar perda de frio.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'alerta',
                texto:
                  'Tampar a válvula de alívio **PRV** faz a contração térmica do ar implodir os painéis da câmara quando a porta fecha após o degelo!',
              },
            ],
          },
        ],
      },
      {
        id: 'm5-q4',
        enunciado:
          'Um instalador diz que não precisa pressurizar o VRF com nitrogênio seco a 550–600 PSIG por 24h porque "já vai fazer vácuo de 500 mícrons e se tiver furo o vácuo acusa" (Aula 05-04). Por que essa ideia falha?',
        opcoes: [
          {
            id: 'a',
            texto:
              'Porque o vácuo exerce só ~14,7 PSI de fora para dentro (podendo comprimir microtrincas ou puxar óleo/resíduo que vedam o poro), enquanto o VRF trabalha acima de 550 PSIG de dentro para fora.',
            correta: true,
            feedback: [
              {
                quem: 'bia',
                emocao: 'animado',
                texto:
                  'Argumento físico irrefutável! 14,7 PSI de fora pra dentro esconde vazamentos que abrem na hora sob **550–600 PSIG** de pressão positiva!',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'Porque o vácuo de 500 mícrons não consegue detectar nenhum vazamento físico — ele serve exclusivamente para testar a bomba de vácuo.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'didatico',
                texto:
                  'O Decay Test de vácuo detecta sim vazamentos grossos e umidade — mas NÃO substitui a prova de força positiva a **550–600 PSIG** com nitrogênio seco!',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'Porque o nitrogênio seco a 550 PSIG serve para secar a umidade interna da linha, dispensando o vacuômetro digital na etapa seguinte.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'serio',
                texto:
                  'Nitrogênio prova estanqueidade sob alta pressão positiva; quem remove umidade e não-condensáveis é o vácuo abaixo de **500 mícrons**. Um não substitui o outro!',
              },
            ],
          },
        ],
      },
      {
        id: 'm5-q5',
        enunciado:
          'Você pressurizou um VRF a 550 PSIG às 14h com ambiente a 90°F. Após 24h, amanheceu a 70°F (queda de 20°F) e o manômetro marca 534 PSIG (queda de 16 PSI). Pela regra prática de Gay-Lussac (0,80 PSI/°F, Aula 05-04), qual o laudo?',
        opcoes: [
          {
            id: 'a',
            texto:
              'Há um microvazamento de 16 PSI, pois nitrogênio seco é um gás inerte que não sofre contração térmica perceptível em 24 horas.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'ironico',
                texto:
                  'Gás inerte continua obedecendo à Lei dos Gases Ideais! A volume constante, caiu a temperatura, cai a pressão proporcionalmente.',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'O sistema perdeu metade da pressão prevista (deveria ter caído 32 PSI), sinalizando que entrou ar atmosférico pelo registro do manifold.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'bem-humorado',
                texto:
                  'Calma na matemática! Com 534 PSIG lá dentro não entra ar de fora, e `20°F × 0,80 PSI/°F` dá exatos **16 PSI** (não 32)!',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'A rede está 100% estanque: 20°F × 0,80 PSI/°F = 16 PSI de queda esperada exatamente pela contração térmica do nitrogênio a volume constante.',
            correta: true,
            feedback: [
              {
                quem: 'simon',
                emocao: 'animado',
                texto:
                  'Conta de engenheiro salva-obra! `20 × 0,80 = 16 PSI` cravados — você evitou abrir forro e cortar solda boa por não compensar temperatura!',
              },
            ],
          },
        ],
      },
    ],
  },

  // ── MÓDULO 6 ──────────────────────────────────────────────────────────────
  {
    cursoId: 'instalacao-hvac',
    moduloId: 'mod-06',
    titulo: 'Desafio da Rodada · Módulo 6: Mestria em Vácuo e Desidratação de Precisão',
    aulasCobertas: ['06-01'],
    contextoInicial:
      'Vácuo não é "deixar a bomba ligada 30 minutos no relógio"! Cinco casos de física do vácuo profundo, óleo POE, condutância d⁴/L, Flash Freezing e leitura do Decay Test.',
    falaSucesso:
      'Mestre em Desidratação! Você tira miolo Schrader com VCRT, evita Flash Freezing no frio e lê as 3 curvas do Vacuum Decay Test como um eletrocardiograma.',
    falaReforco:
      'Revise a Aula 06-01: ponto de ebulição a 500 mícrons (-23,9°C), higroscopicidade 100× maior do POE, salto de 0,20 para 3,50 CFM com 1/2" + VCRT e as 3 curvas do Decay Test.',
    questoes: [
      {
        id: 'm6-q1',
        enunciado:
          'Qual o princípio físico real pelo qual a bomba de vácuo desidrata a tubulação e por que a meta de 500 mícrons continua obrigatória num dia frio de 10°C?',
        opcoes: [
          {
            id: 'a',
            texto:
              'A bomba suga a água líquida por diferença de altura manométrica; em dias frios de 10°C, atingir 10.000 mícrons já remove toda a umidade livre da tubulação.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'alerta',
                texto:
                  'Bomba de vácuo só remove VAPOR, não água líquida! E a 10.000 mícrons a água só ferve acima de ~11°C — a 10°C ela nem começa a evaporar!',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'Reduzindo a pressão absoluta até 500 mícrons (removendo 99,93% da atmosfera), o ponto de ebulição da água despenca para -23,9°C, fazendo a umidade ferver e sair como vapor mesmo no frio.',
            correta: true,
            feedback: [
              {
                quem: 'simon',
                emocao: 'animado',
                texto:
                  'Termodinâmica na veia! A **500 mícrons**, a água ferve a **-23,9°C** — garantindo evaporação real mesmo em manhãs geladas de inverno!',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'A bomba aquece as paredes internas do cobre por atrito molecular até 100°C, convertendo a umidade em vapor independentemente da pressão lida no vacuômetro.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'ironico',
                texto:
                  'Se a bomba esquentasse o cobre a 100°C a gente derretia o isolamento! Ela desidrata baixando a pressão até a água ferver em temperatura ambiente.',
              },
            ],
          },
        ],
      },
      {
        id: 'm6-q2',
        enunciado:
          'Por que sistemas modernos com R-410A / R-32 são drasticamente mais sensíveis a um vácuo mal feito do que os antigos equipamentos R-22 com óleo mineral?',
        opcoes: [
          {
            id: 'a',
            texto:
              'Porque o óleo POE absorve até 100 vezes mais umidade que o óleo mineral (2.500 ppm vs. 25 ppm) e, acima de 100 ppm sob calor, sofre hidrólise formando ácidos orgânicos que atacam o verniz do motor.',
            correta: true,
            feedback: [
              {
                quem: 'bia',
                emocao: 'animado',
                texto:
                  'Química de campo impecável! **POE** é uma esponja molecular (até **2.500 ppm**): acima de **100 ppm** vira ácido e corrói o motor por dentro!',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'Porque o óleo POE repele água totalmente, deixando gotículas livres que congelam no condensador de alta pressão e bloqueiam o ventilador.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'didatico',
                texto:
                  'É o oposto: o POE é altamente **higroscópico** (absorve água como esponja) e reage quimicamente por **hidrólise** gerando ácidos corrosivos!',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'Porque a umidade reage exclusivamente com o gás R-32 em temperatura ambiente, convertendo o fluido refrigerante em óleo mineral espesso.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'bem-humorado',
                texto:
                  'Quem sofre hidrólise com a água é o óleo sintético **POE**, formando ácidos orgânicos e lama que condenam válvulas e enrolamentos!',
              },
            ],
          },
        ],
      },
      {
        id: 'm6-q3',
        enunciado:
          'Pela Lei de Hagen-Poiseuille (condutância proporcional a d⁴ / L), o que acontece quando você saca o núcleo da válvula Schrader com uma VCRT e troca a mangueira de 1/4" por uma dedicada de vácuo de 1/2"?',
        opcoes: [
          {
            id: 'a',
            texto:
              'A vazão cai porque a mangueira de 1/2" aumenta o volume morto de ar que a bomba precisa puxar antes de começar a evacuar a tubulação.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'ironico',
                texto:
                  'O volume da mangueira some em segundos; o que trava o vácuo é o diâmetro estreito elevado à quarta potência (`d⁴`) e o miolo Schrader estrangulando 90%!',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'A diferença é marginal (menos de 10%), sendo mais eficaz manter a mangueira de 1/4" com manifold de 4 vias e dobrar o tempo de bomba ligada.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'didatico',
                texto:
                  'Em vácuo profundo, manifold + mangueira 1/4" + Schrader reduzem a vazão a **0,20 CFM** — mesmo uma bomba gigante fica estrangulada num canudinho!',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'Elimina o gargalo de 90% da Schrader e multiplica a condutância: a vazão efetiva salta de ~0,20 CFM para ~3,50 CFM, encurtando horas de espera para 15–20 minutos.',
            correta: true,
            feedback: [
              {
                quem: 'simon',
                emocao: 'animado',
                texto:
                  'Poder da quarta potência (`d⁴`)! Sacou o miolo com **VCRT** e entrou com mangueira **1/2"** dedicada? Salto de **0,20** pra **3,50 CFM** reais!',
              },
            ],
          },
        ],
      },
      {
        id: 'm6-q4',
        enunciado:
          'Numa manhã fria (< 4°C), a bomba potente puxa o vácuo rápido abaixo de 200 mícrons numa linha molhada. Ao quebrar o vácuo com nitrogênio seco a 5 PSI por 15 min e religar a bomba, a leitura sobe para 1.500 mícrons. O que houve?',
        opcoes: [
          {
            id: 'a',
            texto:
              'O sensor do vacuômetro digital saturou com o óleo da bomba e passou a ler um deslocamento fixo de +1.300 mícrons.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'didatico',
                texto:
                  'O vacuômetro estava dizendo a verdade o tempo todo! Primeiro ele viu gelo escondido (sublimação lenta); depois do nitrogênio derreter o gelo, viu a água evaporando!',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'Flash Freezing: a ebulição rápida congelou a própria água no tubo (enganando o sensor abaixo de 200 mícrons); o nitrogênio seco trouxe calor sensível, derreteu o gelo e revelou a umidade na Tríplice Evacuação.',
            correta: true,
            feedback: [
              {
                quem: 'bia',
                emocao: 'animado',
                texto:
                  'Física de alto nível! Gelo tem pressão de vapor baixíssima e engana o vacuômetro — quebrar o vácuo com **nitrogênio seco** na **Tríplice Evacuação** desmascara e seca o sistema!',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'A injeção de 5 PSI de nitrogênio abriu um vazamento novo na solda que antes estava selado pelo vácuo.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'bem-humorado',
                texto:
                  '5 PSI não abre solda nenhuma! Foi o clássico **Flash Freezing**: você transformou água em gelo dentro do cobre e o nitrogênio morno derreteu a armadilha.',
              },
            ],
          },
        ],
      },
      {
        id: 'm6-q5',
        enunciado:
          'Com o vacuômetro digital instalado no ponto mais distante da bomba, você fecha as válvulas esfera das VCRTs para o Vacuum Decay Test de 15 minutos. Como diagnosticar cada curva?',
        opcoes: [
          {
            id: 'a',
            texto:
              'Estabilizar < 500 mícrons = Aprovado (seco e estanque); subir rápido e estacionar em plateau (1.000–2.000 mícrons) = Umidade residual evaporando; subir linear e sem parar = Vazamento físico.',
            correta: true,
            feedback: [
              {
                quem: 'simon',
                emocao: 'animado',
                texto:
                  'Eletrocardiograma do vácuo lido com perfeição! `< 500 µm` estável = Pass; **plateau** = água fervendo; **rampa contínua** = furo na linha!',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'Subir até 1.800 mícrons e estacionar significa que o sistema está estanque e aprovado para receber gás, pois o plateau prova que não há vazamento para a atmosfera.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'alerta',
                texto:
                  'Plateau em 1.000–2.000 mícrons prova que há ÁGUA evaporando lá dentro! Abrir gás assim entrega umidade direto pro óleo POE — continue a evacuação!',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'O Decay Test deve ser medido com a bomba ligada e o vacuômetro rosqueado direto na entrada da bomba para evitar perda de carga da mangueira.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'ironico',
                texto:
                  'Medir na boca da bomba ligada só prova que a tua bomba é boa — não prova nada sobre a tubulação! Vacuômetro vai na ponta mais distante e com a bomba isolada!',
              },
            ],
          },
        ],
      },
    ],
  },

  // ── MÓDULO 7 ──────────────────────────────────────────────────────────────
  {
    cursoId: 'instalacao-hvac',
    moduloId: 'mod-07',
    titulo: 'Desafio da Rodada · Módulo 7: Carga por Balanço de Massa, Telemetria OEM e Handover Digital',
    aulasCobertas: ['07-01', '07-02'],
    contextoInicial:
      'A reta final da instalação profissional! Cinco casos sobre carga por balança em VRF, desequilíbrio NEMA MG-1, telemetria OEM, Certidão Digital de Handover e Lei do PMOC.',
    falaSucesso:
      'Formado no padrão entrega-blindada! Você carrega VRF por balanço de massa, usa telemetria OEM sem abrir o circuito e entrega dossiê digital + PMOC irrefutáveis.',
    falaReforco:
      'Revise o Módulo 7: por que o método "beer-can cold" falha no VRF, fórmula ΔT% = 2 × (% Desequilíbrio)², Pre-error Data OEM, itens do Handover e limite legal de 60.000 BTU/h (5 TR).',
    questoes: [
      {
        id: 'm7-q1',
        enunciado:
          'Por que carregar um VRF Inverter pelo tato da sucção ("beer-can cold") ou apenas pelo superaquecimento leva à sobrecarga grave — e qual o método correto (Aula 07-01)?',
        opcoes: [
          {
            id: 'a',
            texto:
              'Porque o VRF já sai de fábrica com carga suficiente para até 300 metros de linha de líquido, exigindo ajuste apenas quando o manômetro de baixa cai abaixo de 80 PSI.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'alerta',
                texto:
                  'A carga de fábrica cobre apenas a condensadora (ou um trecho base curto)! Toda a tubulação de líquido de campo exige cálculo exato e pesagem em balança.',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'Porque as EEVs modulam para manter o SH constante (mascarando o excesso até inundar o condensador com SC > 30°F); a carga deve ser calculada pelo Comprimento Efetivo da linha de líquido e pesada em balança.',
            correta: true,
            feedback: [
              {
                quem: 'simon',
                emocao: 'animado',
                texto:
                  'Matou a armadilha nº 1 do VRF! A EEV esconde sobrecarga no SH — só **balanço de massa** na linha de líquido + **balança digital** garante carga exata.',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'Porque a carga adicional deve ser calculada exclusivamente pelo diâmetro do tubo de gás de sucção, desconsiderando curvas e Refnets, e injetada em fase vapor.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'serio',
                texto:
                  'A carga adicional depende dos trechos da **linha de líquido** (onde está a massa densa de fluido!) e o R-410A entra sempre em **fase líquida** na balança.',
              },
            ],
          },
        ],
      },
      {
        id: 'm7-q2',
        enunciado:
          'No comissionamento elétrico de uma central VRF trifásica (Aula 07-01), qual é o limite rigoroso de desequilíbrio de tensão (NEMA MG-1), seu efeito térmico nos enrolamentos e o cuidado com o Barramento DC?',
        opcoes: [
          {
            id: 'a',
            texto:
              'Desequilíbrio aceitável até 5% (elevação linear de 5% na temperatura) e descarga automática do Barramento DC em 30 segundos após abrir o disjuntor.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'alerta',
                texto:
                  'O aquecimento cresce ao QUADRADO (`2 × %²`) — 5% de desequilíbrio torra o motor (+50% de calor)! E capacitores DC seguram > 300 VDC por vários minutos!',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'Desequilíbrio de até 3% sem impacto no motor por ser Inverter, exigindo espera de apenas 1 minuto antes de tocar nos bornes do módulo IPM.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'serio',
                texto:
                  'Mesmo 3% já gera **+18%** de calor (`2 × 3²`), além de desbalancear a ponte retificadora! E a regra de segurança exige espera mínima de **10 minutos** + medição DC.',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'Desequilíbrio ideal ≤ 1% (pois ΔT% = 2 × [% Desequilíbrio]², onde 3% gera +18% de calor) e aguardar mínimo 10 minutos após desligar antes de tocar na placa (> 300 VDC no DC Bus).',
            correta: true,
            feedback: [
              {
                quem: 'bia',
                emocao: 'animado',
                texto:
                  'NEMA MG-1 + NR-10 dominados! **≤ 1%** de desequilíbrio (`2 × %²`) e mínimo **10 minutos** + multímetro no **Barramento DC**!',
              },
            ],
          },
        ],
      },
      {
        id: 'm7-q3',
        enunciado:
          'Qual a grande vantagem operacional de diagnosticar um VRF com software OEM (como Daikin D-Checker ou Mitsubishi Maintenance Tool 2, Aula 07-02) frente ao manifold analógico tradicional?',
        opcoes: [
          {
            id: 'a',
            texto:
              'Lê telemetria completa sem abrir o circuito hermético (sem perda de gás), registra pulsos das EEVs (ex.: EVH/EVL no Oil Return) e grava Pre-error Data minuto a minuto antes de falhas como o Erro 1500.',
            correta: true,
            feedback: [
              {
                quem: 'simon',
                emocao: 'animado',
                texto:
                  'Caixa-preta de aviação! Sem violar o circuito hermético, você enxerga cada EEV, frequência, sensor e o filme **Pre-error Data** de antes da falha acontecer.',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'Permite recalibrar remotamente a carga de refrigerante por software sem precisar de balança ou recolhedora quando aparece o Erro 1500.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'ironico',
                texto:
                  'Software não fabrica nem recolhe refrigerante! Ele entrega o diagnóstico exato via **Pre-error Data** para você agir com precisão cirúrgica.',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'Substitui o teste de pressão com nitrogênio e o vacuômetro digital na obra, gerando o laudo de estanqueidade automaticamente pela placa.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'didatico',
                texto:
                  'Telemetria OEM opera com o sistema já comissionado e rodando — estanqueidade a 600 PSIG e vácuo < 500 mícrons continuam obrigatórios antes da partida!',
              },
            ],
          },
        ],
      },
      {
        id: 'm7-q4',
        enunciado:
          'Para homologar a garantia estendida dos compressores e blindar juridicamente a instaladora no Handover 100% Digital de uma obra VRF (Aula 07-02), quais evidências compõem o "Birth Certificate"?',
        opcoes: [
          {
            id: 'a',
            texto:
              'Nota fiscal dos equipamentos, foto da condensadora instalada na cobertura e termo assinado pelo cliente declarando que todas as salas estavam gelando no dia da entrega.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'serio',
                texto:
                  'Sem gráficos de pressão/vácuo, memória de carga e 2h de telemetria OEM, nenhum fabricante homologa garantia estendida nem te protege numa perícia!',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'Gráfico de N₂ 600 PSIG/24h compensado, print do Decay Test < 500 µm com timestamp, carga pesada em balança, 12h de cárter, 2h contínuas de telemetria OEM e fotos do cabo blindado 16 AWG aterrado em ponto único.',
            correta: true,
            feedback: [
              {
                quem: 'simon',
                emocao: 'animado',
                texto:
                  'Certidão de Nascimento à prova de contestação! Com esse dossiê digital, a garantia estendida é aprovada de primeira e sua engenharia fica documentada.',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'Apenas o log de 10 minutos de telemetria OEM no dia da partida e fotos da malha shield do cabo 16 AWG aterrada simultaneamente em todas as evaporadoras e condensadoras.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'alerta',
                texto:
                  'Duplo erro! A telemetria exige **2 horas contínuas** (junto com N₂ 24h e Decay Test < 500 µm), e aterrar shield em todas as pontas cria **ground loop**!',
              },
            ],
          },
        ],
      },
      {
        id: 'm7-q5',
        enunciado:
          'Um prédio comercial tem quatro salas separadas, cada uma com um Split de 18.000 BTU/h (totalizando 72.000 BTU/h = 6 TR). Pela Lei Federal nº 13.589/2018 e ANVISA RE 09/2003 (Aula 07-02), o PMOC é obrigatório?',
        opcoes: [
          {
            id: 'a',
            texto:
              'Não, porque nenhum aparelho individual atinge 60.000 BTU/h (5 TR) e a lei exige PMOC apenas para sistemas centrais dutados ou VRF.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'alerta',
                texto:
                  'Mito mais repetido de condomínio! A lei soma TODAS as capacidades térmicas do edifício — quatro splits de 18k dão **72.000 BTU/h (6 TR)** e já entram na obrigatoriedade!',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'Sim, acima de 60.000 BTU/h (5 TR) somados o PMOC é obrigatório, e a própria empresa que executa a limpeza mecânica pode emitir o laudo microbiológico semestral do ar.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'serio',
                texto:
                  'Acertou o limite (**60.000 BTU/h / 5 TR**), mas atenção à **RE 09/2003**: o laboratório da análise do ar precisa ser independente, sem vínculo de propriedade/controle com quem faz a manutenção!',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'Sim: atingiu ou superou 60.000 BTU/h (5 TR) na soma do edifício, o PMOC (com ART/TRT) é obrigatório e a análise microbiológica semestral deve ser feita por laboratório independente da empresa de manutenção.',
            correta: true,
            feedback: [
              {
                quem: 'simon',
                emocao: 'animado',
                texto:
                  'Curso fechado com excelência! Soma ≥ **60.000 BTU/h (5 TR)** obriga **PMOC + ART/TRT** e laboratório isento para QAI — pronto pra assinar como profissional de elite!',
              },
            ],
          },
        ],
      },
    ],
  },
];

export default DESAFIOS_MODULO;
