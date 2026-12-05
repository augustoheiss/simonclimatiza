// src/data/conversas/instalacao-hvac/03-02.js
// Roteiro "Papo de Balcão" (Padrão C.A.F.É. v2) — Curso de Instalação HVAC · Aula 03-02
// Todos os dados numéricos possuem âncora literal verificada por `npm run validar:conversas`.

export default {
  schema: 1,
  cursoId: 'instalacao-hvac',
  aulaId: '03-02',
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
      texto: 'Sexta-feira, 7h30. Bancada de solda. Simon estende dois pedaços de tubo de cobre serrados longitudinalmente ao meio: um reluz como joia por dentro; o outro parece chaminé de churrasqueira soltando casca preta.',
    },
    {
      id: 'fala-1',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'espantado',
      texto: 'Caramba, Simon! Por fora as duas soldas pareciam capa de revista, mas por dentro esse segundo cano tá parecendo escapamento de caminhão velho! De onde saiu esse carvão todo?',
    },
    {
      id: 'fala-2',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'serio',
      texto: 'Isso aí é **óxido cúprico (CuO)** — o troféu de quem brasa sem nitrogênio! Na climatização moderna, brasar cobre sem purga é sabotagem mecânica com hora marcada.',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Brazar tubulações de cobre sem circular nitrogênio é um ato latente de sabotagem mecânica.',
      },
    },
    {
      id: 'fala-3',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'didatico',
      texto: 'Na brasagem, o cobre esquenta entre **590°C a 815°C** (**1100°F a 1500°F**) pra prata correr por capilaridade. Nesse forno, os **21%** de oxigênio do ar lá dentro reagem com o cobre e formam essa crosta quebradiça!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'Durante o processo de brasagem, o cobre é aquecido a temperaturas extremas, variando de 590°C a 815°C (1100°F a 1500°F), para que a liga de brasagem de prata (como a liga StaySilv 15) atinja fluidez ideal por capilaridade.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Nesse patamar de calor, o oxigênio atmosférico (21% no ar) no interior da tubulação não purgada reage violentamente com a superfície do metal.',
        },
      ],
    },
    {
      id: 'fala-4',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'alerta',
      texto: 'Antigamente, no óleo mineral apolar do R-22, essa fuligem dormia quieta no fundo do tubo. Hoje, os óleos **POE** e **PVE** são altamente polares: funcionam como detergente e arrancam a crosta inteira pra viajar pelo circuito!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'os óleos sintéticos Polioléster (POE) e Polivinil Éter (PVE) possuem uma estrutura molecular altamente polar. Esta polaridade atua como um solvente de limpeza ativo de alta afinidade química pelas superfícies metálicas.',
      },
    },
    {
      id: 'fala-5',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'alerta',
      texto: 'E adivinha onde esse farelo para? Na **EEV**, que trabalha em 480 a 2000 micro-passos com folgas microscópicas — trava a agulha aberta ou fechada, entope filtros e catalisa ácido no POE.',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'A resolução dessas válvulas varia de 480 a 2000 micro-passos do fechamento total à abertura total.',
      },
    },
    {
      id: 'aposta-1',
      tipo: 'escolha',
      pergunta: 'Você já fez o expurgo inicial do ar na linha e agora vai acender o maçarico. Como deve ajustar o nitrogênio seco (OFDN) no fluxômetro durante toda a brasagem?',
      opcoes: [
        {
          id: 'a',
          texto: 'Abrir um jato bem forte direto do regulador sem fluxômetro para garantir que nenhum oxigênio volte.',
          reacao: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto: 'Exagero mortal! Fluxo forte vira dissipador interno que esfria o cobre e ainda sopra a prata líquida pra fora, abrindo microfuros (*pinholes*) na solda!',
            },
          ],
        },
        {
          id: 'b',
          texto: 'Manter fluxo estrito de 2 a 5 SCFH (1,5 a 2,0 PSI) durante todo o aquecimento até o cobre esfriar ao toque.',
          ideal: true,
          fonte: {
            campo: 'infobox_campo',
            trecho: 'Mantenha o fluxo estritamente entre 2 a 5 SCFH (1,5 a 2,0 PSI) durante o aquecimento.',
          },
          reacao: [
            {
              quem: 'bia',
              emocao: 'animado',
              texto: 'Cirúrgico! **2 a 5 SCFH** (**1,5 a 2,0 PSI**) é um sussurro suave que bloqueia os **21%** de oxigênio sem esfriar o tubo nem expulsar a liga capilar!',
              fonte: [
                {
                  campo: 'infobox_campo',
                  trecho: 'Mantenha o fluxo estritamente entre 2 a 5 SCFH (1,5 a 2,0 PSI) durante o aquecimento.',
                },
                {
                  campo: 'conteudo_html',
                  trecho: 'Nesse patamar de calor, o oxigênio atmosférico (21% no ar) no interior da tubulação não purgada reage violentamente com a superfície do metal.',
                },
              ],
            },
          ],
        },
        {
          id: 'c',
          texto: 'Desligar o cilindro no segundo em que apagar a chama, economizando nitrogênio enquanto a solda esfria.',
          reacao: [
            {
              quem: 'simon',
              emocao: 'ironico',
              texto: 'Economia de centavos! Cortou o nitrogênio com o tubo ainda quente, o ar atmosférico corre de volta pro interior e oxida tudo no resfriamento.',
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
      texto: 'Regra rápida das varetas na bancada: **cobre com cobre** vai com liga foscoper (como StaySilv 15) **sem fluxo**, porque o fósforo já faz o papel desoxidante!',
    },
    {
      id: 'fala-7',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'didatico',
      texto: 'Já **cobre com latão** ou **cobre com aço** (válvulas de serviço e distribuidores) exige vareta de prata com fluxo branco — limpando todo resíduo depois e protegendo EEVs e válvulas de 4 vias com pasta térmica ou pano úmido.',
    },
    {
      id: 'fala-8',
      tipo: 'fala',
      quem: 'marta',
      emocao: 'curioso',
      texto: 'E em obra grande de hospital ou prédio comercial, Simon, como é que o fiscal sabe se o instalador usou nitrogênio de verdade ou se só fingiu?',
    },
    {
      id: 'fala-9',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'ironico',
      texto: 'Aí é que o filho chora e a mãe não vê, Dona Marta! Nas obras de missão crítica, o fiscal manda cortar aleatoriamente até **5%** das juntas prontas no meio pra fazer autópsia ao vivo!',
      fonte: {
        campo: 'infobox_campo',
        trecho: 'as equipes fiscalizadoras realizam cortes aleatórios (tipicamente até 5%) de juntas prontas para inspeção longitudinal destrutiva.',
      },
    },
    {
      id: 'calc-1',
      tipo: 'calculadora',
      titulo: 'Conta de Auditoria — O Corte Destrutivo de 5% na Obra VRF',
      formula: 'Juntas_Cortadas = Total_Juntas × 5%',
      enunciado: 'Sua equipe concluiu um andar de VRF hospitalar com **80** juntas brasadas. Aplicando o protocolo de inspeção destrutiva de missão crítica citado na aula (**5%** de cortes aleatórios longitudinais), quantas juntas prontas o fiscal vai escolher e mandar serrar no meio?',
      leituras: [
        { rotulo: 'Juntas Prontas no Andar', valor: '80 juntas' },
        { rotulo: 'Taxa de Auditoria Destrutiva', valor: '5% aleatório' },
        { rotulo: 'Purga Obrigatória na Brasagem', valor: '2 a 5 SCFH' },
      ],
      unidade: 'juntas',
      respostaCorreta: 4,
      tolerancia: 0,
      opcoesRapidas: [2, 4, 5, 8],
      fonte: [
        {
          campo: 'infobox_campo',
          trecho: 'as equipes fiscalizadoras realizam cortes aleatórios (tipicamente até 5%) de juntas prontas para inspeção longitudinal destrutiva.',
        },
        {
          campo: 'infobox_campo',
          trecho: 'Mantenha o fluxo estritamente entre 2 a 5 SCFH (1,5 a 2,0 PSI) durante o aquecimento.',
        },
      ],
      explicacaoSucesso: [
        {
          quem: 'marta',
          emocao: 'risada',
          texto: 'Quatro juntas serradas na sorte (`80 × 0,05 = 4`)! Basta UMA delas aparecer preta por dentro pro fiscal condenar a rede inteira. É ou não é melhor abrir o cilindro de nitrogênio logo de manhã?',
        },
      ],
      explicacaoErro: [
        {
          quem: 'bia',
          emocao: 'didatico',
          texto: 'Calcula **5%** de 80: dez por cento de 80 é 8; metade disso são **4** juntas escolhidas na sorte pelo fiscal!',
          fonte: {
            campo: 'infobox_campo',
            trecho: 'as equipes fiscalizadoras realizam cortes aleatórios (tipicamente até 5%) de juntas prontas para inspeção longitudinal destrutiva.',
          },
        },
      ],
    },
    {
      id: 'causo-1',
      tipo: 'causo',
      titulo: 'A Mangueira de Enfeite no Hospital que Custou Centenas de Metros de Cobre',
      falas: [
        {
          quem: 'simon',
          emocao: 'serio',
          texto: 'Num hospital em ampliação, uma empreiteira terceirizada quis economizar cilindro e soldou um pavimento inteiro com a mangueira de nitrogênio só pendurada na ponta — registro fechado, puro teatro!',
        },
        {
          quem: 'bia',
          emocao: 'alerta',
          texto: 'No fim da semana chegou a fiscalização técnica e aplicou o corte aleatório de **5%** nas juntas prontas.',
          fonte: {
            campo: 'infobox_campo',
            trecho: 'as equipes fiscalizadoras realizam cortes aleatórios (tipicamente até 5%) de juntas prontas para inspeção longitudinal destrutiva.',
          },
        },
        {
          quem: 'simon',
          emocao: 'ironico',
          texto: 'Na primeira curva serrada, caiu pó preto de CuO na palma da mão do engenheiro fiscal! A rede inteira foi reprovada na hora e a terceirizada arrancou tudo do bolso.',
        },
      ],
    },
    {
      id: 'mito-1',
      tipo: 'mitoVerdade',
      afirmacao: 'Encostar pano encharcado de água fria direto na solda incandescente acelera o serviço e tempera a liga deixando a junta mais forte.',
      verdade: false,
      explicacao: [
        {
          quem: 'bia',
          emocao: 'alerta',
          texto: 'Mito! O choque térmico brusco (*quenching*) provoca contração violenta e microfissuras na prata. Deixe esfriar naturalmente sob o sussurro de **2 a 5 SCFH** de nitrogênio.',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'O fluxo ideal de 2 a 5 SCFH gera apenas um leve sopro positivo contínuo que impede a entrada de oxigênio sem esfriar a junta.',
          },
        },
      ],
    },
    {
      id: 'mito-2',
      tipo: 'mitoVerdade',
      afirmacao: 'No óleo PVE, a fuligem e a umidade ficam presas pela alta tensão superficial, atrasando a chegada ao patamar de vácuo de 500 microns.',
      verdade: true,
      fonte: {
        campo: 'conteudo_html',
        trecho: 'impedindo a sua eliminação completa durante a desidratação por vácuo e retardando o alcance do patamar de 500 microns.',
      },
      explicacao: [
        {
          quem: 'simon',
          emocao: 'aprovando',
          texto: 'Verdade! Mesmo sem formar ácido como o POE, o PVE carrega a fuligem e segura a água com força, fazendo você penar pra bater **500 microns**.',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'impedindo a sua eliminação completa durante a desidratação por vácuo e retardando o alcance do patamar de 500 microns.',
          },
        },
      ],
    },
    {
      id: 'filosofia-1',
      tipo: 'filosofia',
      titulo: 'Heráclito, o Fogo e o Que Flui Dentro do Cobre Fechado',
      falas: [
        {
          quem: 'bia',
          emocao: 'filosofico',
          texto: 'O filósofo Heráclito dizia que o fogo é o grande transformador de todas as coisas e que "tudo flui". Na brasagem entre **590°C a 815°C**, o mesmo fogo cria uma obra-prima ou fabrica carvão.',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'variando de 590°C a 815°C (1100°F a 1500°F)',
          },
        },
        {
          quem: 'simon',
          emocao: 'filosofico',
          texto: 'E o que decide entre arte e sabotagem é o que você escolhe deixar fluir por dentro do cano quando ninguém tá olhando: oxigênio preguiçoso ou **2 a 5 SCFH** de nitrogênio honesto.',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'O fluxo ideal de 2 a 5 SCFH gera apenas um leve sopro positivo contínuo que impede a entrada de oxigênio sem esfriar a junta.',
          },
        },
        {
          quem: 'juninho',
          emocao: 'bem-humorado',
          texto: 'Lixar por fora pra ficar brilhando é só maquiagem de foto — o meu caráter técnico vai ficar brilhando é do lado de dentro do tubo!',
        },
      ],
      principio: 'Heráclito no maçarico: lixa por fora engana o olho; purga a 2–5 SCFH por dentro convence a física.',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'O fluxo ideal de 2 a 5 SCFH gera apenas um leve sopro positivo contínuo que impede a entrada de oxigênio sem esfriar a junta.',
      },
    },
    {
      id: 'desafio-1',
      tipo: 'quiz',
      enunciado: 'Por que a liga de brasagem de prata consegue subir e preencher totalmente a folga entre o tubo macho e a bolsa fêmea mesmo quando soldamos de baixo para cima contra a gravidade?',
      opcoes: [
        {
          id: 'a',
          texto: 'Por Capilaridade e Atração Térmica: o metal fundido é puxado para a região mais quente da junta quando tubo e bolsa atingem 590°C a 815°C uniformemente.',
          correta: true,
          fonte: {
            campo: 'conteudo_html',
            trecho: 'Durante o processo de brasagem, o cobre é aquecido a temperaturas extremas, variando de 590°C a 815°C (1100°F a 1500°F), para que a liga de brasagem de prata (como a liga StaySilv 15) atinja fluidez ideal por capilaridade.',
          },
          feedback: [
            {
              quem: 'bia',
              emocao: 'animado',
              texto: 'Na mosca! A prata persegue o calor entre **590°C a 815°C** por capilaridade: aqueça o tubo, leve a chama pra base da bolsa e veja a liga correr até o fundo!',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'Durante o processo de brasagem, o cobre é aquecido a temperaturas extremas, variando de 590°C a 815°C (1100°F a 1500°F), para que a liga de brasagem de prata (como a liga StaySilv 15) atinja fluidez ideal por capilaridade.',
              },
            },
          ],
        },
        {
          id: 'b',
          texto: 'Porque a pressão do nitrogênio de purga suga a prata derretida para o fundo da conexão.',
          feedback: [
            {
              quem: 'simon',
              emocao: 'didatico',
              texto: 'Pelo contrário: o nitrogênio faz uma leve pressão positiva (para fora) só pra barrar o ar; quem puxa a prata pra dentro é a **capilaridade** seguindo o calor!',
            },
          ],
        },
        {
          id: 'c',
          texto: 'Porque derretemos a vareta direto na chama do maçarico e pingamos gota por gota sobre a borda fria.',
          feedback: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto: 'Pingar vareta em cobre frio só faz um caroço superficial sem penetração que abre vazamento no teste de **500 PSI**!',
              fonte: {
                campo: 'tabelas_html',
                trecho: 'Pressurização estática a 500 PSI com Nitrogênio por 24 horas.',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'inspecao-1',
      tipo: 'inspecao',
      titulo: 'Inspeção de Brasagem — Atmosfera Inerte de Nitrogênio',
      enunciado: 'Observe o slide da Masterclass de Brasagem com Nitrogênio e aponte o procedimento que garante interior espelhado livre de CuO:',
      imagem: '/images/academia/hvac-instalacao/modulo03/modulo03-02/Module03-02-Nitrogen Brazing Masterclass for HVAC-01.jpg',
      legendaImagem: 'Módulo 03-02 — Protocolo de Brasagem Limpa com Nitrogênio Seco',
      pontos: [
        {
          id: 'p1',
          rotulo: 'Expurgo inicial do ar seguido de fluxo contínuo de 2 a 5 SCFH de nitrogênio seco até o resfriamento natural da junta.',
          correta: true,
          fonte: {
            campo: 'conteudo_html',
            trecho: 'O fluxo ideal de 2 a 5 SCFH gera apenas um leve sopro positivo contínuo que impede a entrada de oxigênio sem esfriar a junta.',
          },
          feedback: [
            {
              quem: 'bia',
              emocao: 'animado',
              texto: 'Padrão cirúrgico! Com **2 a 5 SCFH** até esfriar, o cobre sai espelhado por dentro e passa rindo na auditoria de corte de **5%**!',
              fonte: [
                {
                  campo: 'conteudo_html',
                  trecho: 'O fluxo ideal de 2 a 5 SCFH gera apenas um leve sopro positivo contínuo',
                },
                {
                  campo: 'infobox_campo',
                  trecho: 'cortes aleatórios (tipicamente até 5%) de juntas prontas',
                },
              ],
            },
          ],
        },
        {
          id: 'p2',
          rotulo: 'Aquecer o cobre a 815°C com ar atmosférico (21% de oxigênio) por dentro e dar acabamento bonito só por fora com esponja abrasiva.',
          correta: false,
          fonte: [
            {
              campo: 'conteudo_html',
              trecho: 'variando de 590°C a 815°C (1100°F a 1500°F)',
            },
            {
              campo: 'conteudo_html',
              trecho: 'oxigênio atmosférico (21% no ar)',
            },
          ],
          feedback: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto: 'Lixar por fora é pura maquiagem: por dentro a crosta de CuO vai virar lodo abrasivo no óleo POE e travar a EEV!',
            },
          ],
        },
      ],
    },
    {
      id: 'ref-1',
      tipo: 'referencia',
      texto: 'Consulte o comparativo de óleos (**Mineral vs. POE vs. PVE**) e o ensaio a **500 PSI** por 24 horas na aba **Bancada** (Tabelas).',
      alvo: { aba: 'tabelas' },
      fonte: {
        campo: 'tabelas_html',
        trecho: 'Pressurização estática a 500 PSI com Nitrogênio por 24 horas.',
      },
    },
    {
      id: 'saideira',
      tipo: 'saideira',
      pontos: [
        '**Zero Óxido Cúprico (CuO):** entre **590°C a 815°C**, os **21%** de O₂ viram fuligem que POE/PVE desprendem e jogam nas EEVs.',
        '**Sussurro de Nitrogênio:** expurgo inicial e fluxo estrito de **2 a 5 SCFH** (**1,5 a 2,0 PSI**) até o tubo esfriar ao toque — sem *quenching* com água.',
        '**Pronto pra auditoria:** solde cada junta como se ela fosse sorteada no corte destrutivo de **5%** da fiscalização.',
      ],
      proxima: 'Na Aula 03-03 vamos fechar o Módulo 3 vestindo a armadura térmica da tubulação contra condensação e contra o superaquecimento da descarga.',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'Durante o processo de brasagem, o cobre é aquecido a temperaturas extremas, variando de 590°C a 815°C (1100°F a 1500°F)',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Nesse patamar de calor, o oxigênio atmosférico (21% no ar) no interior da tubulação não purgada reage violentamente com a superfície do metal.',
        },
        {
          campo: 'infobox_campo',
          trecho: 'Mantenha o fluxo estritamente entre 2 a 5 SCFH (1,5 a 2,0 PSI) durante o aquecimento.',
        },
        {
          campo: 'infobox_campo',
          trecho: 'as equipes fiscalizadoras realizam cortes aleatórios (tipicamente até 5%) de juntas prontas para inspeção longitudinal destrutiva.',
        },
      ],
    },
  ],
};
