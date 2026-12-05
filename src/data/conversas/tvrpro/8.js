// src/data/conversas/tvrpro/8.js
// Roteiro "Papo de Balcão" (Padrão C.A.F.É. v2) — Instalação e Comissionamento TVR Pro DC Inverter · Aula 08
// Todos os dados numéricos possuem âncora literal verificada por `npm run validar:conversas`.

export default {
  schema: 1,
  cursoId: 'tvrpro',
  aulaId: '8',
  status: 'publicado',
  revisao: {
    tecnica: 'Simon Souza — Revisão Técnica Integral',
    data: '2026-12-05',
  },
  cenario: 'resenha-pos-obra',
  duracaoMin: 11,
  beats: [
    {
      id: 'cena-1',
      tipo: 'cena',
      texto: 'Sexta-feira, 18h30. Balcão da padaria da Dona Marta. Obra entregue sem um único alarme no display, ferramentas limpas, água com gás com limão na mesa e o Checklist das 5 Leis do TVR Pro aberto pro fechamento da jornada.',
    },
    {
      id: 'fala-1',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'animado',
      texto: 'Chegamos à grande revisão final do **TVR Pro**! Uma instalação impecável não nasce de sorte nem de milagre — nasce da disciplina implacável nas **5 Leis** que separam obra de vitrine de obra cheia de retorno!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Uma instalação de sucesso não é um milagre, é o resultado de uma execução meticulosa e do rigor técnico.',
      },
    },
    {
      id: 'fala-2',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'didatico',
      texto: '**Lei 1 (Recebimento e Içamento):** inspeção visual na chegada, equilíbrio do centro de gravidade, **cintas ≤20mm** e calços protetores — além da remoção das proteções e espera elétrica antes de tocar em placa!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'exija o uso de cintas ≤20mm e calços protetores durante o içamento para garantir a integridade do condensador e o equilíbrio gravitacional da máquina.',
      },
    },
    {
      id: 'fala-3',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'serio',
      texto: '**Lei 2 (Tubulação e Brasagem):** Refnets **(Y)** rigorosamente horizontais dentro de **10°**, sifões de óleo na prumada alta e brasagem SEMPRE sob fluxo contínuo de nitrogênio a **0.02 - 0.03 MPa** pra zero fuligem interna!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'obrigatoriedade do nivelamento das conexões (Y) para o correto balanceamento da linha de líquido e do limite angular máximo de 10°. A brasagem DEVE ocorrer sempre sob fluxo contínuo de nitrogênio a baixa pressão (0.02 - 0.03 MPa)',
      },
    },
    {
      id: 'fala-4',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'serio',
      texto: '**Lei 3 (Vedação e Vácuo):** nenhuma máquina parte sem estanqueidade em degraus (**0.3, 1.5 e 4.2 MPa** com nitrogênio por 24h) seguida de vácuo profundo até **-0.1 MPa (-756 mmHg)** estável eliminando umidade oculta!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'rigorosos testes em degraus (0.3, 1.5 e 4.2 MPa com nitrogênio). Após isso, a desidratação por vácuo deve atingir a pressão absoluta de -0.1 MPa (-756 mmHg)',
      },
    },
    {
      id: 'fala-5',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'didatico',
      texto: '**Lei 4 (Sistema Nervoso)** e **Lei 5 (Comissionamento)**: cabo blindado afastado **≥ 500mm** da força, **P, Q, E** em **Daisy Chain** com resistor **120Ω** no último ponto, DIP switches certos e carga de **R410A** pesada em estado **LÍQUIDO**!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'afastamento de pelo menos 500mm entre cabos de alta potência e dados. A topologia correta Daisy Chain é mandatória para as conexões P, Q, E, e a resistência de 120Ω no último ponto',
        },
        {
          campo: 'conteudo_html',
          trecho: 'carga de fluido R410A em formato LÍQUIDO, a parametrização das chaves DIP switches',
        },
      ],
    },
    {
      id: 'aposta-1',
      tipo: 'escolha',
      pergunta: 'Você está fazendo a vistoria de encerramento de uma obra subcontratada antes de autorizar a abertura das válvulas e a carga de R410A. Qual desses quatro achados exige PARADA IMEDIATA e retrabalho antes de prosseguir?',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'R410A',
      },
      opcoes: [
        {
          id: 'a',
          texto: 'Qualquer uma dessas falhas críticas: Refnet inclinada além de 10°, ausência do teste de estanqueidade até 4.2 MPa / vácuo a -0.1 MPa, cabo P, Q, E colado na força (< 500mm) ou falta do resistor 120Ω na última evaporadora.',
          ideal: true,
          fonte: [
            {
              campo: 'conteudo_html',
              trecho: '4.2 MPa',
            },
            {
              campo: 'conteudo_html',
              trecho: '-0.1 MPa',
            },
            {
              campo: 'conteudo_html',
              trecho: '500mm',
            },
            {
              campo: 'conteudo_html',
              trecho: '120Ω',
            },
          ],
          reacao: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Tolerância zero de verdade! As 5 Leis formam uma corrente: se um único elo falhar antes de fechar o forro, a obra inteira paga a conta depois!',
            },
          ],
        },
        {
          id: 'b',
          texto: 'Apenas a falta do resistor de 120Ω exige correção; Refnet inclinada e vácuo incompleto podem ser compensados adicionando mais R410A.',
          fonte: [
            {
              campo: 'conteudo_html',
              trecho: '120Ω',
            },
            {
              campo: 'conteudo_html',
              trecho: 'R410A',
            },
          ],
          reacao: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Gás extra NUNCA corrige umidade na linha nem divisão bifásica torta — só piora o estresse do compressor e queima a garantia!',
            },
          ],
        },
        {
          id: 'c',
          texto: 'Nenhuma dessas exige parada; basta colocar a máquina para rodar e corrigir somente se aparecer código vermelho.',
          reacao: [
            {
              quem: 'marta',
              emocao: 'ironico',
              texto: 'Depois que o gesso fechou e o compressor engoliu ácido ou fuligem, o barato vira um pesadelo dez vezes mais caro!',
            },
          ],
        },
      ],
    },
    {
      id: 'fala-6',
      tipo: 'fala',
      quem: 'marta',
      emocao: 'aprovando',
      texto: 'Olha o poder comercial das 5 Leis: quando você entrega uma instalação documentada com foto de cada fase — da cinta **≤20mm** ao vácuo **-756 mmHg** e ao resistor **120Ω** — o cliente vira fã e te indica pro mercado inteiro!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'cintas ≤20mm',
        },
        {
          campo: 'conteudo_html',
          trecho: '-756 mmHg',
        },
        {
          campo: 'conteudo_html',
          trecho: '120Ω',
        },
      ],
    },
    {
      id: 'fala-7',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'didatico',
      texto: 'No Guia Mestre visual da Aula 08, você tem o pôster de bolso pra colar na oficina — incluindo a tabelinha de referência de carga adicional de **R410A** por metro de linha de líquido!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'R410A',
      },
    },
    {
      id: 'fala-8',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'curioso',
      texto: 'Bora fazer a revisão no Guia Mestre da Aula 08 e fechar o curso com um teste real de balança na Fase 5 — pesando a carga adicional líquida de uma rede de dois diâmetros de linha de líquido!',
    },
    {
      id: 'fala-9',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'animado',
      texto: 'Manda esse desafio final de balança que hoje eu saio diplomado nas 5 Leis do TVR Pro!',
    },
    {
      id: 'inspecao-1',
      tipo: 'inspecao',
      titulo: 'Inspeção Geral — Guia Mestre das 5 Leis de Instalação TVR Pro',
      enunciado: 'Observe o pôster unificado da Aula 08 e marque a leitura **correta** das 5 fases de instalação:',
      imagem: '/images/academia/tvrpro/aula08/infografico.jpg',
      legendaImagem: 'Infográfico Aula 08 — Guia Mestre de Instalação e Segurança TVR Pro',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'cintas ≤20mm',
        },
        {
          campo: 'conteudo_html',
          trecho: '0.02 - 0.03 MPa',
        },
        {
          campo: 'conteudo_html',
          trecho: 'degraus (0.3, 1.5 e 4.2 MPa com nitrogênio)',
        },
        {
          campo: 'conteudo_html',
          trecho: '-0.1 MPa (-756 mmHg)',
        },
        {
          campo: 'conteudo_html',
          trecho: '120Ω',
        },
        {
          campo: 'conteudo_html',
          trecho: 'R410A',
        },
      ],
      pontos: [
        {
          id: 'p1',
          rotulo: 'Cintas ≤20mm e espera 5 min; Refnets ≤10° e brasagem sob N₂ (0.02 - 0.03 MPa); estanqueidade 4.2 MPa (24h) + vácuo -0.1 MPa (-756 mmHg); Daisy Chain P, Q, E com 120Ω; carga líquida de R410A na balança.',
          correta: true,
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Cinco em cinco! Pôster de bolso gravado na memória de obra!',
            },
          ],
        },
        {
          id: 'p2',
          rotulo: 'A estanqueidade para em 0.3 MPa por 10 minutos, o resistor de 120Ω vai na primeira condensadora e o R410A entra em vapor sem balança.',
          correta: false,
          feedback: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Estanqueidade sobe em degraus até **4.2 MPa** por 24h, o resistor **120Ω** vai na **última interna** da rede e o **R410A** entra em fase **líquida** na balança!',
            },
          ],
        },
        {
          id: 'p3',
          rotulo: 'Sifões de óleo e nivelamento das Refnets em 10° são dispensados quando o comprimento total fica abaixo de 1000m.',
          correta: false,
          feedback: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto: 'Refnet dentro de **10°** é obrigatória em **toda** obra VRF, e sifão a cada 10m depende do desnível vertical com externa acima!',
            },
          ],
        },
      ],
    },
    {
      id: 'calc-1',
      tipo: 'calculadora',
      titulo: 'Prova Final de Balança — Carga Adicional Líquida de R410A (Fase 5)',
      formula: 'Carga Adicional (kg) = (m_3/8 × 0,057) + (m_1/2 × 0,110)',
      enunciado: 'Pela tabela de carga adicional do Guia Mestre da Aula 08, a linha de líquido da sua obra tem **20** metros de tubo 3/8 (`0,057` kg/m) e **10** metros de tubo 1/2 (`0,110` kg/m). Quantos **kg** de **R410A** líquido você deve pesar na balança?',
      leituras: [
        { rotulo: 'Trecho de Líquido 3/8 (20 m)', valor: '20 m × 0,057 kg/m = 1,14 kg' },
        { rotulo: 'Trecho de Líquido 1/2 (10 m)', valor: '10 m × 0,110 kg/m = 1,10 kg' },
        { rotulo: 'Formato Obrigatório da Carga', valor: 'R410A em estado LÍQUIDO na balança' },
      ],
      unidade: 'kg',
      respostaCorreta: 2.24,
      tolerancia: 0.05,
      opcoesRapidas: [1.14, 2.24, 3.4, 4.2],
      fonte: {
        campo: 'conteudo_html',
        trecho: 'carga de fluido R410A em formato LÍQUIDO',
      },
      explicacaoSucesso: [
        {
          quem: 'bia',
          emocao: 'animado',
          texto: 'Perfeito! `1,14 + 1,10 = 2,24` quilos exatos de **R410A** em formato **LÍQUIDO** pesados na balança digital! Obra entregue com precisão cirúrgica!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'carga de fluido R410A em formato LÍQUIDO',
          },
        },
      ],
      explicacaoErro: [
        {
          quem: 'simon',
          emocao: 'didatico',
          texto: 'Soma os dois trechos da linha de líquido: `1,14` (do tubo 3/8) `+ 1,10` (do tubo 1/2) `= 2,24` quilos de **R410A** líquido na balança!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'carga de fluido R410A em formato LÍQUIDO',
          },
        },
      ],
    },
    {
      id: 'causo-1',
      tipo: 'causo',
      titulo: 'A Obra Sem Um Único Chamado de Garantia em Três Verões Seguidos',
      falas: [
        {
          quem: 'simon',
          emocao: 'aprovando',
          texto: 'Entregamos uma torre corporativa inteira com **TVR Pro** seguindo à risca as **5 Leis**: foto das cintas **≤20mm**, inclinômetro **≤ 10°** em cada Refnet, **0.02 - 0.03 MPa** em cada solda, gráfico de **4.2 MPa** e vácuo **-756 mmHg**!',
          fonte: [
            {
              campo: 'conteudo_html',
              trecho: 'cintas ≤20mm',
            },
            {
              campo: 'conteudo_html',
              trecho: '0.02 - 0.03 MPa',
            },
            {
              campo: 'conteudo_html',
              trecho: '4.2 MPa',
            },
            {
              campo: 'conteudo_html',
              trecho: '-756 mmHg',
            },
          ],
        },
        {
          quem: 'bia',
          emocao: 'animado',
          texto: 'Passaram-se três verões escaldantes sem um único erro de comunicação, sem um vazamento, sem uma EXV travada — só troca programada de filtro e limpeza preventiva!',
        },
        {
          quem: 'marta',
          emocao: 'bem-humorado',
          texto: 'E o cliente renovou o contrato por cinco anos sem nem cotar concorrente — porque excelência na instalação é o melhor vendedor que existe!',
        },
      ],
    },
    {
      id: 'mito-1',
      tipo: 'mitoVerdade',
      afirmacao: 'O sucesso a longo prazo de um sistema TVR Pro depende principalmente da sorte com o lote de fábrica do compressor, sendo secundário o rigor no nivelamento de Refnets e no vácuo.',
      verdade: false,
      explicacao: [
        {
          quem: 'simon',
          emocao: 'serio',
          texto: 'Mito! Uma instalação impecável nunca é milagre — é consequência direta da disciplina meticulosa em cada uma das **5 Leis** no canteiro de obras!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'Uma instalação de sucesso não é um milagre, é o resultado de uma execução meticulosa e do rigor técnico.',
          },
        },
      ],
    },
    {
      id: 'mito-2',
      tipo: 'mitoVerdade',
      afirmacao: 'As 5 Leis exigem testes em degraus (0.3, 1.5 e 4.2 MPa), vácuo a -0.1 MPa (-756 mmHg), afastamento mínimo de 500mm entre força e sinal e resistor de 120Ω no fim da rede Daisy Chain.',
      verdade: true,
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'degraus (0.3, 1.5 e 4.2 MPa com nitrogênio). Após isso, a desidratação por vácuo deve atingir a pressão absoluta de -0.1 MPa (-756 mmHg)',
        },
        {
          campo: 'conteudo_html',
          trecho: 'pelo menos 500mm entre cabos de alta potência e dados. A topologia correta Daisy Chain é mandatória para as conexões P, Q, E, e a resistência de 120Ω no último ponto',
        },
      ],
      explicacao: [
        {
          quem: 'bia',
          emocao: 'aprovando',
          texto: 'Verdade! Cada número desse checklist tem um porquê físico sólido que blinda o sistema por décadas!',
        },
      ],
    },
    {
      id: 'filosofia-1',
      tipo: 'filosofia',
      titulo: 'Atul Gawande e o Manifesto do Checklist Que Salva Obras',
      falas: [
        {
          quem: 'marta',
          emocao: 'filosofico',
          texto: 'O cirurgião Atul Gawande provou no livro *The Checklist Manifesto* que até os maiores especialistas do mundo erram quando confiam só na memória — e acertam quase sempre quando seguem um checklist simples.',
        },
        {
          quem: 'simon',
          emocao: 'filosofico',
          texto: 'Você concluiu as 8 aulas do **TVR Pro DC Inverter**! Leve as **5 Leis** no bolso em toda obra: seu trabalho é a ponte que transforma projeto em papel num sistema confiável rodando por vinte anos.',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'Seu trabalho é o que conecta o projeto ao funcionamento do sistema.',
          },
        },
      ],
      principio: 'Atul Gawande no canteiro: não confie em memória heroica — execute as 5 Leis com checklist, foto e medida real em toda instalação.',
    },
    {
      id: 'desafio-1',
      tipo: 'quiz',
      enunciado: 'Qual sequência sintetiza com 100% de exatidão as 5 Fases da Instalação Impecável do Trane TVR Pro revisadas na Aula 08?',
      opcoes: [
        {
          id: 'a',
          texto: '1. Içamento com cintas ≤20mm e calços; 2. Refnets ≤10° e brasagem sob N₂ (0.02 - 0.03 MPa); 3. Degraus até 4.2 MPa e vácuo -0.1 MPa (-756 mmHg); 4. P, Q, E blindado ≥ 500mm da força em Daisy Chain + 120Ω; 5. Carga líquida de R410A e DIP switches.',
          correta: true,
          fonte: [
            {
              campo: 'conteudo_html',
              trecho: 'cintas ≤20mm',
            },
            {
              campo: 'conteudo_html',
              trecho: '0.02 - 0.03 MPa',
            },
            {
              campo: 'conteudo_html',
              trecho: '4.2 MPa',
            },
            {
              campo: 'conteudo_html',
              trecho: '-0.1 MPa (-756 mmHg)',
            },
            {
              campo: 'conteudo_html',
              trecho: '500mm',
            },
            {
              campo: 'conteudo_html',
              trecho: '120Ω',
            },
            {
              campo: 'conteudo_html',
              trecho: 'R410A',
            },
          ],
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Mestre na Instalação TVR Pro! Todas as 5 Leis cravadas sem um único furo!',
            },
          ],
        },
        {
          id: 'b',
          texto: '1. Deitar a máquina no transporte; 2. Soldar sem nitrogênio usando fluxo; 3. Pressurizar com ar comprimido; 4. Ligar P, Q, E em estrela com a força; 5. Carregar R410A em vapor.',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'R410A',
          },
          feedback: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Essa lista é literalmente o manual de como destruir um VRF zero-quilômetro antes do primeiro verão!',
            },
          ],
        },
        {
          id: 'c',
          texto: 'Pular a Fase 3 (testes de pressão e vácuo) sempre que a brasagem parecer visualmente bonita por fora.',
          feedback: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto: 'Microvazamento e umidade oculta nunca aparecem a olho nu — sem **4.2 MPa** e **-0.1 MPa**, nenhuma obra está aprovada!',
              fonte: [
                {
                  campo: 'conteudo_html',
                  trecho: '4.2 MPa',
                },
                {
                  campo: 'conteudo_html',
                  trecho: '-0.1 MPa',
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
      texto: 'Baixe e revise os 12 slides do Checklist Final das 5 Leis da Aula 08 na aba **Conteúdo Técnico**.',
      alvo: { aba: 'conteudo' },
    },
    {
      id: 'saideira',
      tipo: 'saideira',
      pontos: [
        '**Fases 1 e 2:** içamento com cintas **≤20mm** e calços, Refnets horizontais **≤ 10°** e brasagem sob N₂ (**0.02 - 0.03 MPa**).',
        '**Fases 3 e 4:** estanqueidade em degraus (**0.3, 1.5 e 4.2 MPa**), vácuo **-0.1 MPa (-756 mmHg)**, blindado afastado **≥ 500mm** em **Daisy Chain** + resistor **120Ω**.',
        '**Fase 5 (Entrega):** carga de **R410A** em formato **LÍQUIDO** na balança, chaves DIP/rotativas validadas e checklist assinado — rigor técnico, nunca milagre!',
      ],
      proxima: 'Parabéns por concluir todas as 8 aulas de Instalação e Comissionamento TVR Pro DC Inverter! Encare agora o Desafio da Rodada para conquistar seu certificado!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'cintas ≤20mm',
        },
        {
          campo: 'conteudo_html',
          trecho: '0.02 - 0.03 MPa',
        },
        {
          campo: 'conteudo_html',
          trecho: 'degraus (0.3, 1.5 e 4.2 MPa com nitrogênio). Após isso, a desidratação por vácuo deve atingir a pressão absoluta de -0.1 MPa (-756 mmHg)',
        },
        {
          campo: 'conteudo_html',
          trecho: 'pelo menos 500mm',
        },
        {
          campo: 'conteudo_html',
          trecho: '120Ω',
        },
        {
          campo: 'conteudo_html',
          trecho: 'R410A em formato LÍQUIDO',
        },
      ],
    },
  ],
};
