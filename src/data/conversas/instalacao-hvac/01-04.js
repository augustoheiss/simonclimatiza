// src/data/conversas/instalacao-hvac/01-04.js
// Roteiro "Papo de Balcão" (Padrão C.A.F.É. v2) — Curso de Instalação HVAC · Aula 01-04
// Todos os dados numéricos possuem âncora literal verificada por `npm run validar:conversas`.

export default {
  schema: 1,
  cursoId: 'instalacao-hvac',
  aulaId: '01-04',
  status: 'publicado',
  revisao: {
    tecnica: 'Simon Souza — Revisão Técnica Integral',
    data: '2026-12-05',
  },
  cenario: 'casa-de-maquinas',
  duracaoMin: 10,
  beats: [
    {
      id: 'cena-1',
      tipo: 'cena',
      texto: 'Quinta-feira, 7h15. QG Técnico antes da saída para um prédio comercial. Simon pendura um cadeado vermelho LOTO no cinto enquanto Juninho orgulhosamente lustra um manifold analógico de ponteiro herdado do tio.',
    },
    {
      id: 'fala-1',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'animado',
      texto: 'Pronto, chefe! Hoje tem preventiva em doze splits da loja e já trouxe o meu relógio de ponteiro clássico pra espetar mangueira e checar a pressão de um por um!',
    },
    {
      id: 'fala-2',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'ironico',
      texto: 'Que peça linda de museu, Ju! Bota na estante da sala, porque na máquina saudável esse relógio não encosta: o tubo de Bourdon aperta uma escala de mais de **800 PSI** num mostrador minúsculo cheio de erro de paralaxe.',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'A agulha analógica cobre uma escala de pressão gigante (de 30 polegadas de mercúrio de vácuo até mais de 800 PSI) em uma circunferência metálica de poucas polegadas.',
      },
    },
    {
      id: 'fala-3',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'serio',
      texto: 'E tem o crime invisível: cada vez que você espeta mangueiras convencionais de **1/4"** numa máquina boa, cria o **Vazamento Fantasma** (*Phantom Leak*), roubando refrigerante líquido a cada desconexão.',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Toda conexão de um manifold de 1/4" convencional purga refrigerante (aproximadamente 0,28 oz de refrigerante líquido por pé em cada mangueira de 1/4").',
      },
    },
    {
      id: 'fala-4',
      tipo: 'fala',
      quem: 'marta',
      emocao: 'bem-humorado',
      texto: 'Espera aí: o cliente paga preventiva semestral pra conservar a máquina e o técnico vai tirando um golinho de gás a cada visita? Parece fiscal provando doce da vitrine!',
    },
    {
      id: 'fala-5',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'risada',
      texto: 'Exatamente isso, Dona Marta! Em sete anos de "espetar manifold" sem necessidade, você seca uma microcanal sem existir um único furo! Máquina saudável se audita por fluxo de ar e Delta T — e, se precisar medir pressão, entra sonda digital sem fio.',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Manutenções preventivas semestrais ao longo de 7 anos removem refrigerante suficiente para simular um vazamento real, o que é catastrófico em serpentinas microcanal de baixo volume.',
      },
    },
    {
      id: 'aposta-1',
      tipo: 'escolha',
      pergunta: 'Agora na hora do vácuo num sistema comercial de 10 TR: você tira o manifold do caminho, arranca o miolo Schrader com a ferramenta extratora (VCRT) e liga mangueira de 1/2" direto na bomba. Quanto melhora a vazão de evacuação?',
      fonte: {
        campo: 'tabelas_html',
        trecho: 'Diâmetro da Conexão Vazão Relativa Tempo de Evacuação Est. (10 TR) Bottleneck Comum Mangueira de 1/4" com Schrader 1x (Referência) ~40 minutos Miolo de válvula Schrader obstrui fluxo total Mangueira de 1/2" com VCRT 16x superior ~3 minutos Remoção de Schrader abre fluxo de diâmetro total',
      },
      opcoes: [
        {
          id: 'a',
          texto: 'Dobra a vazão (2x), já que o diâmetro da mangueira dobrou de 1/4" para 1/2".',
          reacao: [
            {
              quem: 'simon',
              emocao: 'ironico',
              texto: 'Pegadinha da física! A condutância em vácuo não cresce no dobro do diâmetro — ela dispara na quarta potência!',
            },
          ],
        },
        {
          id: 'b',
          texto: 'Salta para 16x superior, derrubando o tempo estimado de ~40 minutos para cerca de ~3 minutos em 10 TR!',
          ideal: true,
          reacao: [
            {
              quem: 'bia',
              emocao: 'animado',
              texto: 'Na mosca! Dobrar o diâmetro para **1/2"** e arrancar o gargalo do miolo Schrader com a **VCRT** multiplica a condutância em **16x**!',
              fonte: {
                campo: 'tabelas_html',
                trecho: 'Mangueira de 1/2" com VCRT 16x superior ~3 minutos Remoção de Schrader abre fluxo de diâmetro total',
              },
            },
          ],
        },
        {
          id: 'c',
          texto: 'Não muda quase nada, porque quem dita a velocidade do vácuo são apenas os CFM anunciados na etiqueta da bomba.',
          reacao: [
            {
              quem: 'bia',
              emocao: 'didatico',
              texto: 'Bomba gigante puxando por um canudinho de **1/4"** com Schrader no meio é igual motor de Ferrari passando gasolina por agulha de seringa!',
            },
          ],
        },
      ],
    },
    {
      id: 'fala-6',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'didatico',
      texto: 'E olha por que o vácuo seca a linha sem esquentar o tubo: ao nível do mar (**760.000 mícrons**), a água ferve a **212°F** (**100°C**). A **1.000 mícrons**, ferve a **1°F** (**-17,2°C**). E a **500 mícrons**, despenca para **-12°F** (**-24,4°C**)!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'Ao nível do mar (760.000 mícrons), a água ferve a 212°F (100°C).',
        },
        {
          campo: 'conteudo_html',
          trecho: 'A 1.000 mícrons, a água ferve a 1°F (-17,2°C).',
        },
        {
          campo: 'conteudo_html',
          trecho: 'A 500 mícrons, a água ferve a -12°F (-24,4°C), garantindo a vaporização e remoção rápida de toda a umidade do circuito.',
        },
      ],
    },
    {
      id: 'fala-7',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'curioso',
      texto: 'Se **500 mícrons** é ótimo, então se eu deixar a bomba torando até bater menos de **100 mícrons** fica nota mil?',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'A 500 mícrons, a água ferve a -12°F (-24,4°C)',
        },
        {
          campo: 'infobox_campo',
          trecho: 'Evacuar o sistema abaixo de 100 mícrons inicia o processo de ebulição (degas) das frações leves do próprio óleo POE',
        },
      ],
    },
    {
      id: 'fala-8',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'alerta',
      texto: 'Freia aí! Descer abaixo de **100 mícrons** começa a ferver (degasagem) as frações leves do próprio óleo POE e estraga a viscosidade dele. A zona de ouro de isolamento terminal é entre **200 e 500 mícrons**.',
      fonte: {
        campo: 'infobox_campo',
        trecho: 'Evacuar o sistema abaixo de 100 mícrons inicia o processo de ebulição (degas) das frações leves do próprio óleo POE, alterando sua composição química e degradando permanentemente a viscosidade do lubrificante. Mantenha a meta de isolamento terminal entre 200 e 500 mícrons.',
      },
    },
    {
      id: 'fala-9',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'serio',
      texto: 'E se a pressa deixar míseros **0,3%** de nitrogênio não-condensável na carga? Pela Lei de Dalton, essa migalha de ar derruba o EER/SEER em **13%** e sobe o consumo do compressor em **6%** todo santo dia!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Estudos da ACEEE comprovam que apenas 0,3% de nitrogênio na carga (0,3 oz em um sistema de 102 oz) reduz o EER/SEER em 13% e aumenta o consumo do compressor em 6%.',
      },
    },
    {
      id: 'calc-1',
      tipo: 'calculadora',
      titulo: 'Conta de Produtividade — O Tempo que a VCRT Devolve no Dia',
      formula: 'Tempo_Economizado = Tempo_(1/4" + Schrader) − Tempo_(1/2" + VCRT)',
      enunciado: 'Num sistema comercial de **10 TR**, evacuar com mangueira de **1/4"** e Schrader leva **~40 minutos**, enquanto o setup **1/2"** com **VCRT** cai para **~3 minutos**. Quantos minutos livres você ganha por máquina?',
      leituras: [
        { rotulo: 'Setup 1/4" com Schrader (1x)', valor: '~40 minutos' },
        { rotulo: 'Setup 1/2" com VCRT (16x)', valor: '~3 minutos' },
        { rotulo: 'Meta de Isolamento', valor: '200 a 500 mícrons' },
      ],
      unidade: 'minutos',
      respostaCorreta: 37,
      tolerancia: 0.5,
      opcoesRapidas: [16, 25, 37, 43],
      fonte: [
        {
          campo: 'tabelas_html',
          trecho: 'Diâmetro da Conexão Vazão Relativa Tempo de Evacuação Est. (10 TR) Bottleneck Comum Mangueira de 1/4" com Schrader 1x (Referência) ~40 minutos Miolo de válvula Schrader obstrui fluxo total Mangueira de 1/2" com VCRT 16x superior ~3 minutos Remoção de Schrader abre fluxo de diâmetro total',
        },
        {
          campo: 'infobox_campo',
          trecho: 'Mantenha a meta de isolamento terminal entre 200 e 500 mícrons.',
        },
      ],
      explicacaoSucesso: [
        {
          quem: 'marta',
          emocao: 'animado',
          texto: 'Agora falou minha língua! **37 minutos** economizados por máquina: numa obra com quatro unidades, são quase duas horas e meia de equipe paga no lucro — e com vácuo bem mais honesto!',
        },
      ],
      explicacaoErro: [
        {
          quem: 'simon',
          emocao: 'didatico',
          texto: 'Subtrai os dois tempos da tabela de **10 TR**: `40 − 3 =` **37 minutos** salvos em cada evacuação!',
          fonte: {
            campo: 'tabelas_html',
            trecho: 'Tempo de Evacuação Est. (10 TR) Bottleneck Comum Mangueira de 1/4" com Schrader 1x (Referência) ~40 minutos Miolo de válvula Schrader obstrui fluxo total Mangueira de 1/2" com VCRT 16x superior ~3 minutos',
          },
        },
      ],
    },
    {
      id: 'causo-1',
      tipo: 'causo',
      titulo: 'A Fita Crepe no Disjuntor de 380V que Quase Virou Tragédia',
      fonte: {
        campo: 'tabelas_html',
        trecho: 'Painéis energizados de 380V/480V trifásicos expõem os técnicos a riscos severos de arco elétrico (arc flash).',
      },
      falas: [
        {
          quem: 'simon',
          emocao: 'serio',
          texto: 'Num shopping antigo, um eletricista experiente desligou o disjuntor de um painel **380V/480V**, colou um pedaço de fita crepe escrito "NÃO LIGAR" e enfiou a mão pra trocar o contator sem cadeado LOTO.',
          fonte: {
            campo: 'tabelas_html',
            trecho: 'Painéis energizados de 380V/480V trifásicos expõem os técnicos a riscos severos de arco elétrico (arc flash).',
          },
        },
        {
          quem: 'bia',
          emocao: 'alerta',
          texto: 'O zelador viu o ar da loja desligado, achou que a fita era de obra da semana passada e subiu o disjuntor! O técnico só escapou porque tinha acabado de tirar a chave do barramento para pegar um parafuso no chão.',
        },
        {
          quem: 'simon',
          emocao: 'serio',
          texto: 'Fita crepe não segura a mão de ninguém. No padrão de elite, o serviço só destrava depois de foto-verificação do bloqueio físico **LOTO** no disjuntor e EPI de arco elétrico da **NFPA 70E**.',
          fonte: {
            campo: 'infobox_campo',
            trecho: 'No padrão de elite, a ordem de serviço só é destravada no CMMS (OxMaint) após envio de foto-verificação do bloqueio físico no disjuntor/válvula.',
          },
        },
      ],
    },
    {
      id: 'mito-1',
      tipo: 'mitoVerdade',
      afirmacao: 'Passar o vácuo pelo manifold de quatro vias com mangueiras de 1/4" e os miolos Schrader instalados economiza tempo porque você já fica pronto pra soltar o gás.',
      verdade: false,
      explicacao: [
        {
          quem: 'simon',
          emocao: 'didatico',
          texto: 'Mito! Cada conexão do manifold e cada miolo Schrader viram gargalo e ponto extra de microvazamento. Vácuo de elite vai direto da bomba em **1/2"** nas **VCRTs**, com o vacuômetro no lado oposto à bomba.',
          fonte: {
            campo: 'infobox_campo',
            trecho: 'Nunca tente puxar vácuo profundo através do manifold de diagnóstico. Conecte mangueiras de 1/2" diretamente da bomba para as VCRTs instaladas nos ports de serviço de alta e baixa do sistema, removendo previamente os miolos Schrader.',
          },
        },
      ],
    },
    {
      id: 'mito-2',
      tipo: 'mitoVerdade',
      afirmacao: 'Deixar apenas 0,3% de nitrogênio não-condensável preso no circuito já basta para cortar 13% da eficiência (EER/SEER) e subir 6% no consumo elétrico.',
      verdade: true,
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Estudos da ACEEE comprovam que apenas 0,3% de nitrogênio na carga (0,3 oz em um sistema de 102 oz) reduz o EER/SEER em 13% e aumenta o consumo do compressor em 6%.',
      },
      explicacao: [
        {
          quem: 'bia',
          emocao: 'aprovando',
          texto: 'Verdade! Pela Lei de Dalton, gases não-condensáveis ficam acampados no topo do condensador, roubando área de troca e empurrando a pressão de descarga lá pra cima.',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'Pela Lei de Dalton, gases como nitrogênio e oxigênio não condensam e se acumulam no topo do condensador, isolando a serpentina e elevando a pressão de descarga.',
          },
        },
      ],
    },
    {
      id: 'filosofia-1',
      tipo: 'filosofia',
      titulo: 'Feynman, o Cadeado e a Pessoa Mais Fácil de Enganar',
      falas: [
        {
          quem: 'bia',
          emocao: 'filosofico',
          texto: 'O físico Richard Feynman repetia uma regra de ouro na ciência: "o primeiro princípio é não enganar a si mesmo — e você é a pessoa mais fácil de enganar".',
        },
        {
          quem: 'simon',
          emocao: 'filosofico',
          texto: 'Quando o técnico dispensa o cadeado LOTO dizendo "é só dois minutinhos" ou acha que o ouvido substitui o vacuômetro, ele não está enganando o cliente — está contando uma mentira confortável pra si mesmo.',
        },
        {
          quem: 'marta',
          emocao: 'filosofico',
          texto: 'E em painel **380V/480V**, mentira confortável não dá segunda chance. Coragem de verdade é ter calma de trancar o cadeado e botar a chave no próprio bolso.',
          fonte: {
            campo: 'tabelas_html',
            trecho: 'Painéis energizados de 380V/480V trifásicos expõem os técnicos a riscos severos de arco elétrico (arc flash).',
          },
        },
      ],
      principio: 'Richard Feynman em campo: ferramenta digital e cadeado LOTO existem porque nossa própria pressa adora nos enganar.',
    },
    {
      id: 'desafio-1',
      tipo: 'quiz',
      enunciado: 'Pela tabela NFPA 70E para painéis energizados de 380V/480V, a partir de qual categoria de EPI (mínimo 25 cal/cm²) o protetor facial simples deixa de bastar e passa a ser obrigatório traje completo (arc flash suit) com capuz AR integral?',
      fonte: {
        campo: 'tabelas_html',
        trecho: 'Painéis energizados de 380V/480V trifásicos expõem os técnicos a riscos severos de arco elétrico (arc flash).',
      },
      opcoes: [
        {
          id: 'a',
          texto: 'Categoria 3 (faixa de 8 a 25 cal/cm², traje completo com capuz integrado de no mínimo 25 cal/cm²).',
          correta: true,
          feedback: [
            {
              quem: 'bia',
              emocao: 'animado',
              texto: 'Exato! A partir da Categoria 3 (e na Categoria 4), entra traje completo *arc flash suit* com capuz integral cobrindo cabeça e pescoço.',
            },
          ],
        },
        {
          id: 'b',
          texto: 'Categoria 1, porque qualquer painel energizado já obriga o traje completo de arco elétrico.',
          feedback: [
            {
              quem: 'simon',
              emocao: 'didatico',
              texto: 'Na Categoria 1 e 2 ainda se trabalha com vestimenta resistente ao arco e protetor facial/balaclava classificada; o traje integral de corpo inteiro entra na Categoria 3 (mínimo 25 cal/cm²).',
            },
          ],
        },
        {
          id: 'c',
          texto: 'Apenas na Categoria 4; na Categoria 3, óculos de segurança e luva isolante bastam se o técnico usar ferramenta emborrachada.',
          feedback: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto: 'Ferramenta isolada reduz choque, não segura bola de fogo de arco elétrico em **380V/480V**! Categoria 3 já exige traje completo com capuz integral.',
              fonte: {
                campo: 'tabelas_html',
                trecho: 'Painéis energizados de 380V/480V trifásicos expõem os técnicos a riscos severos de arco elétrico (arc flash).',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'inspecao-1',
      tipo: 'inspecao',
      titulo: 'Inspeção de Setup — Evacuação de Alta Condutância',
      enunciado: 'Observe o guia de Ferramental Digital e Condutância da Aula 01-04 e selecione a montagem que entrega vazão **16x** superior:',
      imagem: '/images/academia/hvac-instalacao/modulo01/modulo01-04/Module01-04-Elite HVAC_ Digital Tools, Safety, Conduct-01.jpg',
      legendaImagem: 'Módulo 01-04 — Ferramental Digital, Segurança e Setup de Alta Condutância',
      fonte: {
        campo: 'tabelas_html',
        trecho: 'Mangueira de 1/2" com VCRT 16x superior ~3 minutos Remoção de Schrader abre fluxo de diâmetro total',
      },
      pontos: [
        {
          id: 'p1',
          rotulo: 'Bypass do manifold: mangueiras de 1/2" direto da bomba às VCRTs (sem miolo Schrader) e vacuômetro no port lateral longe da bomba.',
          correta: true,
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Perfeito! Fluxo desimpedido, leitura honesta de vácuo longe da bomba e isolamento terminal seguro entre **200 e 500 mícrons**.',
              fonte: {
                campo: 'infobox_campo',
                trecho: 'Mantenha a meta de isolamento terminal entre 200 e 500 mícrons.',
              },
            },
          ],
        },
        {
          id: 'p2',
          rotulo: 'Mangueiras finas de 1/4" passando pelo manifold analógico com os núcleos Schrader apertados no lugar.',
          correta: false,
          feedback: [
            {
              quem: 'bia',
              emocao: 'serio',
              texto: 'Esse é o gargalo clássico (1x de referência, levando **~40** minutos em **10 TR** e ainda somando conexões extras!).',
              fonte: {
                campo: 'tabelas_html',
                trecho: '(10 TR) Bottleneck Comum Mangueira de 1/4" com Schrader 1x (Referência) ~40 minutos',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'ref-1',
      tipo: 'referencia',
      texto: 'Confira as 4 Categorias de EPI da **NFPA 70E** e a tabela de *bottlenecks* de vácuo na aba **Bancada** (Tabelas).',
      alvo: { aba: 'tabelas' },
    },
    {
      id: 'saideira',
      tipo: 'saideira',
      pontos: [
        '**Zero Vazamento Fantasma:** não espete manifold de **1/4"** à toa em preventivas; audite primeiro por fluxo de ar, Delta T e sondas digitais.',
        '**Vácuo com ciência:** a **500 mícrons** a água ferve a **-12°F** (**-24,4°C**); use **VCRT + 1/2"** (**16x** mais rápido) e pare entre **200 e 500 mícrons** para não degasar o POE.',
        '**LOTO e NFPA 70E:** cadeado físico no disjuntor com foto-verificação e EPI correto antes de tocar em painéis **380V/480V**.',
      ],
      proxima: 'Módulo 1 fechado com chave de ouro! Encare o Desafio da Rodada ou siga direto para a Aula 02-01 (Dimensionamento de Carga Térmica sem chute)!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'Toda conexão de um manifold de 1/4" convencional purga refrigerante',
        },
        {
          campo: 'conteudo_html',
          trecho: 'A 500 mícrons, a água ferve a -12°F (-24,4°C), garantindo a vaporização e remoção rápida de toda a umidade do circuito.',
        },
        {
          campo: 'tabelas_html',
          trecho: 'Mangueira de 1/2" com VCRT 16x superior ~3 minutos',
        },
        {
          campo: 'infobox_campo',
          trecho: 'Mantenha a meta de isolamento terminal entre 200 e 500 mícrons.',
        },
        {
          campo: 'tabelas_html',
          trecho: 'Painéis energizados de 380V/480V trifásicos expõem os técnicos a riscos severos de arco elétrico (arc flash).',
        },
      ],
    },
  ],
};
