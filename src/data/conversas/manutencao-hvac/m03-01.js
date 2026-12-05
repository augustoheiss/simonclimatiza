// src/data/conversas/manutencao-hvac/m03-01.js
// Roteiro "Papo de Balcão" (Padrão C.A.F.É. v2) — Curso de Manutenção Avançada HVAC · Aula m03-01
// Todos os dados numéricos possuem âncora literal verificada por `npm run validar:conversas`.

export default {
  schema: 1,
  cursoId: 'manutencao-hvac',
  aulaId: 'm03-01',
  status: 'publicado',
  revisao: {
    tecnica: 'Simon Souza — Revisão Técnica Integral',
    data: '2026-12-05',
  },
  cenario: 'bancada-oficina',
  duracaoMin: 12,
  beats: [
    {
      id: 'cena-1',
      tipo: 'cena',
      texto: 'Quarta-feira, 8h00. Oficina da Simon Climatização. Juninho volta de um restaurante todo molhado segurando uma lavadora de pressão e um borrifador de cloro, enquanto Simon separa um pente de aletas e uma bolsa coletora (bib kit).',
    },
    {
      id: 'fala-1',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'bem-humorado',
      texto: 'Simon, dei uma ducha rápida por fora da evaporadora sem desmontar a carenagem pra não quebrar as travinhas, joguei água sanitária pro cheiro e pronto! Serviço ligeiro, né?',
    },
    {
      id: 'fala-2',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'ironico',
      texto: 'Ligeiro pro retorno de garantia na semana que vem, Ju! Lavar poeira sem aspirar antes vira reboco no meio das aletas, e cloro raso só faz cócegas na fortaleza gelatinosa do **Biofilme EPS**!',
    },
    {
      id: 'fala-3',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'didatico',
      texto: 'Essa geleia de fungos e bactérias tem condutividade baixa (0,6 W/m·K), funciona como isolante térmico e derruba o **COP** em **10% a 13%** numa única temporada — e perder **50%** do fluxo de ar corta **11%** da capacidade!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'enquanto uma redução severa de 50% degrada a capacidade em até 11%',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Sujeiras moderadas reduzem o COP em 10% a 13% em uma única temporada de operação',
        },
      ],
    },
    {
      id: 'fala-4',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'alerta',
      texto: 'E se a temperatura da serpentina cair a **32°F (0°C)** por falta de fluxo de ar, ela congela inteira e devolve líquido pro compressor! Além disso, biofilme + COVs internos geram a invisível **corrosão formicária** no cobre!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Se a temperatura da superfície da serpentina cair abaixo do ponto de orvalho e atingir 32°F (0°C), a condensação começa a congelar',
      },
    },
    {
      id: 'fala-5',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'didatico',
      texto: 'Por isso a química tem receita certa: em cozinha com gordura polimerizada vai alcalino (**KOH**, diluído 1:20 em uso interno suave), na rotina vão **enzimáticos pH neutro**, e **Ácido Fluorídrico (HF)** é proibido em evaporadoras!',
    },
    {
      id: 'aposta-1',
      tipo: 'escolha',
      pergunta: 'Você vai higienizar a serpentina de uma evaporadora VRF. Qual é a sequência certa de proteção da Válvula de Expansão Eletrônica (EEV) e de pressão de lavagem das aletas?',
      opcoes: [
        {
          id: 'a',
          texto: 'Desenergizar tudo, girar a bobina plástica da EEV no sentido anti-horário para desencaixá-la em saco impermeável e lavar com bico leque ≥ 15° abaixo de 200 PSI (100 a 130 PSI) paralelo às aletas.',
          ideal: true,
          fonte: [
            {
              campo: 'conteudo_html',
              trecho: 'Realize a lavagem sob baixa pressão — estritamente abaixo de 200 PSI (recomendando-se de 100 a 130 PSI)',
            },
            {
              campo: 'conteudo_html',
              trecho: 'Desencaixe a bobina plástica do motor de passo girando-a no sentido anti-horário e puxando-a para cima do corpo de latão',
            },
          ],
          reacao: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Cirúrgico! Bobina da EEV seca e embalada, lavadora mansa entre **100 a 130 PSI** (nunca acima de **200 PSI**!) e jato paralelo pra não deitar aleta de 12 a 20 FPI!',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'estritamente abaixo de 200 PSI (recomendando-se de 100 a 130 PSI)',
              },
            },
          ],
        },
        {
          id: 'b',
          texto: 'Manter a bobina da EEV encaixada para vedar o eixo e aplicar jato forte oblíquo de alta pressão para arrancar toda a gordura.',
          reacao: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Água química infiltrando no estator da EEV dá curto e trava a agulha — e jato oblíquo forte esmaga as aletas de alumínio na hora!',
            },
          ],
        },
        {
          id: 'c',
          texto: 'Usar limpador à base de Ácido Fluorídrico (HF) sem desmontar a bandeja de um Cassete para economizar tempo.',
          reacao: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto: 'HF libera gás tóxico dentro da sala e corrói o cobre! E no Cassete é obrigatório esvaziar o bujão da bandeja antes pra não mandar químico na microbomba!',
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
      texto: 'No Split Hi-Wall: disjuntor desligado, desmonta carenagem, **aspira a seco com HEPA**, veste a bolsa *bib kit*, aplica o produto de baixo pra cima, espera 10 min e enxágua de cima pra baixo!',
    },
    {
      id: 'fala-7',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'serio',
      texto: 'Já em **Câmara Fria**, nunca arranque gelo com faca ou chave de fenda! O degelo encerra a **55°F (12,8°C)**, use limpador grau FDA e cheque o *fan delay* até **20°F (-6,7°C)** pra evitar névoa quente (*freezer burn*)!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'O ciclo deve encerrar a cerca de 55°F (12,8°C) para garantir o derretimento do gelo',
        },
        {
          campo: 'conteudo_html',
          trecho: 'até que a serpentina atinja aproximadamente 20°F (-6,7°C). A partida imediata joga névoa quente sobre os alimentos, provocando freezer burn',
        },
      ],
    },
    {
      id: 'fala-8',
      tipo: 'fala',
      quem: 'marta',
      emocao: 'confiante',
      texto: 'E pra provar a limpeza pro cliente no PMOC (**60.000 BTU/h / 5 TR**), foto antes/depois no mesmo ângulo com lanterna a 45 graus — e pastilha de amônio quaternário ou **UV-C de 254 nm** pra segurar o biofilme!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'capacidade térmica somada igual ou superior a 60.000 BTU/h (5 TR)',
      },
    },
    {
      id: 'fala-9',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'curioso',
      texto: 'Agora a conta hidrodinâmica que impede o forro de desabar em fancoils *draw-through* (pressão negativa): a altura mínima do selo d’água do **Sifão P-Trap** segue `H = Pressão Estática × 1,5 + 1"`!',
    },
    {
      id: 'fala-10',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'bem-humorado',
      texto: 'Boa! Em vez de fazer sifão no olhômetro e ver a bandeja transbordar no gesso, deixa eu calcular o selo certinho pra um fancoil de 2,0 polegadas de coluna d’água!',
    },
    {
      id: 'calc-1',
      tipo: 'calculadora',
      titulo: 'Hidrodinâmica do Dreno — Altura Mínima do Selo P-Trap (Draw-Through)',
      formula: 'Selo H (pol.) = Pressão Estática ("WC) × 1,5 + 1"',
      enunciado: 'Um fancoil operando sob pressão negativa (*draw-through*) possui pressão estática de **2,0 "WC** (500 Pa). Aplicando `H = Pressão Estática × 1,5 + 1"`, qual é o selo hidráulico mínimo **H** do sifão P-Trap em **polegadas**?',
      leituras: [
        { rotulo: 'Pressão Estática Negativa', valor: '2,0 "WC (500 Pa)' },
        { rotulo: 'Fórmula Hidrodinâmica', valor: 'P_est × 1,5 + 1"' },
        { rotulo: 'Referência (Tabela 3.1.2)', valor: '1,0 "WC → 2,50" (6,3 cm)' },
      ],
      unidade: 'polegadas',
      respostaCorreta: 4,
      tolerancia: 0.1,
      opcoesRapidas: [2.5, 3, 4, 5.5],
      fonte: {
        campo: 'tabelas_html',
        trecho: '1,0 "WC 250 Pa 2,50" 6,3 cm 1,5 "WC 375 Pa 3,25" 8,3 cm 2,0 "WC 500 Pa 4,00" 10,2 cm',
      },
      explicacaoSucesso: [
        {
          quem: 'simon',
          emocao: 'animado',
          texto: 'Cravado! `2,0 × 1,5 + 1 =` **4** polegadas (**10,2 cm** na Tabela 3.1.2)! Assim o selo vence o vácuo do ventilador e a água desce limpa sem afogar a bandeja!',
          fonte: {
            campo: 'tabelas_html',
            trecho: '2,0 "WC 500 Pa 4,00" 10,2 cm',
          },
        },
      ],
      explicacaoErro: [
        {
          quem: 'bia',
          emocao: 'didatico',
          texto: 'Multiplica `2,0 × 1,5` (`= 3,0`) e soma `1`: o selo mínimo do sifão é **4** polegadas (**10,2 cm**)!',
          fonte: {
            campo: 'tabelas_html',
            trecho: '2,0 "WC 500 Pa 4,00" 10,2 cm',
          },
        },
      ],
    },
    {
      id: 'causo-1',
      tipo: 'causo',
      titulo: 'A Serpentina "Lavada no Susto" que Travou Três EEVs do VRF',
      falas: [
        {
          quem: 'simon',
          emocao: 'serio',
          texto: 'Fomos chamados num andar corporativo onde três evaporadoras VRF entraram em alarme de congelamento e erro de expansão logo depois de uma higienização feita por terceiros.',
        },
        {
          quem: 'bia',
          emocao: 'alerta',
          texto: 'Quando abrimos o forro, achamos resíduo azul de produto alcalino escorrendo direto dentro das bobinas das **EEVs** — ninguém tinha desencaixado o motor de passo nem enxaguado o químico!',
        },
        {
          quem: 'marta',
          emocao: 'risada',
          texto: 'Três minutos tirando a bobina no sentido anti-horário e botando um saquinho plástico teriam evitado três dias de parada e três válvulas novas!',
        },
      ],
    },
    {
      id: 'mito-1',
      tipo: 'mitoVerdade',
      afirmacao: 'Sempre vale a pena soldar e pentear uma serpentina evaporadora antiga, mesmo que mais de 20% das aletas estejam irrecuperáveis ou o reparo ultrapasse 30% a 40% de um equipamento novo.',
      verdade: false,
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Se o custo projetado para o reparo da serpentina (soldagem foscoper, lavagem, vácuo e refrigerante) exceder 30% a 40% do valor de um equipamento novo, o trocador deve ser substituído [7]. Além disso, se mais de 20% da face útil apresentar aletas amassadas de forma irrecuperável',
      },
      explicacao: [
        {
          quem: 'simon',
          emocao: 'didatico',
          texto: 'Mito! Passou de **30% a 40%** do custo novo ou tem mais de **20%** da face destruída / com oxidação galvânica severa, o rendimento não volta mais — é troca total!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'exceder 30% a 40% do valor de um equipamento novo, o trocador deve ser substituído [7]. Além disso, se mais de 20% da face útil apresentar aletas amassadas de forma irrecuperável',
          },
        },
      ],
    },
    {
      id: 'mito-2',
      tipo: 'mitoVerdade',
      afirmacao: 'Pentes de aleta devem corresponder exatamente ao FPI da serpentina, sendo inseridos em uma seção saudável adjacente e deslizados paralelamente aos tubos na direção do amassado.',
      verdade: true,
      explicacao: [
        {
          quem: 'bia',
          emocao: 'aprovando',
          texto: 'Verdade! Usar o FPI errado rasga o alumínio macio, e com pente de aço inox é preciso mão leve pra não riscar nem furar os tubos de cobre!',
        },
      ],
    },
    {
      id: 'filosofia-1',
      tipo: 'filosofia',
      titulo: 'Louis Pasteur e a Batalha Invisível nas Aletas',
      falas: [
        {
          quem: 'bia',
          emocao: 'filosofico',
          texto: 'Louis Pasteur virou a medicina de cabeça pra baixo quando provou que o inimigo invisível — microrganismos — é quem derruba sistemas inteiros muito antes de você ver sujeira grossa.',
        },
        {
          quem: 'simon',
          emocao: 'filosofico',
          texto: 'Uma serpentina só "borrifada por fora" engana o olho do cliente por uma semana, mas por dentro o biofilme **EPS** e a corrosão formicária continuam comendo o **COP** (**10% a 13%**) e o cobre. Higienização real começa na desmontagem.',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'Sujeiras moderadas reduzem o COP em 10% a 13% em uma única temporada de operação',
          },
        },
      ],
      principio: 'Louis Pasteur na evaporadora: o que você não desmonta para limpar continua vivo — aspire a seco, proteja a EEV e quebre o biofilme EPS.',
    },
    {
      id: 'desafio-1',
      tipo: 'quiz',
      enunciado: 'Você recebeu o chamado para limpar a serpentina evaporadora de uma cozinha comercial coberta de gordura polimerizada e poeira grossa. Qual protocolo garante eficiência sem corroer o alumínio?',
      opcoes: [
        {
          id: 'a',
          texto: 'Desenergizar, desmontar, aspirar a seco com HEPA, instalar bib kit, aplicar limpador alcalino (KOH) diluído corretamente para saponificar a gordura, enxaguar abundantemente abaixo de 200 PSI e registrar fotos antes/depois a 45°.',
          correta: true,
          fonte: {
            campo: 'conteudo_html',
            trecho: 'estritamente abaixo de 200 PSI (recomendando-se de 100 a 130 PSI)',
          },
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Padrão de elite! O alcalino saponifica a gordura polimerizada, o enxágue abundante evita corrosão galvânica pós-limpeza e a pressão abaixo de **200 PSI** preserva as aletas!',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'estritamente abaixo de 200 PSI (recomendando-se de 100 a 130 PSI)',
              },
            },
          ],
        },
        {
          id: 'b',
          texto: 'Aplicar água sanitária pura sem enxaguar, deixando a própria água de condensado lavar a gordura depois.',
          feedback: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Gordura polimerizada repele água e cloro não atravessa o biofilme EPS — além de corroer a bandeja e as aletas!',
            },
          ],
        },
        {
          id: 'c',
          texto: 'Aplicar Ácido Fluorídrico (HF) concentrado com jato oblíquo de alta pressão para dissolver tudo em um minuto.',
          feedback: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto: 'HF é proibido em evaporadores internos (risco letal e corrosivo) e jato oblíquo amassa a serpentina inteira!',
            },
          ],
        },
      ],
    },
    {
      id: 'ref-1',
      tipo: 'referencia',
      texto: 'Consulte a Tabela 3.1.1 (**Frequência e Química por Ambiente**: Hospital, Cozinha, Data Center, Litoral) e a Tabela 3.1.2 (**Selo P-Trap** de **4,4 cm** a **14,0 cm**) na aba **Bancada** (Tabelas).',
      alvo: { aba: 'tabelas' },
      fonte: {
        campo: 'tabelas_html',
        trecho: '0,5 "WC 125 Pa 1,75" 4,4 cm 1,0 "WC 250 Pa 2,50" 6,3 cm 1,5 "WC 375 Pa 3,25" 8,3 cm 2,0 "WC 500 Pa 4,00" 10,2 cm 2,5 "WC 625 Pa 4,75" 12,1 cm 3,0 "WC 750 Pa 5,50" 14,0 cm',
      },
    },
    {
      id: 'saideira',
      tipo: 'saideira',
      pontos: [
        '**Física & Biofilme:** sujeira derruba o COP em **10% a 13%** (e **50%** menos ar perde **11%** de capacidade); **EPS** resiste a cloro — use enzimáticos, **KOH** em cozinhas e **UV-C**.',
        '**Lavagem Segura:** aspire a seco, use *bib kit*, pressione **< 200 PSI** (**100 a 130 PSI**) paralelo às aletas e desencaixe a bobina **EEV** no VRF!',
        '**Sifão & Critério:** em *draw-through*, `H = P_est × 1,5 + 1"` (ex.: **10,2 cm** a 2,0 "WC); reparo **> 30% a 40%** do novo ou **> 20%** de face destruída = troca.',
      ],
      proxima: 'Evaporadora impecável! Na Aula m03-02 subimos pro telhado pra dominar Serpentina da Condensadora, Microcanais e o KPI de Aproximação!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'Sujeiras moderadas reduzem o COP em 10% a 13% em uma única temporada de operação',
        },
        {
          campo: 'conteudo_html',
          trecho: 'uma redução severa de 50% degrada a capacidade em até 11%',
        },
        {
          campo: 'conteudo_html',
          trecho: 'estritamente abaixo de 200 PSI (recomendando-se de 100 a 130 PSI)',
        },
        {
          campo: 'tabelas_html',
          trecho: '2,0 "WC 500 Pa 4,00" 10,2 cm',
        },
        {
          campo: 'conteudo_html',
          trecho: 'exceder 30% a 40% do valor de um equipamento novo, o trocador deve ser substituído [7]. Além disso, se mais de 20% da face útil apresentar aletas amassadas de forma irrecuperável',
        },
      ],
    },
  ],
};
