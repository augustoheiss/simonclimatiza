// src/data/conversas/tvrpro/7.js
// Roteiro "Papo de Balcão" (Padrão C.A.F.É. v2) — Instalação e Comissionamento TVR Pro DC Inverter · Aula 07
// Todos os dados numéricos possuem âncora literal verificada por `npm run validar:conversas`.

export default {
  schema: 1,
  cursoId: 'tvrpro',
  aulaId: '7',
  status: 'publicado',
  revisao: {
    tecnica: 'Simon Souza — Revisão Técnica Integral',
    data: '2026-12-05',
  },
  cenario: 'casa-de-maquinas',
  duracaoMin: 12,
  beats: [
    {
      id: 'cena-1',
      tipo: 'cena',
      texto: 'Sábado, 8h00. Cobertura pronta para o grande dia de partida do TVR Pro. O dono da obra quer ligar o compressor dois minutos depois de subir o disjuntor — sem testar isolamento, sem esperar o aquecimento de cárter e sem conferir a contagem da frota na placa.',
    },
    {
      id: 'fala-1',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'alerta',
      texto: 'Segura esse dedo no controle, patrão! Sem o **Checklist Pré-Voo** e a **Regra das 12 Horas** de energia prévia aquecendo o cárter, o refrigerante dissolvido no óleo explode em **golpe de líquido** letal logo na primeira partida!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'A Regra de Ouro: A fonte de alimentação geral deve obrigatoriamente ser ligada 12 horas antes da partida. Isso permite o aquecimento do cárter, vaporizando o refrigerante misturado ao óleo e prevenindo um golpe de líquido letal para o compressor.',
      },
    },
    {
      id: 'fala-2',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'didatico',
      texto: 'Antes de qualquer partida, mapeie os três setores da **Placa Principal (Main Board)** usando chave de fenda isolada: **Hardware** (chaves `ENC1`, `ENC2`, `ENC3`, `S12`), **Diagnóstico** (displays **DSP1/DSP2**) e **Software** (botões **SW3 a SW6**)!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'A interface é dividida em três setores: Identidade de Hardware (as chaves rotativas e DIP), a Interface de Diagnóstico (os monitores digitais DSP1 e DSP2), e a Navegação de Software (os botões SW3 a SW6).',
      },
    },
    {
      id: 'fala-3',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'serio',
      texto: 'Configure a identidade da frota com rigor: **ENC1** define a hierarquia (`0` Mestre, `1` e `2` Escravas), **ENC2** ajusta a capacidade do modelo e a dupla **S12 + ENC3** informa o total exato de evaporadoras (até **64 unidades**) — errou a contagem, a máquina não decola!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'O seletor ENC1 define a hierarquia da unidade externa: Mestre (0) ou Escravas (1 e 2).',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Utilizamos a combinação da chave S12 e do seletor ENC3 para informar ao sistema a quantidade exata de unidades internas conectadas, suportando o máximo de 64 unidades.',
        },
      ],
    },
    {
      id: 'fala-4',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'animado',
      texto: 'Nos displays **DSP1 e DSP2**, a leitura muda do solo pro voo: em **standby**, mostram o endereço da externa e quantas evaporadoras estão ativas; em **operação**, viram tacômetros mostrando a frequência/rotação do compressor em tempo real!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Em estado de standby, os displays DSP1 e DSP2 mostram o endereço da unidade externa e o número de evaporadoras ativas na rede. ◦ Durante a operação normal, esses mesmos displays se tornam tacômetros, exibindo a rotação dos compressores (em Hz) em tempo real.',
      },
    },
    {
      id: 'fala-5',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'serio',
      texto: 'Antes de energizar o cárter, faça dois cheques físicos inegociáveis: teste de isolamento com **megômetro a 500V DC** batendo **> 2 MΩ** entre força e terra, e certifique-se de que as válvulas de gás e líquido estão **100%** abertas!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Antes da partida, o teste de isolamento do circuito com megômetro (500V DC) deve atestar resistência superior a 2 MΩ. ◦ As válvulas de gás e líquido devem estar 100% abertas.',
      },
    },
    {
      id: 'aposta-1',
      tipo: 'escolha',
      pergunta: 'Após as 12 horas de pré-aquecimento do cárter, você parte o TVR Pro. Nos primeiros minutos ouvem-se cliques de solenoides e nos dois primeiros dias o consumo fica um pouco mais alto, sem códigos de erro. O que explicar?',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Ruídos repentinos e cliques de válvulas solenoides na rampa de aceleração inicial são perfeitamente normais. ◦ A máquina requer um período de 50 horas de amaciamento mecânico contínuo para atingir a estabilidade termodinâmica total, sendo normal um consumo de energia maior nessa primeira etapa.',
      },
      opcoes: [
        {
          id: 'a',
          texto: 'É comportamento normal de fábrica! Cliques de solenoides na rampa inicial são esperados, e o compressor precisa de 50 horas contínuas de amaciamento mecânico até estabilizar completamente o rendimento e o consumo — sem códigos de erro, a partida foi um sucesso.',
          ideal: true,
          reacao: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Comandante de voo! Explicar as **50 horas de amaciamento** e os cliques iniciais de solenoides pro cliente evita pânico desnecessário e mostra domínio absoluto do manual!',
            },
          ],
        },
        {
          id: 'b',
          texto: 'Desligar imediatamente no disjuntor geral e condenar o compressor porque qualquer clique de válvula ou consumo inicial maior indica travamento mecânico.',
          reacao: [
            {
              quem: 'bia',
              emocao: 'didatico',
              texto: 'Calma! Se não há código de erro em **DSP1/DSP2**, esses cliques de solenoides nos primeiros 10 minutos e o amaciamento de **50 horas** fazem parte da decolagem normal!',
            },
          ],
        },
        {
          id: 'c',
          texto: 'Fechar metade da válvula de líquido para reduzir o consumo elétrico durante o período de amaciamento.',
          reacao: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto: 'NUNCA feche parcialmente válvula de serviço em operação! Elas devem permanecer **100%** abertas o tempo todo!',
              fonte: {
                campo: 'conteudo_html',
                trecho: '100% abertas.',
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
      texto: 'Olha o atalho de navegação no infográfico: segurando **SW5 por 5 segundos**, você entra no **Modo Menu** (`n1`, `n4`...) no **DSP1** e lê os parâmetros no **DSP2**, usando **SW3/SW4** pra rolar e **SW6** pra confirmar!',
    },
    {
      id: 'fala-7',
      tipo: 'fala',
      quem: 'marta',
      emocao: 'bem-humorado',
      texto: 'Dica de gestão de obra: avise o cliente no dia anterior pra manter a energia ligada à noite cumprindo as **12 horas** de cárter — assim você chega às 8h da manhã com a máquina pronta pra decolar sem perder o dia inteiro esperando!',
    },
    {
      id: 'fala-8',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'curioso',
      texto: 'Confere o painel completo de comissionamento no infográfico da Aula 07 (chaves, tabela de displays, Megger **500V** > **2 MΩ** e a Regra das 50h) — e depois soma o cronograma total da energização até o fim do amaciamento!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'megômetro (500V DC) deve atestar resistência superior a 2 MΩ.',
      },
    },
    {
      id: 'fala-9',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'animado',
      texto: 'Senti o clima de cabine de avião mesmo! Bora revisar o painel da Main Board e fechar essa conta de cronograma!',
    },
    {
      id: 'inspecao-1',
      tipo: 'inspecao',
      titulo: 'Inspeção da Main Board — Chaves, Displays DSP1/DSP2 e Pré-Voo TVR Pro',
      enunciado: 'Analise o guia de comissionamento da Aula 07 e marque a interpretação **correta**:',
      imagem: '/images/academia/tvrpro/aula07/infografico.jpg',
      legendaImagem: 'Infográfico Aula 07 — Guia de Comissionamento TVR Pro: Setup e Navegação',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'megômetro (500V DC) deve atestar resistência superior a 2 MΩ.',
      },
      pontos: [
        {
          id: 'p1',
          rotulo: 'ENC1 endereça externas, ENC2 capacidade, ENC3+S12 contagem de IDUs (0–64); SW5 (5s) abre menus; DSP1/DSP2 mostram endereço/IDUs em standby e rotação em operação; Megger 500V > 2 MΩ e 50h de amaciamento.',
          correta: true,
          feedback: [
            {
              quem: 'bia',
              emocao: 'animado',
              texto: 'Autorização de decolagem concedida! Você leu todos os 4 painéis do infográfico da Main Board com precisão absoluta!',
            },
          ],
        },
        {
          id: 'p2',
          rotulo: 'No modo Standby, DSP1 e DSP2 permanecem totalmente apagados, e o teste com megômetro a 500V aprova qualquer isolamento abaixo de 2 MΩ.',
          correta: false,
          feedback: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto: 'Em standby **DSP1** exibe o endereço da externa e **DSP2** a quantidade de internas detectadas — e o megômetro em **500V** exige resistência **superior a 2 MΩ**!',
            },
          ],
        },
        {
          id: 'p3',
          rotulo: 'O sistema atinge estabilidade mecânica imediata em 10 segundos e dispensa o pré-aquecimento do cárter antes da primeira partida.',
          correta: false,
          feedback: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Obrigatórias **12 horas** de cárter antes da partida e **50 horas** contínuas de amaciamento pro compressor estabilizar!',
            },
          ],
        },
      ],
    },
    {
      id: 'calc-1',
      tipo: 'calculadora',
      titulo: 'Cronograma de Comissionamento — Pré-Aquecimento + Amaciamento Mecânico',
      formula: 'Tempo Total (h) = Pré-Aquecimento do Cárter + Amaciamento Contínuo',
      enunciado: 'Você energizou o quadro geral do TVR Pro para cumprir rigorosamente a **Regra das 12 Horas** de aquecimento do cárter antes da partida, seguida pelas **50 horas** contínuas de amaciamento mecânico. Quantas **horas** totais decorrem até a estabilidade total?',
      leituras: [
        { rotulo: 'Regra de Ouro (Aquecimento de Cárter)', valor: '12 horas antes da partida' },
        { rotulo: 'Amaciamento Mecânico Contínuo', valor: '50 horas em operação' },
        { rotulo: 'Critério de Sucesso Absoluto', valor: 'Zero códigos de erro em DSP1/DSP2' },
      ],
      unidade: 'horas',
      respostaCorreta: 62,
      tolerancia: 0.5,
      opcoesRapidas: [12, 38, 50, 62],
      fonte: {
        campo: 'conteudo_html',
        trecho: 'ligada 12 horas antes da partida. Isso permite o aquecimento do cárter, vaporizando o refrigerante misturado ao óleo e prevenindo um golpe de líquido letal para o compressor. • Decolagem e Estabilização (Voo de Cruzeiro): ◦ Ruídos repentinos e cliques de válvulas solenoides na rampa de aceleração inicial são perfeitamente normais. ◦ A máquina requer um período de 50 horas de amaciamento mecânico contínuo para atingir a estabilidade termodinâmica total',
      },
      explicacaoSucesso: [
        {
          quem: 'simon',
          emocao: 'animado',
          texto: 'Fechou na régua: `12 + 50 = 62` horas do energizamento inicial até o voo de cruzeiro estável! Planeje sempre as 12 horas na véspera pra entregar a obra sem atropelo!',
        },
      ],
      explicacaoErro: [
        {
          quem: 'bia',
          emocao: 'didatico',
          texto: 'Some as `12` horas obrigatórias de aquecimento prévio do cárter com as `50` horas de amaciamento contínuo: `12 + 50 = 62` horas totais!',
        },
      ],
    },
    {
      id: 'causo-1',
      tipo: 'causo',
      titulo: 'A Partida Apressada Sem 12 Horas de Cárter Que Espumou o Óleo Novo',
      falas: [
        {
          quem: 'simon',
          emocao: 'serio',
          texto: 'Numa inauguração de loja de madrugada fria, o gerente pressionou a equipe terceirizada a ligar o **TVR Pro** dez minutos depois de energizar o disjuntor — pulando a **Regra das 12 Horas**!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'ligada 12 horas antes da partida.',
          },
        },
        {
          quem: 'bia',
          emocao: 'alerta',
          texto: 'O refrigerante líquido estava todo migrado e dissolvido no óleo gelado do cárter! Na primeira partida a frio, o óleo virou espuma, perdeu viscosidade e deu golpe de líquido nas espirais do scroll!',
        },
        {
          quem: 'marta',
          emocao: 'pensativo',
          texto: 'Quiseram ganhar doze horas na sexta-feira e ficaram duas semanas sem ar condicionado esperando compressor novo de fábrica!',
        },
      ],
    },
    {
      id: 'mito-1',
      tipo: 'mitoVerdade',
      afirmacao: 'Os displays digitais DSP1 e DSP2 servem exclusivamente para mostrar códigos de erro quando a máquina para, ficando inúteis em standby ou operação normal.',
      verdade: false,
      explicacao: [
        {
          quem: 'bia',
          emocao: 'didatico',
          texto: 'Mito! Em **standby** eles confirmam o endereço da externa e a contagem de evaporadoras; em **operação** atuam como tacômetros mostrando a frequência/rotação do compressor em tempo real!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'Em estado de standby, os displays DSP1 e DSP2 mostram o endereço da unidade externa e o número de evaporadoras ativas na rede. ◦ Durante a operação normal, esses mesmos displays se tornam tacômetros, exibindo a rotação dos compressores (em Hz) em tempo real.',
          },
        },
      ],
    },
    {
      id: 'mito-2',
      tipo: 'mitoVerdade',
      afirmacao: 'Antes da partida do TVR Pro, é obrigatório testar o isolamento elétrico com megômetro em 500V DC comprovando resistência superior a 2 MΩ e confirmar as válvulas de serviço 100% abertas.',
      verdade: true,
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Antes da partida, o teste de isolamento do circuito com megômetro (500V DC) deve atestar resistência superior a 2 MΩ. ◦ As válvulas de gás e líquido devem estar 100% abertas.',
      },
      explicacao: [
        {
          quem: 'simon',
          emocao: 'aprovando',
          texto: 'Verdade! Um minuto com o megômetro em **500V** (**> 2 MΩ**) evita curtos à terra catastróficos na primeira energização!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'megômetro (500V DC) deve atestar resistência superior a 2 MΩ.',
          },
        },
      ],
    },
    {
      id: 'filosofia-1',
      tipo: 'filosofia',
      titulo: 'Os Irmãos Wright e a Disciplina do Checklist Pré-Voo',
      falas: [
        {
          quem: 'bia',
          emocao: 'filosofico',
          texto: 'Os irmãos Wright só conquistaram os céus porque testavam cada comando em solo antes de decolar. Na aviação e no VRF, coragem sem checklist pré-voo chama-se imprudência.',
        },
        {
          quem: 'simon',
          emocao: 'filosofico',
          texto: 'Quando **ENC1/ENC3+S12** batem com a obra, o megômetro aprova **> 2 MΩ**, as válvulas estão **100%** abertas e o cárter aqueceu por 12 horas, apertar o botão de partida deixa de ser aposta e vira ciência.',
          fonte: [
            {
              campo: 'conteudo_html',
              trecho: 'superior a 2 MΩ.',
            },
            {
              campo: 'conteudo_html',
              trecho: '100% abertas.',
            },
          ],
        },
      ],
      principio: 'Irmãos Wright no comissionamento: valide hardware, megômetro, válvulas e 12h de cárter em solo antes de liberar a decolagem do compressor.',
    },
    {
      id: 'desafio-1',
      tipo: 'quiz',
      enunciado: 'Você está no comando da primeira partida de um TVR Pro com 24 evaporadoras e duas condensadoras. Qual checklist completo garante decolagem segura e sem erro?',
      opcoes: [
        {
          id: 'a',
          texto: 'Configurar ENC1 (0 Mestre, 1 Escrava) e S12 + ENC3 para 24 internas, testar isolamento em 500V DC (> 2 MΩ), confirmar válvulas 100% abertas, energizar 12h antes para aquecer o cárter, validar DSP1/DSP2 sem erro e aguardar 50h de amaciamento.',
          correta: true,
          fonte: [
            {
              campo: 'conteudo_html',
              trecho: 'megômetro (500V DC) deve atestar resistência superior a 2 MΩ. ◦ As válvulas de gás e líquido devem estar 100% abertas.',
            },
          ],
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Decolagem limpa, telemetria zerada de erros e compressor protegido pro resto da vida útil!',
            },
          ],
        },
        {
          id: 'b',
          texto: 'Deixar ENC1 igual a zero nas duas condensadoras, pular o megômetro para ganhar tempo e partir o compressor imediatamente após subir o disjuntor.',
          feedback: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Duas mestres (`0` e `0`) travam a comunicação, pular megômetro arrisca curto e partir sem 12h de cárter provoca golpe de líquido no óleo!',
            },
          ],
        },
        {
          id: 'c',
          texto: 'Manter a válvula de gás fechada durante as primeiras 50 horas de amaciamento e usar chave de fenda sem isolamento na placa energizada.',
          feedback: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto: 'Válvula fechada explode a pressão na hora, e chave sem isolamento na Main Board energizada coloca a vida do técnico em risco!',
            },
          ],
        },
      ],
    },
    {
      id: 'ref-1',
      tipo: 'referencia',
      texto: 'Revise os 14 slides do Centro de Controle, tabela de chaves DIP/rotativas e leitura de DSP1/DSP2 na aba **Conteúdo Técnico**.',
      alvo: { aba: 'conteudo' },
    },
    {
      id: 'saideira',
      tipo: 'saideira',
      pontos: [
        '**Main Board & Frota:** `ENC1` (Mestre 0 / Escravas 1–2), `ENC2` (capacidade), `S12 + ENC3` (contagem até **64** internas) e navegação **SW3–SW6** com chave isolada.',
        '**Pré-Voo Inegociável:** **Megger 500V DC > 2 MΩ**, válvulas **100%** abertas e **Regra das 12 Horas** de energia prévia aquecendo o cárter contra golpe de líquido!',
        '**Telemetria & Cruzeiro:** `DSP1/DSP2` mostram endereço/IDUs em standby e rotação em voo; cliques iniciais e **50 horas** de amaciamento com zero erro selam o sucesso!',
      ],
      proxima: 'Chegamos à Aula 08 — o grande fechamento do TVR Pro: As 5 Leis da Instalação Impecável e o cálculo prático final na balança de carga adicional!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'megômetro (500V DC) deve atestar resistência superior a 2 MΩ. ◦ As válvulas de gás e líquido devem estar 100% abertas.',
        },
      ],
    },
  ],
};
