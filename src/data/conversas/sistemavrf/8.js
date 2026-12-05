// src/data/conversas/sistemavrf/8.js
// Roteiro "Papo de Balcão" (Padrão C.A.F.É. v2) — Dominando o Sistema VRF (TVR Ultra) · Aula 08
// Todos os dados numéricos possuem âncora literal verificada por `npm run validar:conversas`.

export default {
  schema: 1,
  cursoId: 'sistemavrf',
  aulaId: '8',
  status: 'publicado',
  revisao: {
    tecnica: 'Simon Souza — Revisão Técnica Integral',
    data: '2026-12-05',
  },
  cenario: 'resenha-pos-obra',
  duracaoMin: 10,
  beats: [
    {
      id: 'cena-1',
      tipo: 'cena',
      texto: 'Sexta-feira, 18h30. Balcão da padaria da Dona Marta. Ferramentas limpas no baú, água com gás com limão na mesa e o manual de troubleshooting do TVR Ultra aberto na página mais temida do campo: códigos vermelhos P1, H5 e PL.',
    },
    {
      id: 'fala-1',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'animado',
      texto: 'Grande encerramento da nossa série do **TVR Ultra**! E a pergunta de ouro que define o técnico de elite é direta: quando o display pisca vermelho em **P1** ou **PL**, você entra em pânico ou abre o método passo a passo?',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Quando o display do sistema VRF começa a piscar códigos vermelhos como P1 ou PL, o que você faz? Vamos ilustrar passo a passo o processo de "troubleshooting" avançado.',
      },
    },
    {
      id: 'fala-2',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'didatico',
      texto: 'O segredo do **troubleshooting** avançado é seguir o caminho exato pra separar problemas de pressão, superaquecimento e falhas eletrônicas — começando sempre pelas causas físicas simples antes de condenar placa!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'O caminho exato para identificar superaquecimento, problemas de pressão e falhas eletrônicas.',
      },
    },
    {
      id: 'fala-3',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'serio',
      texto: 'Bateu **Erro P1 (Alta Pressão)**: passo um é checar se as **válvulas de parada** da externa estão totalmente abertas e se não há tubo dobrado ou amassado; passo dois é auditar sujeira no condensador, excesso de carga ou ar/nitrogênio no ciclo!',
    },
    {
      id: 'fala-4',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'alerta',
      texto: 'Bateu **Erro H5 (Baixa Pressão Crônica — P2 três vezes em 60 min)**: antes do rearme manual, busque **vazamentos** em flanges/soldas e confira obstrução na linha de baixa (**EXV** travada ou filtro entupido por sujeira/gelo)!',
    },
    {
      id: 'fala-5',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'serio',
      texto: 'E bateu **Erro PL (Superaquecimento no Módulo Inverter)**: o "músculo" eletrônico vai fritar se você ignorar! Cheque sujeira ou obstrução no **dissipador de alumínio**, parafusos soltos/pasta térmica e o sensor nos conectores **CN3/CN3_1**!',
    },
    {
      id: 'aposta-1',
      tipo: 'escolha',
      pergunta: 'Você desconfia que o sensor de temperatura de descarga (ou o sensor do módulo Inverter em CN3) está enviando leitura falsa e disparando alarme indevido. Como usar a arma secreta do diagnóstico de elite para ter certeza absoluta?',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Na prática: Como usar a tabela do manual do fabricante e o multímetro para testar sensores termistores isoladamente.',
      },
      opcoes: [
        {
          id: 'a',
          texto: 'Desconectar o sensor da PCB, medir sua resistência elétrica no multímetro (escala de ohms/kΩ) e comparar o valor com a tabela oficial do manual do fabricante na temperatura ambiente real.',
          ideal: true,
          reacao: [
            {
              quem: 'bia',
              emocao: 'animado',
              texto: 'Cirúrgico! Com o termistor desconectado da placa, você elimina a interferência do circuito interno — se a resistência fugir da tabela do fabricante, troca só o sensor em vez da placa inteira!',
            },
          ],
        },
        {
          id: 'b',
          texto: 'Medir a resistência com o sensor ainda plugado na placa energizada e, se ficar na dúvida, fazer um jumper no conector CN3 para testar.',
          reacao: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto: 'Dois erros fatais! Medir plugado lê o circuito em paralelo da placa e falseia a leitura — e dar jumper simula curto-circuito no termistor, travando a placa na hora!',
            },
          ],
        },
        {
          id: 'c',
          texto: 'Trocar o kit inteiro de sensores e a PCB principal de uma só vez para economizar tempo na cobertura.',
          reacao: [
            {
              quem: 'marta',
              emocao: 'ironico',
              texto: 'Isso só economiza pensamento — pro bolso do cliente e pra credibilidade da empresa é prejuízo puro! Multímetro e tabela resolvem em cinco minutos!',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'Aprenda a economizar tempo e dinheiro com diagnósticos exatos!',
              },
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
      texto: 'E o multímetro entrega mais duas armas de mestre no infográfico: no **Módulo Inverter (IPM)**, teste os terminais **P, N, U, V, W** em continuidade — se o alarme soar em curto entre dois terminais, o módulo está condenado e precisa ser trocado!',
    },
    {
      id: 'fala-7',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'serio',
      texto: 'E nos **sensores de pressão**, confira a tensão DC de alimentação enviada pela placa e o sinal de retorno nos conectores **CN** — assim você garante que a "visão" da máquina não está distorcida antes de abrir o circuito frigorífico!',
    },
    {
      id: 'fala-8',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'bem-humorado',
      texto: 'Olhando pra trás, na Aula 01 eu travava só de ler **W**, **C/B** e **D/A** na planta! Agora já sei investigar **P1**, **H5** e **PL** e testar termistor e IPM no multímetro!',
    },
    {
      id: 'fala-9',
      tipo: 'fala',
      quem: 'marta',
      emocao: 'aprovando',
      texto: 'E olha o impacto no negócio: técnico que dá diagnóstico exato com tabela e multímetro economiza tempo, economiza dinheiro do cliente e nunca fica sem trabalho!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Aprenda a economizar tempo e dinheiro com diagnósticos exatos!',
      },
    },
    {
      id: 'fala-10',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'animado',
      texto: 'Abre o mapa final de troubleshooting da Aula 08 pra fechar com chave de ouro o diagnóstico de **P1**, **H5**, **PL**, termistores e módulo Inverter!',
    },
    {
      id: 'inspecao-1',
      tipo: 'inspecao',
      titulo: 'Inspeção de Elite — Troubleshooting P1, H5, PL e Testes no Multímetro',
      enunciado: 'Examine o guia visual de diagnóstico da Aula 08 e marque a alternativa **correta** sobre o uso do multímetro e a investigação dos códigos críticos:',
      imagem: '/images/academia/vrf/aula08/infografico.jpg',
      legendaImagem: 'Infográfico Aula 08 — Guia de Diagnóstico TVR Ultra (P1, H5, PL)',
      pontos: [
        {
          id: 'p1',
          rotulo: 'Desconectar termistores pra comparar com a tabela, testar P/N/U/V/W do Inverter em continuidade; P1 = válvulas/condensador/carga, H5 = vazamentos/obstrução baixa e PL = dissipador/parafusos/sensor CN3.',
          correta: true,
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Gabaritou o painel de elite! Você tem nas mãos o roteiro completo pra resolver os três maiores vilões de chamado em VRF!',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'Como usar a tabela do manual do fabricante e o multímetro para testar sensores termistores isoladamente.',
              },
            },
          ],
        },
        {
          id: 'p2',
          rotulo: 'Se o multímetro apitar em curto entre os terminais P, N, U, V e W do Módulo Inverter, significa que o módulo está saudável e pronto para religar.',
          correta: false,
          feedback: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Ao contrário! Olhe o quadro "Diagnóstico do Módulo Inverter": se o alarme soar em continuidade entre quaisquer dois terminais de `P, N, U, V, W`, o módulo está em curto e deve ser substituído!',
            },
          ],
        },
        {
          id: 'p3',
          rotulo: 'No Erro P1 deve-se procurar primeiro vazamento de fluido, e no Erro PL o único procedimento válido é acrescentar mais refrigerante.',
          correta: false,
          feedback: [
            {
              quem: 'simon',
              emocao: 'didatico',
              texto: 'Trocou os roteiros! Vazamento é a principal pista do **H5** (baixa pressão); **P1** pede checar válvulas de parada, condensador e excesso de carga/ar; e **PL** é calor no dissipador/sensor **CN3** do Inverter!',
            },
          ],
        },
      ],
    },
    {
      id: 'causo-1',
      tipo: 'causo',
      titulo: 'O Ninho de Pombo Que Derrubava o Prédio Todo Pelo Código PL',
      falas: [
        {
          quem: 'simon',
          emocao: 'bem-humorado',
          texto: 'Num prédio público, duas empresas já tinham ido olhar um **TVR Ultra** que desarmava toda tarde piscando **PL** no display — e já estavam orçando um Módulo Inverter novo!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'Quando o display do sistema VRF começa a piscar códigos vermelhos como P1 ou PL',
          },
        },
        {
          quem: 'bia',
          emocao: 'animado',
          texto: 'Seguimos o roteiro do **PL** antes de condenar eletrônica: conferimos o sensor em **CN3** no multímetro (perfeito!) e espiamos a chaminé traseira do **dissipador de alumínio** do Inverter!',
        },
        {
          quem: 'simon',
          emocao: 'risada',
          texto: 'Tinha um ninho de pombo tampando a passagem de ar atrás do dissipador! Limpamos o duto, conferimos o aperto e a pasta térmica — acabou o mistério sem trocar nenhuma placa!',
        },
      ],
    },
    {
      id: 'mito-1',
      tipo: 'mitoVerdade',
      afirmacao: 'É impossível saber se um sensor termistor do VRF está descalibrado sem trocar todos os sensores e a placa principal ao mesmo tempo.',
      verdade: false,
      explicacao: [
        {
          quem: 'bia',
          emocao: 'didatico',
          texto: 'Mito! Desconectando o termistor da PCB e comparando a leitura do multímetro com a tabela do manual do fabricante, você valida cada sensor isoladamente com exatidão!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'Como usar a tabela do manual do fabricante e o multímetro para testar sensores termistores isoladamente.',
          },
        },
      ],
    },
    {
      id: 'mito-2',
      tipo: 'mitoVerdade',
      afirmacao: 'Antes de condenar a eletrônica num alarme P1 (alta pressão), o primeiro passo físico é verificar se as válvulas de parada estão totalmente abertas e se não há obstrução na tubulação ou no condensador.',
      verdade: true,
      explicacao: [
        {
          quem: 'simon',
          emocao: 'aprovando',
          texto: 'Verdade! Grande parte dos defeitos que parecem "cabeludos" no display tem uma causa mecânica simples esperando um olhar metódico!',
        },
      ],
    },
    {
      id: 'filosofia-1',
      tipo: 'filosofia',
      titulo: 'Galileu Galilei e o Fim do Diagnóstico no Achismo',
      falas: [
        {
          quem: 'bia',
          emocao: 'filosofico',
          texto: 'Galileu Galilei fundou a ciência moderna com uma frase que cabe em todo bolso de jaleco: meça o que é mensurável e torne mensurável o que ainda não é.',
        },
        {
          quem: 'simon',
          emocao: 'filosofico',
          texto: 'Você cruzou as oito aulas do **TVR Ultra**: da planta à cobertura, do óleo ao cérebro da PCB, das 4 famílias ao multímetro na tabela. Conhecimento técnico liberta do medo — nenhuma máquina intimida quem mede e pensa.',
        },
      ],
      principio: 'Galileu na bancada: isole o sensor, meça no multímetro, confira na tabela do fabricante e prove a causa raiz antes de comprar qualquer peça.',
    },
    {
      id: 'desafio-1',
      tipo: 'quiz',
      enunciado: 'No atendimento a um TVR Ultra parado com código vermelho **PL**, qual sequência diagnóstica representa o padrão de elite ensinado na Aula 08?',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Quando o display do sistema VRF começa a piscar códigos vermelhos como P1 ou PL, o que você faz? Vamos ilustrar passo a passo o processo de "troubleshooting" avançado.',
      },
      opcoes: [
        {
          id: 'a',
          texto: 'Inspecionar fluxo de ar e limpeza do dissipador do Módulo Inverter, conferir fixação/pasta térmica, desconectar e testar o termistor em CN3 com multímetro e tabela oficial, e validar os terminais P/N/U/V/W contra curto.',
          correta: true,
          fonte: {
            campo: 'conteudo_html',
            trecho: 'Como usar a tabela do manual do fabricante e o multímetro para testar sensores termistores isoladamente.',
          },
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Diagnóstico de mestre! Econômico, seguro e 100% baseado em evidências medidas — você fechou a série do **TVR Ultra** com maestria!',
            },
          ],
        },
        {
          id: 'b',
          texto: 'Recolher parte da carga de refrigerante imediatamente e substituir a válvula de 4 vias sem inspecionar o dissipador nem o módulo.',
          feedback: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: '**PL** é proteção de superaquecimento do **Módulo Inverter**, não excesso de fluido nem defeito de válvula de 4 vias!',
            },
          ],
        },
        {
          id: 'c',
          texto: 'Resetar o disjuntor várias vezes até o código PL sumir e entregar a máquina operando sem medir o sensor CN3 nem o IPM.',
          feedback: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto: 'Insistir no reset com o dissipador entupido ou IPM em falha frita os semicondutores de potência na hora!',
            },
          ],
        },
      ],
    },
    {
      id: 'ref-1',
      tipo: 'referencia',
      texto: 'Revise os 16 slides finais de troubleshooting avançado e o infográfico completo da Aula 08 na aba **Conteúdo Técnico**.',
      alvo: { aba: 'conteudo' },
    },
    {
      id: 'saideira',
      tipo: 'saideira',
      pontos: [
        '**Roteiro dos 3 Vilões:** **P1** (válvulas de parada, obstrução, condensador/carga), **H5** (vazamentos e bloqueio de baixa) e **PL** (dissipador do Inverter, fixação/pasta e sensor **CN3**).',
        '**Multímetro + Tabela:** desconecte termistores da PCB pra validar na tabela do fabricante, cheque **P/N/U/V/W** do IPM contra curto e meça alimentação/retorno de sensores de pressão.',
        '**Autoridade no Campo:** diagnósticos exatos economizam tempo e dinheiro — agora você domina o **TVR Ultra** da planta ao troubleshooting!',
      ],
      proxima: 'Parabéns por concluir todas as 8 aulas do Curso Dominando o Sistema VRF (TVR Ultra)! Encare agora o Desafio da Rodada para conquistar seu certificado!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Como usar a tabela do manual do fabricante e o multímetro para testar sensores termistores isoladamente. Aprenda a economizar tempo e dinheiro com diagnósticos exatos!',
      },
    },
  ],
};
