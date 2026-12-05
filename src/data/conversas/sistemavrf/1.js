// src/data/conversas/sistemavrf/1.js
// Roteiro "Papo de Balcão" (Padrão C.A.F.É. v2) — Dominando o Sistema VRF (TVR Ultra) · Aula 01
// Todos os dados numéricos possuem âncora literal verificada por `npm run validar:conversas`.

export default {
  schema: 1,
  cursoId: 'sistemavrf',
  aulaId: '1',
  status: 'publicado',
  revisao: {
    tecnica: 'Simon Souza — Revisão Técnica Integral',
    data: '2026-12-05',
  },
  cenario: 'padaria-manha',
  duracaoMin: 10,
  beats: [
    {
      id: 'cena-1',
      tipo: 'cena',
      texto: 'Segunda-feira, 7h10. Balcão da padaria. Juninho abre uma planta de um andar corporativo sobre a mesa do café coado, olha as siglas W, C/B e D/A com cara de quem pegou uma receita em mandarim e já ia descer no almoxarifado no chute.',
    },
    {
      id: 'fala-1',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'curioso',
      texto: 'Simon, o engenheiro mandou essa planta do **Trane TVR Ultra** cheia de código solto: **W**, **C/B**, **D/A**! Como eu sei o que subir no elevador de carga sem pagar mico na obra?',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Aprenda a bater o olho na planta e identificar equipamentos através dos códigos: W (Hi-Wall), C/B (Cassete), D/A (Duto), entre outros.',
      },
    },
    {
      id: 'fala-2',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'bem-humorado',
      texto: 'Respirando fundo e lendo o "alfabeto" do fabricante! Quem domina esses códigos bate o olho na planta e enxerga o prédio em 3D: **W** é Hi-Wall de parede, **C/B** é a família Cassete e **D/A** é Duto embutido (média ou alta pressão)!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'identificar equipamentos através dos códigos: W (Hi-Wall), C/B (Cassete), D/A (Duto), entre outros.',
      },
    },
    {
      id: 'fala-3',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'animado',
      texto: 'E a versatilidade do **TVR Ultra** impressiona: a capacidade é medida em **Horse Power (HP)**, cobrindo desde pequenas salas com evaporadoras de **0.6 HP** até montagens externas combinadas de **96 HP**!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Entenda a força do sistema medido em Horse Power (HP), variando de unidades compactas de 0.6 HP até montagens gigantescas de 96 HP.',
      },
    },
    {
      id: 'fala-4',
      tipo: 'fala',
      quem: 'marta',
      emocao: 'aprovando',
      texto: 'Aí o cliente não precisa pendurar trinta condensadoras feias na fachada — concentra tudo numa central limpa na cobertura e atende da guarita ao auditório com o mesmo sistema!',
    },
    {
      id: 'fala-5',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'didatico',
      texto: 'E tem o macete visual de ouro quando você chega na cobertura sem a planta na mão: só de olhar a **quantidade de ventiladores** da condensadora, você já estima na hora a faixa de capacidade do gabinete!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Unidades Externas: Uma dica de ouro para identificar a capacidade máxima das condensadoras apenas olhando para a quantidade de ventiladores.',
      },
    },
    {
      id: 'aposta-1',
      tipo: 'escolha',
      pergunta: 'Você chegou para a pré-instalação de um andar comercial: a planta marca **W** na sala de apoio, **C/B** no salão aberto com forro modular e **D/A** na diretoria com forro fechado. Quais preparações mecânicas você libera?',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'códigos: W (Hi-Wall), C/B (Cassete), D/A (Duto)',
      },
      opcoes: [
        {
          id: 'a',
          texto: 'Ponto de parede para Hi-Wall (W), nicho de forro para Cassete (C/B) e espera de entreforro com dutos e difusores para a unidade Duto (D/A).',
          ideal: true,
          reacao: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Leitura de planta impecável! Cada letra define infraestrutura de gesso, dreno e elétrica — acertou na leitura, zerou o retrabalho com o pessoal da obra civil!',
            },
          ],
        },
        {
          id: 'b',
          texto: 'Espera na parede para D/A (achando que D é "Direct Wall"), dutos no forro para W e suporte de piso para C/B.',
          reacao: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Armadilha clássica de quem chuta sigla! **W** é *Wall* (Hi-Wall), **C/B** é Cassete e **D/A** é Duto — inverter isso obriga a rasgar o gesso inteiro depois!',
            },
          ],
        },
        {
          id: 'c',
          texto: 'Deixar todas as esperas idênticas na parede porque qualquer evaporadora VRF usa a mesma fixação.',
          reacao: [
            {
              quem: 'simon',
              emocao: 'serio',
              texto: 'Jamais! Duto exige espaço de entreforro, boca de insuflamento e acesso de manutenção; Cassete pede recorte no forro; Hi-Wall vai na parede!',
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
      texto: 'Olhando o guia visual das condensadoras: gabinetes menores (faixa de entrada) trazem **ventilador único**, enquanto módulos mais pesados crescem em altura e adotam **ventiladores duplos** — combinando até 4 gabinetes num único sistema!',
    },
    {
      id: 'fala-7',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'curioso',
      texto: 'E pra quem veio do ar condicionado residencial medido em BTU, acostumar a pensar em **HP** muda o jeito de ver o prédio inteiro, né?',
    },
    {
      id: 'fala-8',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'animado',
      texto: 'Total! Em VRF a régua universal é o **Horse Power (HP)** — e pra sentir o abismo de escala entre a menor interna (**0.6 HP**) e o teto modular do **TVR Ultra** (**96 HP**), faz uma conta rápida aí!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Entenda a força do sistema medido em Horse Power (HP), variando de unidades compactas de 0.6 HP até montagens gigantescas de 96 HP.',
      },
    },
    {
      id: 'fala-9',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'didatico',
      texto: 'Primeiro bate o olho no infográfico oficial da Aula 01 pra fixar o alfabeto das máquinas e os ventiladores, e já na sequência calcula essa proporção de escala!',
    },
    {
      id: 'inspecao-1',
      tipo: 'inspecao',
      titulo: 'Inspeção Visual — Alfabeto TVR Ultra e Ventiladores Externos',
      enunciado: 'Examine o infográfico da Aula 01 e marque a leitura **correta** sobre identificação de internas, combinação modular e ventiladores das condensadoras:',
      imagem: '/images/academia/vrf/aula01/infografico.jpg',
      legendaImagem: 'Infográfico Aula 01 — Guia Visual de Identificação e Capacidades TVR Ultra',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'variando de unidades compactas de 0.6 HP até montagens gigantescas de 96 HP.',
      },
      pontos: [
        {
          id: 'p1',
          rotulo: 'W = Hi-Wall, C = Cassete, D/A = Duto; módulos externos combinam até 4 gabinetes chegando a 96 HP, com ventilador único na faixa de entrada e duplos nos maiores.',
          correta: true,
          feedback: [
            {
              quem: 'bia',
              emocao: 'animado',
              texto: 'Olho clínico! Você leu o alfabeto das internas, a modularidade de até 4 gabinetes (**96 HP**) e a regra visual de ventilador único vs. duplo!',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'até montagens gigantescas de 96 HP.',
              },
            },
          ],
        },
        {
          id: 'p2',
          rotulo: 'Todas as condensadoras TVR Ultra têm ventilador único, e a sigla D/A representa modelos Hi-Wall de parede.',
          correta: false,
          feedback: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto: 'Olhe de novo o lado direito e esquerdo do infográfico: **D/A** é Duto (média/alta pressão) e os gabinetes maiores usam **ventiladores duplos**!',
            },
          ],
        },
        {
          id: 'p3',
          rotulo: 'O sistema só aceita um único gabinete externo isolado e não atende pequenas salas abaixo de dois cavalos.',
          correta: false,
          feedback: [
            {
              quem: 'bia',
              emocao: 'didatico',
              texto: 'Ao contrário! Ele parte de internas supercompactas de **0.6 HP** e combina até 4 gabinetes externos chegando a **96 HP**!',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'variando de unidades compactas de 0.6 HP até montagens gigantescas de 96 HP.',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'calc-1',
      tipo: 'calculadora',
      titulo: 'Proporção de Escala — Do Microambiente (0.6 HP) ao Teto Modular (96 HP)',
      formula: 'Equivalência = Capacidade Máxima (HP) ÷ Unidade Compacta (HP)',
      enunciado: 'A escala do **Trane TVR Ultra** vai de evaporadoras compactas de **0.6 HP** até combinações externas de **96 HP**. Em termos de potência bruta, a quantas unidades de **0.6 HP** equivale o teto de **96 HP**?',
      leituras: [
        { rotulo: 'Unidade Interna Compacta', valor: '0.6 HP' },
        { rotulo: 'Teto Modular Combinado', valor: '96 HP (até 4 gabinetes)' },
        { rotulo: 'Dica de Cálculo Mental', valor: 'Dividir por 0,6 = multiplicar por 10 e dividir por 6' },
      ],
      unidade: 'unidades',
      respostaCorreta: 160,
      tolerancia: 1,
      opcoesRapidas: [58, 96, 160, 192],
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Entenda a força do sistema medido em Horse Power (HP), variando de unidades compactas de 0.6 HP até montagens gigantescas de 96 HP.',
      },
      explicacaoSucesso: [
        {
          quem: 'simon',
          emocao: 'animado',
          texto: 'Isso aí! `96 ÷ 0,6 = 160` unidades equivalentes! Dá pra dimensionar a amplitude absurda que a mesma família de equipamentos cobre — do consultório minúsculo à torre corporativa inteira!',
        },
      ],
      explicacaoErro: [
        {
          quem: 'bia',
          emocao: 'didatico',
          texto: 'Cuidado pra não multiplicar em vez de dividir! `96 ÷ 0,6 = 960 ÷ 6 = 160` unidades equivalentes de **0.6 HP**!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'variando de unidades compactas de 0.6 HP até montagens gigantescas de 96 HP.',
          },
        },
      ],
    },
    {
      id: 'causo-1',
      tipo: 'causo',
      titulo: 'O Forro de Gesso da Diretoria Rasgado Por Uma Letra',
      falas: [
        {
          quem: 'simon',
          emocao: 'serio',
          texto: 'Numa reforma corporativa na Paulista, o instalador pegou a planta do **TVR Ultra**, viu **D/A** na sala da presidência e achou que era equipamento de parede — deixou espera de cobre e dreno na alvenaria!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'códigos: W (Hi-Wall), C/B (Cassete), D/A (Duto)',
          },
        },
        {
          quem: 'bia',
          emocao: 'ironico',
          texto: 'Quando o caminhão descarregou a unidade de **Duto (D/A)** e os difusores lineares, o forro de gesso já estava lixado, pintado e com luminárias instaladas!',
        },
        {
          quem: 'marta',
          emocao: 'pensativo',
          texto: 'Três segundos conferindo o alfabeto na planta teriam evitado quebrar o teto inteiro da diretoria e queimar o lucro da obra.',
        },
      ],
    },
    {
      id: 'mito-1',
      tipo: 'mitoVerdade',
      afirmacao: 'Sistemas VRF como o Trane TVR Ultra só servem para grandes salões abertos, pois não oferecem evaporadoras pequenas para salas compactas.',
      verdade: false,
      explicacao: [
        {
          quem: 'bia',
          emocao: 'didatico',
          texto: 'Mito! O **TVR Ultra** começa em evaporadoras compactas de **0.6 HP**, ideais para cabines, escritórios pequenos e quartos, convivendo na mesma rede até **96 HP**!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'variando de unidades compactas de 0.6 HP até montagens gigantescas de 96 HP.',
          },
        },
      ],
    },
    {
      id: 'mito-2',
      tipo: 'mitoVerdade',
      afirmacao: 'Na cobertura, observar se a condensadora TVR Ultra possui ventilador único ou ventiladores duplos já oferece uma leitura visual imediata da faixa de capacidade do módulo.',
      verdade: true,
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Uma dica de ouro para identificar a capacidade máxima das condensadoras apenas olhando para a quantidade de ventiladores.',
      },
      explicacao: [
        {
          quem: 'simon',
          emocao: 'aprovando',
          texto: 'Verdade! Ventilador único identifica os módulos menores de entrada; ventiladores duplos identificam os gabinetes de maior porte!',
        },
      ],
    },
    {
      id: 'filosofia-1',
      tipo: 'filosofia',
      titulo: 'Dieter Rams e a Clareza Antes da Chave de Fenda',
      falas: [
        {
          quem: 'marta',
          emocao: 'filosofico',
          texto: 'O grande designer industrial Dieter Rams defendia o lema "menos, porém melhor": uma boa engenharia reduz o caos visual e torna cada código legível sem adivinhação.',
        },
        {
          quem: 'simon',
          emocao: 'filosofico',
          texto: 'É exatamente o espírito do VRF: tira trinta máquinas penduradas da fachada, esconde a força bruta na cobertura e entrega silêncio nas salas — mas exige que o técnico leia a planta com o mesmo rigor.',
        },
      ],
      principio: 'Dieter Rams na obra: leia o alfabeto da planta antes de furar a parede — clareza no papel evita quebra-quebra no gesso.',
    },
    {
      id: 'desafio-1',
      tipo: 'quiz',
      enunciado: 'Você chegou para levantar o parque instalado de um edifício sem a pasta de projetos. Quais duas observações rápidas entregam a leitura correta do sistema Trane TVR Ultra?',
      opcoes: [
        {
          id: 'a',
          texto: 'Identificar as internas pelos códigos W (Hi-Wall), C/B (Cassete) e D/A (Duto) e estimar o porte dos módulos externos pela quantidade de ventiladores (único vs. duplos) dentro da régua de 0.6 HP a 96 HP.',
          correta: true,
          fonte: [
            {
              campo: 'conteudo_html',
              trecho: 'códigos: W (Hi-Wall), C/B (Cassete), D/A (Duto)',
            },
            {
              campo: 'conteudo_html',
              trecho: 'variando de unidades compactas de 0.6 HP até montagens gigantescas de 96 HP.',
            },
          ],
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Leitura de especialista! Em cinco minutos você mapeia internas, gabinetes externos e escala em HP sem chutar nada!',
            },
          ],
        },
        {
          id: 'b',
          texto: 'Assumir que todas as evaporadoras com código D/A são Hi-Wall e que o número de ventiladores externos é puramente estético.',
          feedback: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: '**D/A** é Duto (não Hi-Wall!), e os ventiladores externos distinguem diretamente os módulos menores dos gabinetes maiores!',
            },
          ],
        },
        {
          id: 'c',
          texto: 'Ignorar a unidade em HP e assumir que cada gabinete externo do TVR Ultra atende obrigatoriamente uma única sala.',
          feedback: [
            {
              quem: 'simon',
              emocao: 'didatico',
              texto: 'O coração do VRF é justamente atender dezenas de internas diferentes a partir de módulos externos escaláveis até **96 HP**!',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'até montagens gigantescas de 96 HP.',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'ref-1',
      tipo: 'referencia',
      texto: 'Revise os 13 slides completos e o infográfico de identificação visual da Aula 01 na aba **Conteúdo Técnico**.',
      alvo: { aba: 'conteudo' },
    },
    {
      id: 'saideira',
      tipo: 'saideira',
      pontos: [
        '**Alfabeto de Planta:** decodifique de primeira **W** (Hi-Wall), **C/B** (Cassete) e **D/A** (Duto média/alta pressão) antes de liberar a obra civil.',
        '**Régua Modular em HP:** a família **TVR Ultra** vai de internas compactas de **0.6 HP** até sistemas combinados de **96 HP** (até 4 gabinetes).',
        '**Olho Clínico na Cobertura:** ventilador único identifica a faixa de entrada externa; ventiladores duplos identificam os módulos pesados.',
      ],
      proxima: 'Na Aula 02 vamos abrir o capô do TVR Ultra: simultaneidade, juntas em Y (Branch Joints), compressor Inverter, Acumulador e Separador de Óleo!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Entenda a força do sistema medido em Horse Power (HP), variando de unidades compactas de 0.6 HP até montagens gigantescas de 96 HP.',
      },
    },
  ],
};
