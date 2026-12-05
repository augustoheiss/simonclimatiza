// src/data/conversas/instalacao-hvac/04-02.js
// Roteiro "Papo de Balcão" (Padrão C.A.F.É. v2) — Curso de Instalação HVAC · Aula 04-02
// Todos os dados numéricos possuem âncora literal verificada por `npm run validar:conversas`.

export default {
  schema: 1,
  cursoId: 'instalacao-hvac',
  aulaId: '04-02',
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
      texto: 'Quarta-feira, 7h30. Bancada elétrica. No centro da mesa há uma contatora com o borne derretido parecendo marshmallow queimado, ao lado de um alicate de catraca, terminais ilhós e uma chave de fenda torquímetro.',
    },
    {
      id: 'fala-1',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'espantado',
      texto: 'Simon, cheira isso aqui! O borne da contatora que a gente tirou ontem derreteu todo, mas o cabo tava dimensionado certo! Como é que pegou fogo só na pontinha?',
    },
    {
      id: 'fala-2',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'serio',
      texto: 'Fio flexível nu esmagado direto no parafuso, Ju! O aperto corta os fios externos (*bird-caging*) e derruba a área real de contato pra **60% a 80%** — às vezes até **60%** cravados!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'Em uma junta perfeita, 100% da seção transversal do cabo faz contato mecânico plano com o barramento do borne. No esmagamento livre de fios nus, essa área de contato efetiva cai para **60% a 80%**, deixando vias de cobre soltas fora do ponto de aperto.',
        },
        {
          campo: 'infobox_campo',
          trecho: 'O esmagamento mecânico corta os fios externos (bird-caging), espalha os filamentos laterais e reduz a área real de contato para níveis perigosos de 60%.',
        },
      ],
    },
    {
      id: 'fala-3',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'didatico',
      texto: 'Menos área de contato sobe a resistência `R` e acorda a **Lei de Joule** (`P = I² × R`): o calor cresce com o quadrado da corrente! Depois vem a **Fluência a Frio** (*Cold Flow*), o cobre cede e o parafuso afrouxa sozinho.',
    },
    {
      id: 'fala-4',
      tipo: 'fala',
      quem: 'marta',
      emocao: 'alerta',
      texto: 'Aí o quadro vira churrasqueira elétrica dentro da casa de máquinas! E olha que um pacotinho de terminal ilhós custa menos que dois cafés aqui no balcão!',
    },
    {
      id: 'aposta-1',
      tipo: 'escolha',
      pergunta: 'No meio da obra, acabaram os terminais ilhós da maleta. Um colega veterano sugere: "deixa comigo, eu estanho a pontinha do cabo flexível com ferro de solda pra ficar duro igual fio rígido". Você topa?',
      opcoes: [
        {
          id: 'a',
          texto: 'Sim — o estanho une todos os filamentos e impede o efeito gaiola quando o parafuso apertar.',
          reacao: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto: 'Armadilha clássica! Estanho é muito mais mole que cobre: sob a pressão do parafuso ele escoa a frio (*cold flow*) ainda mais rápido, afrouxa o borne e derrete sob carga!',
            },
          ],
        },
        {
          id: 'b',
          texto: 'Nem pensar — estanhar pontas para bornes de parafuso é proibido; o correto é buscar terminais ilhós/olhais e crimpar com alicate de catraca.',
          ideal: true,
          reacao: [
            {
              quem: 'bia',
              emocao: 'animado',
              texto: 'Cirúrgico! Só terminal tubular (ilhós) ou olhal crimpado na catraca mantém **100%** da seção em contato plano sem fluência de estanho!',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'Em uma junta perfeita, 100% da seção transversal do cabo faz contato mecânico plano com o barramento do borne.',
              },
            },
          ],
        },
        {
          id: 'c',
          texto: 'Só se eu dobrar o cabo desencapado ao meio antes de apertar pra engrossar o cobre no borne.',
          reacao: [
            {
              quem: 'bia',
              emocao: 'serio',
              texto: 'Dobrar fio nu sem luva só aumenta o bolo de filamentos soltos pro parafuso guilhotinar na hora do aperto!',
            },
          ],
        },
      ],
    },
    {
      id: 'fala-5',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'didatico',
      texto: 'E nada de "dar uma mordidinha" com alicate universal! O alicate de crimpagem **com catraca** só solta quando atinge a pressão de **solda a frio** (*cold weld*), expulsando o oxigênio entre os fios.',
    },
    {
      id: 'fala-6',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'serio',
      texto: 'Olha a norma UL 486F de arrancamento (*Pull-Out Test*): um cabo **AWG 12** (**4,00 mm²**) crimpado direito precisa aguentar **60 N** (**13,5** lbf) de tração sem escorregar — e um **AWG 10** (**6,00 mm²**) pede **90 N**!',
      fonte: [
        {
          campo: 'tabelas_html',
          trecho: 'AWG 12 4,00 mm² 60 N 13,5 lbf',
        },
        {
          campo: 'tabelas_html',
          trecho: 'AWG 10 6,00 mm² 90 N 20,2 lbf',
        },
      ],
    },
    {
      id: 'fala-7',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'didatico',
      texto: 'Fechou a crimpagem, entra a **chave de fenda torquímetro** e marcação com caneta de lacre! Depois a câmera termográfica audita o quadro: **1°C a 3°C** já é alerta leve; **16°C a 30°C** é anomalia severa; acima de **30°C** é emergência!',
      fonte: [
        {
          campo: 'tabelas_html',
          trecho: '1°C a 3°C Anomalia Leve (Estágio Inicial)',
        },
        {
          campo: 'tabelas_html',
          trecho: '16°C a 30°C Anomalia Severa',
        },
        {
          campo: 'tabelas_html',
          trecho: 'Acima de 30°C Crítico / Emergência',
        },
      ],
    },
    {
      id: 'fala-8',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'curioso',
      texto: 'Espera aí: essa Lei de Joule (`P = I² × R`) faz tanta diferença assim quando o borne afrouxa e a máquina puxa mais corrente num dia quente?',
    },
    {
      id: 'fala-9',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'animado',
      texto: 'Faz uma diferença assustadora porque a corrente entra ao quadrado! Testa no guardanapo agora pra nunca mais subestimar um parafuso frouxo.',
    },
    {
      id: 'calc-1',
      tipo: 'calculadora',
      titulo: 'Conta de Guardanapo — O Efeito Explosivo da Lei de Joule no Borne Solto',
      formula: 'Fator_Calor = (Multiplicador_I)² × Multiplicador_R',
      enunciado: 'Um borne mal apertado teve a resistência `R` dobrada (`2×`) pelo *bird-caging*. No pico do verão, a corrente `I` no circuito também dobrou (`2×`). Pela **Lei de Joule** (`P = I² × R`), quantas vezes aumenta a potência dissipada em calor naquele borne?',
      leituras: [
        { rotulo: 'Aumento na Resistência (R)', valor: '2× (borne oxidado/solto)' },
        { rotulo: 'Aumento na Corrente (I)', valor: '2× (pico de carga)' },
        { rotulo: 'Contato Crimpado Perfeito', valor: '100% da seção' },
      ],
      unidade: 'vezes',
      respostaCorreta: 8,
      tolerancia: 0,
      opcoesRapidas: [2, 4, 6, 8],
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Em uma junta perfeita, 100% da seção transversal do cabo faz contato mecânico plano com o barramento do borne.',
      },
      explicacaoSucesso: [
        {
          quem: 'bia',
          emocao: 'animado',
          texto: 'Assustador, né?! `2² = 4` (da corrente ao quadrado) multiplicado por `2` (da resistência dobrada) = **8** vezes mais calor no mesmo parafuso! É assim que nasce a fuga térmica (*Thermal Runaway*)!',
        },
      ],
      explicacaoErro: [
        {
          quem: 'simon',
          emocao: 'didatico',
          texto: 'Lembra do quadrado na corrente: `2² = 4`. Agora multiplica pelo dobro da resistência (`4 × 2`) = **8** vezes mais calor fritando a contatora!',
        },
      ],
    },
    {
      id: 'causo-1',
      tipo: 'causo',
      titulo: 'A "Mordidinha" no Alicate Universal que Acendeu Vermelho na Termografia',
      falas: [
        {
          quem: 'simon',
          emocao: 'serio',
          texto: 'Num chiller de shopping, o eletricista até comprou os terminais ilhós — mas esqueceu o alicate de catraca no carro e deu só uma beliscada com o alicate universal pra "quebrar o galho".',
        },
        {
          quem: 'bia',
          emocao: 'alerta',
          texto: 'Na auditoria termográfica da entrega, o borne da fase R já brilhava entre **16°C a 30°C** acima das outras fases — **Anomalia Severa** antes mesmo do verão chegar!',
          fonte: {
            campo: 'tabelas_html',
            trecho: '16°C a 30°C Anomalia Severa',
          },
        },
        {
          quem: 'simon',
          emocao: 'animado',
          texto: 'Faltava um triz pra cruzar **30°C** (**Crítico / Emergência**)! Refizemos todas as pontas no alicate de catraca hexagonal e a câmera voltou a mostrar as três fases frias por igual.',
          fonte: {
            campo: 'tabelas_html',
            trecho: 'Acima de 30°C Crítico / Emergência',
          },
        },
      ],
    },
    {
      id: 'mito-1',
      tipo: 'mitoVerdade',
      afirmacao: 'Para conectar um alimentador de alumínio a um borne de cobre ou latão no quadro do VRF, basta desencapar bem limpo e apertar forte a seco.',
      verdade: false,
      explicacao: [
        {
          quem: 'bia',
          emocao: 'alerta',
          texto: 'Mito perigoso! Cobre e alumínio em contato direto sofrem **corrosão galvânica** e dilatam em taxas diferentes. Exige-se conector bimetálico homologado (AL/CU) e pasta antioxidante!',
        },
      ],
    },
    {
      id: 'mito-2',
      tipo: 'mitoVerdade',
      afirmacao: 'Pela tabela de termografia infravermelha da aula, um aquecimento diferencial (Delta-T) de 1°C a 3°C já marca Anomalia Leve (Estágio Inicial), e de 4°C a 15°C marca Anomalia Moderada.',
      verdade: true,
      fonte: [
        {
          campo: 'tabelas_html',
          trecho: '1°C a 3°C Anomalia Leve (Estágio Inicial)',
        },
        {
          campo: 'tabelas_html',
          trecho: '4°C a 15°C Anomalia Moderada',
        },
      ],
      explicacao: [
        {
          quem: 'simon',
          emocao: 'aprovando',
          texto: 'Verdade! A câmera vê o incêndio semanas antes da fumaça: **1°C a 3°C** entra em observação e **4°C a 15°C** já agenda parada corretiva.',
          fonte: [
            {
              campo: 'tabelas_html',
              trecho: '1°C a 3°C Anomalia Leve (Estágio Inicial)',
            },
            {
              campo: 'tabelas_html',
              trecho: '4°C a 15°C Anomalia Moderada',
            },
          ],
        },
      ],
    },
    {
      id: 'filosofia-1',
      tipo: 'filosofia',
      titulo: 'James Prescott Joule e os Últimos Cinco Milímetros do Cabo',
      falas: [
        {
          quem: 'bia',
          emocao: 'filosofico',
          texto: 'James Prescott Joule era filho de cervejeiro e descobriu, medindo precisão de laboratório, que toda resistência elétrica cobra pedágio em forma de calor — e ao quadrado da corrente.',
        },
        {
          quem: 'simon',
          emocao: 'filosofico',
          texto: 'Por isso incêndio elétrico quase nunca começa no meio de cinquenta metros de cabo novo: ele nasce nos últimos cinco milímetros mal crimpados dentro do borne.',
        },
        {
          quem: 'marta',
          emocao: 'filosofico',
          texto: 'O clique da catraca e o risquinho de tinta no parafuso são a assinatura silenciosa de quem respeita a energia que tá mexendo.',
        },
      ],
      principio: 'James Joule no painel: a segurança de quilômetros de fiação depende do capricho nos últimos cinco milímetros.',
    },
    {
      id: 'desafio-1',
      tipo: 'quiz',
      enunciado: 'Por que a crimpagem com matriz calibrada e catraca até o destravamento automático é chamada de "solda a frio" (*cold weld*) na engenharia elétrica?',
      opcoes: [
        {
          id: 'a',
          texto: 'Porque a pressão mecânica controlada deforma os filamentos de cobre e a luva num bloco hermético sem vazios de ar (gas-tight), bloqueando a oxidação interna.',
          correta: true,
          feedback: [
            {
              quem: 'bia',
              emocao: 'animado',
              texto: 'Exato! Crimpagem *gas-tight* funde mecanicamente o cobre sem oxigênio no meio, preservando **100%** da área condutiva e aguentando tração UL 486F!',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'Em uma junta perfeita, 100% da seção transversal do cabo faz contato mecânico plano com o barramento do borne.',
              },
            },
          ],
        },
        {
          id: 'b',
          texto: 'Porque o terminal ilhós vem revestido por dentro de uma cola condutiva que seca sem precisar de calor.',
          feedback: [
            {
              quem: 'simon',
              emocao: 'didatico',
              texto: 'Não existe cola ali dentro! É pura deformação mecânica sob alta pressão calibrada que expulsa o ar entre os filamentos.',
            },
          ],
        },
        {
          id: 'c',
          texto: 'Porque substitui a necessidade de usar chave torquímetro no parafuso do borne depois.',
          feedback: [
            {
              quem: 'bia',
              emocao: 'serio',
              texto: 'Um complementa o outro: a catraca sela o cabo no terminal, e o torquímetro garante a pressão certa do terminal contra o barramento do borne!',
            },
          ],
        },
      ],
    },
    {
      id: 'inspecao-1',
      tipo: 'inspecao',
      titulo: 'Inspeção de Terminações Elétricas e Termografia',
      enunciado: 'Observe o slide da Masterclass de Terminação de Fios e aponte a conexão que garante 100% de contato sem risco de ponto quente:',
      imagem: '/images/academia/hvac-instalacao/modulo04/modulo04-02/Modulo-04-02-HVAC Wire Termination Masterclass-01.jpg',
      legendaImagem: 'Módulo 04-02 — Engenharia de Terminação, Crimpagem e Termografia',
      pontos: [
        {
          id: 'p1',
          rotulo: 'Cabo flexível crimpado com terminal ilhós em alicate de catraca (100% de contato), torqueado e validado na termografia.',
          correta: true,
          fonte: {
            campo: 'conteudo_html',
            trecho: 'Em uma junta perfeita, 100% da seção transversal do cabo faz contato mecânico plano com o barramento do borne.',
          },
          feedback: [
            {
              quem: 'bia',
              emocao: 'animado',
              texto: 'Perfeito! **100%** da seção trabalhando fria, sem *bird-caging* e resistente ao teste de tração (**60 N** no **4,00 mm²**)!',
              fonte: [
                {
                  campo: 'conteudo_html',
                  trecho: 'Em uma junta perfeita, 100% da seção transversal do cabo faz contato mecânico plano com o barramento do borne.',
                },
                {
                  campo: 'tabelas_html',
                  trecho: 'AWG 12 4,00 mm² 60 N 13,5 lbf',
                },
              ],
            },
          ],
        },
        {
          id: 'p2',
          rotulo: 'Fio flexível nu esmagado no parafuso (bird-caging caindo para 60% de contato) já batendo mais de 30°C de Delta-T.',
          correta: false,
          fonte: [
            {
              campo: 'infobox_campo',
              trecho: 'O esmagamento mecânico corta os fios externos (bird-caging), espalha os filamentos laterais e reduz a área real de contato para níveis perigosos de 60%.',
            },
            {
              campo: 'tabelas_html',
              trecho: 'Acima de 30°C Crítico / Emergência',
            },
          ],
          feedback: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto: 'Fio espanado em **60%** de contato acima de **30°C** de Delta-T é incêndio agendado no quadro!',
              fonte: [
                {
                  campo: 'infobox_campo',
                  trecho: 'reduz a área real de contato para níveis perigosos de 60%.',
                },
                {
                  campo: 'tabelas_html',
                  trecho: 'Acima de 30°C Crítico / Emergência',
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'ref-1',
      tipo: 'referencia',
      texto: 'Consulte a tabela UL 486F de **Força de Tração** (**60 N** em **4,00 mm²**) e os degraus de **Termografia** na aba **Bancada** (Tabelas).',
      alvo: { aba: 'tabelas' },
      fonte: {
        campo: 'tabelas_html',
        trecho: 'AWG 12 4,00 mm² 60 N 13,5 lbf',
      },
    },
    {
      id: 'saideira',
      tipo: 'saideira',
      pontos: [
        '**Proibido fio nu ou estanhado:** esmagar cabo nu gera *bird-caging* (**60% a 80%** de contato); estanho sofre fluência a frio.',
        '**Solda a frio na catraca:** terminais ilhós/olhais com alicate de catraca (**100%** de contato, **60 N** em **4,00 mm²**) + chave torquímetro.',
        '**Termografia preventiva:** **1°C a 3°C** (leve), **4°C a 15°C** (moderada), **16°C a 30°C** (severa) e acima de **30°C** (emergência).',
      ],
      proxima: 'Na Aula 04-03 vamos fechar o Módulo 4 dominando o sistema nervoso RS-485, topologia Daisy-Chain e blindagem anti-EMI em VRF!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'Em uma junta perfeita, 100% da seção transversal do cabo faz contato mecânico plano com o barramento do borne. No esmagamento livre de fios nus, essa área de contato efetiva cai para **60% a 80%**, deixando vias de cobre soltas fora do ponto de aperto.',
        },
        {
          campo: 'tabelas_html',
          trecho: 'AWG 12 4,00 mm² 60 N 13,5 lbf',
        },
        {
          campo: 'tabelas_html',
          trecho: '1°C a 3°C Anomalia Leve (Estágio Inicial)',
        },
        {
          campo: 'tabelas_html',
          trecho: '4°C a 15°C Anomalia Moderada',
        },
        {
          campo: 'tabelas_html',
          trecho: '16°C a 30°C Anomalia Severa',
        },
        {
          campo: 'tabelas_html',
          trecho: 'Acima de 30°C Crítico / Emergência',
        },
      ],
    },
  ],
};
