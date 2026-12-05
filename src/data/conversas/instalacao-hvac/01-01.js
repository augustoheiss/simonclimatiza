// src/data/conversas/instalacao-hvac/01-01.js
// Roteiro Piloto v2.0 (Método C.A.F.É.) — Curso de Instalação HVAC · Aula 01-01 (Degustação Grátis)
// Todos os dados numéricos possuem âncora literal verificada por `npm run validar:conversas`.

export default {
  schema: 1,
  cursoId: 'instalacao-hvac',
  aulaId: '01-01',
  status: 'publicado',
  revisao: {
    tecnica: 'Simon Souza — Revisão Técnica Piloto v2.0',
    data: '2026-12-04',
  },
  cenario: 'padaria-manha',
  duracaoMin: 10,
  beats: [
    // ── 1. CONFLITO (IN MEDIA RES) ──────────────────────────────────────────
    {
      id: 'cena-1',
      tipo: 'cena',
      texto: 'Segunda, 7h10. Padaria colada na obra. Café passando, pão na chapa chiando e um split cansado pingando na parede do lado.',
    },
    {
      id: 'fala-1',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'animado',
      texto: 'Simon, esse split da Dona Marta tá jogando um frio danado! Hoje a gente nem sofre com o calor.',
    },
    {
      id: 'fala-2',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'ironico',
      texto: '“Jogando frio.” Juninho, **frio não existe**. Ninguém entra numa loja pra comprar uma “lâmpada de escuro” — a gente apaga a luz.',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Um sistema de ar condicionado não gera ar frio, assim como um interruptor de luz não gera escuridão.',
      },
    },
    {
      id: 'fala-3',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'duvida',
      texto: 'Ah, pronto, começou a filosofia antes do café! Se não existe frio, o que é esse vento gelado no meu braço?',
    },
    {
      id: 'fala-4',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'bem-humorado',
      texto: 'É o seu braço perdendo calor, Ju! O ar-condicionado é um **elevador térmico avançado**: ele não fabrica frio, só carrega o calor daqui e despeja lá fora.',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'um sistema de refrigeração opera como um elevador térmico avançado, absorvendo ativamente calor de um espaço condicionado designado e rejeitando-o forçosamente para outro ambiente.',
      },
    },
    {
      id: 'fala-5',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'confiante',
      texto: 'Anota a linha divisória da profissão: amadores fazem coisas ficarem frias; técnicos de elite removem calor usando física de precisão.',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Amadores fazem coisas ficarem frias; técnicos de elite removem calor usando física de precisão.',
      },
    },

    // ── 2. APOSTA ───────────────────────────────────────────────────────────
    {
      id: 'aposta-1',
      tipo: 'escolha',
      pergunta: 'O cliente olha você na escada e pergunta: “afinal, como esse aparelho faz pra gelar minha sala?”. Qual resposta te dá autoridade de engenheiro?',
      opcoes: [
        {
          id: 'a',
          texto: 'Ele fabrica ar gelado lá dentro e sopra pela aleta.',
          reacao: [
            {
              quem: 'simon',
              emocao: 'ironico',
              texto: 'Aí o cliente pergunta onde fica a forminha de gelo e cê trava na escada. Bora destravar a física!',
            },
          ],
        },
        {
          id: 'b',
          texto: 'Ele absorve o calor do ambiente interno e rejeita esse calor lá fora.',
          ideal: true,
          reacao: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Na mosca! O pão na chapa hoje tá pago. Pensar em transporte de calor muda 100% do jeito que você diagnostica.',
            },
          ],
        },
        {
          id: 'c',
          texto: 'O gás gela a serpentina por mágica da pressão.',
          reacao: [
            {
              quem: 'bia',
              emocao: 'bem-humorado',
              texto: 'Sinceridade vale ponto, mas mágica não emite ART — e a Segunda Lei da Termodinâmica não aceita boleto atrasado.',
            },
          ],
        },
      ],
    },

    // ── 3. FÍSICA NO GUARDANAPO ─────────────────────────────────────────────
    {
      id: 'fala-6',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'didatico',
      texto: 'Imagina o fluido refrigerante como uma **esponja térmica**. Na evaporadora, ela encharca de calor igual esponja na pia.',
      fonte: {
        campo: 'conteudo_html',
        aulaRef: 'apresentacao',
        trecho: 'O fluido refrigerante funciona como uma esponja térmica. A evaporadora absorve o calor (a esponja suga a água)',
      },
    },
    {
      id: 'fala-7',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'serio',
      texto: 'Só que pela **Segunda Lei da Termodinâmica**, calor só vai sozinho do quente pro frio. Pra empurrar calor num dia quente lá fora, o compressor entra no braço com trabalho mecânico.',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'A Segunda Lei da Termodinâmica dita que calor flui naturalmente apenas de um corpo mais quente para um corpo mais frio.',
      },
    },
    {
      id: 'fala-8',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'didatico',
      texto: 'O compressor espreme a esponja, a condensadora despeja o calor da sala mais o trabalho do compressor na rua — e o dispositivo de medição derruba a pressão no **flashing**.',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'queda de pressão catastrófica e instantânea — o fenômeno conhecido como "flashing".',
      },
    },
    {
      id: 'fala-9',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'animado',
      texto: 'Aí vem a parte bonita: no evaporador, o líquido ferve furiosamente a **4.4°C** (**40°F**)! É fervendo gelado que ele arranca calor sensível e latente da sala.',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'O líquido ferve furiosamente a temperaturas tão baixas quanto 4.4°C (40°F), absorvendo quantidades massivas de calor latente.',
      },
    },
    {
      id: 'fala-10',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'curioso',
      texto: 'Fervendo a quatro graus? Se eu falar isso na obra vão achar que eu tomei café demais. Como eu confiro se o ciclo tá rendendo sem abrir a máquina?',
    },
    {
      id: 'fala-11',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'confiante',
      texto: 'Pela **entalpia**! Num sistema de conforto saudável, a diferença fica entre **5.5 e 8.0 BTU/lb**. Caiu pra **4.2 BTU/lb**? Ciclo fraco. Subiu pra **9.5 BTU/lb**? Falta fluxo de ar!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'Um sistema de conforto funcionando adequadamente geralmente exibirá uma diferença de entalpia entre 5.5 e 8.0 BTU/lb:',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Entalpia muito baixa (ex.: 4.2 BTU/lb): falha dentro do ciclo de refrigeração — subcarga, compressor ineficiente, ou dispositivo de medição restrito. Entalpia muito alta (ex.: 9.5 BTU/lb): deficiência de fluxo de ar',
        },
      ],
    },
    {
      id: 'fala-12',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'alerta',
      texto: 'E no tato, antes mesmo do manifold: sucção fria e suando (**≤ 65 °F** / **18°C**); linha de líquido morna (**10-15°F** acima do ambiente). Tubo fino gelado é sinal vermelho!',
      fonte: [
        {
          campo: 'tabelas_html',
          trecho: 'Temp. Linha de Sucção ≤ 65 °F (18°C)',
        },
        {
          campo: 'infobox_campo',
          trecho: 'Linha de Líquido moderadamente quente: ✅ Normal (10-15°F acima da temperatura ambiente)',
        },
      ],
    },
    {
      id: 'calc-1',
      tipo: 'calculadora',
      titulo: 'Conta de Guardanapo — Sobreaquecimento Real no Manifold',
      formula: 'SA = T_sucção − T_saturação',
      enunciado: 'Juninho já pegou a botija. No evaporador o fluido ferve a **40°F**, e o termopar na sucção crava o teto de **65 °F**. Calcule o Sobreaquecimento real (subtraindo um do outro) para saber se passou da faixa normal de **8 — 14 °F**!',
      leituras: [
        { rotulo: 'T_sucção medida', valor: '65 °F' },
        { rotulo: 'T_saturação evaporador', valor: '40 °F' },
        { rotulo: 'Faixa TXV Normal', valor: '8 — 14 °F' },
      ],
      unidade: '°F',
      respostaCorreta: 25,
      tolerancia: 0.2,
      opcoesRapidas: [10, 14, 25, 40],
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'O líquido ferve furiosamente a temperaturas tão baixas quanto 4.4°C (40°F), absorvendo quantidades massivas de calor latente.',
        },
        {
          campo: 'tabelas_html',
          trecho: 'Temp. Linha de Sucção ≤ 65 °F (18°C)',
        },
        {
          campo: 'tabelas_html',
          trecho: 'Sobreaquecimento (TXV) 8 — 14 °F',
        },
      ],
      explicacaoSucesso: [
        {
          quem: 'bia',
          emocao: 'animado',
          texto: 'Na ponta do lápis! 65 menos 40 dá 25 — bem acima do teto normal da TXV (**8 — 14 °F**). O evaporador está faminto de refrigerante!',
        },
        {
          quem: 'simon',
          emocao: 'ironico',
          texto: 'Mas tira a mão da botija, Ju! Antes de completar gás, olha o **sub-resfriamento** pra ver se é falta de fluido ou entupimento.',
        },
      ],
      explicacaoErro: [
        {
          quem: 'simon',
          emocao: 'bem-humorado',
          texto: 'Calma, não chuta! Sobreaquecimento é a temperatura da linha (**65 °F**) menos a saturação (**40°F**). A conta dá 25 — muito acima da faixa normal (**8 — 14 °F**).',
        },
      ],
    },

    // ── 4. CAUSO DE OBRA & MITOS ────────────────────────────────────────────
    {
      id: 'causo-1',
      tipo: 'causo',
      titulo: 'O Zé Gambiarra e a Seringa de Aço (Slugging de Líquido)',
      falas: [
        {
          quem: 'simon',
          emocao: 'bem-humorado',
          texto: 'Chamaram o Zé porque o ar não rendia. Ele encostou na sucção, achou morna e já plugou a botija de cabeça pra baixo "pra dar uma animada no gás".',
        },
        {
          quem: 'bia',
          emocao: 'alerta',
          texto: 'Ele ignorou a TXV e o sub-resfriamento, zerou o sobreaquecimento e mandou líquido direto pro retorno do compressor.',
        },
        {
          quem: 'simon',
          emocao: 'serio',
          texto: 'Tenta espremer água numa seringa tampada: não vai. Deu **slugging de líquido** — líquido é incompressível e moeu as placas do scroll em dez minutos.',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'Compressores são projetados puramente para bombear vapor; líquidos são mecanicamente incompressíveis. Se refrigerante líquido violar as válvulas de admissão — uma condição destrutiva conhecida como slugging de líquido',
          },
        },
      ],
    },
    {
      id: 'mito-1',
      tipo: 'mitoVerdade',
      afirmacao: 'Quanto maior a capacidade do ar-condicionado para a sala, melhor — ele gela rápido e descansa.',
      verdade: false,
      explicacao: [
        {
          quem: 'bia',
          emocao: 'bem-humorado',
          texto: 'Mito clássico de vendedor apressado! Máquina sobredimensionada derruba o calor sensível rápido demais e desliga antes de tirar a umidade (calor latente). Fica gelado, úmido e mofado.',
          fonte: {
            campo: 'conteudo_html',
            aulaRef: 'apresentacao',
            trecho: 'Equipamentos sobredimensionados reduzem o calor sensível rápido demais e desligam antes de processar o calor latente, deixando o ar úmido e propenso a mofo.',
          },
        },
        {
          quem: 'simon',
          emocao: 'serio',
          texto: 'E esse liga-desliga nervoso é o **short-cycling**: tritura o compressor e não deixa o óleo voltar pro cárter.',
          fonte: {
            campo: 'conteudo_html',
            aulaRef: 'apresentacao',
            trecho: 'O dimensionamento correto evita o short-cycling (ligar e desligar frequente).',
          },
        },
      ],
    },
    {
      id: 'mito-2',
      tipo: 'mitoVerdade',
      afirmacao: 'Com o fluido zeotrópico R-454B, usamos Ponto de Bolha para Sub-resfriamento e Ponto de Orvalho para Sobreaquecimento.',
      verdade: true,
      fonte: {
        campo: 'conteudo_html',
        trecho: 'R-454B é uma mistura zeotrópica (68.9% R-32 + 31.1% R-1234yf) que experimenta deslizamento de temperatura (temperature glide). O técnico deve usar: Ponto de Bolha (Bubble Point): para calcular Sub-resfriamento. Ponto de Orvalho (Dew Point): para calcular Sobreaquecimento.',
      },
      explicacao: [
        {
          quem: 'bia',
          emocao: 'animado',
          texto: 'Verdade! O R-454B (**68.9%** R-32 + **31.1%** R-1234yf) tem glide térmico. Dica de memória: **B**olha pro líquido (su**b**-resfriamento) e **O**rvalho pro vapor (s**o**breaquecimento).',
        },
      ],
    },
    {
      id: 'mito-3',
      tipo: 'mitoVerdade',
      afirmacao: 'Sucção baixa com sobreaquecimento alto significa 100% de certeza de falta de gás.',
      verdade: false,
      explicacao: [
        {
          quem: 'simon',
          emocao: 'ironico',
          texto: 'Mito que já aposentou muito compressor! Restrição na linha de líquido imita subcarga com os mesmos sintomas na baixa.',
          fonte: {
            campo: 'tabelas_html',
            trecho: 'Note como subcarga e restrição na linha de líquido mimetizam uma à outra com baixa pressão de sucção, baixa pressão de cabeça e alto sobreaquecimento.',
          },
        },
        {
          quem: 'bia',
          emocao: 'confiante',
          texto: 'Quem desempata é o **sub-resfriamento**: baixo na subcarga, mas **alto** na restrição porque o líquido fica represado antes do bloqueio.',
          fonte: {
            campo: 'tabelas_html',
            trecho: 'O único fator diferenciador é o sub-resfriamento: subcarga resulta em baixo sub-resfriamento, enquanto uma restrição causa alto sub-resfriamento',
          },
        },
      ],
    },

    // ── 5. FILOSOFIA DE BALCÃO (ENTROPIA & 2ª LEI) ──────────────────────────
    {
      id: 'filosofia-1',
      tipo: 'filosofia',
      titulo: 'A 2ª Lei da Termodinâmica e a Luta Contra a Entropia',
      falas: [
        {
          quem: 'marta',
          emocao: 'filosofico',
          texto: 'Olha que bonito, meninos: o cliente acha que paga por uma caixa que sopra gelo, mas no fundo o universo inteiro quer esquentar tudo e empatar na bagunça.',
        },
        {
          quem: 'simon',
          emocao: 'filosofico',
          texto: 'Isso tem nome na física, Dona Marta: **entropia**. O calor sempre quer invadir a sala. Nosso ofício é empurrar o calor morro acima com método, sem brigar com a máquina nem chutar diagnóstico.',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'Amadores fazem coisas ficarem frias; técnicos de elite removem calor usando física de precisão.',
          },
        },
      ],
      principio: 'Ninguém fabrica o frio: somos artesãos pagos para vencer a entropia com respeito absoluto às leis da termodinâmica.',
    },

    // ── 6. DESAFIOS PRÁTICOS & INSPEÇÃO ─────────────────────────────────────
    {
      id: 'desafio-1',
      tipo: 'quiz',
      enunciado: 'Você mede sucção baixa, descarga baixa e sobreaquecimento bem acima de 8 — 14 °F. Porém, o sub-resfriamento está ALTO e a linha de líquido esfria de repente depois do filtro secador. Qual o veredito?',
      fonte: {
        campo: 'tabelas_html',
        trecho: 'Sobreaquecimento (TXV) 8 — 14 °F',
      },
      opcoes: [
        {
          id: 'a',
          texto: 'Subcarga de refrigerante — bora abrir a botija e completar gás.',
          feedback: [
            {
              quem: 'simon',
              emocao: 'ironico',
              texto: 'Se enfiar gás aí, você transforma a condensadora em panela de pressão! Subcarga daria sub-resfriamento baixo, não alto.',
            },
          ],
        },
        {
          id: 'b',
          texto: 'Restrição na linha de líquido (filtro secador ou junta brasada obstruída).',
          correta: true,
          feedback: [
            {
              quem: 'bia',
              emocao: 'animado',
              texto: 'Cirúrgico! O líquido acumula atrás do bloqueio (sub-resfriamento alto) e falta fluido no evaporador (sobreaquecimento alto).',
              fonte: {
                campo: 'tabelas_html',
                trecho: 'subcarga resulta em baixo sub-resfriamento, enquanto uma restrição causa alto sub-resfriamento (líquido se acumulando atrás do bloqueio).',
              },
            },
          ],
        },
        {
          id: 'c',
          texto: 'Condensador sujo com excesso de carga.',
          feedback: [
            {
              quem: 'bia',
              emocao: 'didatico',
              texto: 'Na matriz, condensador sujo ou sobrecarga jogam a pressão de descarga lá em cima — aqui ela está baixa.',
            },
          ],
        },
      ],
    },
    {
      id: 'desafio-2',
      tipo: 'quiz',
      enunciado: 'Suspeita de válvula TXV travada fechada. Qual teste rápido de campo confirma se ela está viva antes de mexer na carga?',
      opcoes: [
        {
          id: 'a',
          texto: 'Desacoplar o bulbo sensor, aquecê-lo na mão e observar a sucção subir e o sobreaquecimento cair.',
          correta: true,
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Padrão ouro! Se respondeu ao calor da mão, a TXV tá viva — o defeito era fixação ou isolamento do bulbo.',
              fonte: {
                campo: 'infobox_campo',
                trecho: 'Antes de tocar na carga, execute o teste manual do bulbo: desacoplar, segurar na mão, e observar se a pressão de sucção sobe e o sobreaquecimento cai previsivelmente.',
              },
            },
          ],
        },
        {
          id: 'b',
          texto: 'Dar três batidinhas carinhosas na TXV com a chave inglesa enquanto injeta gás.',
          feedback: [
            {
              quem: 'simon',
              emocao: 'ironico',
              texto: 'Sai desse corpo, Zé Gambiarra! Válvula de precisão não acorda no susto nem na pancada.',
            },
          ],
        },
        {
          id: 'c',
          texto: 'Fechar a válvula de descarga com o compressor rodando a todo vapor.',
          feedback: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Jamais! Isso gera sobrepressão perigosa na descarga e não testa o bulbo da TXV.',
            },
          ],
        },
      ],
    },
    {
      id: 'inspecao-1',
      tipo: 'inspecao',
      titulo: 'Inspeção Visual — Olho Clínico no Ciclo e nas Linhas de Cobre',
      enunciado: 'Observe o diagrama do ciclo e aponte qual assinatura tátil nas linhas de cobre denuncia uma **restrição severa**:',
      imagem: '/images/academia/hvac-instalacao/modulo01/modulo01-01/slide01.png',
      legendaImagem: 'Slide 01 — O Ciclo de Refrigeração por Compressão de Vapor',
      fonte: [
        {
          campo: 'infobox_campo',
          trecho: 'Linha de Líquido moderadamente quente: ✅ Normal (10-15°F acima da temperatura ambiente)',
        },
        {
          campo: 'infobox_campo',
          trecho: 'Linha de Líquido fria / queda brusca de temperatura: ❌ Restrição severa (filtro secador ou junta brasada)',
        },
      ],
      pontos: [
        {
          id: 'p1',
          rotulo: 'Linha de líquido moderadamente quente (10-15°F acima do ambiente) e sucção fria + suando.',
          correta: false,
          feedback: [
            {
              quem: 'bia',
              emocao: 'aprovando',
              texto: 'Essa é a assinatura de um sistema saudável (**10-15°F** acima do ambiente na linha de líquido).',
            },
          ],
        },
        {
          id: 'p2',
          rotulo: 'Linha de líquido fria ou com queda brusca de temperatura logo após o filtro secador ou solda.',
          correta: true,
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Bateu o martelo! Onde o tubo de líquido esfria de repente é exatamente onde o entupimento virou um dispositivo de expansão improvisado.',
            },
          ],
        },
      ],
    },

    // ── 7. SAIDEIRA ─────────────────────────────────────────────────────────
    {
      id: 'ref-1',
      tipo: 'referencia',
      texto: 'Quer a Matriz completa de Assinaturas (PS, PD, SA, SC e ΔT) e as faixas de **8 — 14 °F** prontas pra consulta na obra? Abre a **Bancada de Campo**.',
      alvo: { aba: 'tabelas' },
      fonte: {
        campo: 'tabelas_html',
        trecho: 'Sobreaquecimento (TXV) 8 — 14 °F',
      },
    },
    {
      id: 'saideira',
      tipo: 'saideira',
      pontos: [
        '**Frio não existe:** ar-condicionado é um elevador térmico contra a entropia; diferença de entalpia ideal entre **5.5 e 8.0 BTU/lb**.',
        '**Compressor não bebe líquido:** sobreaquecimento zero convida o **slugging de líquido** a moer válvula e scroll.',
        '**Subcarga vs. Restrição:** ambas dão sucção baixa e sobreaquecimento alto; quem desempata é o **sub-resfriamento** (baixo na subcarga, alto na restrição).',
      ],
      proxima: 'Na Aula 01-02 vamos dominar psicrometria, calor sensível vs. latente e cálculo fino de SH e SC.',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Um sistema de conforto funcionando adequadamente geralmente exibirá uma diferença de entalpia entre 5.5 e 8.0 BTU/lb:',
      },
    },
  ],
};
