// src/data/conversas/instalacao-hvac/01-03.js
// Roteiro "Papo de Balcão" (Padrão C.A.F.É. v2) — Curso de Instalação HVAC · Aula 01-03
// Todos os dados numéricos possuem âncora literal verificada por `npm run validar:conversas`.

export default {
  schema: 1,
  cursoId: 'instalacao-hvac',
  aulaId: '01-03',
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
      texto: 'Quarta-feira, 7h30. Bancada da oficina. Dois cilindros com faixa vermelha no domo e uma lata metálica de óleo POE ainda lacrada dividem espaço com um Juninho suando frio tentando rosquear uma mangueira.',
    },
    {
      id: 'fala-1',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'irritado',
      texto: 'Simon, esse fornecedor mandou o cilindro de R-32 com defeito! Tô girando a conexão da mangueira pro lado direito faz dois minutos e a rosca não pega de jeito nenhum. Vou buscar o grifo!',
    },
    {
      id: 'fala-2',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'risada',
      texto: 'Larga esse grifo antes que você vire notícia no jornal local, Ju! Cilindro **A2L** tem **rosca esquerda** (*lefty-tighty*) de propósito pra impedir você de ligar ferramenta comum que solta faísca!',
      fonte: {
        campo: 'infobox_campo',
        trecho: 'Cilindro A2L (R-32, R-454B): Rosca esquerda (lefty-tighty!), faixa vermelha proeminente no domo, válvula de alívio resettável',
      },
    },
    {
      id: 'fala-3',
      tipo: 'fala',
      quem: 'marta',
      emocao: 'bem-humorado',
      texto: 'É igual o botijão da cozinha industrial: quando o engenheiro bota rosca ao contrário, é um recado educado dizendo "para e lê o rótulo antes de fazer besteira".',
    },
    {
      id: 'fala-4',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'didatico',
      texto: 'Exato, Dona Marta! A Emenda de Kigali e o AIM Act impuseram limite de GWP abaixo de **700**, aposentando o **R-410A** (GWP **2.088**). Os titulares classe **A2L** agora são o **R-32** puro (GWP **675**) e o **R-454B** (GWP **466**).',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'A partir de janeiro de 2025, novos equipamentos devem utilizar refrigerantes com GWP abaixo de 700.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'O Legado de Referência: R-410A Mistura quase-azeotrópica (50% R-32 + 50% R-125) que dominou por duas décadas. GWP de 2.088 — grosseiramente incompatível com mandatos modernos.',
        },
        {
          campo: 'tabelas_html',
          trecho: 'GWP Direto 2.088 675 466',
        },
      ],
    },
    {
      id: 'aposta-1',
      tipo: 'escolha',
      pergunta: 'Você está em cima da escada com uma botija de R-32 numa mão e uma de R-454B na outra. Na hora de injetar carga, qual é a diferença que pode arruinar o sistema se você ignorar?',
      opcoes: [
        {
          id: 'a',
          texto: 'Os dois são da nova geração A2L, então ambos exigem carga em fase vapor para não dar golpe de líquido no compressor.',
          reacao: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto: 'Cilada clássica! Carregar **R-454B** em fase vapor destrói a receita química da mistura dentro do cilindro e dentro da máquina.',
            },
          ],
        },
        {
          id: 'b',
          texto: 'O R-32 é fluido puro (Glide 0K, aceita líquido ou vapor), mas o R-454B é mistura zeotrópica e exige retirada 100% em fase líquida.',
          ideal: true,
          reacao: [
            {
              quem: 'bia',
              emocao: 'animado',
              texto: 'Cirúrgico! O R-454B mistura **68,9%** de R-32 com **31,1%** de R-1234yf. Se você puxar vapor, o R-32 foge primeiro e fraciona a mistura para sempre!',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'Mistura de 68,9% R-32 + 31,1% R-1234yf (HFO ultra-baixo GWP):',
              },
            },
          ],
        },
        {
          id: 'c',
          texto: 'O R-454B aceita ser misturado em cima de R-410A sem recolher a carga antiga, porque tem pressão parecida.',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'O Legado de Referência: R-410A',
          },
          reacao: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Nunca misture refrigerantes! Misturar A2L com R-410A invalida a curva pressão-temperatura, anula a segurança do equipamento e condena a carga inteira para descarte.',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'O Legado de Referência: R-410A',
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
      texto: 'Olha o duelo técnico: o **R-32** puro tem Glide **0K**, entrega **+10%** de capacidade e pede carga até **40%** menor que o R-410A — mas trabalha com temperatura de descarga mais quente.',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Capacidade de resfriamento +10% e eficiência +7% vs. R-410A Carga até 40% menor para mesma capacidade térmica Glide = 0K — fluido puro, ebulição/condensação a temperatura constante',
      },
    },
    {
      id: 'fala-5b',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'didatico',
      texto: 'Já o **R-454B** entrega **~97%** da capacidade do R-410A com descarga mais fresca, mas tem Glide de **1,0K a 1,3K** (**~2°F**) — por isso a retirada nele é **100%** líquida!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'Capacidade térmica ~97% do R-410A — queda praticamente imperceptível Temperaturas de descarga mais baixas que R-32 puro Glide = 1,0K a 1,3K (~2°F) — moléculas com pontos de ebulição diferentes',
        },
        {
          campo: 'infobox_campo',
          trecho: 'Protocolo: Sempre inverter o cilindro R-454B ou utilizar tubo pescador (dip tube) para garantir remoção 100% líquida.',
        },
      ],
    },
    {
      id: 'fala-6',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'curioso',
      texto: 'E essa lata de óleo POE aí do lado, Simon? Você tampou ela com mais pressa do que a Dona Marta tampa o doce de leite quando entra abelha na padaria.',
    },
    {
      id: 'fala-7',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'alerta',
      texto: 'Porque o óleo **POE** é uma esponja molecular: ele bebe até **2.500 ppm** de água do ar — cem vezes mais que o velho óleo mineral (que saturava em **25** ppm)!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'Alta polaridade = agressivamente higroscópico — absorve até 2.500 ppm de água (100× mais que óleos minerais).',
        },
        {
          campo: 'tabelas_html',
          trecho: 'Óleo Mineral Naftênico/Parafínico Nenhum 25 CFC/HCFC legados',
        },
      ],
    },
    {
      id: 'fala-8',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'serio',
      texto: 'E no POE, água + calor vira **hidrólise**: Éster + Água gera **Ácido Carboxílico + Álcool**, que dissolve cobre e destrói o verniz do motor. Já o **PVE** absorve até **6.500 ppm**, mas tem ligação éter (risco zero de hidrólise ácida — embora água livre ainda congele na EEV!).',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'Quando POE absorve umidade, ocorre a reação de hidrólise — a reversão química do próprio processo de fabricação: Éster + Água ⇌ Ácido Carboxílico + Álcool',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Absorve até 6.500 ppm (260× mineral), mas possui ligações éter em vez de éster — risco zero de hidrólise.',
        },
      ],
    },
    {
      id: 'calc-1',
      tipo: 'calculadora',
      titulo: 'Conta de Bancada — Corte Real de Impacto Climático (GWP)',
      formula: 'Redução_GWP = GWP_R410A − GWP_R454B',
      enunciado: 'Um cliente de rede varejista perguntou por que está pagando por equipamentos novos em **R-454B** (GWP **466**) em vez de manter a frota no antigo **R-410A** (GWP **2.088**). Quantos pontos de GWP você elimina da conta climática nessa troca?',
      leituras: [
        { rotulo: 'GWP R-410A (Legado)', valor: '2.088' },
        { rotulo: 'GWP R-454B (A2L)', valor: '466' },
        { rotulo: 'Teto Legal (Kigali/AIM)', valor: '< 700' },
      ],
      unidade: 'pontos GWP',
      respostaCorreta: 1622,
      tolerancia: 1,
      opcoesRapidas: [234, 1413, 1622, 2088],
      fonte: [
        {
          campo: 'tabelas_html',
          trecho: 'GWP Direto 2.088 675 466',
        },
        {
          campo: 'conteudo_html',
          trecho: 'A partir de janeiro de 2025, novos equipamentos devem utilizar refrigerantes com GWP abaixo de 700.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'GWP 466 — redução de ~78% vs. R-410A',
        },
      ],
      explicacaoSucesso: [
        {
          quem: 'bia',
          emocao: 'animado',
          texto: 'Cravou! `2.088 − 466 =` **1.622** pontos a menos de GWP — uma queda de **~78%** que coloca o R-454B com folga abaixo do teto de **700**!',
          fonte: [
            {
              campo: 'conteudo_html',
              trecho: 'GWP 466 — redução de ~78% vs. R-410A',
            },
            {
              campo: 'conteudo_html',
              trecho: 'A partir de janeiro de 2025, novos equipamentos devem utilizar refrigerantes com GWP abaixo de 700.',
            },
          ],
        },
      ],
      explicacaoErro: [
        {
          quem: 'simon',
          emocao: 'alerta',
          texto: 'Faz a subtração direta dos GWPs da tabela: **2.088** do R-410A menos **466** do R-454B dá **1.622** pontos de redução!',
          fonte: [
            {
              campo: 'tabelas_html',
              trecho: 'Comparativo de Refrigerantes: R-410A vs. R-32 vs. R-454B',
            },
            {
              campo: 'tabelas_html',
              trecho: 'GWP Direto 2.088 675 466',
            },
          ],
        },
      ],
    },
    {
      id: 'causo-1',
      tipo: 'causo',
      titulo: 'O Instalador que Tentou "Calar" o Sensor RDS na Marra',
      falas: [
        {
          quem: 'simon',
          emocao: 'serio',
          texto: 'Num condomínio de escritórios com máquinas A2L novas, o técnico da construtora achou que o sensor de vazamento **RDS** dentro da evaporadora estava dando alarme à toa e resolveu "simplificar": arrancou o plugue da placa.',
        },
        {
          quem: 'bia',
          emocao: 'alerta',
          texto: 'Pela UL 60335-2-40, o RDS é o anjo da guarda do A2L: entre **20-25%** do LFL, ele corta o compressor, dispara o ventilador no máximo, desliga resistências e abre dampers para diluir o gás!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'RDS monitora continuamente e aciona mitigação a 20-25% do LFL.',
          },
        },
        {
          quem: 'simon',
          emocao: 'ironico',
          texto: 'E a placa é mais esperta que malandro: assim que perdeu o sinal do sensor, entrou em **lockout permanente**. Não ligou nem com reza brava até ele instalar o sensor certificado de volta.',
          fonte: {
            campo: 'infobox_campo',
            trecho: 'Se o sensor RDS falhar ou for desconectado, o sistema entra em lockout permanente até que um substituto certificado seja instalado.',
          },
        },
      ],
    },
    {
      id: 'mito-1',
      tipo: 'mitoVerdade',
      afirmacao: 'Puxar vácuo rápido demais num dia frio pode congelar gotículas de água dentro do tubo e enganar o vacuômetro em 500 mícrons.',
      verdade: true,
      fonte: {
        campo: 'infobox_campo',
        trecho: 'Se a bomba puxa vácuo rápido demais (especialmente em clima frio), a evaporação rápida rouba calor latente das gotas de água restantes → congelamento instantâneo em cristais de gelo microscópicos dentro da tubulação. Gelo sublima muito lentamente → leitura falsa de 500µ',
      },
      explicacao: [
        {
          quem: 'bia',
          emocao: 'didatico',
          texto: 'Verdade! É a **Armadilha da Sublimação**. A saída é a Tripla Evacuação: quebrar o vácuo com nitrogênio seco (OFDN) a **3-5 PSIG** para aquecer e arrastar a umidade oculta.',
          fonte: {
            campo: 'tabelas_html',
            trecho: 'Quebrar vácuo c/ OFDN a 3-5 PSIG 5-10 min N₂ seco mistura com vapor d\'água residual; aquece gelo localizado',
          },
        },
      ],
    },
    {
      id: 'mito-2',
      tipo: 'mitoVerdade',
      afirmacao: 'Como os fluidos A2L são apenas "levemente inflamáveis", qualquer bomba de vácuo antiga com motor de escovas serve se a sala estiver arejada.',
      verdade: false,
      explicacao: [
        {
          quem: 'simon',
          emocao: 'alerta',
          texto: 'Mito perigoso! A2L exige ferramentas **spark-proof** (à prova de faísca): motores DC brushless, relés selados e chaves solid-state — justamente porque um pico de concentração perto da bomba não dá segunda chance.',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'Bombas de vácuo, máquinas de recuperação e detectores eletrônicos devem ser redesenhados com motores DC brushless (zero sparking), relés hermeticamente selados e chaves solid-state.',
          },
        },
      ],
    },
    {
      id: 'filosofia-1',
      tipo: 'filosofia',
      titulo: 'Lavoisier na Lata de Óleo e no Cilindro',
      falas: [
        {
          quem: 'bia',
          emocao: 'filosofico',
          texto: 'Antoine Lavoisier gravou na química a lei que todo técnico devia lembrar antes de abrir uma válvula: na natureza nada se cria e nada se perde — tudo se transforma.',
        },
        {
          quem: 'simon',
          emocao: 'filosofico',
          texto: 'O gás que alguém "solta no ar" não desaparece; vira carga climática lá fora. A gota de água que entrou no óleo POE aberto não some; se transforma em ácido silencioso que rói o estator seis meses depois.',
        },
        {
          quem: 'marta',
          emocao: 'filosofico',
          texto: 'A química tem memória longa, meninos. Quem trata o invisível com respeito hoje não leva surpresa na fatura de amanhã.',
        },
      ],
      principio: 'Lavoisier na bancada: nada some no circuito — cada gota de umidade e cada grama de fluido cobram sua conta.',
    },
    {
      id: 'desafio-1',
      tipo: 'quiz',
      enunciado: 'Pelas regras atualizadas da EPA Section 608 para sistemas comerciais de maior porte, qual passou a ser o teto anual máximo de vazamento tolerado para Conforto-Resfriamento (Comfort Cooling)?',
      opcoes: [
        {
          id: 'a',
          texto: 'Apenas 10% ao ano (reduzido do limite antigo de 15%).',
          correta: true,
          fonte: {
            campo: 'infobox_campo',
            trecho: 'Conforto-Resfriamento (Comfort Cooling) 15% 10%',
          },
          feedback: [
            {
              quem: 'bia',
              emocao: 'animado',
              texto: 'Na mosca! Conforto caiu de **15%** para **10%** ao ano — enquanto Comercial fica em **20%** e Processos Industriais (IPR) em **30%**.',
              fonte: [
                {
                  campo: 'conteudo_html',
                  trecho: 'Limites de vazamento: IPR 30%, Comercial 20%, Conforto-Resfriamento apenas 10%',
                },
                {
                  campo: 'infobox_campo',
                  trecho: 'Conforto-Resfriamento (Comfort Cooling) 15% 10%',
                },
              ],
            },
          ],
        },
        {
          id: 'b',
          texto: 'Até 20% ao ano, igual aos racks de refrigeração comercial de supermercado.',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'Limites de vazamento: IPR 30%, Comercial 20%, Conforto-Resfriamento apenas 10%',
          },
          feedback: [
            {
              quem: 'simon',
              emocao: 'didatico',
              texto: '**20%** vale para Refrigeração Comercial; em Conforto-Resfriamento a régua apertou para **10%**!',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'Limites de vazamento: IPR 30%, Comercial 20%, Conforto-Resfriamento apenas 10%',
              },
            },
          ],
        },
        {
          id: 'c',
          texto: 'Até 30% ao ano, desde que o técnico reponha o gás na preventiva semestral.',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'Limites de vazamento: IPR 30%, Comercial 20%, Conforto-Resfriamento apenas 10%',
          },
          feedback: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: '**30%** é exclusivo de Processos Industriais (IPR) — e "repor gás sem sanar vazamento" é justamente o hábito que a norma criminalizou.',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'Limites de vazamento: IPR 30%, Comercial 20%, Conforto-Resfriamento apenas 10%',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'inspecao-1',
      tipo: 'inspecao',
      titulo: 'Inspeção de Bancada — Protocolo A2L e Óleo POE',
      enunciado: 'Observe o painel de protocolos modernos da Aula 01-03 e aponte o procedimento **100% correto** para trabalhar com R-454B e óleo POE:',
      imagem: '/images/academia/hvac-instalacao/modulo01/modulo01-03/Module01-03-Modern Refrigerant Handling Protocols-01.jpg',
      legendaImagem: 'Módulo 01-03 — Protocolos de Manuseio de Fluidos Modernos A2L',
      pontos: [
        {
          id: 'p1',
          rotulo: 'Inverter o cilindro de R-454B (ou usar dip tube) para retirada 100% líquida, adaptador de rosca esquerda e ferramentas brushless spark-proof.',
          correta: true,
          fonte: {
            campo: 'infobox_campo',
            trecho: 'Protocolo: Sempre inverter o cilindro R-454B ou utilizar tubo pescador (dip tube) para garantir remoção 100% líquida.',
          },
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Padrão de elite! Carga **100%** líquida impede fracionamento zeotrópico e o kit *spark-proof* blinda a operação A2L.',
              fonte: {
                campo: 'infobox_campo',
                trecho: 'Protocolo: Sempre inverter o cilindro R-454B ou utilizar tubo pescador (dip tube) para garantir remoção 100% líquida.',
              },
            },
          ],
        },
        {
          id: 'p2',
          rotulo: 'Carregar R-454B em fase vapor pela sucção com o cilindro em pé para proteger o compressor, deixando o frasco de POE aberto para equalizar.',
          correta: false,
          feedback: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Erro duplo! Carregar R-454B em vapor fraciona a mistura, e POE aberto absorve até **2.500 ppm** de água e vira ácido.',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'Alta polaridade = agressivamente higroscópico — absorve até 2.500 ppm de água (100× mais que óleos minerais).',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'ref-1',
      tipo: 'referencia',
      texto: 'Consulte a tabela **R-410A vs. R-32 vs. R-454B** e o roteiro de Tripla Evacuação na aba **Bancada** (Tabelas).',
      alvo: { aba: 'tabelas' },
      fonte: {
        campo: 'tabelas_html',
        trecho: 'Comparativo de Refrigerantes: R-410A vs. R-32 vs. R-454B',
      },
    },
    {
      id: 'saideira',
      tipo: 'saideira',
      pontos: [
        '**Nova geração A2L:** rosca esquerda, faixa vermelha e ferramentas *spark-proof*; R-32 é puro (GWP **675**), R-454B é zeotrópico (GWP **466**, carga **100%** líquida).',
        '**Óleo POE sob guarda armada:** bebe até **2.500 ppm** de umidade e sofre hidrólise ácida — lata aberta na bancada é veneno.',
        '**Sensor RDS sagrado:** dispara mitigação entre **20-25%** do LFL; desconectar gera *lockout* permanente.',
      ],
      proxima: 'Na Aula 01-04 vamos aposentar o manifold de ponteiro, acelerar o vácuo em 16x com VCRT e trancar o cadeado LOTO no bolso.',
      fonte: [
        {
          campo: 'tabelas_html',
          trecho: 'GWP Direto 2.088 675 466',
        },
        {
          campo: 'infobox_campo',
          trecho: 'Protocolo: Sempre inverter o cilindro R-454B ou utilizar tubo pescador (dip tube) para garantir remoção 100% líquida.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Alta polaridade = agressivamente higroscópico — absorve até 2.500 ppm de água (100× mais que óleos minerais).',
        },
        {
          campo: 'conteudo_html',
          trecho: 'RDS monitora continuamente e aciona mitigação a 20-25% do LFL.',
        },
      ],
    },
  ],
};
