// src/data/conversas/instalacao-hvac/02-03.js
// Roteiro "Papo de Balcão" (Padrão C.A.F.É. v2) — Curso de Instalação HVAC · Aula 02-03
// Todos os dados numéricos possuem âncora literal verificada por `npm run validar:conversas`.

export default {
  schema: 1,
  cursoId: 'instalacao-hvac',
  aulaId: '02-03',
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
      texto: 'Quarta-feira, 7h40. Forro técnico de gesso de um escritório corporativo. Juninho está no alto da escada com um rolo de fita plástica na mão, pronto para abraçar um cano de PVC de 3/4" junto com a tubulação de cobre.',
    },
    {
      id: 'fala-1',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'animado',
      texto: 'Simon, olha que sacada prática: pra economizar tirante aqui no forro, vou amarrar o tubo de dreno de PVC coladinho na linha de cobre de sucção. Fica um pacote só, super organizado!',
    },
    {
      id: 'fala-2',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'alerta',
      texto: 'Larga essa fita como se fosse cobra, Ju! Agrupar o PVC do dreno junto com a linha fria de sucção (*Line-Set Bundling*) é estritamente proibido — você tá montando uma máquina de fazer chuva dentro do gesso!',
      fonte: {
        campo: 'infobox_campo',
        trecho: 'Agrupar a tubulação plástica de dreno de PVC amarrada diretamente contra a tubulação fria de sucção de cobre do refrigerante (o line-set) é estritamente proibido.',
      },
    },
    {
      id: 'fala-3',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'serio',
      texto: 'A condução térmica do cobre gela a parede do PVC; o plástico passa a condensar umidade do ar quente do forro por fora e gotejar sem parar no teto, além de virar estufa de algas e biofilme por dentro.',
      fonte: {
        campo: 'infobox_campo',
        trecho: 'O resfriamento por condução térmica gela o PVC, fazendo a parede plástica condensar umidade externa e gotejar ("suar") de forma contínua no interior de forros decorativos de gesso.',
      },
    },
    {
      id: 'fala-4',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'didatico',
      texto: 'Nunca subestime o "cano barato de 3/4" que protege projetos de milhões": em evaporadoras de pressão negativa (*Draw-Through*), sem um sifão **P-Trap** bem calculado o ventilador puxa ar pelo dreno e prende toda a água dentro da bandeja!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'O Cano Barato de 3/4" que Protege Projetos de Milhões',
      },
    },
    {
      id: 'aposta-1',
      tipo: 'escolha',
      pergunta: 'Você montou o sifão P-Trap certinho na saída da evaporadora *Draw-Through* e vai adicionar um respiro vertical (vent) aberto à atmosfera para aliviar a descida. Onde esse respiro precisa ficar?',
      opcoes: [
        {
          id: 'a',
          texto: 'A montante (antes) do sifão, bem colado na saída da bandeja para quebrar o vácuo do ventilador.',
          reacao: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto: 'Armadilha clássica! Botar respiro antes do sifão mata o selo hídrico: o ventilador chupa ar fácil pelo respiro e a bandeja transborda no forro!',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'Se colocado antes (entre a bandeja e o sifão), ele anula o selo, puxando ar direto da atmosfera e mantendo a água retida na bandeja.',
              },
            },
          ],
        },
        {
          id: 'b',
          texto: 'Obrigatoriamente a jusante (depois) do sifão, com o topo subindo acima do nível superior da bandeja da evaporadora.',
          ideal: true,
          reacao: [
            {
              quem: 'bia',
              emocao: 'animado',
              texto: 'Perfeito! Depois do sifão ele alivia o efeito pistão na queda d’água sem quebrar o selo — e ficar acima da bandeja impede que água volte pelo respiro!',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'O respiro deve obrigatoriamente ser posicionado a jusante (depois) do sifão.',
              },
            },
          ],
        },
        {
          id: 'c',
          texto: 'Sem respiro nenhum, mas colocando um segundo sifão no meio do trecho horizontal pra dobrar a vedação de cheiro.',
          reacao: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Dois sifões seguidos sem respiro criam **Duplo Sifonamento** (*Double Trapping*): um bolsão de ar preso trava a água igual dedo tampando o topo de um canudinho!',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'A Paralisia por Duplo Sifonamento (Double Trapping): Ocorre quando existem dois sifões consecutivos sem ventilação intermediária (seja por erro de montagem ou sags na linha).',
              },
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
      texto: 'Na linha pós-sifão, a declividade mínima de código é **1%** (1/8" por pé), mas o nosso padrão de engenharia é **2%** de queda contínua (1/4" por pé).',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'A declividade mínima ditada em código é de 1% (1/8" por pé linear), porém o padrão recomendado de engenharia é de 2% de queda contínua (1/4" por pé).',
      },
    },
    {
      id: 'fala-5b',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'serio',
      texto: 'E como o PVC amolece no calor do entreforro (*creep*), vai suporte horizontal a cada **4** pés (**1,2** metros) e vertical a cada **10** pés (**3,0** metros) pra nunca fazer barriga!',
      fonte: {
        campo: 'tabelas_html',
        trecho: 'Polyvinyl Chloride (PVC) Horizontal 4 pés (1,2 metros) Abraçadeiras tipo gota, cavaletes metálicos rígidos ou calhas plásticas. Polyvinyl Chloride (PVC) Vertical 10 pés (3,0 metros)',
      },
    },
    {
      id: 'fala-6',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'curioso',
      texto: 'E naquelas evaporadoras de pressão negativa, como eu sei a profundidade exata do selo do P-Trap sem chutar?',
    },
    {
      id: 'fala-7',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'serio',
      texto: 'Pela Pressão Estática (TESP): a **0,50** polegadas w.c. (125 Pa), o selo pede **38 mm** e altura **H** de **25 mm**. E se ficar meses parada no inverno, use **sifões mecânicos a seco** pra não puxar odor!',
      fonte: [
        {
          campo: 'tabelas_html',
          trecho: '0,50 polegadas w.c. (125 Pa) + 1,00" (Selo) / + 0,50" (H) 1,50 polegada (38 mm) 1,00 polegada (25 mm)',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Para anular esse risco, projetos de elite especificam sifões mecânicos a seco (como os da Des Champs Technologies).',
        },
      ],
    },
    {
      id: 'fala-8',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'alerta',
      texto: 'E quando o forro é baixo demais para correr por gravidade, entra bomba de condensado — com válvula de retenção (*check valve*) e o microinterruptor da boia cabeado em série no comando de **24V** (linhas R ou Y)!',
      fonte: {
        campo: 'infobox_campo',
        trecho: 'O microinterruptor de segurança do sensor de boia deve ser cabeado em série com o circuito de controle de 24V (linhas R ou Y).',
      },
    },
    {
      id: 'calc-1',
      tipo: 'calculadora',
      titulo: 'Conta de Escada — Queda Vertical no Forro com Declividade de 2%',
      formula: 'Desnível (cm) = Comprimento (m) × 2 cm/m',
      enunciado: 'Sua linha de dreno cruza **15 metros** de forro com a declividade recomendada de **2%** (dois centímetros de queda por metro). Quantos **cm** de desnível vertical livres você precisa ter no entreforro?',
      leituras: [
        { rotulo: 'Comprimento Horizontal', valor: '15 metros' },
        { rotulo: 'Declividade Padrão Simon', valor: '2% (2 cm por metro)' },
        { rotulo: 'Suporte PVC Horizontal', valor: 'A cada 1,2 metros' },
      ],
      unidade: 'cm',
      respostaCorreta: 30,
      tolerancia: 0.5,
      opcoesRapidas: [15, 25, 30, 45],
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'A declividade mínima ditada em código é de 1% (1/8" por pé linear), porém o padrão recomendado de engenharia é de 2% de queda contínua (1/4" por pé).',
        },
        {
          campo: 'tabelas_html',
          trecho: 'Polyvinyl Chloride (PVC) Horizontal 4 pés (1,2 metros)',
        },
      ],
      explicacaoSucesso: [
        {
          quem: 'simon',
          emocao: 'animado',
          texto: 'Cravado! Quinze metros a **2%** pedem **30** centímetros de queda livre — fora o espaço do sifão! Se o forro só tiver vinte centímetros livres, você já descobre ANTES da obra que vai precisar de bomba de condensado com interlock de **24V**!',
          fonte: [
            {
              campo: 'conteudo_html',
              trecho: 'padrão recomendado de engenharia é de 2% de queda contínua',
            },
            {
              campo: 'infobox_campo',
              trecho: 'circuito de controle de 24V (linhas R ou Y).',
            },
          ],
        },
      ],
      explicacaoErro: [
        {
          quem: 'bia',
          emocao: 'didatico',
          texto: 'Cada metro com **2%** de queda desce dois centímetros: multiplique `15 × 2 =` **30** centímetros de desnível total!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'padrão recomendado de engenharia é de 2% de queda contínua',
          },
        },
      ],
    },
    {
      id: 'causo-1',
      tipo: 'causo',
      titulo: 'Os Dois Fios Enrolados que Deram Banho no Rack de Servidores',
      falas: [
        {
          quem: 'simon',
          emocao: 'serio',
          texto: 'Num CPD comercial, a equipe anterior instalou uma bomba de condensado novinha ligada na tomada — mas achou trabalhoso puxar o fio até a placa e deixou os dois cabinhos da boia de segurança enrolados com fita isolante.',
        },
        {
          quem: 'bia',
          emocao: 'alerta',
          texto: 'Se tivessem ligado a boia em série no comando de **24V** (linhas R ou Y), no minuto em que a mangueira dobrou no forro ela teria aberto o circuito e desligado a evaporadora na hora!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'Lógica de Intertravamento (Safety Interlock): O microinterruptor interno do sensor de nível alto da bomba deve ser ligado em série na linha de alimentação de 24V de controle do termostato ou contactora do compressor (fios R ou Y).',
          },
        },
        {
          quem: 'simon',
          emocao: 'alerta',
          texto: 'Sem o *interlock* de **24V**, o compressor seguiu firme a madrugada toda despejando litros d’água direto em cima dos switches do rack!',
          fonte: {
            campo: 'infobox_campo',
            trecho: 'O microinterruptor de segurança do sensor de boia deve ser cabeado em série com o circuito de controle de 24V (linhas R ou Y).',
          },
        },
        {
          quem: 'marta',
          emocao: 'ironico',
          texto: 'Economizaram dez minutos de fio de comando e compraram um chuveiro de luxo pro servidor do cliente.',
        },
      ],
    },
    {
      id: 'mito-1',
      tipo: 'mitoVerdade',
      afirmacao: 'Ligar o PVC do dreno diretamente vedado dentro da prumada de esgoto do prédio é uma saída limpa porque elimina o ralo aparente.',
      verdade: false,
      explicacao: [
        {
          quem: 'simon',
          emocao: 'alerta',
          texto: 'Mito perigoso para a saúde! Se o sifão secar, a sucção do ventilador aspira gás metano e bactérias do esgoto direto pra dentro da sala. Dreno sempre termina em descarga indireta com folga física de ar (*Air Gap*).',
          fonte: {
            campo: 'infobox_campo',
            trecho: 'A terminação deve descarregar com folga física de ar (Air Gap) acima da borda de um ralo ou pia de captação indireta.',
          },
        },
      ],
    },
    {
      id: 'mito-2',
      tipo: 'mitoVerdade',
      afirmacao: 'Pela tabela IMC 307.2, sistemas de até 20 TR (240.000 BTU/h) exigem diâmetro interno mínimo de 3/4 polegada (PVC de 25 mm externo).',
      verdade: true,
      fonte: {
        campo: 'tabelas_html',
        trecho: 'Até 20 TR Até 70 kW / 240.000 BTU/h 3/4 polegada (0,75") 25 mm (externo)',
      },
      explicacao: [
        {
          quem: 'bia',
          emocao: 'aprovando',
          texto: 'Verdade! Até **20 TR** (**240.000 BTU/h**) o mínimo é 3/4" (**25 mm** externo); de **21 a 40 TR** sobe para 1 polegada (**32 mm** externo).',
          fonte: {
            campo: 'tabelas_html',
            trecho: 'Até 20 TR Até 70 kW / 240.000 BTU/h 3/4 polegada (0,75") 25 mm (externo) De 21 a 40 TR 70 a 140 kW / 240.000 a 480.000 BTU/h 1 polegada (1,00") 32 mm (externo)',
          },
        },
      ],
    },
    {
      id: 'filosofia-1',
      tipo: 'filosofia',
      titulo: 'Blaise Pascal, a Gravidade e a Gota Amarela no Gesso',
      falas: [
        {
          quem: 'bia',
          emocao: 'filosofico',
          texto: 'Blaise Pascal desvendou a hidrostática há quase quatrocentos anos, mas até hoje tem obra tentando negociar com a pressão estática e com a gravidade como se fosse desconto em loja de material.',
        },
        {
          quem: 'marta',
          emocao: 'filosofico',
          texto: 'Vou falar como dona de comércio: o cliente pode não entender nada de entalpia ou superaquecimento. Mas se cair uma única gota amarela no gesso da mesa de jantar, na cabeça dele a obra inteira não prestou.',
        },
        {
          quem: 'simon',
          emocao: 'filosofico',
          texto: 'A água é o auditor mais sincero da engenharia, Ju: ela nunca lê o contrato, só obedece à física de Pascal. Respeite os **2%** de queda, o P-Trap e o **24V** — e seu domingo à noite continua em paz.',
          fonte: [
            {
              campo: 'conteudo_html',
              trecho: 'padrão recomendado de engenharia é de 2% de queda contínua',
            },
            {
              campo: 'infobox_campo',
              trecho: 'circuito de controle de 24V (linhas R ou Y).',
            },
          ],
        },
      ],
      principio: 'Blaise Pascal no forro: a água não negocia com a pressa — nenhuma obra de milhões sobrevive a um dreno de centavos improvisado.',
    },
    {
      id: 'desafio-1',
      tipo: 'quiz',
      enunciado: 'Um dreno horizontal de PVC atravessou um vão de 5 metros no sótão quente preso apenas nas duas pontas e formou uma "barriga" (flecha) no meio. Por que a bandeja passou a transbordar mesmo com o cano desentupido?',
      opcoes: [
        {
          id: 'a',
          texto: 'Formou-se um Duplo Sifonamento (Double Trapping): a barriga virou um segundo sifão e aprisionou um bolsão de ar (air-lock) bloqueando o escoamento.',
          correta: true,
          feedback: [
            {
              quem: 'bia',
              emocao: 'animado',
              texto: 'Exato! Por isso o PVC exige abraçadeira horizontal rígida a cada **4** pés (**1,2** metros) — qualquer flecha no calor vira segundo sifão e cria trava pneumática!',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'a sustentação horizontal deve ocorrer rigidamente a cada **4 pés (1,2 metros)**, e a fixação vertical a cada **10 pés (3 metros)** sob pena de gerar flechas (barrigas) que resultam em duplo sifonamento.',
              },
            },
          ],
        },
        {
          id: 'b',
          texto: 'O PVC dilatou no calor e encolheu o diâmetro interno pela metade, estrangulando a vazão.',
          feedback: [
            {
              quem: 'simon',
              emocao: 'didatico',
              texto: 'O calor faz o PVC amolecer e arriar (*creep*), formando uma barriga que aprisiona ar entre dois selos de água — é bloqueio pneumático por duplo sifonamento!',
            },
          ],
        },
        {
          id: 'c',
          texto: 'A água ganhou velocidade extra na descida e criou espuma que tampou a saída da bandeja.',
          feedback: [
            {
              quem: 'marta',
              emocao: 'ironico',
              texto: 'Se a água estivesse correndo rápido, a bandeja tava vazia! O que trava a água na barriga é o bolsão de ar do duplo sifonamento.',
            },
          ],
        },
      ],
    },
    {
      id: 'inspecao-1',
      tipo: 'inspecao',
      titulo: 'Inspeção Hidráulica — Drenagem de Condensado de Elite',
      enunciado: 'Observe o painel de Drenagem de Condensado da Aula 02-03 e aponte a montagem que segue **100%** o protocolo de engenharia:',
      imagem: '/images/academia/hvac-instalacao/modulo02/modulo02-03/Module02-03-Elite HVAC Condensate Drainage Masterclass-01.jpg',
      legendaImagem: 'Módulo 02-03 — Engenharia Hidráulica de Drenagem de Condensado',
      pontos: [
        {
          id: 'p1',
          rotulo: 'Sifão P-Trap dimensionado pela TESP, respiro a jusante, declividade de 2%, suportes próprios e boia cabeada em série no 24V.',
          correta: true,
          fonte: [
            {
              campo: 'conteudo_html',
              trecho: 'A declividade mínima ditada em código é de 1% (1/8" por pé linear), porém o padrão recomendado de engenharia é de 2% de queda contínua (1/4" por pé).',
            },
            {
              campo: 'infobox_campo',
              trecho: 'O microinterruptor de segurança do sensor de boia deve ser cabeado em série com o circuito de controle de 24V (linhas R ou Y).',
            },
          ],
          feedback: [
            {
              quem: 'bia',
              emocao: 'animado',
              texto: 'Padrão ouro! Queda contínua de **2%**, rota separada da linha fria de cobre e corte automático de **24V** contra qualquer imprevisto.',
              fonte: [
                {
                  campo: 'conteudo_html',
                  trecho: 'padrão recomendado de engenharia é de 2% de queda contínua',
                },
                {
                  campo: 'infobox_campo',
                  trecho: 'circuito de controle de 24V (linhas R ou Y).',
                },
              ],
            },
          ],
        },
        {
          id: 'p2',
          rotulo: 'Tubo de PVC amarrado na linha fria de sucção, sem sifão e conectado vedado na coluna de esgoto sanitário.',
          correta: false,
          feedback: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto: 'Combo proibido: PVC suando no gesso por condução, água travada por pressão negativa e cheiro de esgoto puxado pro ambiente!',
            },
          ],
        },
      ],
    },
    {
      id: 'ref-1',
      tipo: 'referencia',
      texto: 'Consulte o dimensionamento **IMC 307.2**, a geometria do **P-Trap por TESP** (ex.: **38 mm** de selo a **0,50** w.c.) e o espaçamento de suportes na aba **Bancada** (Tabelas).',
      alvo: { aba: 'tabelas' },
      fonte: {
        campo: 'tabelas_html',
        trecho: '0,50 polegadas w.c. (125 Pa) + 1,00" (Selo) / + 0,50" (H) 1,50 polegada (38 mm) 1,00 polegada (25 mm)',
      },
    },
    {
      id: 'saideira',
      tipo: 'saideira',
      pontos: [
        '**P-Trap e Respiro:** dimensione o selo pela pressão estática (ex.: **38 mm** para **0,50** w.c.) e coloque o respiro sempre a **jusante** (depois do sifão).',
        '**Declividade e Suportes:** queda de **2%** (mínimo **1%**), suportes horizontais no PVC a cada **4** pés (**1,2** m) e proibição total de amarrar o dreno na sucção.',
        '**Blindagem contra alagamento:** descarga indireta com *Air Gap* e boia de bomba cabeada em série no comando de **24V**.',
      ],
      proxima: 'Módulo 2 fechado! Encare o Desafio da Rodada do Módulo 2 e nos vemos no Módulo 3 para dominar a Maestria do Cobre!',
      fonte: [
        {
          campo: 'tabelas_html',
          trecho: '0,50 polegadas w.c. (125 Pa) + 1,00" (Selo) / + 0,50" (H) 1,50 polegada (38 mm) 1,00 polegada (25 mm)',
        },
        {
          campo: 'conteudo_html',
          trecho: 'A declividade mínima ditada em código é de 1% (1/8" por pé linear), porém o padrão recomendado de engenharia é de 2% de queda contínua (1/4" por pé).',
        },
        {
          campo: 'infobox_campo',
          trecho: 'O microinterruptor de segurança do sensor de boia deve ser cabeado em série com o circuito de controle de 24V (linhas R ou Y).',
        },
      ],
    },
  ],
};
