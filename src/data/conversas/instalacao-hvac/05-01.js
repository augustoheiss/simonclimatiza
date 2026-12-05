// src/data/conversas/instalacao-hvac/05-01.js
// Roteiro "Papo de Balcão" (Padrão C.A.F.É. v2) — Curso de Instalação HVAC · Aula 05-01
// Todos os dados numéricos possuem âncora literal verificada por `npm run validar:conversas`.

export default {
  schema: 1,
  cursoId: 'instalacao-hvac',
  aulaId: '05-01',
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
      texto: 'Sexta-feira, 7h30. Salão corporativo em acabamento. No teto estão um Cassete 4 vias e uma evaporadora Built-In dutada em varões roscados, enquanto o eletricista mede um lustre gigante bem na frente de uma aleta.',
    },
    {
      id: 'fala-1',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'curioso',
      texto: 'Simon, o eletricista quer pendurar uma luminária grandona a um palmo da boca do Cassete pra centralizar na mesa. Deixo ele furar o gesso ali?',
    },
    {
      id: 'fala-2',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'alerta',
      texto: 'Segura a furadeira desse rapaz, Ju! O Cassete só distribui ar longe por causa do **Efeito Coanda**: o jato frio cola no teto por baixa pressão e escorrega suave antes de descer na sala.',
    },
    {
      id: 'fala-3',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'serio',
      texto: 'Se uma viga, sanca ou luminária cortar esse jato, você quebra a camada limite: o ar gelado rebate direto pro retorno central, engana o sensor e desliga a máquina com a sala quente!',
    },
    {
      id: 'fala-4',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'didatico',
      texto: 'Regra de ouro: mantenha **500mm a 1000mm** livres de qualquer obstáculo no teto. E na bomba interna do Cassete, a subida vertical (*Lift Trap*) vai de **850 mm a 910 mm** acima da bandeja antes de descer com mínimo de **1%** de queda!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'Para evitar essa quebra de camada, exige-se distância de 500mm a 1000mm de qualquer obstáculo.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'As unidades cassete operam com bombas centrífugas internas capazes de elevar a água condensada verticalmente em 850 mm a 910 mm acima da bandeja.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'A linha de descarga do dreno deve subir verticalmente logo na saída da boia antes de inclinar horizontalmente com no mínimo 1% (1:100) de declive',
        },
      ],
    },
    {
      id: 'aposta-1',
      tipo: 'escolha',
      pergunta: 'Agora olhando para a unidade Built-In Dutada (oculta no forro): o empreiteiro sugere economizar o duto de retorno deixando a traseira aberta puxando ar solto do entreforro (*Open Plenum*). Por que você recusa?',
      opcoes: [
        {
          id: 'a',
          texto: 'Porque sem duto de retorno a máquina puxa ar demais e acaba congelando o motor do ventilador centrífugo.',
          reacao: [
            {
              quem: 'bia',
              emocao: 'didatico',
              texto: 'O perigo não é "ar limpo demais" — é o veneno que o entreforro esconde acima do gesso!',
            },
          ],
        },
        {
          id: 'b',
          texto: 'Porque o entreforro não é selado: a máquina aspira poeira de obra, calor da laje superior, ar não filtrado de frestas e contaminantes biológicos, arruinando eficiência e qualidade do ar.',
          ideal: true,
          reacao: [
            {
              quem: 'bia',
              emocao: 'animado',
              texto: 'Cirúrgico! O retorno tem que ser **100% dutado** e isolado da grelha da sala direto até o plenum traseiro da máquina!',
            },
          ],
        },
        {
          id: 'c',
          texto: 'Só há problema se o forro for de drywall; em forro modular removível o retorno aberto funciona igual.',
          reacao: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto: 'Forro modular é ainda mais cheio de frestas, poeira de fibra mineral e ar quente de corredores vizinhos! Retorno de elite é sempre dutado.',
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
      texto: 'Na boca da Built-In, para a vibração não virar tambor no duto metálico, vai **colarinho de lona flexível** (*Canvas Connector*) — sempre esticado, alinhado e menor que **250 mm** (10 polegadas)!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'comprimento menor que 250 mm (10 polegadas) e estar perfeitamente alinhados',
      },
    },
    {
      id: 'fala-6',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'alerta',
      texto: 'E cuidado com duto flexível sanfonado: se não for bem esticado, a rugosidade interna pode quadruplicar o atrito! Limite ao ramal final de no máximo **1,5** metros até o difusor.',
      fonte: {
        campo: 'infobox_campo',
        trecho: 'Limite o uso de dutos flexíveis a ramais finais de no máximo 1,5 metros para acoplamento final a difusores',
      },
    },
    {
      id: 'fala-7',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'serio',
      texto: 'Nos 4 varões roscados do teto, sempre trava com **porca e contraporca** (*Double-Nut*) + coxim de borracha. E nunca entregue Built-In sem ajustar a **Pressão Estática (TESP)** na placa!',
    },
    {
      id: 'fala-8',
      tipo: 'fala',
      quem: 'marta',
      emocao: 'curioso',
      texto: 'Voltando naquele dreno do Cassete, Simon: depois que a bomba sobe a água até o ponto alto no forro, quanto de espaço eu preciso guardar pro resto da descida horizontal?',
    },
    {
      id: 'fala-9',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'animado',
      texto: 'Conta simples de obra, Dona Marta! A regra mínima pós-subida é **1%** (1:100 — ou seja, 10 milímetros de queda por metro). Vamos calcular na prática!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'A linha de descarga do dreno deve subir verticalmente logo na saída da boia antes de inclinar horizontalmente com no mínimo 1% (1:100) de declive',
      },
    },
    {
      id: 'calc-1',
      tipo: 'calculadora',
      titulo: 'Conta de Forro — Queda Horizontal Pós-Lift Trap do Cassete (1%)',
      formula: 'Queda_Mínima (mm) = Comprimento (m) × 10 mm/m',
      enunciado: 'Após subir na bomba interna do Cassete (faixa **850 mm a 910 mm**), o trecho horizontal do dreno cruza **10 metros** de forro com o declive mínimo exigido de **1%** (1:100 — 10 milímetros por metro). Quantos **mm** de queda vertical esse trecho exige?',
      leituras: [
        { rotulo: 'Elevação da Bomba Interna', valor: '850 mm a 910 mm' },
        { rotulo: 'Trecho Horizontal no Forro', valor: '10 metros' },
        { rotulo: 'Declive Mínimo Pós-Subida', valor: '1% (1:100)' },
      ],
      unidade: 'mm',
      respostaCorreta: 100,
      tolerancia: 1,
      opcoesRapidas: [10, 50, 100, 250],
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'As unidades cassete operam com bombas centrífugas internas capazes de elevar a água condensada verticalmente em 850 mm a 910 mm acima da bandeja.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'A linha de descarga do dreno deve subir verticalmente logo na saída da boia antes de inclinar horizontalmente com no mínimo 1% (1:100) de declive',
        },
      ],
      explicacaoSucesso: [
        {
          quem: 'simon',
          emocao: 'animado',
          texto: 'Cravado! Dez metros a **1%** (1:100) pedem cem milímetros de queda livre até a prumada — conferiu isso antes de fixar o Cassete, nunca mais briga com viga no caminho!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'inclinar horizontalmente com no mínimo 1% (1:100) de declive',
          },
        },
      ],
      explicacaoErro: [
        {
          quem: 'bia',
          emocao: 'didatico',
          texto: 'Na escala **1%** (1:100), cada metro pede dez milímetros de queda: multiplique dez metros por dez e chega a **100** milímetros!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'inclinar horizontalmente com no mínimo 1% (1:100) de declive',
          },
        },
      ],
    },
    {
      id: 'causo-1',
      tipo: 'causo',
      titulo: 'O Apartamento de Luxo Onde as Grelhas Assoviavam Como Turbina',
      falas: [
        {
          quem: 'simon',
          emocao: 'serio',
          texto: 'Num apartamento recém-reformado, a equipe instalou um Built-In com só dois metros de duto retinho — mas deixou a **Pressão Estática Externa (TESP)** na placa travada no nível máximo industrial!',
        },
        {
          quem: 'bia',
          emocao: 'alerta',
          texto: 'Com TESP alta demais num duto curto, o ar voou acima dos limites acústicos: parecia turbina de avião nas grelhas e o vento arrancava gotas d’água da bandeja pra dentro do duto!',
        },
        {
          quem: 'marta',
          emocao: 'risada',
          texto: 'O morador pagou fortuna por silêncio de hotel cinco estrelas e ganhou pista de decolagem na sala de TV! Bastava ajustar a TESP ou rodar o *Auto-ESP*.',
        },
      ],
    },
    {
      id: 'mito-1',
      tipo: 'mitoVerdade',
      afirmacao: 'Unidades Piso-Teto instaladas na horizontal junto ao teto podem ficar ligeiramente tombadas para a frente para jogar o vento mais rápido no piso.',
      verdade: false,
      explicacao: [
        {
          quem: 'simon',
          emocao: 'alerta',
          texto: 'Mito! Tombar a evaporadora contra o caimento da bandeja faz o condensado acumular na borda dianteira e escorrer pela carenagem direto na cabeça do cliente.',
        },
      ],
    },
    {
      id: 'mito-2',
      tipo: 'mitoVerdade',
      afirmacao: 'As bombas centrífugas internas de unidades Cassete elevam o condensado verticalmente de 850 mm a 910 mm acima da bandeja antes da queda horizontal.',
      verdade: true,
      fonte: {
        campo: 'conteudo_html',
        trecho: 'As unidades cassete operam com bombas centrífugas internas capazes de elevar a água condensada verticalmente em 850 mm a 910 mm acima da bandeja.',
      },
      explicacao: [
        {
          quem: 'bia',
          emocao: 'aprovando',
          texto: 'Verdade! Respeite essa janela de **850 mm a 910 mm** no *Lift Trap* e, do ponto mais alto em diante, caia com no mínimo **1%** de declividade.',
          fonte: [
            {
              campo: 'conteudo_html',
              trecho: 'As unidades cassete operam com bombas centrífugas internas capazes de elevar a água condensada verticalmente em 850 mm a 910 mm acima da bandeja.',
            },
            {
              campo: 'conteudo_html',
              trecho: 'A linha de descarga do dreno deve subir verticalmente logo na saída da boia antes de inclinar horizontalmente com no mínimo 1% (1:100) de declive',
            },
          ],
        },
      ],
    },
    {
      id: 'filosofia-1',
      tipo: 'filosofia',
      titulo: 'Henri Coanda e a Arte de Tornar o Conforto Invisível',
      falas: [
        {
          quem: 'bia',
          emocao: 'filosofico',
          texto: 'Henri Coanda era engenheiro aeronáutico e descobriu por que um jato de fluido abraça uma superfície lisa. O mesmo princípio que guia asas de avião é o que faz o Cassete gelar um salão sem bater vento na nuca de ninguém.',
        },
        {
          quem: 'simon',
          emocao: 'filosofico',
          texto: 'Quando você conversa com o arquiteto e explica por que precisa de **500mm a 1000mm** livres e lona abaixo de **250 mm**, você deixa de ser "o cara do ar" e vira consultor técnico respeitado na mesa.',
          fonte: [
            {
              campo: 'conteudo_html',
              trecho: 'Para evitar essa quebra de camada, exige-se distância de 500mm a 1000mm de qualquer obstáculo.',
            },
            {
              campo: 'conteudo_html',
              trecho: 'comprimento menor que 250 mm (10 polegadas) e estar perfeitamente alinhados',
            },
          ],
        },
      ],
      principio: 'Henri Coanda no entreforro: a melhor climatização comercial é a que ninguém vê, ninguém ouve e todo mundo sente.',
    },
    {
      id: 'desafio-1',
      tipo: 'quiz',
      enunciado: 'Por que a conexão flexível de lona (Canvas Connector) entre a Built-In e o duto de chapa precisa ter menos de 250 mm e ficar bem esticada sem folgas?',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'comprimento menor que 250 mm (10 polegadas) e estar perfeitamente alinhados',
      },
      opcoes: [
        {
          id: 'a',
          texto: 'Porque lonas compridas ou frouxas colapsam/vibram na corrente de ar, disparando a perda de carga (TESP), a turbulência e o ruído.',
          correta: true,
          fonte: {
            campo: 'conteudo_html',
            trecho: 'comprimento menor que 250 mm (10 polegadas) e estar perfeitamente alinhados',
          },
          feedback: [
            {
              quem: 'bia',
              emocao: 'animado',
              texto: 'Na mosca! Menor que **250 mm** (10 polegadas) e alinhada: desacopla a vibração da máquina sem estrangular a boca do ventilador!',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'comprimento menor que 250 mm (10 polegadas) e estar perfeitamente alinhados',
              },
            },
          ],
        },
        {
          id: 'b',
          texto: 'Porque lonas maiores que 250 mm rasgam imediatamente quando o ventilador liga na velocidade média.',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'comprimento menor que 250 mm (10 polegadas) e estar perfeitamente alinhados',
          },
          feedback: [
            {
              quem: 'simon',
              emocao: 'didatico',
              texto: 'Elas não rasgam na partida — o problema é aerodinâmico: lona longa ou torta vibra, enruga e mata a pressão estática do sistema!',
            },
          ],
        },
        {
          id: 'c',
          texto: 'Apenas para facilitar a substituição do filtro de tela pelo alçapão.',
          feedback: [
            {
              quem: 'bia',
              emocao: 'serio',
              texto: 'A função da lona menor que **250 mm** é isolar vibração mecânica mantendo o escoamento aerodinâmico limpo!',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'comprimento menor que 250 mm (10 polegadas) e estar perfeitamente alinhados',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'inspecao-1',
      tipo: 'inspecao',
      titulo: 'Inspeção Comercial — Cassete, Built-In e Efeito Coanda',
      enunciado: 'Observe o slide de Instalação Comercial de Elite da Aula 05-01 e aponte a montagem que entrega aerodinâmica e drenagem impecáveis:',
      imagem: '/images/academia/hvac-instalacao/modulo05/modulo05-01/Modulo-05-01-Elite Commercial HVAC Installation Training-01.jpg',
      legendaImagem: 'Módulo 05-01 — Unidades Cassete, Built-In Dutadas e Piso-Teto',
      pontos: [
        {
          id: 'p1',
          rotulo: 'Cassete nivelado com 500mm a 1000mm livres para o Efeito Coanda, Lift Trap até 910 mm e Built-In com retorno dutado e lona < 250 mm.',
          correta: true,
          fonte: [
            {
              campo: 'conteudo_html',
              trecho: 'Para evitar essa quebra de camada, exige-se distância de 500mm a 1000mm de qualquer obstáculo.',
            },
            {
              campo: 'conteudo_html',
              trecho: 'As unidades cassete operam com bombas centrífugas internas capazes de elevar a água condensada verticalmente em 850 mm a 910 mm acima da bandeja.',
            },
            {
              campo: 'conteudo_html',
              trecho: 'comprimento menor que 250 mm (10 polegadas) e estar perfeitamente alinhados',
            },
          ],
          feedback: [
            {
              quem: 'bia',
              emocao: 'animado',
              texto: 'Padrão de elite! Coanda livre (**500mm a 1000mm**), *Lift Trap* em **850 mm a 910 mm** e lona alinhada abaixo de **250 mm**.',
              fonte: [
                {
                  campo: 'conteudo_html',
                  trecho: 'exige-se distância de 500mm a 1000mm de qualquer obstáculo.',
                },
                {
                  campo: 'conteudo_html',
                  trecho: 'elevar a água condensada verticalmente em 850 mm a 910 mm acima da bandeja.',
                },
                {
                  campo: 'conteudo_html',
                  trecho: 'comprimento menor que 250 mm (10 polegadas)',
                },
              ],
            },
          ],
        },
        {
          id: 'p2',
          rotulo: 'Cassete colado em viga rebatendo ar frio no retorno e Built-In sugando poeira solta do entreforro sem duto de retorno.',
          correta: false,
          feedback: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto: 'Coanda quebrado + *Open Plenum* sujo = cliente passando calor, respirando poeira e pagando conta de luz alta!',
            },
          ],
        },
      ],
    },
    {
      id: 'ref-1',
      tipo: 'referencia',
      texto: 'Consulte a tabela de velocidades NBR 16401, **Efeito Coanda** (**500mm a 1000mm**) e **Lift Trap** (**850 mm a 910 mm**) na aba **Bancada** (Tabelas).',
      alvo: { aba: 'tabelas' },
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'Para evitar essa quebra de camada, exige-se distância de 500mm a 1000mm de qualquer obstáculo.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'As unidades cassete operam com bombas centrífugas internas capazes de elevar a água condensada verticalmente em 850 mm a 910 mm acima da bandeja.',
        },
      ],
    },
    {
      id: 'saideira',
      tipo: 'saideira',
      pontos: [
        '**Cassete e Efeito Coanda:** deixe **500mm a 1000mm** livres de obstáculos no forro e respeite o *Lift Trap* de **850 mm a 910 mm** seguido de queda mínima de **1%**.',
        '**Built-In Dutado:** retorno **100% dutado** (proibido *Open Plenum*), lona flexível menor que **250 mm**, duto flexível até **1,5** m e TESP ajustada.',
        '**Suspensão blindada:** 4 varões com porca/contraporca (*Double-Nut*) e coxins elastoméricos.',
      ],
      proxima: 'Na Aula 05-02 vamos entrar na engenharia pesada de tubulação VRF: Refnets, Vórtices de Dean e caixas BS de Recuperação de Calor.',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'Para evitar essa quebra de camada, exige-se distância de 500mm a 1000mm de qualquer obstáculo.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'As unidades cassete operam com bombas centrífugas internas capazes de elevar a água condensada verticalmente em 850 mm a 910 mm acima da bandeja.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'A linha de descarga do dreno deve subir verticalmente logo na saída da boia antes de inclinar horizontalmente com no mínimo 1% (1:100) de declive',
        },
        {
          campo: 'conteudo_html',
          trecho: 'comprimento menor que 250 mm (10 polegadas) e estar perfeitamente alinhados',
        },
        {
          campo: 'infobox_campo',
          trecho: 'Limite o uso de dutos flexíveis a ramais finais de no máximo 1,5 metros',
        },
      ],
    },
  ],
};
