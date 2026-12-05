// src/data/conversas/tvrpro/4.js
// Roteiro "Papo de Balcão" (Padrão C.A.F.É. v2) — Instalação e Comissionamento TVR Pro DC Inverter · Aula 04
// Todos os dados numéricos possuem âncora literal verificada por `npm run validar:conversas`.

export default {
  schema: 1,
  cursoId: 'tvrpro',
  aulaId: '4',
  status: 'publicado',
  revisao: {
    tecnica: 'Simon Souza — Revisão Técnica Integral',
    data: '2026-12-05',
  },
  cenario: 'bancada-oficina',
  duracaoMin: 11,
  beats: [
    {
      id: 'cena-1',
      tipo: 'cena',
      texto: 'Quinta-feira, 7h30. Bancada da oficina. Juninho já está com o maçarico aceso e um potinho de pasta de fluxo na mão pra soldar cobre com cobre SEM cilindro de nitrogênio plugado na linha — Simon puxa o potinho de fluxo antes da primeira faísca.',
    },
    {
      id: 'fala-1',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'alerta',
      texto: 'Larga esse potinho de fluxo e apaga o maçarico! Soldar cobre sem nitrogênio cria a **"neve negra"** de óxido dentro do tubo — e usar fluxo com **cloro ou flúor** destrói quimicamente o óleo **POE** do compressor na hora!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Essa "neve negra" de óxido viaja pelo sistema e destrói os componentes internos do compressor.',
      },
    },
    {
      id: 'fala-2',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'didatico',
      texto: 'Na brasagem cobre-com-cobre usando vareta liga **BCUP** (fósforo-cobre), o fósforo já faz o papel desoxidante — **fluxo é estritamente proibido**! E o escudo interno obrigatório é fluxo contínuo de nitrogênio seco a **0.02 a 0.03 MPa**!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'O escudo obrigatório é o fluxo contínuo de nitrogênio a uma pressão minuciosa de 0.02 a 0.03 MPa. Pressões fora dessa faixa causam porosidade ou permitem a oxidação. • A Matriz Química e a Exigência de Torque: ◦ Faremos um alerta crítico fatal: fluxos à base de cloro e flúor destroem instantaneamente o óleo POE do compressor. Na solda de cobre com cobre usando liga BCUP, o uso de fluxo é proibido.',
      },
    },
    {
      id: 'fala-3',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'curioso',
      texto: 'E se eu abrir o regulador de nitrogênio bem forte "pra garantir" que não entre oxigênio? Não fica ainda mais limpo?',
    },
    {
      id: 'fala-4',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'serio',
      texto: 'Pelo contrário! Pressão forte demais sopra a solda derretida pra fora e cria **porosidade** (microfuros que vazam gás!); pressão baixa demais deixa o ar entrar e gera fuligem. Só **0.02 a 0.03 MPa** acerta o ponto exato!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'pressão minuciosa de 0.02 a 0.03 MPa. Pressões fora dessa faixa causam porosidade ou permitem a oxidação.',
      },
    },
    {
      id: 'fala-5',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'didatico',
      texto: 'Na ancoragem mecânica sobre a base de concreto de **200mm**, também é tolerância zero: use **4 parafusos de expansão M12** com borrachas antivibração, apertados deixando exatamente **3 roscas visíveis** pra vibração não soltar a máquina!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'fundação de concreto sólido com no mínimo 200mm de altura e nivelamento perfeito. ◦ A ancoragem dinâmica exige o uso de 4 parafusos de expansão M12, apertados de forma que exatamente 3 roscas fiquem visíveis.',
      },
    },
    {
      id: 'aposta-1',
      tipo: 'escolha',
      pergunta: 'Após concluir o vácuo profundo, chegou a hora de abrir as válvulas de serviço do TVR Pro (que vêm fechadas de fábrica) usando chave sextavada e fechar as tampas protetoras. Qual procedimento evita vazamentos crônicos e danos à válvula?',
      opcoes: [
        {
          id: 'a',
          texto: 'Girar o eixo no sentido anti-horário suavemente até o fim do curso sem forçar contra o batente e apertar eixo e tampa com torquímetro seguindo a matriz de torque do fabricante.',
          ideal: true,
          reacao: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Mão calibrada! Forçar a válvula no fim do curso espana o batente interno, e fechar a tampa "no braço" gera aqueles microvazamentos silenciosos que só aparecem seis meses depois!',
            },
          ],
        },
        {
          id: 'b',
          texto: 'Abrir a válvula de serviço apenas pela metade para proteger o compressor e dar um aperto máximo na tampa usando alicate de pressão.',
          reacao: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Válvula semiaberta estrangula o sistema disparando alta/baixa pressão, e alicate de pressão marca o latão e rasga a vedação!',
            },
          ],
        },
        {
          id: 'c',
          texto: 'Forçar o eixo além do batente final com um cano de alavanca para garantir vedação total da sede traseira.',
          reacao: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto: 'Cano de alavanca quebra a sede da válvula de serviço e joga a carga inteira de fábrica fora na sua cara! É até encostar suave no fim do curso, sem forçar!',
            },
          ],
        },
      ],
    },
    {
      id: 'fala-6',
      tipo: 'fala',
      quem: 'marta',
      emocao: 'serio',
      texto: 'Olha a diferença entre um erro de software e um erro mecânico: código na placa você corrige em cinco minutos; solda com "neve negra" ou fluxo ácido destrói o compressor por dentro sem ter botão de *reset*!',
    },
    {
      id: 'fala-7',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'animado',
      texto: 'Confere a tabela de **Especificações de Torque** no canto inferior direito do infográfico da Aula 04: quanto maior o diâmetro da válvula de serviço, maior o torque especificado pro eixo e pra tampa — sempre com torquímetro!',
    },
    {
      id: 'fala-8',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'curioso',
      texto: 'Olha o guia visual completo de ancoragem, brasagem com N₂ e válvulas de serviço agora — e já separa na ponta do lápis o kit de chumbadores **M12** pra uma central modular de 3 gabinetes!',
    },
    {
      id: 'fala-9',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'bem-humorado',
      texto: 'Nunca mais chego perto de tubo de cobre com potinho de fluxo na mão! Bora inspecionar os detalhes e fechar a lista de chumbadores!',
    },
    {
      id: 'inspecao-1',
      tipo: 'inspecao',
      titulo: 'Inspeção Mecânica e Química — Ancoragem M12, N₂ e Válvulas de Serviço',
      enunciado: 'Observe o infográfico da Aula 04 e marque a afirmação **correta** sobre fixação estrutural, brasagem técnica e abertura de válvulas:',
      imagem: '/images/academia/tvrpro/aula04/infografico.jpg',
      legendaImagem: 'Infográfico Aula 04 — Instalação Mecânica e Brasagem de Precisão TVR Pro',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'mínimo 200mm de altura',
        },
        {
          campo: 'conteudo_html',
          trecho: '0.02 a 0.03 MPa',
        },
      ],
      pontos: [
        {
          id: 'p1',
          rotulo: 'Base ≥ 200mm + 4 parafusos M12 com 3 roscas visíveis e borracha; brasagem sob N₂ a 0.02–0.03 MPa proibindo fluxo com cloro/flúor; válvulas abertas anti-horário sem forçar e fechadas com torquímetro.',
          correta: true,
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Tolerância zero gabaritada! Física da base, química da brasagem e torque das válvulas todos no padrão de fábrica!',
            },
          ],
        },
        {
          id: 'p2',
          rotulo: 'Na brasagem cobre-cobre com vareta BCUP deve-se aplicar fluxo à base de cloro em abundância e dispensar nitrogênio para evitar porosidade.',
          correta: false,
          feedback: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Olhe o selo vermelho no infográfico: fluxo com cloro/flúor destrói o óleo POE e é **proibido** em cobre-cobre com **BCUP** — e nitrogênio a **0.02 a 0.03 MPa** é obrigatório!',
              fonte: {
                campo: 'conteudo_html',
                trecho: '0.02 a 0.03 MPa',
              },
            },
          ],
        },
        {
          id: 'p3',
          rotulo: 'As válvulas de serviço vêm abertas de fábrica e devem ser apertadas no sentido horário até travar antes de iniciar o vácuo.',
          correta: false,
          feedback: [
            {
              quem: 'simon',
              emocao: 'didatico',
              texto: 'Elas vêm **fechadas** de fábrica (retendo a carga inicial na ODU!) e só se abrem (sentido anti-horário, sem forçar) **depois** da estanqueidade e do vácuo!',
            },
          ],
        },
      ],
    },
    {
      id: 'calc-1',
      tipo: 'calculadora',
      titulo: 'Almoxarifado de Ancoragem — Kit de Chumbadores M12 para Central Modular',
      formula: 'Total de Chumbadores M12 = Nº de Gabinetes × 4 Parafusos/Gabinete',
      enunciado: 'Uma central modular TVR Pro será montada com **3** gabinetes externos sobre a base de concreto de **200mm**. Sabendo que cada gabinete exige **4** parafusos de expansão **M12** (com **3** roscas visíveis), quantos **chumbadores** M12 você deve separar ao todo?',
      leituras: [
        { rotulo: 'Gabinetes Externos no Módulo', valor: '3 condensadoras TVR Pro' },
        { rotulo: 'Fixação por Gabinete', valor: '4 parafusos M12 + borracha' },
        { rotulo: 'Critério de Aperto Final', valor: '3 roscas visíveis após o aperto' },
      ],
      unidade: 'chumbadores',
      respostaCorreta: 12,
      tolerancia: 0.1,
      opcoesRapidas: [4, 9, 12, 16],
      fonte: {
        campo: 'conteudo_html',
        trecho: 'mínimo 200mm de altura e nivelamento perfeito. ◦ A ancoragem dinâmica exige o uso de 4 parafusos de expansão M12, apertados de forma que exatamente 3 roscas fiquem visíveis.',
      },
      explicacaoSucesso: [
        {
          quem: 'bia',
          emocao: 'animado',
          texto: 'Certinho: `3 × 4 = 12` chumbadores **M12** (com os 12 calços de borracha isolante e conferindo as **3 roscas visíveis** em cada um deles)!',
        },
      ],
      explicacaoErro: [
        {
          quem: 'simon',
          emocao: 'didatico',
          texto: 'Cada condensadora usa `4` chumbadores **M12**: para `3` gabinetes, `3 × 4 = 12` chumbadores completos com borracha antivibração!',
        },
      ],
    },
    {
      id: 'causo-1',
      tipo: 'causo',
      titulo: 'A Válvula de Expansão Travada Pela "Neve Negra" de Uma Única Solda',
      falas: [
        {
          quem: 'simon',
          emocao: 'serio',
          texto: 'Numa reforma noturna, o cilindro de nitrogênio acabou faltando duas juntas pra terminar o andar, e o soldador pensou: "duas soldinhas só não fazem mal nenhum"!',
        },
        {
          quem: 'bia',
          emocao: 'alerta',
          texto: 'Três semanas depois da partida, três evaporadoras daquela ponta travaram com as **EXVs** entupidas de escamas pretas de óxido de cobre — a famosa **"neve negra"**!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'Essa "neve negra" de óxido viaja pelo sistema e destrói os componentes internos do compressor.',
          },
        },
        {
          quem: 'marta',
          emocao: 'pensativo',
          texto: 'Parar vinte minutos pra trocar o cilindro de nitrogênio custava quase nada; limpar a rede contaminada e trocar três válvulas custou dias de trabalho.',
        },
      ],
    },
    {
      id: 'mito-1',
      tipo: 'mitoVerdade',
      afirmacao: 'Quanto maior a pressão de nitrogênio durante a brasagem (acima de 0.03 MPa), melhor fica a vedação interna da solda.',
      verdade: false,
      fonte: {
        campo: 'conteudo_html',
        trecho: 'pressão minuciosa de 0.02 a 0.03 MPa. Pressões fora dessa faixa causam porosidade ou permitem a oxidação.',
      },
      explicacao: [
        {
          quem: 'bia',
          emocao: 'alerta',
          texto: 'Mito! Pressão acima de **0.03 MPa** empurra a liga fundida criando porosidade e vazamentos; abaixo de **0.02 MPa** entra oxigênio criando óxido — a janela certa é **0.02 a 0.03 MPa**!',
          fonte: {
            campo: 'conteudo_html',
            trecho: '0.02 a 0.03 MPa. Pressões fora dessa faixa causam porosidade ou permitem a oxidação.',
          },
        },
      ],
    },
    {
      id: 'mito-2',
      tipo: 'mitoVerdade',
      afirmacao: 'Na brasagem cobre-com-cobre usando vareta liga BCUP, o uso de fluxos químicos é proibido, e fluxos à base de cloro ou flúor destroem o óleo POE do compressor.',
      verdade: true,
      fonte: {
        campo: 'conteudo_html',
        trecho: 'fluxos à base de cloro e flúor destroem instantaneamente o óleo POE do compressor. Na solda de cobre com cobre usando liga BCUP, o uso de fluxo é proibido.',
      },
      explicacao: [
        {
          quem: 'simon',
          emocao: 'aprovando',
          texto: 'Verdade! Na união cobre-cobre com **BCUP**, só cobre limpo, maçarico bem regulado e nitrogênio seco em **0.02 a 0.03 MPa**!',
          fonte: {
            campo: 'conteudo_html',
            trecho: '0.02 a 0.03 MPa',
          },
        },
      ],
    },
    {
      id: 'filosofia-1',
      tipo: 'filosofia',
      titulo: 'Antoine Lavoisier e a Química Invisível Dentro do Cobre',
      falas: [
        {
          quem: 'bia',
          emocao: 'filosofico',
          texto: 'Antoine Lavoisier descobriu no século XVIII o papel do oxigênio na combustão e na oxidação dos metais — o mesmo fenômeno que gera a "neve negra" quando você aquece cobre sem nitrogênio.',
        },
        {
          quem: 'simon',
          emocao: 'filosofico',
          texto: 'Na brasagem ninguém vê o lado de dentro do tubo depois que esfria, mas a química não perdoa atalho: nitrogênio na faixa certa, zero fluxo em **BCUP** e torquímetro nas válvulas selam a vida do compressor.',
        },
      ],
      principio: 'Lavoisier no maçarico: expulse o oxigênio com 0.02–0.03 MPa de N₂, proíba cloro/flúor perto do POE e sele cada válvula com torque calibrado.',
      fonte: {
        campo: 'conteudo_html',
        trecho: '0.02 a 0.03 MPa',
      },
    },
    {
      id: 'desafio-1',
      tipo: 'quiz',
      enunciado: 'Durante a instalação mecânica e brasagem de uma condensadora TVR Pro, qual conjunto de práticas cumpre integralmente a tolerância zero da Aula 04?',
      opcoes: [
        {
          id: 'a',
          texto: 'Base de concreto ≥ 200mm, 4 chumbadores M12 com borracha e 3 roscas visíveis, brasagem cobre-cobre com BCUP sem fluxo sob N₂ contínuo (0.02 a 0.03 MPa) e válvulas de serviço abertas até o fim do curso sem forçar e fechadas com torquímetro.',
          correta: true,
          fonte: [
            {
              campo: 'conteudo_html',
              trecho: 'mínimo 200mm de altura',
            },
            {
              campo: 'conteudo_html',
              trecho: '0.02 a 0.03 MPa',
            },
          ],
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Execução impecável! Zero fuligem interna, óleo POE protegido, ancoragem firme e válvulas estanques por décadas!',
            },
          ],
        },
        {
          id: 'b',
          texto: 'Soldar sem nitrogênio usando pasta de fluxo com cloro para "limpar o cobre", apertar os M12 sem borracha e forçar a válvula de serviço com alavanca.',
          feedback: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Você acabou de gerar "neve negra", envenenar o óleo POE com cloro, quebrar o batente da válvula e deixar o chassi vibrando no concreto!',
            },
          ],
        },
        {
          id: 'c',
          texto: 'Usar nitrogênio em alta pressão durante a brasagem e apertar a tampa das válvulas apenas com a mão para evitar desgaste da rosca.',
          feedback: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto: 'Alta pressão na solda gera porosidade (vazamentos!) e tampa apertada só com a mão vaza gás silenciosamente o ano todo!',
            },
          ],
        },
      ],
    },
    {
      id: 'ref-1',
      tipo: 'referencia',
      texto: 'Revise os 12 slides de ancoragem, brasagem com N₂ e a matriz completa de torque de válvulas da Aula 04 na aba **Conteúdo Técnico**.',
      alvo: { aba: 'conteudo' },
    },
    {
      id: 'saideira',
      tipo: 'saideira',
      pontos: [
        '**Ancoragem Dinâmica:** base de concreto **≥ 200mm** nivelada + borracha antivibração + **4 chumbadores M12** deixando **3 roscas visíveis**.',
        '**Brasagem Limpa:** fluxo contínuo de nitrogênio a **0.02 a 0.03 MPa** contra a "neve negra"; proibido qualquer fluxo em cobre-cobre **BCUP** (cloro/flúor destrói o POE!).',
        '**Válvulas de Serviço:** abrir anti-horário até o fim do curso sem forçar após o vácuo e selar tampas/eixos com torquímetro conforme a tabela.',
      ],
      proxima: 'Na Aula 05 chegamos ao Comissionamento Físico Nível Master: Golpe de Aríete com nitrogênio, estanqueidade em degraus (com compensação térmica!), vácuo profundo e carga líquida!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'mínimo 200mm de altura',
        },
        {
          campo: 'conteudo_html',
          trecho: '0.02 a 0.03 MPa',
        },
      ],
    },
  ],
};
