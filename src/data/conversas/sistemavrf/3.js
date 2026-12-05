// src/data/conversas/sistemavrf/3.js
// Roteiro "Papo de Balcão" (Padrão C.A.F.É. v2) — Dominando o Sistema VRF (TVR Ultra) · Aula 03
// Todos os dados numéricos possuem âncora literal verificada por `npm run validar:conversas`.

export default {
  schema: 1,
  cursoId: 'sistemavrf',
  aulaId: '3',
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
      texto: 'Quarta-feira, 7h15. QG Técnico. Simon coloca sobre a bancada um compressor aberto no torno: virabrequim riscado de azul-queimado, mancais triturados e filtro entupido de limalha — uma autópsia ao vivo pra ninguém esquecer.',
    },
    {
      id: 'fala-1',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'espantado',
      texto: 'Caramba, Simon! Parece que passou areia dentro desse compressor! Olha os **virabrequins desgastados, mancais destruídos e filtros entupidos** — o que fez isso?',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'O Preço da Falha: Imagens reais do que acontece quando o sistema sofre com a falta de lubrificação (virabrequins desgastados, mancais destruídos e filtros entupidos).',
      },
    },
    {
      id: 'fala-2',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'serio',
      texto: 'Falta de lubrificação! O refrigerante leva o frio, mas quem mantém o aço vivo é o óleo. Hoje a gente entra nas artérias de cobre do **TVR Ultra** pra entender os **Agentes de Trânsito** que protegem esse coração!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Os Agentes de Trânsito: O funcionamento visual do separador de óleo, da válvula de 4 vias e das válvulas de expansão.',
      },
    },
    {
      id: 'fala-3',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'didatico',
      texto: 'São três agentes trabalhando em sincronia: o **separador de óleo** (filtra o lubrificante logo na saída do compressor), a **válvula de 4 vias** (chave reversora Verão vs. Inverno) e as **válvulas de expansão (EXVs)**, os "pedágios" que dosam a queda de pressão!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'O funcionamento visual do separador de óleo, da válvula de 4 vias e das válvulas de expansão.',
      },
    },
    {
      id: 'fala-4',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'animado',
      texto: 'No modo **resfriamento (Verão)**, a válvula de 4 vias manda o gás quente pra serpentina externa condensar em líquido, e as **EXVs** internas expandem o fluido gelado nas salas pra absorver calor!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Jornadas Climáticas: O fluxo exato do modo de resfriamento e como o sistema inverte sua lógica no modo de aquecimento.',
      },
    },
    {
      id: 'fala-5',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'animado',
      texto: 'No modo **aquecimento (Inverno)**, o compressor NÃO gira ao contrário: a **válvula de 4 vias** vira a chave e manda o gás quente direto pras internas (condensação interna!), enquanto as **EXVs externas** expandem o fluido pra roubar calor do ar da rua!',
    },
    {
      id: 'aposta-1',
      tipo: 'escolha',
      pergunta: 'Num hotel com TVR Ultra operando em carga baixa de madrugada, o sistema repentinamente acelera o compressor, ajusta as EXVs e faz um ruído de fluido correndo forte pelas prumadas por alguns minutos. O vigia quer desligar o disjuntor achando que é pane. O que você orienta?',
      opcoes: [
        {
          id: 'a',
          texto: 'Jamais desligar o disjuntor! É o "Tsunami de Refrigerante" (ciclo automático de retorno de óleo), em que o sistema lava a tubulação em alta velocidade para resgatar o óleo preso nos ramais e salvar o compressor.',
          ideal: true,
          reacao: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Salvou o compressor! Mesmo com separador de óleo na descarga, uma fração de névoa escapa pros andares — abortar esse **Tsunami de Refrigerante** faz o cárter secar aos poucos!',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'O Tsunami de Refrigerante: Como o sistema lava a tubulação para resgatar o óleo perdido e salvar o compressor.',
              },
            },
          ],
        },
        {
          id: 'b',
          texto: 'Desligar o disjuntor geral imediatamente, porque aceleração súbita de madrugada sempre indica válvula de 4 vias em curto.',
          reacao: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Se o vigia derruba o disjuntor toda madrugada, ele aborta o ciclo de retorno de óleo noite após noite até fundir virabrequim e mancais!',
            },
          ],
        },
        {
          id: 'c',
          texto: 'Fechar manualmente as válvulas de serviço para acalmar o barulho do fluido correndo na tubulação.',
          reacao: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto: 'Fechar válvula com compressor acelerando em retorno de óleo dispara alta pressão na hora e coloca a máquina em risco grave!',
            },
          ],
        },
      ],
    },
    {
      id: 'fala-6',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'curioso',
      texto: 'Peraí: e no aquecimento, quando o fluido passa pelas **EXVs externas** e gela a serpentina lá fora, ela realmente consegue roubar calor do ar frio da rua?!',
    },
    {
      id: 'fala-7',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'didatico',
      texto: 'Consegue! Enquanto o refrigerante expandido estiver mais frio do que o ar externo, o calor sempre flui do mais quente pro mais frio — por isso o VRF aquece gastando uma fração da energia de uma resistência elétrica!',
    },
    {
      id: 'fala-8',
      tipo: 'fala',
      quem: 'marta',
      emocao: 'bem-humorado',
      texto: 'Ou seja: no Verão a condensadora joga o calor da sala na rua; no Inverno ela rouba o calor da rua e entrega de bandeja na sala — só mudando a chave da **válvula de 4 vias**!',
    },
    {
      id: 'fala-9',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'serio',
      texto: 'E se a **válvula de 4 vias** travar no meio do caminho por sujeira ou carepa de solda, gás quente de descarga vaza direto pra sucção, o rendimento morre e o compressor superaquece!',
    },
    {
      id: 'fala-10',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'animado',
      texto: 'Abre o mapa de fluxo do infográfico da Aula 03: acompanhe as setas azuis (Verão) e vermelhas (Inverno) passando pela válvula de 4 vias e pelas EXVs!',
    },
    {
      id: 'inspecao-1',
      tipo: 'inspecao',
      titulo: 'Inspeção de Raio-X — Fluxo Verão vs. Inverno e Agentes de Trânsito',
      enunciado: 'Observe o diagrama de fluxo da Aula 03 e marque a descrição **correta** dos papéis do Compressor Inverter, Válvula de 4 Vias e EXVs:',
      imagem: '/images/academia/vrf/aula03/infografico.jpg',
      legendaImagem: 'Infográfico Aula 03 — Fluxo do Refrigerante TVR Ultra (Resfriamento vs. Aquecimento)',
      pontos: [
        {
          id: 'p1',
          rotulo: 'Compressor é o músculo que bombeia o gás, Válvula de 4 Vias é a chave reversora (Verão vs. Inverno) e EXVs são os pedágios eletrônicos que controlam a queda de pressão.',
          correta: true,
          feedback: [
            {
              quem: 'bia',
              emocao: 'animado',
              texto: 'Leitura impecável! Setas azuis (condensação externa no Verão) e vermelhas (condensação interna no Inverno) todas orquestradas por esses três agentes!',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'Os Agentes de Trânsito: O funcionamento visual do separador de óleo, da válvula de 4 vias e das válvulas de expansão.',
              },
            },
          ],
        },
        {
          id: 'p2',
          rotulo: 'No Inverno, o Compressor Inverter gira no sentido reverso para puxar gás pelas evaporadoras sem usar a Válvula de 4 Vias.',
          correta: false,
          feedback: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto: 'Compressor scroll nunca comprime em marcha à ré! Olhe o centro do infográfico: quem inverte o sentido do fluxo é a **Válvula de 4 Vias**!',
            },
          ],
        },
        {
          id: 'p3',
          rotulo: 'As EXVs ficam totalmente fechadas durante o modo de aquecimento porque não há expansão no ciclo de bomba de calor.',
          correta: false,
          feedback: [
            {
              quem: 'bia',
              emocao: 'didatico',
              texto: 'Olhe a parte inferior esquerda do infográfico: no Inverno o fluido passa pela **expansão reversa externa** nas EXVs externas pra evaporar na rua!',
            },
          ],
        },
      ],
    },
    {
      id: 'causo-1',
      tipo: 'causo',
      titulo: 'O Vigia Noturno Que "Curava" o Barulho do Hotel Desligando o Disjuntor',
      falas: [
        {
          quem: 'simon',
          emocao: 'serio',
          texto: 'Num hotel de beira de estrada, todo turno da madrugada o vigia ouvia o chiado forte do **Tsunami de Refrigerante** lavando a linha e ia lá na casa de máquinas baixar o disjuntor achando que ia explodir!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'O Tsunami de Refrigerante: Como o sistema lava a tubulação para resgatar o óleo perdido e salvar o compressor.',
          },
        },
        {
          quem: 'bia',
          emocao: 'alerta',
          texto: 'Semana após semana o óleo ficava retido nos ramais das suítes sem voltar ao cárter — até o compressor travar de vez num sábado lotado!',
        },
        {
          quem: 'simon',
          emocao: 'pensativo',
          texto: 'Quando abrimos o compressor morto na oficina, era o retrato do livro: **virabrequins desgastados, mancais destruídos e filtros entupidos** — tudo por não explicar pro operador do prédio como o retorno de óleo funciona!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'virabrequins desgastados, mancais destruídos e filtros entupidos',
          },
        },
      ],
    },
    {
      id: 'mito-1',
      tipo: 'mitoVerdade',
      afirmacao: 'Como o TVR Ultra já tem separador de óleo na saída do compressor, o ciclo de retorno de óleo ("Tsunami de Refrigerante") é dispensável.',
      verdade: false,
      explicacao: [
        {
          quem: 'bia',
          emocao: 'alerta',
          texto: 'Mito! Mesmo com separador de alta eficiência, uma parcela de névoa de óleo sempre viaja pela rede — sem o **Tsunami de Refrigerante** lavando a tubulação periodicamente, o cárter seca!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'O Tsunami de Refrigerante: Como o sistema lava a tubulação para resgatar o óleo perdido e salvar o compressor.',
          },
        },
      ],
    },
    {
      id: 'mito-2',
      tipo: 'mitoVerdade',
      afirmacao: 'Na passagem do modo resfriamento para o modo aquecimento, o compressor continua bombeando no mesmo sentido enquanto a válvula de 4 vias redireciona o gás quente para as evaporadoras.',
      verdade: true,
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Jornadas Climáticas: O fluxo exato do modo de resfriamento e como o sistema inverte sua lógica no modo de aquecimento.',
      },
      explicacao: [
        {
          quem: 'simon',
          emocao: 'aprovando',
          texto: 'Verdade! Quem inverte o papel de condensador e evaporador é a **válvula de 4 vias**, em conjunto com as **EXVs**!',
        },
      ],
    },
    {
      id: 'filosofia-1',
      tipo: 'filosofia',
      titulo: 'William Harvey e o Sangue Que Precisa Voltar ao Coração',
      falas: [
        {
          quem: 'bia',
          emocao: 'filosofico',
          texto: 'Em 1628, o médico William Harvey provou que o sangue não se consome nos tecidos — ele circula em circuito fechado e precisa retornar continuamente ao coração pra manter o corpo vivo.',
        },
        {
          quem: 'simon',
          emocao: 'filosofico',
          texto: 'No VRF é a mesma lei: o refrigerante leva conforto, mas o óleo é o sangue do compressor. Respeitar a válvula de 4 vias, as EXVs e o Tsunami de retorno é manter a circulação saudável por décadas.',
        },
      ],
      principio: 'William Harvey nas artérias de cobre: toda gota de óleo que sai pela descarga precisa ter caminho garantido de volta ao cárter.',
    },
    {
      id: 'desafio-1',
      tipo: 'quiz',
      enunciado: 'Qual sequência descreve corretamente a inversão para o modo de aquecimento e a proteção contra falha de lubrificação no TVR Ultra?',
      opcoes: [
        {
          id: 'a',
          texto: 'A válvula de 4 vias desvia o gás quente para condensar nas internas enquanto as EXVs externas fazem expansão reversa; periodicamente, o "Tsunami de Refrigerante" lava a tubulação resgatando o óleo para evitar virabrequins desgastados e mancais destruídos.',
          correta: true,
          fonte: [
            {
              campo: 'conteudo_html',
              trecho: 'O Tsunami de Refrigerante: Como o sistema lava a tubulação para resgatar o óleo perdido e salvar o compressor.',
            },
            {
              campo: 'conteudo_html',
              trecho: 'virabrequins desgastados, mancais destruídos e filtros entupidos',
            },
          ],
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Visão de raio-X completa! Você domina tanto as jornadas de Verão/Inverno quanto a fisiologia da lubrificação!',
            },
          ],
        },
        {
          id: 'b',
          texto: 'O compressor inverte o giro do motor para aquecer as salas, e o separador de óleo elimina totalmente a necessidade de ciclos de retorno de óleo.',
          feedback: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Dois erros graves: quem inverte o fluxo é a **válvula de 4 vias**, e o ciclo de lavagem de óleo continua vital mesmo com separador!',
            },
          ],
        },
        {
          id: 'c',
          texto: 'As válvulas de expansão fecham por completo no retorno de óleo para impedir que o refrigerante chegue às internas.',
          feedback: [
            {
              quem: 'simon',
              emocao: 'didatico',
              texto: 'Pelo contrário: durante o retorno de óleo as EXVs abrem em coordenação com o compressor pra criar velocidade de arraste nas linhas!',
            },
          ],
        },
      ],
    },
    {
      id: 'ref-1',
      tipo: 'referencia',
      texto: 'Revise os 13 slides de fluxo interno e as imagens reais de falha de lubrificação da Aula 03 na aba **Conteúdo Técnico**.',
      alvo: { aba: 'conteudo' },
    },
    {
      id: 'saideira',
      tipo: 'saideira',
      pontos: [
        '**Agentes de Trânsito:** **separador de óleo** (retém lubrificante), **válvula de 4 vias** (inverte Verão/Inverno) e **EXVs** (pedágios eletrônicos de pressão).',
        '**Tsunami de Refrigerante:** ciclo automático em que a máquina lava a tubulação pra trazer o óleo de volta — nunca deixe o operador abortar no disjuntor!',
        '**Autópsia da Falta de Óleo:** negligenciar o retorno de óleo cobra caro com **virabrequins desgastados, mancais destruídos e filtros entupidos**.',
      ],
      proxima: 'Na Aula 04 vamos decodificar a mente eletrônica do TVR Ultra: temporizações de partida, revezamento de compressores e os escudos P1, P2, P4, P5, H5 e H6!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'Os Agentes de Trânsito: O funcionamento visual do separador de óleo, da válvula de 4 vias e das válvulas de expansão.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'virabrequins desgastados, mancais destruídos e filtros entupidos',
        },
      ],
    },
  ],
};
