// src/data/conversas/tvrpro/2.js
// Roteiro "Papo de Balcão" (Padrão C.A.F.É. v2) — Instalação e Comissionamento TVR Pro DC Inverter · Aula 02
// Todos os dados numéricos possuem âncora literal verificada por `npm run validar:conversas`.

export default {
  schema: 1,
  cursoId: 'tvrpro',
  aulaId: '2',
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
      texto: 'Terça-feira, 7h30. Cobertura de um data center corporativo. O projetista novato acaba de dimensionar a central TVR Pro com folga de simultaneidade de cento e trinta por cento — e ainda deixou a condensadora encostada num paredão sem base elevada nem drenagem.',
    },
    {
      id: 'fala-1',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'alerta',
      texto: 'Ei, para esse projeto! Em escritório com salas alternadas o **TVR Pro** aceita simultaneidade até **130%**, mas em **data center** onde tudo roda no máximo ao mesmo tempo, o limite é cravado **≤ 100%** — senão o servidor ferve!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'a capacidade total das unidades internas pode atingir até 130% da capacidade combinada da unidade externa. ◦ Alerta Crítico: Em ambientes de alta carga térmica constante, clima extremo, ou onde todas as unidades operam na potência máxima juntas (como em data centers), a capacidade total das internas deve ser obrigatoriamente ≤100% da externa.',
      },
    },
    {
      id: 'fala-2',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'animado',
      texto: 'E olha a força da escala modular do **TVR Pro**: combinando módulos externos em um único sistema unificado, você alcança até **90HP** e gerencia simultaneamente até **64 unidades internas** com um só coração mecânico!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'alcança uma capacidade monstruosa de até 90HP. ◦ A grande regra de ouro é que um único sistema modular TVR Pro suporta o gerenciamento simultâneo de até 64 unidades internas conectadas.',
      },
    },
    {
      id: 'fala-3',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'serio',
      texto: 'Agora olha a fundação física que o pessoal esquece: a base de concreto precisa ter altura mínima obrigatória de **200mm**, superfície **100%** plana, borracha antivibração espessa, chumbadores **M12** e vala perimetral de drenagem!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'A base de concreto é absolutamente crítica: deve ter uma altura obrigatória de no mínimo 200mm. ◦ A base precisa ter uma superfície 100% plana para distribuir o peso, com isolamento de borracha espessa para anular vibrações e fixação usando parafusos de ancoragem M12. Uma vala perimetral de drenagem também deve ser construída.',
      },
    },
    {
      id: 'fala-4',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'didatico',
      texto: 'E o entorno manda na vida da máquina: frente livre acima de 1 metro pro ar sair, longe de ondas eletromagnéticas e gases sulfurosos corrosivos, entrada de ar nunca virada pro vento principal — e defletores de vento/neve sem estrangular a vazão!',
    },
    {
      id: 'fala-5',
      tipo: 'fala',
      quem: 'marta',
      emocao: 'bem-humorado',
      texto: 'Construir prédio chique e economizar cinco sacos de cimento na base de **200mm** é igual comprar caminhão novo e estacionar na lama: a vibração e a água parada cobram a conta rapidinho!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'altura obrigatória de no mínimo 200mm.',
      },
    },
    {
      id: 'aposta-1',
      tipo: 'escolha',
      pergunta: 'Você recebeu dois projetos no mesmo dia: (1) um prédio de escritórios com salas de reunião alternadas e (2) uma sala de servidores (data center) operando 24h a plena carga. Qual regra de simultaneidade aplicar em cada um?',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'até 130% da capacidade combinada da unidade externa. ◦ Alerta Crítico: Em ambientes de alta carga térmica constante, clima extremo, ou onde todas as unidades operam na potência máxima juntas (como em data centers), a capacidade total das internas deve ser obrigatoriamente ≤100% da externa.',
      },
      opcoes: [
        {
          id: 'a',
          texto: 'No escritório com zonas alternadas, pode aproveitar simultaneidade de até 130%; no data center de carga constante simultânea, manter obrigatoriamente ≤ 100% da capacidade externa.',
          ideal: true,
          reacao: [
            {
              quem: 'bia',
              emocao: 'animado',
              texto: 'Engenharia de projeto afinada! Simultaneidade até **130%** otimiza investimento quando a carga passeia pelo prédio — mas onde tudo pede frio junto, o teto é **≤ 100%** sem exceção!',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'até 130% da capacidade combinada da unidade externa',
              },
            },
          ],
        },
        {
          id: 'b',
          texto: 'Aplicar 130% nos dois projetos porque o compressor DC Inverter sempre entrega 30% a mais de potência contínua.',
          reacao: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto: 'Mito perigoso! O compressor não inventa energia do nada: se todas as internas de um data center pedirem máximo juntas sob **130%**, o sistema divide a capacidade e nenhuma sala segura o setpoint!',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'até 130% da capacidade combinada',
              },
            },
          ],
        },
        {
          id: 'c',
          texto: 'Conectar mais de 64 evaporadoras em um único módulo de 90HP para compensar o calor do data center.',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'capacidade monstruosa de até 90HP. ◦ A grande regra de ouro é que um único sistema modular TVR Pro suporta o gerenciamento simultâneo de até 64 unidades internas',
          },
          reacao: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'O limite físico de endereçamento e gestão de um sistema modular TVR Pro é de no máximo **64 unidades internas** — passou disso, precisa dividir em dois sistemas!',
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
      texto: 'Olha a tabelinha do infográfico ligando capacidade externa ao máximo de evaporadoras: conforme os módulos externos escalam até a faixa máxima (**90HP**), o sistema abre espaço até o teto de **64 unidades internas**!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'capacidade monstruosa de até 90HP. ◦ A grande regra de ouro é que um único sistema modular TVR Pro suporta o gerenciamento simultâneo de até 64 unidades internas',
      },
    },
    {
      id: 'fala-7',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'serio',
      texto: 'E cuidado com o vento de frente na cobertura: se a entrada de ar da condensadora ficar contra o vento predominante, o ventilador briga contra a rajada, perde troca térmica e pode entrar em sobrecarga!',
    },
    {
      id: 'fala-8',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'curioso',
      texto: 'Agora abre o infográfico da Aula 02 pra checar a base de **200mm**, a tabela de conectividade até **64** internas e a regra de **130% vs. 100%** — e já prepara a calculadora pra dimensionar um escritório na regra dos **130%**!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'mínimo 200mm.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'até 130% da capacidade combinada da unidade externa',
        },
        {
          campo: 'conteudo_html',
          trecho: 'obrigatoriamente ≤100% da externa.',
        },
      ],
    },
    {
      id: 'fala-9',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'animado',
      texto: 'Agora sim eu quero calcular a soma real das evaporadoras em simultaneidade — chega de só repetir o número de cabeça!',
    },
    {
      id: 'inspecao-1',
      tipo: 'inspecao',
      titulo: 'Inspeção de Escala e Fundação — Modularidade TVR Pro e Base de 200mm',
      enunciado: 'Examine o infográfico da Aula 02 e marque a alternativa **correta** sobre modularidade, simultaneidade e requisitos da base física:',
      imagem: '/images/academia/tvrpro/aula02/infografico.jpg',
      legendaImagem: 'Infográfico Aula 02 — Modularidade, Capacidade e Instalação TVR Pro',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'mínimo 200mm.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'até 130% da capacidade combinada',
        },
        {
          campo: 'conteudo_html',
          trecho: 'obrigatoriamente ≤100% da externa.',
        },
      ],
      pontos: [
        {
          id: 'p1',
          rotulo: 'Suporta até 64 internas, simultaneidade de até 130% (≤ 100% em carga total contínua), base de concreto ≥ 200mm plana com borracha e chumbadores M12, frente livre e protetores de vento/neve.',
          correta: true,
          feedback: [
            {
              quem: 'bia',
              emocao: 'animado',
              texto: 'Projeto gabaritado! Do teto de **64** internas até a borracha e os parafusos **M12** na base de **200mm**!',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'mínimo 200mm.',
              },
            },
          ],
        },
        {
          id: 'p2',
          rotulo: 'A base de concreto pode ter qualquer altura desde que inclinada, sem borracha antivibração e com a frente encostada na parede para bloquear o vento.',
          correta: false,
          feedback: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto: 'Base precisa ser **100%** plana com altura mínima de **200mm**, borracha espessa, **M12** e frente livre acima de 1 metro pro ar circular!',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'altura obrigatória de no mínimo 200mm. ◦ A base precisa ter uma superfície 100% plana',
              },
            },
          ],
        },
        {
          id: 'p3',
          rotulo: 'O limite de 130% aplica-se especialmente a data centers e ambientes de carga térmica constante 24 horas.',
          correta: false,
          feedback: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'É justamente o oposto! Em data center ou carga simultânea constante, o limite é rigorosamente **≤ 100%**!',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'obrigatoriamente ≤100% da externa.',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'calc-1',
      tipo: 'calculadora',
      titulo: 'Matemática da Simultaneidade — Teto de Evaporadoras sob Regra de 130%',
      formula: 'Capacidade Máxima de Internas = Capacidade Externa × 1,30',
      enunciado: 'Um prédio de escritórios com uso alternado entre salas e auditório terá uma central externa TVR Pro de **30** cavalos. Aplicando o limite inteligente de simultaneidade de **130%**, qual é a soma máxima de evaporadoras (em **cavalos**) permitida?',
      leituras: [
        { rotulo: 'Capacidade Externa Instalada', valor: '30 cavalos' },
        { rotulo: 'Fator de Simultaneidade (Escritório)', valor: '130% (× 1,30)' },
        { rotulo: 'Alerta (Data Center / Carga Contínua)', valor: 'Limite cai para ≤ 100%' },
      ],
      unidade: 'cavalos',
      respostaCorreta: 39,
      tolerancia: 0.5,
      opcoesRapidas: [23, 30, 39, 45],
      fonte: {
        campo: 'conteudo_html',
        trecho: 'limite inteligente de 130%. Em edifícios corporativos ou residenciais com zonas diversas, a carga varia, o que significa que a capacidade total das unidades internas pode atingir até 130% da capacidade combinada da unidade externa. ◦ Alerta Crítico: Em ambientes de alta carga térmica constante, clima extremo, ou onde todas as unidades operam na potência máxima juntas (como em data centers), a capacidade total das internas deve ser obrigatoriamente ≤100% da externa.',
      },
      explicacaoSucesso: [
        {
          quem: 'simon',
          emocao: 'animado',
          texto: 'Na mosca! `30 × 1,30 = 39` cavalos em evaporadoras conectadas numa externa de 30 — economia real de investimento no escritório! Mas se fosse data center, travaria em 30 (**≤ 100%**)!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'obrigatoriamente ≤100% da externa.',
          },
        },
      ],
      explicacaoErro: [
        {
          quem: 'bia',
          emocao: 'didatico',
          texto: 'Multiplique `30` por `1,30` (**130%**): `30 + 9 = 39` cavalos de soma máxima nas unidades internas!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'limite inteligente de 130%.',
          },
        },
      ],
    },
    {
      id: 'causo-1',
      tipo: 'causo',
      titulo: 'A Condensadora Sem Base Que Virou Fonte de Enchente e Vibração no Último Andar',
      falas: [
        {
          quem: 'simon',
          emocao: 'serio',
          texto: 'Num condomínio comercial, assentaram um módulo pesado de TVR Pro direto na laje impermeabilizada — sem base de **200mm**, sem borracha antivibração e sem vala de drenagem!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'altura obrigatória de no mínimo 200mm.',
          },
        },
        {
          quem: 'bia',
          emocao: 'alerta',
          texto: 'No primeiro temporal, a água empoçou no chassi enferrujando a base; e no primeiro verão, a vibração passava direto pra laje fazendo a sala da diretoria abaixo parecer turbina de avião!',
        },
        {
          quem: 'marta',
          emocao: 'pensativo',
          texto: 'Tiveram que recolher o gás, guinchar a máquina pro lado, concretar a base de **200mm** com vala e borracha e refazer tudo — custou cinco vezes mais do que fazer certo de primeira!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'altura obrigatória de no mínimo 200mm.',
          },
        },
      ],
    },
    {
      id: 'mito-1',
      tipo: 'mitoVerdade',
      afirmacao: 'Defletores de vento e protetores de neve são apenas acessórios estéticos opcionais que podem ser instalados fechando a saída de ar da condensadora.',
      verdade: false,
      explicacao: [
        {
          quem: 'simon',
          emocao: 'alerta',
          texto: 'Mito duplo! Eles são armaduras de sobrevivência contra sufocamento e congelamento — mas precisam ser projetados sem jamais estrangular o fluxo de ar nominal!',
        },
      ],
    },
    {
      id: 'mito-2',
      tipo: 'mitoVerdade',
      afirmacao: 'Um único sistema modular TVR Pro pode atingir até 90HP combinando módulos externos e gerenciar até 64 unidades internas simultaneamente.',
      verdade: true,
      fonte: {
        campo: 'conteudo_html',
        trecho: 'capacidade monstruosa de até 90HP. ◦ A grande regra de ouro é que um único sistema modular TVR Pro suporta o gerenciamento simultâneo de até 64 unidades internas conectadas.',
      },
      explicacao: [
        {
          quem: 'bia',
          emocao: 'aprovando',
          texto: 'Verdade! Essa modularidade reduz drasticamente o espaço de casa de máquinas e centraliza andares inteiros num só coração mecânico!',
        },
      ],
    },
    {
      id: 'filosofia-1',
      tipo: 'filosofia',
      titulo: 'Vitrúvio e a Fundação Que Ninguém Vê — Mas Sustenta Tudo',
      falas: [
        {
          quem: 'marta',
          emocao: 'filosofico',
          texto: 'Há dois mil anos, o arquiteto romano Vitrúvio ensinou que nenhuma construção sobrevive sem *firmitas* — solidez de base. Sem fundação firme, a tecnologia mais cara balança.',
        },
        {
          quem: 'simon',
          emocao: 'filosofico',
          texto: 'Uma base de **200mm** nivelada com borracha, chumbadores **M12**, drenagem e espaço livre parece "obra de pedreiro" — mas é o que deixa uma central de **90HP** rodar silenciosa por vinte anos.',
          fonte: [
            {
              campo: 'conteudo_html',
              trecho: 'mínimo 200mm.',
            },
            {
              campo: 'conteudo_html',
              trecho: 'até 90HP.',
            },
          ],
        },
      ],
      principio: 'Vitrúvio na cobertura: respeite a física do local (base 200mm, M12, borracha e fluxo de ar) e ajuste a simultaneidade à realidade térmica do prédio.',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'mínimo 200mm.',
      },
    },
    {
      id: 'desafio-1',
      tipo: 'quiz',
      enunciado: 'Antes de assentar uma central modular TVR Pro na cobertura de um edifício comercial exposto a ventos fortes, qual checklist de fundação e entorno garante conformidade total?',
      opcoes: [
        {
          id: 'a',
          texto: 'Base de concreto sólida ≥ 200mm e 100% plana, borracha antivibração espessa, chumbadores M12, vala perimetral de drenagem, frente livre > 1m longe de gases corrosivos/EMI e entrada protegida contra vento predominante.',
          correta: true,
          fonte: [
            {
              campo: 'conteudo_html',
              trecho: 'altura obrigatória de no mínimo 200mm. ◦ A base precisa ter uma superfície 100% plana',
            },
          ],
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Padrão de ouro TVR Pro! Silêncio estrutural, drenagem limpa e troca térmica garantida mesmo em dia de vendaval!',
            },
          ],
        },
        {
          id: 'b',
          texto: 'Apoiar a condensadora direto na manta asfáltica sem parafusos para facilitar futuras movimentações e virar a tomada de ar diretamente contra o vento principal.',
          feedback: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Vento de frente prejudica o ventilador e assentar sem base de **200mm** nem **M12** transmite vibração e rasga a impermeabilização da laje!',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'mínimo 200mm.',
              },
            },
          ],
        },
        {
          id: 'c',
          texto: 'Instalar a condensadora dentro de uma área fechada com gases sulfurosos industriais e sem drenagem, reduzindo o espaço frontal.',
          feedback: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto: 'Gases sulfurosos corroem as aletas rapidamente e falta de frente livre (> 1m) causa recirculação de ar quente e desarme constante!',
            },
          ],
        },
      ],
    },
    {
      id: 'ref-1',
      tipo: 'referencia',
      texto: 'Revise os 12 slides de modularidade, simultaneidade e projeto de fundação da Aula 02 na aba **Conteúdo Técnico**.',
      alvo: { aba: 'conteudo' },
    },
    {
      id: 'saideira',
      tipo: 'saideira',
      pontos: [
        '**Escala TVR Pro:** módulos combinados até **90HP** comandando até **64 unidades internas** em um único coração mecânico.',
        '**Simultaneidade Com Critério:** até **130%** em prédios de carga variada; obrigatoriamente **≤ 100%** em data centers ou carga simultânea constante!',
        '**Fundação Padrão Ouro:** base de concreto **≥ 200mm** (**100%** plana), borracha espessa, **M12**, vala de drenagem, frente livre > 1m e proteção contra vento/corrosão.',
      ],
      proxima: 'Na Aula 03 vamos subir as prumadas de cobre: limites de 1.000m, desnível de 90m/110m, sifões de óleo a cada 10m e a regra implacável dos 10º nas Refnets!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'capacidade monstruosa de até 90HP.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'até 130% da capacidade combinada da unidade externa',
        },
        {
          campo: 'conteudo_html',
          trecho: 'obrigatoriamente ≤100% da externa.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'mínimo 200mm. ◦ A base precisa ter uma superfície 100% plana',
        },
      ],
    },
  ],
};
