// src/data/conversas/tvrpro/3.js
// Roteiro "Papo de Balcão" (Padrão C.A.F.É. v2) — Instalação e Comissionamento TVR Pro DC Inverter · Aula 03
// Todos os dados numéricos possuem âncora literal verificada por `npm run validar:conversas`.

export default {
  schema: 1,
  cursoId: 'tvrpro',
  aulaId: '3',
  status: 'publicado',
  revisao: {
    tecnica: 'Simon Souza — Revisão Técnica Integral',
    data: '2026-12-05',
  },
  cenario: 'obra-forro',
  duracaoMin: 11,
  beats: [
    {
      id: 'cena-1',
      tipo: 'cena',
      texto: 'Quarta-feira, 9h20. Entreforro de uma torre comercial. O ajudante soldou uma junta de derivação (Refnet) inclinada a quarenta e cinco graus "pra desviar de uma viga" — e no shaft principal desceu uma prumada lisa de sessenta metros sem um único sifão de óleo.',
    },
    {
      id: 'fala-1',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'alerta',
      texto: 'CORTA ESSA REFNET AGORA! Junta de derivação (**Refnet**) em VRF trabalha rigorosamente na **horizontal**, com erro angular máximo de **10º**! Inclinou pra desviar de viga, o ramal de baixo afoga em líquido e o de cima morre de fome!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Elas devem ser instaladas rigorosamente na horizontal, com um erro angular máximo de apenas 10º. ◦ Qualquer inclinação excessiva força a separação por gravidade: o ramal inferior inunda com líquido, enquanto o superior sofre deficiência térmica',
      },
    },
    {
      id: 'fala-2',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'didatico',
      texto: 'Porque ali dentro corre uma **mistura bifásica** (líquido pesado + vapor leve)! A gravidade separa os dois num piscar de olhos — use nível bolha ou inclinômetro digital em toda **Refnet** (`TRDK` nas internas e `TODK` nas externas)!',
    },
    {
      id: 'fala-3',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'animado',
      texto: 'Agora olha o alcance do **TVR Pro**: até **1.000m** totais, **175m** reais (**200m** equivalentes) da externa à interna mais distante — e do 1º refnet até a ponta vai de 40m até 90m cumprindo os "três cadeados" (com *size-up*)!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'O sistema suporta um ecossistema massivo de até 1.000m de tubulação total. ◦ A distância real entre a unidade externa (ODU) e a interna (IDU) mais distante é de 175m, com um comprimento equivalente de 200m.',
      },
    },
    {
      id: 'fala-4',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'serio',
      texto: 'E na guerra contra a gravidade, o desnível máximo depende de onde está a condensadora: **90m** se a ODU estiver no **telhado** (acima) e **110m** se a ODU estiver no **térreo** (abaixo), além de até 30m de desnível entre internas!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'O desnível máximo permitido depende da posição da ODU: 90m se estiver no telhado e 110m se estiver no térreo.',
      },
    },
    {
      id: 'fala-5',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'alerta',
      texto: 'E olha a regra vital que faltou nesse shaft: sempre que a ODU está **acima** das internas e o desnível vertical passa de **20m**, é obrigatório instalar **sifões de óleo a cada 10m** no tubo de gás principal!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Quando a ODU está acima das internas e o desnível vertical supera 20m, é obrigatória a instalação de sifões de óleo a cada 10m no tubo de gás principal.',
      },
    },
    {
      id: 'aposta-1',
      tipo: 'escolha',
      pergunta: 'No projeto de um edifício comercial, a distância entre o primeiro Refnet e a evaporadora mais distante ficou em 65 metros (acima dos 40m padrão, mas abaixo de 90m). O que a regra dos "três cadeados" exige obrigatoriamente para aprovar esse trecho?',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'regra dos "três cadeados" para estender a distância do primeiro refnet até a unidade mais distante de 40m para 90m, incluindo a obrigatoriedade do aumento de diâmetro (size-up).',
      },
      opcoes: [
        {
          id: 'a',
          texto: 'Cumprir os requisitos de extensão de projeto, incluindo obrigatoriamente o aumento de diâmetro da tubulação principal (size-up) para compensar a perda de carga até a unidade mais distante.',
          ideal: true,
          reacao: [
            {
              quem: 'bia',
              emocao: 'animado',
              texto: 'Engenharia de ponta! Passou de 40m após o 1º Refnet, sem fazer o **size-up** (aumento de bitola) a perda de carga derruba a capacidade das últimas salas!',
            },
          ],
        },
        {
          id: 'b',
          texto: 'Manter a mesma bitola fina de projeto e apenas aumentar a carga de gás para empurrar o fluido mais forte.',
          reacao: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto: 'Excesso de refrigerante não vence tubo subdimensionado — só eleva pressão de descarga e mata o compressor! Acima de 40m do 1º Refnet exige **size-up**!',
            },
          ],
        },
        {
          id: 'c',
          texto: 'Inclinar os Refnets em 45 graus para baixo para usar a gravidade e acelerar o refrigerante até os 65 metros.',
          reacao: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Inclinar Refnet além de **10º** destrói a divisão bifásica e arruína a obra inteira! Refnet é sempre horizontal!',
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
      texto: 'Por que o desnível é maior quando a condensadora tá no térreo (**110m**) do que quando tá no telhado (**90m**)? E pra que servem exatamente os sifões no tubo de gás?',
      fonte: {
        campo: 'conteudo_html',
        trecho: '90m se estiver no telhado e 110m se estiver no térreo.',
      },
    },
    {
      id: 'fala-7',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'didatico',
      texto: 'Quando a ODU tá lá no topo, o vapor de sucção tem que carregar o óleo pesado subindo contra a gravidade! Os **sifões de óleo a cada 10m** funcionam como degraus de descanso: recolhem o óleo e criam um pulso de velocidade que joga ele pro próximo degrau até o topo!',
    },
    {
      id: 'fala-8',
      tipo: 'fala',
      quem: 'marta',
      emocao: 'bem-humorado',
      texto: 'É igual carregar balde d’água subindo trinta lances de escada sem patamar de descanso: sem os degraus a cada dez metros, o óleo escorre de volta pro térreo e o compressor lá no alto roda seco!',
    },
    {
      id: 'fala-9',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'curioso',
      texto: 'Dá uma olhada no mapa de engenharia de tubulação da Aula 03 (com as séries `TRDK`/`TODK`, o inclinômetro de **10º** e os limites de 1.000m/200m/110m) e já calcula quantos sifões vão na prumada da nossa torre!',
    },
    {
      id: 'inspecao-1',
      tipo: 'inspecao',
      titulo: 'Inspeção de Tubulação — Limites TVR Pro, Sifões de Óleo e Inclinação de Refnets',
      enunciado: 'Observe o infográfico de engenharia de tubulação da Aula 03 e marque a alternativa **correta**:',
      imagem: '/images/academia/tvrpro/aula03/infografico.jpg',
      legendaImagem: 'Infográfico Aula 03 — Guia de Engenharia de Tubulação TVR Pro',
      pontos: [
        {
          id: 'p1',
          rotulo: 'Comprimento total até 1.000m, equivalente até 200m, desnível máx. 110m (ODU abaixo) / 90m (ODU acima) com sifões a cada 10m se > 20m, TRDK internas / TODK externas e Refnet horizontal ≤ 10°.',
          correta: true,
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Precisão milimétrica! Você domina todos os limites geométricos que mantêm o óleo subindo e o líquido dividido por igual!',
            },
          ],
        },
        {
          id: 'p2',
          rotulo: 'Refnets podem ser inclinadas até 45° para desviar de vigas, e a série TODK é usada exclusivamente nas derivações das evaporadoras internas.',
          correta: false,
          feedback: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Olhe a base e o centro direito do infográfico: erro angular máximo de **10°** (sempre horizontal!), `TRDK` = derivações internas e `TODK` = conexões externas!',
            },
          ],
        },
        {
          id: 'p3',
          rotulo: 'Sifões de óleo devem ser instalados no tubo de líquido apenas quando a condensadora está no térreo abaixo das internas.',
          correta: false,
          feedback: [
            {
              quem: 'simon',
              emocao: 'didatico',
              texto: 'É o inverso! Os sifões de óleo a cada 10m vão no **tubo de gás principal** quando a **ODU está acima** das internas (desnível > 20m)!',
            },
          ],
        },
      ],
    },
    {
      id: 'calc-1',
      tipo: 'calculadora',
      titulo: 'Gestão de Óleo na Prumada — Quantidade de Sifões no Tubo de Gás',
      formula: 'Qtd. de Sifões = Desnível Vertical (m) ÷ 10 m (quando ODU acima > 20 m)',
      enunciado: 'Numa torre comercial, a condensadora (ODU) foi instalada no telhado exatamente **60** metros acima das evaporadoras (superando o gatilho de 20m). Seguindo a regra de instalar sifões de óleo a cada **10** metros no tubo de gás, quantos **sifões** são necessários?',
      leituras: [
        { rotulo: 'Posição da Condensadora (ODU)', valor: 'No telhado (acima das internas)' },
        { rotulo: 'Desnível Vertical da Prumada', valor: '60 metros (limite máx.: 90m)' },
        { rotulo: 'Regra de Sifões no Tubo de Gás', valor: '1 sifão a cada 10m (se > 20m)' },
      ],
      unidade: 'sifões',
      respostaCorreta: 6,
      tolerancia: 0.1,
      opcoesRapidas: [2, 4, 6, 9],
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Quando a ODU está acima das internas e o desnível vertical supera 20m, é obrigatória a instalação de sifões de óleo a cada 10m no tubo de gás principal.',
      },
      explicacaoSucesso: [
        {
          quem: 'bia',
          emocao: 'animado',
          texto: 'Na mosca! `60 ÷ 10 = 6` sifões de óleo escalonados na prumada de gás! Seis "degraus" que salvam o compressor lá no topo da torre contra falta de lubrificação!',
        },
      ],
      explicacaoErro: [
        {
          quem: 'simon',
          emocao: 'didatico',
          texto: 'Como o desnível de `60` metros supera `20` metros com ODU no telhado, divida `60` pelo espaçamento de `10` metros: são exatamente `6` sifões no tubo de gás!',
        },
      ],
    },
    {
      id: 'causo-1',
      tipo: 'causo',
      titulo: 'As Salas do Lado Esquerdo Gelando e as do Lado Direito Suando',
      falas: [
        {
          quem: 'simon',
          emocao: 'serio',
          texto: 'Num andar inteiro de clínica, metade das salas congelava e a outra metade não baixava a temperatura de jeito nenhum — mesmo com carga pesada certinha na balança!',
        },
        {
          quem: 'bia',
          emocao: 'alerta',
          texto: 'Quando abrimos o forro pra inspecionar a primeira **Refnet**, ela estava soldada inclinada quase em pé pra passar por baixo de uma tubulação de incêndio!',
        },
        {
          quem: 'simon',
          emocao: 'aprovando',
          texto: 'A gravidade jogava todo o líquido pro ramal de baixo e deixava só vapor pobre subindo pro ramal de cima! Refizemos a **Refnet** nivelada dentro dos **10º** e as duas alas equilibraram na mesma hora!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'erro angular máximo de apenas 10º.',
          },
        },
      ],
    },
    {
      id: 'mito-1',
      tipo: 'mitoVerdade',
      afirmacao: 'Inclinar uma junta Refnet em 30° ou 45° no forro para desviar de vigas não afeta o sistema porque o fluido está sob alta pressão.',
      verdade: false,
      explicacao: [
        {
          quem: 'bia',
          emocao: 'alerta',
          texto: 'Mito destrutivo! Qualquer inclinação acima de **10º** força a separação por gravidade do fluxo bifásico: inunda o ramal inferior e mata de fome o ramal superior!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'erro angular máximo de apenas 10º. ◦ Qualquer inclinação excessiva força a separação por gravidade: o ramal inferior inunda com líquido, enquanto o superior sofre deficiência térmica',
          },
        },
      ],
    },
    {
      id: 'mito-2',
      tipo: 'mitoVerdade',
      afirmacao: 'Os limites de distância do TVR Pro chegam a 1.000m de tubulação total, 175m reais (200m equivalentes) da ODU à interna mais distante, e 90m/110m de desnível conforme a posição da ODU.',
      verdade: true,
      fonte: {
        campo: 'conteudo_html',
        trecho: '1.000m de tubulação total. ◦ A distância real entre a unidade externa (ODU) e a interna (IDU) mais distante é de 175m, com um comprimento equivalente de 200m.',
      },
      explicacao: [
        {
          quem: 'simon',
          emocao: 'aprovando',
          texto: 'Verdade! E lembre: comprimento **equivalente** (`200m`) soma as perdas localizadas de curvas e Refnets ao comprimento real (`175m`)!',
        },
      ],
    },
    {
      id: 'filosofia-1',
      tipo: 'filosofia',
      titulo: 'Blaise Pascal, a Gravidade e a Geometria Que Decide a Obra',
      falas: [
        {
          quem: 'bia',
          emocao: 'filosofico',
          texto: 'Blaise Pascal desvendou as leis dos fluidos sob pressão e gravidade no século XVII — provando que altura e geometria não são detalhes estéticos, são forças reais atuando em cada curva do tubo.',
        },
        {
          quem: 'simon',
          emocao: 'filosofico',
          texto: 'Quando o forro fecha, ninguém mais vê a Refnet nem os sifões no shaft. A única coisa que todo mundo sente durante quinze anos é se você usou o nível bolha e respeitou a física da tubulação.',
        },
      ],
      principio: 'Blaise Pascal no shaft: nivele toda Refnet dentro de 10°, faça o size-up acima de 40m e dê ao óleo seus degraus de retorno a cada 10m.',
    },
    {
      id: 'desafio-1',
      tipo: 'quiz',
      enunciado: 'Você está fiscalizando a montagem de cobre de um TVR Pro com a condensadora no telhado a 50m acima das evaporadoras e o trecho após o 1º Refnet medindo 60m. O que precisa estar impecável antes de fechar o forro?',
      opcoes: [
        {
          id: 'a',
          texto: 'Sifões de óleo a cada 10m no tubo de gás principal (desnível > 20m com ODU acima), aumento de diâmetro (size-up) conforme regra dos três cadeados (40m→90m) e todas as Refnets rigorosamente horizontais dentro de 10º.',
          correta: true,
          fonte: [
            {
              campo: 'conteudo_html',
              trecho: 'sifões de óleo a cada 10m no tubo de gás principal',
            },
            {
              campo: 'conteudo_html',
              trecho: 'erro angular máximo de apenas 10º.',
            },
          ],
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Fiscalização de mestre! Retorno de óleo garantido, perda de carga controlada e distribuição bifásica perfeita pra todas as salas!',
            },
          ],
        },
        {
          id: 'b',
          texto: 'Eliminar sifões para economizar solda, manter a bitola mínima após o 1º Refnet e inclinar as Refnets para acompanhar o caimento do forro.',
          feedback: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Receita de colapso completo: óleo preso embaixo, falta de vazão na ponta e divisão bifásica destruída pelas Refnets tortas!',
            },
          ],
        },
        {
          id: 'c',
          texto: 'Colocar os sifões apenas na linha de líquido e assumir que o limite de desnível com ODU no telhado é de 110m.',
          feedback: [
            {
              quem: 'simon',
              emocao: 'didatico',
              texto: 'Os sifões vão no **tubo de gás principal**, e `110m` é quando a ODU está no **térreo** — no telhado o teto é **90m**!',
            },
          ],
        },
      ],
    },
    {
      id: 'ref-1',
      tipo: 'referencia',
      texto: 'Revise os 10 slides de limites geométricos, regra dos três cadeados e instalação de Refnets da Aula 03 na aba **Conteúdo Técnico**.',
      alvo: { aba: 'conteudo' },
    },
    {
      id: 'saideira',
      tipo: 'saideira',
      pontos: [
        '**Limites de Alcance:** até **1.000m** totais, **175m** reais (**200m** equivalentes) e **40m → 90m** após 1º Refnet aplicando a regra dos "três cadeados" (*size-up*).',
        '**Guerra Contra a Gravidade:** desnível máx. **90m** (ODU no telhado) ou **110m** (ODU no térreo) — se ODU acima e **> 20m**, **sifão de óleo a cada 10m** no tubo de gás!',
        '**Precisão nas Refnets:** `TRDK` (internas) / `TODK` (externas) sempre na **horizontal** com erro máximo de **10º** para não quebrar a divisão bifásica!',
      ],
      proxima: 'Na Aula 04 vamos acender o maçarico com tolerância zero: ancoragem M12 (3 roscas), brasagem sob fluxo contínuo de nitrogênio, proibição de fluxos e torque de válvulas!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: '1.000m de tubulação total. ◦ A distância real entre a unidade externa (ODU) e a interna (IDU) mais distante é de 175m, com um comprimento equivalente de 200m.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'sifões de óleo a cada 10m no tubo de gás principal.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'erro angular máximo de apenas 10º.',
        },
      ],
    },
  ],
};
