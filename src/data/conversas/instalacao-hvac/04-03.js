// src/data/conversas/instalacao-hvac/04-03.js
// Roteiro "Papo de Balcão" (Padrão C.A.F.É. v2) — Curso de Instalação HVAC · Aula 04-03
// Todos os dados numéricos possuem âncora literal verificada por `npm run validar:conversas`.

export default {
  schema: 1,
  cursoId: 'instalacao-hvac',
  aulaId: '04-03',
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
      texto: 'Quinta-feira, 7h30. Corredor técnico de um prédio comercial. Bia segura um rolo de cabo par trançado blindado (STP) enquanto Juninho tenta passar o fio de dados dentro do mesmo conduíte grosso dos alimentadores trifásicos.',
    },
    {
      id: 'fala-1',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'animado',
      texto: 'Bia, sobrou uma folga ótima nesse eletroduto de força das condensadoras! Se eu empurrar o cabinho de comunicação do VRF aqui junto, a gente economiza uma tubulação inteira no corredor!',
    },
    {
      id: 'fala-2',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'alerta',
      texto: 'Puxa esse cabo de volta antes que ele vire rádio pirata, Ju! O inverter modula de **6% a 100%** com chaveamento PWM rápido e cria um campo pesado de interferência eletromagnética (**EMI**)!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'O compressor inverter ajusta continuamente sua rotação (modulando de 6% a 100% de sua frequência nominal, normalmente controlada em Hertz)',
      },
    },
    {
      id: 'fala-3',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'serio',
      texto: 'Colar cabo de dados em cabo de força injeta ruído nos pacotes digitais. A Mitsubishi, por exemplo, exige separação física mínima absoluta de **50 mm** entre cabos M-Net e fiação de força!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'A Mitsubishi Electric, por exemplo, exige uma separação física mínima absoluta de 50 mm entre cabos M-Net e fiação de força',
      },
    },
    {
      id: 'fala-4',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'didatico',
      texto: 'E olha a elegância do par trançado: girando em hélice, o ruído induz tensões iguais nos dois fios, que se cancelam no receptor diferencial — desde que fique na janela de **-7V e +12V** e você nunca destrance mais de **50 mm** no borne!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'que deve situar-se estritamente entre -7V e +12V.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Desfazer a trança do cabo por mais de 50 mm em bornes de conexão destrói essa simetria física',
        },
      ],
    },
    {
      id: 'aposta-1',
      tipo: 'escolha',
      pergunta: 'Você vai interligar 15 evaporadoras VRF num andar inteiro. Qual topologia de rede é obrigatória no barramento RS-485 e como a malha metálica (shield) do cabo blindado deve ser aterrada?',
      opcoes: [
        {
          id: 'a',
          texto: 'Ligar em estrela/T (puxando perninhas do corredor pra cada sala) e aterrar a malha metálica em todas as máquinas pra reforçar o terra.',
          reacao: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto: 'Duplo desastre! Emendas em T (*T-Tap*) criam ecos de reflexão que corrompem pacotes, e aterrar a malha nas duas pontas gera **Ground Loop** circulando corrente parasita na blindagem!',
            },
          ],
        },
        {
          id: 'b',
          texto: 'Topologia Daisy-Chain linear (entra e sai de placa em placa, com terminação no fim) e malha aterrada em ponto único (Single-Point Grounding na ODU).',
          ideal: true,
          reacao: [
            {
              quem: 'bia',
              emocao: 'animado',
              texto: 'Cirúrgico! **Daisy-Chain** elimina reflexões de sinal e o aterramento em **ponto único** drena o ruído EMI sem criar loop de terra!',
            },
          ],
        },
        {
          id: 'c',
          texto: 'Usar cabo paralelo flexível comum sem trança, compensando o ruído só aumentando a bitola do fio.',
          reacao: [
            {
              quem: 'bia',
              emocao: 'serio',
              texto: 'Bitola grossa não cancela campo magnético! Sem par trançado e blindagem (como o padrão **1,25 mm²** CVVS/CPEVS), o VRF trava em erro de rede!',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'A Mitsubishi M-Net exige estritamente o uso de cabos blindados de duas vias, bitola de 1,25 mm² (16 AWG), padrão CVVS/CPEVS.',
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
      texto: 'Fique atento ao fabricante: a Daikin DIII-NET roda em 16 VDC pulsado, enquanto a Mitsubishi M-Net exige cabo blindado de duas vias de **1,25 mm²** (16 AWG), padrão CVVS/CPEVS — e sempre em *Daisy-Chain* linear.',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'A Mitsubishi M-Net exige estritamente o uso de cabos blindados de duas vias, bitola de 1,25 mm² (16 AWG), padrão CVVS/CPEVS.',
      },
    },
    {
      id: 'fala-6',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'alerta',
      texto: 'E sabe por que falha de comunicação não é "só um errinho no display"? Se a evaporadora perder sincronia, a EEV pode travar aberta com o compressor acelerando e causar golpe de líquido (*slugging*)!',
      fonte: {
        campo: 'infobox_campo',
        trecho: 'A EEV pode travar aberta enquanto o compressor acelera, forçando o retorno de refrigerante líquido à sucção.',
      },
    },
    {
      id: 'fala-7',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'didatico',
      texto: 'E pra testar se o problema é a bobina do motor de passo da EEV, desconecte o plugue e use o ohmímetro: pinos adjacentes saudáveis medem entre **40 a 50 Ω**!',
      fonte: {
        campo: 'infobox_campo',
        trecho: 'meça a resistência com o ohmímetro nos terminais do plugue do motor de passo (normalmente pinos adjacentes exibem de 40 a 50',
      },
    },
    {
      id: 'fala-8',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'duvida',
      texto: 'Volta um segundo naquela janela de modo comum do RS-485 (**-7V** até **+12V**): de sete negativo até doze positivo, quantos volts de folga total o chip tem antes de queimar?',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'que deve situar-se estritamente entre -7V e +12V.',
      },
    },
    {
      id: 'fala-9',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'bem-humorado',
      texto: 'Boa pergunta de pegadinha de concurso, Ju! Cuidado com o sinal negativo na hora de fazer essa subtração na calculadora!',
    },
    {
      id: 'calc-1',
      tipo: 'calculadora',
      titulo: 'Conta de Eletrônica — Largura Total da Janela RS-485 (-7V a +12V)',
      formula: 'Amplitude_Vcm = Limite_Superior − Limite_Inferior',
      enunciado: 'O receptor diferencial RS-485 sobrevive estritamente entre **-7V e +12V** de tensão de modo comum — passou disso, entra em *latch-up* e torra o transceptor. Qual é a largura total (amplitude em volts) dessa janela de `-7` até `+12`?',
      leituras: [
        { rotulo: 'Limite Inferior (Vcm)', valor: '-7V' },
        { rotulo: 'Limite Superior (Vcm)', valor: '+12V' },
        { rotulo: 'Limite de Destrançamento', valor: '≤ 50 mm no borne' },
      ],
      unidade: 'V',
      respostaCorreta: 19,
      tolerancia: 0,
      opcoesRapidas: [5, 12, 19, 24],
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'que deve situar-se estritamente entre -7V e +12V.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Desfazer a trança do cabo por mais de 50 mm em bornes de conexão destrói essa simetria física',
        },
      ],
      explicacaoSucesso: [
        {
          quem: 'bia',
          emocao: 'animado',
          texto: 'Na mosca! `12 − (−7) = 12 + 7 =` **19** volts de largura total! Muita gente escorrega e responde 5 esquecendo o sinal negativo — mas no barramento, cada volt de loop de terra come essa margem!',
        },
      ],
      explicacaoErro: [
        {
          quem: 'simon',
          emocao: 'didatico',
          texto: 'Cuidado com o sinal negativo! De `-7` até `0` são `7` volts; de `0` até `+12` são mais `12` volts → `7 + 12 =` **19** volts de amplitude total!',
        },
      ],
    },
    {
      id: 'causo-1',
      tipo: 'causo',
      titulo: 'O "Pé de Galinha" de Emendas em T que Parou um Hotel de 40 Quartos',
      falas: [
        {
          quem: 'simon',
          emocao: 'serio',
          texto: 'Num hotel de 40 quartos, a equipe anterior quis poupar cabo de comunicação: puxou um fio só pelo corredor e saiu puxando derivações em "T" (*T-Tap*) com fita isolante pra cada suíte.',
        },
        {
          quem: 'bia',
          emocao: 'alerta',
          texto: 'Além das emendas em T devolverem ecos de reflexão (derrubando em erro U4 / 6607), eles destrançaram quase um palmo de fio nos bornes — muito acima do teto de **50 mm**!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'Desfazer a trança do cabo por mais de 50 mm em bornes de conexão destrói essa simetria física',
          },
        },
        {
          quem: 'marta',
          emocao: 'risada',
          texto: 'Deixa eu adivinhar: no meio da noite, quando o compressor acelerava até **100%** no calor, os 40 quartos desligavam juntos e a recepção virava sacrifício!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'O compressor inverter ajusta continuamente sua rotação (modulando de 6% a 100% de sua frequência nominal, normalmente controlada em Hertz)',
          },
        },
        {
          quem: 'simon',
          emocao: 'bem-humorado',
          texto: 'Exatamente! Só resolveu quando arrancamos o "pé de galinha" inteiro e passamos um cabo contínuo em *Daisy-Chain* entrando e saindo de placa em placa.',
        },
      ],
    },
    {
      id: 'mito-1',
      tipo: 'mitoVerdade',
      afirmacao: 'Quando o cabo de dados RS-485 precisa cruzar uma linha de força no forro, basta amarrar os dois juntinhos por alguns metros para ficarem alinhados.',
      verdade: false,
      explicacao: [
        {
          quem: 'simon',
          emocao: 'alerta',
          texto: 'Mito! Trecho paralelo maximiza o acoplamento indutivo. Respeite separação mínima (pelo menos **50 mm** no padrão M-Net) e, se precisar cruzar força, cruze sempre a 90 graus!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'A Mitsubishi Electric, por exemplo, exige uma separação física mínima absoluta de 50 mm entre cabos M-Net e fiação de força',
          },
        },
      ],
    },
    {
      id: 'mito-2',
      tipo: 'mitoVerdade',
      afirmacao: 'Na medição de bancada da bobina do motor de passo de uma EEV, pinos adjacentes saudáveis costumam apresentar resistência entre 40 a 50 Ω.',
      verdade: true,
      fonte: {
        campo: 'infobox_campo',
        trecho: 'meça a resistência com o ohmímetro nos terminais do plugue do motor de passo (normalmente pinos adjacentes exibem de 40 a 50',
      },
      explicacao: [
        {
          quem: 'bia',
          emocao: 'aprovando',
          texto: 'Verdade! Circuito aberto (OL) ou curto fora da janela de **40 a 50 Ω** denuncia bobina danificada fazendo a EEV perder passos.',
          fonte: {
            campo: 'infobox_campo',
            trecho: 'meça a resistência com o ohmímetro nos terminais do plugue do motor de passo (normalmente pinos adjacentes exibem de 40 a 50',
          },
        },
      ],
    },
    {
      id: 'filosofia-1',
      tipo: 'filosofia',
      titulo: 'Michael Faraday, a Gaiola e o Silêncio dos Nervos Digitais',
      falas: [
        {
          quem: 'bia',
          emocao: 'filosofico',
          texto: 'Michael Faraday — um ex-aprendiz de encadernador que mudou a história da eletricidade — provou que uma malha condutora protege o que está dentro contra campos elétricos externos. O seu cabo STP é uma Gaiola de Faraday em rolo!',
        },
        {
          quem: 'simon',
          emocao: 'filosofico',
          texto: 'Só que Faraday exige disciplina: se você aterrar a malha nas duas pontas ou deixar um palmo destrançado acima de **50 mm**, você transforma a gaiola protetora numa antena de ruído.',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'Desfazer a trança do cabo por mais de 50 mm em bornes de conexão destrói essa simetria física',
          },
        },
        {
          quem: 'juninho',
          emocao: 'pensativo',
          texto: 'De nada adianta o VRF ter um cérebro genial se os nervos dele estiverem cheios de chiado. *Daisy-Chain* limpo e ponto único de terra na veia!',
        },
      ],
      principio: 'Michael Faraday na rede VRF: a blindagem só protege quando respeita o Daisy-Chain e drena o ruído por um único ponto de terra.',
    },
    {
      id: 'desafio-1',
      tipo: 'quiz',
      enunciado: 'Por que a malha metálica (shield) do cabo blindado de comunicação VRF NUNCA deve ser aterrada simultaneamente nas carcaças das evaporadoras e da condensadora?',
      opcoes: [
        {
          id: 'a',
          texto: 'Porque pequenas diferenças de potencial entre terras distantes criam um Loop de Terra (Ground Loop), fazendo corrente parasita circular pela blindagem e induzir ruído no par de dados.',
          correta: true,
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Na mosca! A malha precisa manter continuidade ao longo da fila (isolada das carcaças das evaporadoras) e descarregar num **ponto único** na condensadora mestre.',
            },
          ],
        },
        {
          id: 'b',
          texto: 'Porque a malha de cobre derrete imediatamente ao tocar a carcaça metálica da evaporadora.',
          feedback: [
            {
              quem: 'bia',
              emocao: 'didatico',
              texto: 'Ela não derrete no toque — o problema é a corrente parasita contínua do *Ground Loop* corrompendo a conversa digital e elevando o potencial fora de **-7V e +12V**!',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'que deve situar-se estritamente entre -7V e +12V.',
              },
            },
          ],
        },
        {
          id: 'c',
          texto: 'Porque a norma proíbe aterrar blindagem em qualquer ponta; a malha deve sempre ficar 100% flutuante.',
          feedback: [
            {
              quem: 'simon',
              emocao: 'serio',
              texto: 'Malha solta dos dois lados vira antena flutuante! O segredo é aterrar em **ponto único** (ODU/mestre) e isolar a outra extremidade.',
            },
          ],
        },
      ],
    },
    {
      id: 'inspecao-1',
      tipo: 'inspecao',
      titulo: 'Inspeção de Rede VRF — Topologia Daisy-Chain e Blindagem',
      enunciado: 'Observe o slide da Masterclass de Cabeamento de Dados VRF/VRV e aponte a instalação imune a ruído EMI:',
      imagem: '/images/academia/hvac-instalacao/modulo04/modulo04-03/Modulo-04-03-VRF_VRV Data Wiring Masterclass-01.jpg',
      legendaImagem: 'Módulo 04-03 — Arquitetura RS-485, Daisy-Chain e Aterramento de Ponto Único',
      pontos: [
        {
          id: 'p1',
          rotulo: 'Cabo par trançado blindado em duto exclusivo (> 50 mm da força), Daisy-Chain puro, trança mantida até < 50 mm do borne e malha aterrada em ponto único.',
          correta: true,
          fonte: [
            {
              campo: 'conteudo_html',
              trecho: 'A Mitsubishi Electric, por exemplo, exige uma separação física mínima absoluta de 50 mm entre cabos M-Net e fiação de força',
            },
            {
              campo: 'conteudo_html',
              trecho: 'Desfazer a trança do cabo por mais de 50 mm em bornes de conexão destrói essa simetria física',
            },
          ],
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Comunicação cristalina! Sinal diferencial tranquilo dentro da janela de **-7V e +12V** sem perder um pacote!',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'que deve situar-se estritamente entre -7V e +12V.',
              },
            },
          ],
        },
        {
          id: 'p2',
          rotulo: 'Cabo paralelo sem blindagem junto da força trifásica, ligado em estrela (T-Tap) com malha aterrada nas duas pontas.',
          correta: false,
          feedback: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Combo do pesadelo: erro intermitente de comunicação, reflexões de onda e *Ground Loop*!',
            },
          ],
        },
      ],
    },
    {
      id: 'ref-1',
      tipo: 'referencia',
      texto: 'Consulte a matriz **DIII-NET vs. M-Net vs. RS-485**, a regra dos **50 mm** e o teste de bobina EEV (**40 a 50 Ω**) na aba **Bancada** (Tabelas).',
      alvo: { aba: 'tabelas' },
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'A Mitsubishi Electric, por exemplo, exige uma separação física mínima absoluta de 50 mm entre cabos M-Net e fiação de força',
        },
        {
          campo: 'infobox_campo',
          trecho: 'meça a resistência com o ohmímetro nos terminais do plugue do motor de passo (normalmente pinos adjacentes exibem de 40 a 50',
        },
      ],
    },
    {
      id: 'saideira',
      tipo: 'saideira',
      pontos: [
        '**Separação e Par Trançado:** duto exclusivo (mín. **50 mm** da força) e destrançamento menor que **50 mm** no borne.',
        '**Daisy-Chain + Ponto Único:** série pura sem derivações em T, terminação no fim e blindagem aterrada em **ponto único** (mantendo a janela **-7V e +12V**).',
        '**Diagnóstico de EEV:** pinos adjacentes da bobina no ohmímetro entre **40 a 50 Ω**.',
      ],
      proxima: 'Módulo 4 concluído! Supere o Desafio do Módulo 4 e prepare-se para o Módulo 5 (Comercial, VRF, Câmaras Frias e Estanqueidade Zero-Leak)!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'A Mitsubishi Electric, por exemplo, exige uma separação física mínima absoluta de 50 mm entre cabos M-Net e fiação de força',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Desfazer a trança do cabo por mais de 50 mm em bornes de conexão destrói essa simetria física',
        },
        {
          campo: 'conteudo_html',
          trecho: 'que deve situar-se estritamente entre -7V e +12V.',
        },
        {
          campo: 'infobox_campo',
          trecho: 'meça a resistência com o ohmímetro nos terminais do plugue do motor de passo (normalmente pinos adjacentes exibem de 40 a 50',
        },
      ],
    },
  ],
};
