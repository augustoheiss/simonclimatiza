// src/data/conversas/instalacao-hvac/01-02.js
// Roteiro "Papo de Balcão" (Padrão C.A.F.É. v2) — Curso de Instalação HVAC · Aula 01-02
// Todos os dados numéricos possuem âncora literal verificada por `npm run validar:conversas`.

export default {
  schema: 1,
  cursoId: 'instalacao-hvac',
  aulaId: '01-02',
  status: 'publicado',
  revisao: {
    tecnica: 'Simon Souza — Revisão Técnica Integral',
    data: '2026-12-05',
  },
  cenario: 'bancada-oficina',
  duracaoMin: 10,
  beats: [
    {
      id: 'cena-1',
      tipo: 'cena',
      texto: 'Terça-feira, 7h30. Bancada da oficina. Dona Marta chega trazendo uma garrafa térmica de café e flagra Juninho abraçando um tubo de cobre gelado de olhos fechados, como se estivesse ouvindo um segredo.',
    },
    {
      id: 'fala-1',
      tipo: 'fala',
      quem: 'marta',
      emocao: 'risada',
      texto: 'Gente, o Juninho virou vidente de tubulação ou tá abraçando o cano porque tá com saudade de alguém?',
    },
    {
      id: 'fala-2',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'bem-humorado',
      texto: 'Calma, Dona Marta! Um veterano da praça me garantiu que, se a sucção ficar geladinha igual lata de refrigerante suando na mão, a carga de gás tá perfeita!',
    },
    {
      id: 'fala-3',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'ironico',
      texto: 'O lendário método *"beer-can cold"* no dedômetro! Pra quem trabalha em split inverter, EEV e microcanal, carregar no chute da palma da mão é receita registrada pra assinar atestado de óbito do compressor.',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'As metodologias legadas do passado — o teste tátil "beer-can cold" nas linhas de sucção, o carregamento de refrigerante "por pressão" — foram definitivamente substituídas',
      },
    },
    {
      id: 'fala-4',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'didatico',
      texto: 'Antes de encostar sonda no cobre, precisa separar duas energias que o cliente confunde todo dia: **Calor Sensível** (o que muda o termômetro de bulbo seco) e **Calor Latente** (o que muda a fase da água — ou seja, tira umidade do ar).',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Calor sensível é a energia térmica que, quando adicionada ou removida, resulta em uma mudança diretamente quantificável na temperatura',
      },
    },
    {
      id: 'aposta-1',
      tipo: 'escolha',
      pergunta: 'Imagine dois lugares marcando exatamente 100°F no termômetro: um deserto seco no Arizona e uma sala de vapor a 100% de umidade relativa. Por que você quase desmaia na sala de vapor e aguenta bem melhor o deserto?',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Considere dois ambientes a 100°F: Deserto seco (Arizona): o suor evapora rapidamente → absorve calor latente massivo da pele → técnico se sente relativamente fresco apesar de 100°F. Sala de vapor (100% umidade relativa): o suor não pode evaporar',
      },
      opcoes: [
        {
          id: 'a',
          texto: 'Porque a 100% de umidade o ar está saturado: seu suor não evapora e não consegue roubar calor latente da pele.',
          ideal: true,
          fonte: {
            campo: 'conteudo_html',
            trecho: 'Sala de vapor (100% umidade relativa): o suor não pode evaporar → nenhum calor latente é absorvido',
          },
          reacao: [
            {
              quem: 'bia',
              emocao: 'animado',
              texto: 'Perfeito! No deserto a **100°F** o suor evapora na hora e rouba calor latente do seu corpo; a **100%** de umidade o ar rejeita mais vapor e você cozinha no próprio suor.',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'Deserto seco (Arizona): o suor evapora rapidamente → absorve calor latente massivo da pele → técnico se sente relativamente fresco apesar de 100°F. Sala de vapor (100% umidade relativa): o suor não pode evaporar',
              },
            },
          ],
        },
        {
          id: 'b',
          texto: 'Porque a água em suspensão no ar retém mais calor sensível e faz o termômetro marcar errado na sala úmida.',
          reacao: [
            {
              quem: 'simon',
              emocao: 'didatico',
              texto: 'O termômetro de bulbo seco marca os mesmos **100°F** nos dois lugares! Quem mudou o jogo foi o calor latente travado pela saturação do ar.',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'Considere dois ambientes a 100°F:',
              },
            },
          ],
        },
        {
          id: 'c',
          texto: 'Porque a pressão atmosférica na sala úmida impede o oxigênio de circular nos pulmões.',
          reacao: [
            {
              quem: 'marta',
              emocao: 'bem-humorado',
              texto: 'Calma, não virou topo do Everest! O sufoco é seu corpo tentando resfriar pelo suor sem o ar aceitar a evaporação.',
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
      texto: 'É exatamente por isso que máquina superdimensionada deixa o escritório "frio e úmido": ela derruba a temperatura sensível rápido demais e desliga o compressor antes de condensar a umidade nas aletas.',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'possuem tanta capacidade sensível que satisfazem o termostato antes de ter tempo de funcionamento para remover umidade, deixando os ocupantes "frios e úmidos".',
      },
    },
    {
      id: 'fala-6',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'didatico',
      texto: 'Agora traz esse mesmo rigor pros dois sinais vitais do ciclo: **Sobreaquecimento (SH)** na sucção garante vapor seco no compressor; **Subarrefecimento (SC)** na linha de líquido garante líquido puro sem *flash gas* antes da expansão.',
      fonte: {
        campo: 'conteudo_html',
        aulaRef: 'apresentacao',
        trecho: 'Subarrefecimento (líquido) garante que o fluido esteja totalmente condensado em líquido denso antes de atingir a válvula de expansão, evitando ebulição prematura (flash gas).',
      },
    },
    {
      id: 'fala-7',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'alerta',
      texto: 'E tatua esta regra no antebraço: em sistema com válvula **TXV/EEV**, você avalia a carga pelo **Subarrefecimento** (geralmente **10°F a 12°F** na plaqueta) — nunca pelo sobreaquecimento, porque a TXV abre mais para disfarçar a falta de gás!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Regra absoluta: Sistemas TXV devem ser carregados e avaliados usando Subarrefecimento — não sobreaquecimento. O alvo está na plaqueta de dados da unidade externa, geralmente 10°F a 12°F.',
      },
    },
    {
      id: 'fala-8',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'duvida',
      texto: 'Beleza: TXV se carrega por Subarrefecimento. Mas e nos aparelhos de orifício fixo (capilar ou pistão)? Aí eu miro sempre 10°F fixo de sobreaquecimento e corro pro abraço?',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'O conceito de carregar todo sistema para 10°F flat é um mito perigoso.',
      },
    },
    {
      id: 'fala-9',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'animado',
      texto: 'Nada de chute fixo! Em orifício fixo, o alvo de sobreaquecimento muda todo dia conforme o Bulbo Úmido interno (`WB`) e o Bulbo Seco externo (`DB`), pela fórmula oficial da matriz: `(3 × WB − 80 − DB) ÷ 2`. Bora calcular na prática!',
      fonte: {
        campo: 'tabelas_html',
        trecho: 'Fórmula: Target SH = (3 × WB − 80 − DB) ÷ 2',
      },
    },
    {
      id: 'calc-1',
      tipo: 'calculadora',
      titulo: 'Conta de Guardanapo — Sobreaquecimento Alvo (Orifício Fixo)',
      formula: 'Target SH = (3 × WB − 80 − DB) ÷ 2',
      enunciado: 'Você vai validar a carga de um sistema de orifício fixo numa tarde de verão. O psicrômetro lê **Bulbo Úmido interno (WB) = 66°F** e **Bulbo Seco externo (DB) = 90°F**. Aplicando `Target SH = (3 × WB − 80 − DB) ÷ 2`, qual é o Sobreaquecimento Alvo em **°F**?',
      leituras: [
        { rotulo: 'WB Interior (Bulbo Úmido)', valor: '66°F' },
        { rotulo: 'DB Exterior (Bulbo Seco)', valor: '90°F' },
        { rotulo: 'Alerta de Slugging', valor: '< 5°F' },
      ],
      unidade: '°F',
      respostaCorreta: 14,
      tolerancia: 0.5,
      opcoesRapidas: [8, 11, 14, 17],
      fonte: [
        {
          campo: 'tabelas_html',
          trecho: 'Bulbo Seco Exterior (°F) WB Interior 62°F WB Interior 64°F WB Interior 66°F WB Interior 68°F 80 13 16 19 22 90 8 11 14 17',
        },
        {
          campo: 'tabelas_html',
          trecho: 'Fórmula: Target SH = (3 × WB − 80 − DB) ÷ 2',
        },
        {
          campo: 'tabelas_html',
          trecho: 'Valores abaixo de 5°F indicam risco extremo de slugging do compressor.',
        },
      ],
      explicacaoSucesso: [
        {
          quem: 'bia',
          emocao: 'animado',
          texto: 'Cravou! `3 × 66 = 198`; tira `80` fica `118`; tira `90` sobra `28`; divide por `2` = **14°F** (tolerância **±2°F**). Se tivesse forçado 10°F flat no chute, teria sobrecarregado a máquina!',
          fonte: [
            {
              campo: 'tabelas_html',
              trecho: 'Fórmula: Target SH = (3 × WB − 80 − DB) ÷ 2 | Tolerância: ±2°F',
            },
            {
              campo: 'tabelas_html',
              trecho: '90 8 11 14 17',
            },
            {
              campo: 'conteudo_html',
              trecho: 'O conceito de carregar todo sistema para 10°F flat é um mito perigoso.',
            },
          ],
        },
      ],
      explicacaoErro: [
        {
          quem: 'simon',
          emocao: 'alerta',
          texto: 'Vamos passo a passo: `3 × 66 = 198`. Depois `198 − 80 − 90 = 28`. Divide `28` por `2` e você chega exatamente nos **14** da matriz oficial (WB 66°F com DB 90°F)!',
          fonte: {
            campo: 'tabelas_html',
            trecho: 'Bulbo Seco Exterior (°F) WB Interior 62°F WB Interior 64°F WB Interior 66°F WB Interior 68°F 80 13 16 19 22 90 8 11 14 17',
          },
        },
      ],
    },
    {
      id: 'causo-1',
      tipo: 'causo',
      titulo: 'O Recolhimento de Gás que Virou Balão na Condensadora Microcanal',
      falas: [
        {
          quem: 'simon',
          emocao: 'serio',
          texto: 'Mês passado fui dar socorro numa loja de shopping. Um colega experiente de split antigo foi trocar o evaporador de uma máquina moderna de serpentina microcanal e mandou fazer *pump down* pra "guardar o gás na condensadora".',
        },
        {
          quem: 'juninho',
          emocao: 'surpreso',
          texto: 'Ué, Simon, em condensadora convencional a gente fecha a válvula de líquido e recolhe. O que deu errado na microcanal?',
        },
        {
          quem: 'bia',
          emocao: 'alerta',
          texto: 'Física de volume puro! Serpentinas microcanal possuem volume interno até **49%** menor que as convencionais de cobre. Enfiar a carga inteira ali dentro vira pressão hidráulica que estufa e rompe os tubos planos de alumínio!',
          fonte: {
            campo: 'infobox_campo',
            trecho: 'Serpentinas microcanal possuem volume interno até 49% menor que serpentinas convencionais de cobre. Tentar forçar a carga inteira do sistema para dentro do condensador microcanal fará a pressão hidráulica exceder o limiar de ruptura dos tubos planos de alumínio',
          },
        },
        {
          quem: 'marta',
          emocao: 'ironico',
          texto: 'Ou seja: tentou economizar vinte minutos de recolhedora e ganhou de brinde uma condensadora nova pra pagar do bolso.',
        },
      ],
    },
    {
      id: 'mito-1',
      tipo: 'mitoVerdade',
      afirmacao: 'Calor latente muda o estado físico da água (evaporação ou condensação) sem mexer nem um décimo no termômetro de bulbo seco.',
      verdade: true,
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Calor latente representa a energia térmica necessária para facilitar uma mudança de fase física — sólido para líquido (fusão), líquido para gás (evaporação), gás para líquido (condensação) — sem nenhuma mudança na temperatura sensível.',
      },
      explicacao: [
        {
          quem: 'bia',
          emocao: 'aprovando',
          texto: 'Verdade! Toda a energia entra na quebra ou formação de ligações entre moléculas — é a magia invisível que seca o ar úmido da sala.',
        },
      ],
    },
    {
      id: 'mito-2',
      tipo: 'mitoVerdade',
      afirmacao: 'Carregar todo sistema de orifício fixo para 10°F fixos de sobreaquecimento funciona bem em qualquer clima do ano.',
      verdade: false,
      fonte: {
        campo: 'conteudo_html',
        trecho: 'O conceito de carregar todo sistema para 10°F flat é um mito perigoso.',
      },
      explicacao: [
        {
          quem: 'simon',
          emocao: 'alerta',
          texto: 'Mito perigoso! Em dia seco e muito quente, o alvo pode cair tanto que qualquer erro joga o sobreaquecimento abaixo de **5°F**, abrindo a porta para golpe de líquido (*slugging*) no compressor.',
          fonte: {
            campo: 'tabelas_html',
            trecho: 'Valores abaixo de 5°F indicam risco extremo de slugging do compressor.',
          },
        },
      ],
    },
    {
      id: 'filosofia-1',
      tipo: 'filosofia',
      titulo: 'Lord Kelvin Contra o Dedômetro',
      falas: [
        {
          quem: 'bia',
          emocao: 'filosofico',
          texto: 'Lord Kelvin — o próprio sujeito que deu nome à escala absoluta de temperatura — dizia que, se você não consegue expressar o que fala em números, seu conhecimento ainda é pobre e insatisfatório.',
        },
        {
          quem: 'simon',
          emocao: 'filosofico',
          texto: 'Traduzindo Kelvin pro balcão: a mão humana foi feita pra segurar chave e cumprimentar cliente honesto, não pra chutar saturação de refrigerante. Sonda no cobre é fato; "tá geladinho" é palpite.',
        },
        {
          quem: 'juninho',
          emocao: 'bem-humorado',
          texto: 'Pobre da minha mão esquerda, acabou de ser demitida do cargo de termômetro oficial. Bem-vindo, termopar de pinça!',
        },
      ],
      principio: 'Lord Kelvin na bancada: sensação na palma da mão é opinião; sonda isolada no cobre é ciência.',
    },
    {
      id: 'desafio-1',
      tipo: 'quiz',
      enunciado: 'Uma clínica médica reclama que o termostato bate a temperatura pedida rapidinho, mas pacientes e médicos sentem o ar "frio, pegajoso e com cheiro de umidade". Qual é o diagnóstico termodinâmico?',
      opcoes: [
        {
          id: 'a',
          texto: 'Equipamento superdimensionado: abate o calor sensível depressa demais e desliga antes de remover calor latente suficiente na serpentina.',
          correta: true,
          feedback: [
            {
              quem: 'bia',
              emocao: 'animado',
              texto: 'Exato! Sem tempo contínuo de serpentina fria abaixo do ponto de orvalho, o ar esfria mas continua encharcado de vapor d’água.',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'Esta analogia explica por que equipamentos superdimensionados falham: possuem tanta capacidade sensível que satisfazem o termostato antes de ter tempo de funcionamento para remover umidade, deixando os ocupantes "frios e úmidos".',
              },
            },
          ],
        },
        {
          id: 'b',
          texto: 'Falta de gás leve na linha, que faz o aparelho puxar só umidade sem conseguir baixar a temperatura.',
          feedback: [
            {
              quem: 'simon',
              emocao: 'serio',
              texto: 'Ao contrário: o enunciado diz que o termostato está batendo a temperatura rápido demais! O problema é sobra de capacidade sensível cortando o tempo de desumidificação.',
            },
          ],
        },
        {
          id: 'c',
          texto: 'Excesso de remoção de calor latente que saturou o dreno e devolveu vapor para a sala.',
          feedback: [
            {
              quem: 'bia',
              emocao: 'didatico',
              texto: 'Se tivesse removido calor latente em excesso, o ar estaria seco demais — jamais pegajoso e úmido.',
            },
          ],
        },
      ],
    },
    {
      id: 'inspecao-1',
      tipo: 'inspecao',
      titulo: 'Inspeção de Diagnóstico — Matriz dos 4 Quadrantes',
      enunciado: 'Olhando para os sinais vitais do ciclo na Matriz dos 4 Quadrantes, qual assinatura crava **Subcarga (Vazamento)** no Quadrante Q1?',
      imagem: '/images/academia/hvac-instalacao/modulo01/modulo01-02/Module01-02-HVAC Thermodynamics Training Guide-01.jpg',
      legendaImagem: 'Módulo 01-02 — Sinais Vitais: Sobreaquecimento e Subarrefecimento',
      pontos: [
        {
          id: 'p1',
          rotulo: 'Q1: Sobreaquecimento Alto (↑) e Subarrefecimento Baixo (↓) — evaporador faminto e condensador sem coluna líquida de reserva.',
          correta: true,
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Na mosca! Evaporador passando fome sobe o SH; condensador vazio derruba o SC. Essa dupla entrega vazamento na hora.',
            },
          ],
        },
        {
          id: 'p2',
          rotulo: 'Q2: Sobreaquecimento Baixo (↓) e Subarrefecimento Alto (↑) — fluido empilhado no condensador e encharcando a sucção.',
          correta: false,
          feedback: [
            {
              quem: 'bia',
              emocao: 'serio',
              texto: 'Esse é o Quadrante Q2: assinatura clássica de **Sobrecarga** (excesso de fluido), exatamente o oposto de vazamento!',
            },
          ],
        },
      ],
    },
    {
      id: 'ref-1',
      tipo: 'referencia',
      texto: 'Consulte a **Matriz Dinâmica de Sobreaquecimento** e a tabela de alvos por tipo de sistema na aba **Bancada** (Tabelas).',
      alvo: { aba: 'tabelas' },
    },
    {
      id: 'saideira',
      tipo: 'saideira',
      pontos: [
        '**Sensível vs. Latente:** sensível mexe no termômetro; latente tira a água do ar e dá conforto real.',
        '**TXV vs. Orifício Fixo:** TXV/EEV se avalia por **Subarrefecimento** (típico **10°F a 12°F**); orifício fixo exige cálculo dinâmico `(3 × WB − 80 − DB) ÷ 2` e alerta total abaixo de **5°F**.',
        '**Respeito à microcanal:** volume até **49%** menor — jamais faça *pump down* cego nesse tipo de condensadora.',
      ],
      proxima: 'Na Aula 01-03 vamos abrir os cilindros de rosca esquerda e encarar a química dos novos fluidos A2L (R-32 e R-454B) e do óleo POE.',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'O alvo está na plaqueta de dados da unidade externa, geralmente 10°F a 12°F.',
        },
        {
          campo: 'tabelas_html',
          trecho: 'Valores abaixo de 5°F indicam risco extremo de slugging do compressor.',
        },
        {
          campo: 'infobox_campo',
          trecho: 'Serpentinas microcanal possuem volume interno até 49% menor que serpentinas convencionais de cobre.',
        },
      ],
    },
  ],
};
