// src/data/conversas/sistemavrf/7.js
// Roteiro "Papo de Balcão" (Padrão C.A.F.É. v2) — Dominando o Sistema VRF (TVR Ultra) · Aula 07
// Todos os dados numéricos possuem âncora literal verificada por `npm run validar:conversas`.

export default {
  schema: 1,
  cursoId: 'sistemavrf',
  aulaId: '7',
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
      texto: 'Quarta-feira, 8h00. Casa de máquinas na cobertura. A tampa metálica da condensadora está aberta mostrando aquele diagrama elétrico gigante cheio de fios e o display piscando Erro E2 — Juninho recua um passo já com suor frio na testa.',
    },
    {
      id: 'fala-1',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'assustado',
      texto: 'Simon, toda vez que olho esse emaranhado de fios e o código **Erro E2** piscando no visor, bate vontade de fechar a tampa e chamar o fabricante! Por onde um ser humano normal começa?',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Você já se sentiu perdido olhando para um emaranhado de fios e códigos de erro piscando? Assumimos o papel de detetives para desvendar os mistérios do diagnóstico do TVR Ultra.',
      },
    },
    {
      id: 'fala-2',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'bem-humorado',
      texto: 'Pela calma e pelo método! Esquece o pânico de tentar ler cem fios juntos — o segredo é dividir qualquer diagrama elétrico do **TVR Ultra** em apenas **quatro famílias lógicas**!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Ensinamos um método à prova de falhas para ler diagramas elétricos sem pânico, agrupando os componentes em "famílias" lógicas',
      },
    },
    {
      id: 'fala-3',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'animado',
      texto: 'Olha a clareza: **Família da Visão** (sensores), **dos Músculos** (válvulas atuadoras), **do Sopro** (ventiladores) e **da Fala** (portas de comunicação)! Cada família tem sua trilha própria no esquema!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'a Família da Visão (sensores), dos Músculos (válvulas atuadoras), do Sopro (ventiladores) e da Fala (portas de comunicação).',
      },
    },
    {
      id: 'fala-4',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'didatico',
      texto: 'E olha a legenda que separa potência de sinal num piscar de olhos: **linhas contínuas e grossas** são circuito de potência (alta tensão de compressores/motores); **linhas finas ou tracejadas** são controle, sensores e comunicação!',
    },
    {
      id: 'fala-5',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'serio',
      texto: 'E dentro da **Família da Fala**, não confunda os dois barramentos: **H1, H2, E** faz a conversa entre condensadoras externas (onde falhas geram **E0**, **H2** ou **H3**); já **P, Q, E** conecta a mestre às evaporadoras — é ali que mora o **Erro E2**!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Acompanhe um estudo de caso real focado na resolução do Erro E2, rastreando o problema pelos cabos de comunicação P, Q e E.',
      },
    },
    {
      id: 'aposta-1',
      tipo: 'escolha',
      pergunta: 'Um hospital entra em **Erro E2** logo após uma equipe de iluminação mexer no forro do corredor. O orçamento concorrente já quer trocar a PCB principal da condensadora. Como um verdadeiro Mestre do Diagnóstico age?',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'resolução do Erro E2, rastreando o problema pelos cabos de comunicação P, Q e E. Pare de apenas "trocar peças" no escuro',
      },
      opcoes: [
        {
          id: 'a',
          texto: 'Ir direto na Família da Fala: verificar se todas as evaporadoras estão energizadas, checar o encadeamento em série e rastrear continuidade, polaridade e integridade dos cabos P, Q e E no trecho do forro.',
          ideal: true,
          reacao: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Lupa de ouro! Emenda invertida (P no Q), fio partido no forro ou uma evaporadora desligada no disjuntor derrubam a linha **P, Q e E** — achar isso economiza uma placa inteira!',
            },
          ],
        },
        {
          id: 'b',
          texto: 'Trocar imediatamente a PCB principal e todas as válvulas atuadoras da Família dos Músculos antes de medir o cabeamento.',
          reacao: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Clássico "trocador de peças no escuro"! Se o cabo **P, Q, E** estiver aberto no corredor, a placa nova vai exibir o mesmíssimo **Erro E2** na hora em que você ligar!',
            },
          ],
        },
        {
          id: 'c',
          texto: 'Substituir os sensores T3 e T4 da Família da Visão porque todo código iniciado com a letra E significa falha de termistor.',
          reacao: [
            {
              quem: 'simon',
              emocao: 'didatico',
              texto: 'Cuidado com generalização! `E4` (T3/T4) e `E7` (descarga) são sensores; `E1` é sequência de fase; `E8` é endereço de ODU; `E9` é EEPROM; e **`E2`** é comunicação interna (**P, Q, E**)!',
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
      texto: 'Olha que mão na roda o *Cheat Sheet* da Aula 07 pra não chutar código: **E4** (T3/T4), **E7** (descarga T7C1/2), **F3/F5** (trocador de placas) e **H8** (sensor de alta pressão) moram na coluna de **Sensores (Visão)**!',
    },
    {
      id: 'fala-7',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'serio',
      texto: 'Já nos **Erros Críticos e de Sistema**: **E1** acusa inversão ou perda de fase na alimentação (corrija fisicamente as fases e reinicie!), **E8** acusa endereço inválido de ODU, **E9** acusa EEPROM e **Hd** avisa que uma unidade escrava travou!',
    },
    {
      id: 'fala-8',
      tipo: 'fala',
      quem: 'marta',
      emocao: 'bem-humorado',
      texto: 'Pro cliente, ver o técnico abrir o diagrama elétrico, ir direto no fio certo e achar o defeito em vinte minutos em vez de pedir três peças "pra testar" vale mais que qualquer propaganda!',
    },
    {
      id: 'fala-9',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'animado',
      texto: 'E pra conferir a linha **P, Q, E** desligada com o multímetro, eu olho se a resistência terminal bate com o padrão da tabela e vou dividindo a cadeia no meio pra isolar onde o sinal sumiu!',
    },
    {
      id: 'fala-10',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'aprovando',
      texto: 'Técnica de busca binária no forro — divide o barramento no meio e mata o defeito em minutos! Agora bora treinar no *Cheat Sheet* oficial da Aula 07!',
    },
    {
      id: 'inspecao-1',
      tipo: 'inspecao',
      titulo: 'Inspeção de Detetive — Cheat Sheet de Códigos e Legenda de Diagramas',
      enunciado: 'Analise o guia rápido (Cheat Sheet) da Aula 07 e identifique a leitura **correta** das colunas de erros e da legenda de fiação:',
      imagem: '/images/academia/vrf/aula07/infografico.jpg',
      legendaImagem: 'Infográfico Aula 07 — Guia Rápido de Diagnóstico e Campo (Cheat Sheet)',
      pontos: [
        {
          id: 'p1',
          rotulo: 'Linhas contínuas grossas = potência, finas/tracejadas = controle/sinal; E2 = comunicação IDU/Mestre (P, Q, E), E1 = sequência de fase, E4/E7 = sensores de temperatura e H2/H3 = mudança no nº de escravas.',
          correta: true,
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Detetive formado com louvor! Você lê a legenda das linhas e decodifica as quatro colunas do *Cheat Sheet* de olhos fechados!',
            },
          ],
        },
        {
          id: 'p2',
          rotulo: 'Linhas tracejadas representam o circuito de potência trifásico dos compressores, e o código E1 indica falha na comunicação entre evaporadoras.',
          correta: false,
          feedback: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Confira a legenda no canto inferior direito: linhas **contínuas grossas** são potência e **finas/tracejadas** são controle/sinal; e **E1** é erro de sequência/perda de fase!',
            },
          ],
        },
        {
          id: 'p3',
          rotulo: 'Os códigos P3 (corrente do compressor) e P9/H9 (módulo de ventilação) pertencem à família de comunicação nos terminais H1/H2/E.',
          correta: false,
          feedback: [
            {
              quem: 'simon',
              emocao: 'didatico',
              texto: '**P3** (`1P3/2P3`) e **P9/H9** ficam na coluna de **Proteções Ativas** (hardware de compressor e ventilação), não na rede de comunicação!',
            },
          ],
        },
      ],
    },
    {
      id: 'causo-1',
      tipo: 'causo',
      titulo: 'A Emenda Invertida no Forro Que Ia Custar Uma Placa Principal Nova',
      falas: [
        {
          quem: 'simon',
          emocao: 'serio',
          texto: 'Numa clínica médica, o **TVR Ultra** parou em **Erro E2** meia hora depois de o pessoal da elétrica passar eletrocalha de luminária no corredor — e já queriam condenar a placa da condensadora!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'resolução do Erro E2, rastreando o problema pelos cabos de comunicação P, Q e E.',
          },
        },
        {
          quem: 'bia',
          emocao: 'animado',
          texto: 'Dividimos a cadeia **P, Q, E** no meio do corredor pra isolar o trecho: a primeira metade comunicava perfeitamente, a segunda morria!',
        },
        {
          quem: 'simon',
          emocao: 'risada',
          texto: 'Abrimos a placa de gesso bem no ponto da obra: tinham rompido o cabo de sinal com a escada e emendado **P** no **Q** com fita crepe no escuro! Desfizemos a inversão, zero gasto com peça e o hospital voltou a gelar!',
        },
      ],
    },
    {
      id: 'mito-1',
      tipo: 'mitoVerdade',
      afirmacao: 'Quando aparece um código de erro no TVR Ultra, o caminho mais eficiente é sair substituindo placas eletrônicas por tentativa e erro até o código apagar.',
      verdade: false,
      explicacao: [
        {
          quem: 'bia',
          emocao: 'alerta',
          texto: 'Mito caro! Trocar peças no escuro destrói reputação e não conserta cabo invertido nem sensor aberto — siga as 4 famílias lógicas e o fluxo de informação no diagrama!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'Pare de apenas "trocar peças" no escuro e aprenda a entender o fluxo de informação da máquina como um verdadeiro Mestre do Diagnóstico!',
          },
        },
      ],
    },
    {
      id: 'mito-2',
      tipo: 'mitoVerdade',
      afirmacao: 'Agrupar o esquema elétrico em Família da Visão (sensores), dos Músculos (válvulas atuadoras), do Sopro (ventiladores) e da Fala (comunicação) permite localizar rapidamente qual subsistema testar.',
      verdade: true,
      fonte: {
        campo: 'conteudo_html',
        trecho: 'agrupando os componentes em "famílias" lógicas: a Família da Visão (sensores), dos Músculos (válvulas atuadoras), do Sopro (ventiladores) e da Fala (portas de comunicação).',
      },
      explicacao: [
        {
          quem: 'simon',
          emocao: 'aprovando',
          texto: 'Verdade! Em vez de encarar cem fios de uma vez, você vai direto na família ligada ao sintoma e economiza horas na cobertura!',
        },
      ],
    },
    {
      id: 'filosofia-1',
      tipo: 'filosofia',
      titulo: 'Sherlock Holmes e a Arte de Investigar Antes de Desparafusar',
      falas: [
        {
          quem: 'bia',
          emocao: 'filosofico',
          texto: 'Arthur Conan Doyle imortalizou em Sherlock Holmes uma lição de engenharia: é um erro capital criar teorias (ou comprar peças!) antes de coletar os fatos.',
        },
        {
          quem: 'simon',
          emocao: 'filosofico',
          texto: 'O diagrama colado atrás da tampa metálica não é enfeite de fábrica: é o mapa do crime deixado pelo engenheiro que projetou a máquina. Quem lê o mapa vira Mestre do Diagnóstico.',
        },
      ],
      principio: 'Sherlock Holmes no painel: divida o diagrama nas 4 famílias, leia o fluxo do sinal antes de tocar na chave e nunca troque peça no escuro.',
    },
    {
      id: 'desafio-1',
      tipo: 'quiz',
      enunciado: 'Você está diante de duas falhas diferentes em obra: (1) uma válvula atuadora não abre o fluxo e (2) a condensadora mestre perdeu comunicação com as evaporadoras exibindo **Erro E2**. Quais famílias lógicas e pontos do diagrama você investiga?',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'agrupando os componentes em "famílias" lógicas: a Família da Visão (sensores), dos Músculos (válvulas atuadoras), do Sopro (ventiladores) e da Fala (portas de comunicação). Acompanhe um estudo de caso real focado na resolução do Erro E2, rastreando o problema pelos cabos de comunicação P, Q e E.',
      },
      opcoes: [
        {
          id: 'a',
          texto: 'Família dos Músculos (válvulas atuadoras) para a válvula travada, e Família da Fala rastreando a cadeia de comunicação pelos cabos P, Q e E (linhas tracejadas de sinal) para o Erro E2.',
          correta: true,
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Elementar, meu caro técnico! Separou Músculos de Fala e foi cirúrgico nos cabos **P, Q e E** sem desperdiçar um minuto!',
            },
          ],
        },
        {
          id: 'b',
          texto: 'Família do Sopro (ventiladores) para a válvula travada, e linhas contínuas grossas de potência para o Erro E2.',
          feedback: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Trocou tudo! Válvulas são **Músculos**, comunicação **E2** é **Família da Fala** (cabos **P, Q, E** nas linhas finas/tracejadas)!',
            },
          ],
        },
        {
          id: 'c',
          texto: 'Família da Visão (sensores) para ambos os defeitos, substituindo a PCB principal antes de conferir o cabeamento.',
          feedback: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto: 'Sensores são a Visão — e nunca se troca PCB no escuro antes de rastrear **P, Q e E** no **Erro E2**!',
            },
          ],
        },
      ],
    },
    {
      id: 'ref-1',
      tipo: 'referencia',
      texto: 'Revise os 14 slides do Guia do Detetive e o estudo de caso completo do Erro E2 na aba **Conteúdo Técnico**.',
      alvo: { aba: 'conteudo' },
    },
    {
      id: 'saideira',
      tipo: 'saideira',
      pontos: [
        '**4 Famílias do Diagrama:** **Visão** (sensores `E4/E7/F3/F5/H8`), **Músculos** (válvulas), **Sopro** (ventiladores `P9/H9`) e **Fala** (comunicação `P, Q, E` e `H1, H2, E`).',
        '**Legenda de Linhas & Erros:** contínuas grossas = potência (`E1` fase); finas/tracejadas = sinal/controle (`E8` endereço, `E9` EEPROM, `Hd` escrava).',
        '**Rastreamento do Erro E2:** abandone a troca de peças no escuro — teste e divida a cadeia **P, Q e E** até isolar o ponto exato da falha!',
      ],
      proxima: 'Chegamos ao grande encerramento na Aula 08: troubleshooting passo a passo de P1, H5 e PL + teste isolado de termistores no multímetro e tabela oficial!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'a Família da Visão (sensores), dos Músculos (válvulas atuadoras), do Sopro (ventiladores) e da Fala (portas de comunicação). Acompanhe um estudo de caso real focado na resolução do Erro E2, rastreando o problema pelos cabos de comunicação P, Q e E.',
      },
    },
  ],
};
