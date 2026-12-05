// src/data/conversas/instalacao-hvac/03-01.js
// Roteiro "Papo de Balcão" (Padrão C.A.F.É. v2) — Curso de Instalação HVAC · Aula 03-01
// Todos os dados numéricos possuem âncora literal verificada por `npm run validar:conversas`.

export default {
  schema: 1,
  cursoId: 'instalacao-hvac',
  aulaId: '03-01',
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
      texto: 'Quinta-feira, 7h30. Bancada da oficina. Simon alinha um cortador de roldana, um escareador, um flangeador orbital de embreagem e um torquímetro de garra enquanto Juninho aparece com um arco de serra na mão.',
    },
    {
      id: 'fala-1',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'animado',
      texto: 'Simon, esse tubo de 3/4" tá duro! Se eu passar a serrinha manual ou apertar o cortador meia volta de uma vez pra despachar rápido, a gente ganha tempo, né?',
    },
    {
      id: 'fala-2',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'alerta',
      texto: 'Larga essa serra antes que eu dê um nó nela, Ju! Serra solta milhares de fragmentos de cobre que viram jateamento de areia (*sandblasting*) destruindo EEVs e riscando espiras do scroll!',
      fonte: {
        campo: 'infobox_campo',
        trecho: 'A circulação desses fragmentos metálicos funciona como um processo de jateamento de areia interna (sandblasting), destruindo vedações de expansão eletrônica (EEVs) e riscando as espiras dos compressores scroll.',
      },
    },
    {
      id: 'fala-3',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'serio',
      texto: 'E apertar o cortador de roldana com força bruta causa **Encruamento** (*Work Hardening*): o cobre endurece, perde ductilidade e racha em trincas radiais na hora de flangear!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Quando o técnico tenta flangear essa extremidade endurecida, a falta de ductilidade causa rasgos e trincas radiais (splitting), gerando vazamentos invisíveis a curto prazo.',
      },
    },
    {
      id: 'fala-4',
      tipo: 'fala',
      quem: 'marta',
      emocao: 'bem-humorado',
      texto: 'Igual cortar pão quente com faca cega: quem aperta na pressa esmaga a estrutura toda. Dá um quarto de volta mansinho e deixa a ferramenta trabalhar!',
    },
    {
      id: 'aposta-1',
      tipo: 'escolha',
      pergunta: 'Você vai lubrificar e apertar um flange de alta pressão com Nylog ou óleo POE usando torquímetro de garra. Onde o lubrificante entra e onde ele é PROIBIDO?',
      opcoes: [
        {
          id: 'a',
          texto: 'Passar uma camada fina na rosca de latão da porca para o torquímetro deslizar sem travar.',
          reacao: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto: 'Cilada mortal! Óleo na rosca derruba o atrito de projeto e engana o torquímetro: a porca gira demais e esmaga plasticamente o cobre!',
              fonte: {
                campo: 'infobox_campo',
                trecho: 'A lubrificação das roscas reduz severamente o atrito de projeto. Ao aplicar o torquímetro, a porca girará excessivamente para alcançar o valor medido, esmagando plasticamente o flange de cobre.',
              },
            },
          ],
        },
        {
          id: 'b',
          texto: 'Aplicar apenas uma gota na face cônica interna e no ombro traseiro do flange, mantendo as roscas 100% secas.',
          ideal: true,
          reacao: [
            {
              quem: 'bia',
              emocao: 'animado',
              texto: 'Cirúrgico! Rosca seca mantém o cobre no **Regime Elástico**, trabalhando como mola viva nos ciclos térmicos entre **4°C** e **60°C**!',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'Durante as ciclagens térmicas (frio de 4°C e calor de 60°C), os metais dilatam e contraem de forma diferencial.',
              },
            },
          ],
        },
        {
          id: 'c',
          texto: 'Não usar lubrificante em lugar nenhum e dar um quarto de volta extra após o estalo do torquímetro "pra garantir".',
          reacao: [
            {
              quem: 'bia',
              emocao: 'serio',
              texto: 'Passar do estalo joga o cobre na deformação plástica: na primeira madrugada fria a **4°C**, o metal contrai sem voltar e abre microvazamento!',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'Durante as ciclagens térmicas (frio de 4°C e calor de 60°C), os metais dilatam e contraem de forma diferencial.',
              },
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
      texto: 'Olha por que escarear é sagrado: em **R-410A** ou **R-32** de **400 a 500 PSI**, qualquer rebarba interna vira placa de orifício, cria **Vórtices de Dean** e trava o retorno de óleo!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Em sistemas modernos de R-410A ou R-32 que operam sob pressões extremas de 400 a 500 PSI, o escareamento inadequado do tubo de cobre reduz a eficiência do sistema, impede o retorno de óleo',
      },
    },
    {
      id: 'fala-6',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'serio',
      texto: 'A ASHRAE exige velocidade mínima de vapor de **700 a 800 FPM** na horizontal e **1.000 a 1.500 FPM** em risers verticais. Um compressor de **5 TR** joga todo o óleo do cárter na linha em **50** minutos!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'A ASHRAE exige velocidades mínimas de vapor de 700 a 800 FPM em trechos horizontais e de 1.000 a 1.500 FPM em risers verticais.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Um compressor de 5 TR pode bombear todo o óleo do seu cárter para a linha em 50 minutos.',
        },
      ],
    },
    {
      id: 'fala-7',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'didatico',
      texto: 'E pra conformar o flange espelhado sem riscar, entra o **Flangeador Excêntrico Orbital com Embreagem** e torque exato (ex.: **18 N·m** a **25 N·m** em tubo de 1/4"). Tubo chumbado que não vira **90°** pro chão? Sopre nitrogênio pela outra ponta!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'O cone amassa e pole a boca do cobre gradualmente de forma contínua, deixando a parede interna lisa e espelhada.',
        },
        {
          campo: 'tabelas_html',
          trecho: '1/4" 13 ft·lbs (18 N·m) 18 ft·lbs (25 N·m)',
        },
        {
          campo: 'infobox_campo',
          trecho: 'O escareamento deve idealmente ocorrer com a extremidade do tubo de cobre apontada a 90° para o solo para que a gravidade retire todas as limalhas.',
        },
      ],
    },
    {
      id: 'fala-8',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'curioso',
      texto: 'E na hora de fazer curva de 90° num tubo de 7/8"? Vale mesmo carregar o curvador mecânico na obra em vez de soldar um cotovelo pronto de raio curto?',
    },
    {
      id: 'fala-9',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'animado',
      texto: 'Vale em dobro: você corta quase metade da perda de carga e ainda elimina duas juntas brasadas onde podia nascer vazamento. Faz a conta no guardanapo pra ver o tamanho da diferença!',
    },
    {
      id: 'calc-1',
      tipo: 'calculadora',
      titulo: 'Conta de Bancada — Curvador Mecânico vs. Cotovelo 90° (Tubo 7/8")',
      formula: 'Economia_Perda = Perda_Cotovelo_Curto − Perda_Curvador',
      enunciado: 'Na tabela de perda de carga da aula para tubo de **7/8"**, um cotovelo 90° de raio curto equivale a **2,60** pés de tubo reto, enquanto dobrar com curvador mecânico cai para **1,36** pés. Quantos pés de perda equivalente você economiza em **cada** curva?',
      leituras: [
        { rotulo: 'Cotovelo 90° Raio Curto (7/8")', valor: '2,60 ft (0,79 m)' },
        { rotulo: 'Curvador Mecânico (7/8")', valor: '1,36 ft (0,41 m)' },
        { rotulo: 'Bônus de Confiabilidade', valor: '2 soldas a menos por curva' },
      ],
      unidade: 'pés',
      respostaCorreta: 1.24,
      tolerancia: 0.05,
      opcoesRapidas: [0.9, 1.24, 1.7, 2.6],
      fonte: {
        campo: 'tabelas_html',
        trecho: '7/8" 2,60 ft (0,79 m) 1,70 ft (0,51 m) 1,36 ft (0,41 m)',
      },
      explicacaoSucesso: [
        {
          quem: 'bia',
          emocao: 'animado',
          texto: 'Cravado! `2,60 − 1,36 =` **1,24** pés economizados por curva — quase metade da restrição! Numa linha com seis curvas, você poupa mais de sete pés de perda de carga e ainda elimina doze pontos de solda!',
        },
      ],
      explicacaoErro: [
        {
          quem: 'simon',
          emocao: 'didatico',
          texto: 'Subtrai os dois valores da linha de **7/8"** na tabela: `2,60 − 1,36 =` **1,24** pés de perda equivalente economizados em cada curva!',
          fonte: {
            campo: 'tabelas_html',
            trecho: '7/8" 2,60 ft (0,79 m) 1,70 ft (0,51 m) 1,36 ft (0,41 m)',
          },
        },
      ],
    },
    {
      id: 'causo-1',
      tipo: 'causo',
      titulo: 'O Escareamento de Cabeça pra Cima que Custou Um Compressor Scroll',
      falas: [
        {
          quem: 'simon',
          emocao: 'serio',
          texto: 'Numa reforma de escritório, um montador com pressa cortou a prumada de sucção em cima da escada e escareou com a boca do cano virada pro teto, deixando as limalhas escorregarem lá pra dentro.',
        },
        {
          quem: 'bia',
          emocao: 'alerta',
          texto: 'Os cavacos afiados viajaram direto pro estator do compressor! Com a vibração das partidas, rasgaram o esmalte de poliimida das bobinas e fecharam curto pra carcaça.',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'Sob vibração contínua das partidas, esses cavacos afiados desgastam o esmalte isolante de poliimida dos enrolamentos de cobre, provocando um curto-circuito direto para a carcaça',
          },
        },
        {
          quem: 'simon',
          emocao: 'serio',
          texto: 'E o farelo que sobrou foi dissolvido por umidade ácida no óleo POE, causando **Copper Plating** nos mancais até travar o eixo! Tudo por não virar o tubo pra baixo.',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'Cobreado Químico (Copper Plating): A umidade reage com o óleo POE gerando ácidos que dissolvem os cavacos de cobre.',
          },
        },
      ],
    },
    {
      id: 'mito-1',
      tipo: 'mitoVerdade',
      afirmacao: 'Soldar um cotovelo de 90° de raio curto gera menos perda de carga do que dobrar o tubo com curvador mecânico.',
      verdade: false,
      explicacao: [
        {
          quem: 'bia',
          emocao: 'didatico',
          texto: 'Mito! Em tubo de 7/8", o cotovelo de raio curto equivale a 2,60 ft (0,79 m) de perda, contra apenas 1,36 ft (0,41 m) do curvador mecânico — quase metade!',
          fonte: {
            campo: 'tabelas_html',
            trecho: '7/8" 2,60 ft (0,79 m) 1,70 ft (0,51 m) 1,36 ft (0,41 m)',
          },
        },
      ],
    },
    {
      id: 'mito-2',
      tipo: 'mitoVerdade',
      afirmacao: 'Em risers verticais (subidas de sucção), a velocidade recomendada pela ASHRAE é de 1.200 a 1.500 FPM (mínimo de 1.000 FPM) para vencer a gravidade sobre o óleo.',
      verdade: true,
      fonte: {
        campo: 'tabelas_html',
        trecho: 'Risers Verticais (Subidas) 1.000 FPM (5,0 m/s) 1.200 a 1.500 FPM (6,0 a 7,5 m/s)',
      },
      explicacao: [
        {
          quem: 'simon',
          emocao: 'aprovando',
          texto: 'Verdade! Na subida vertical exige-se mínimo de **1.000 FPM** (projeto de **1.200 a 1.500 FPM**), sem cruzar o teto geral de **3.000 a 4.000 FPM** para evitar ruído e erosão.',
          fonte: {
            campo: 'tabelas_html',
            trecho: 'Risers Verticais (Subidas) 1.000 FPM (5,0 m/s) 1.200 a 1.500 FPM (6,0 a 7,5 m/s) Superar a força de gravidade reversa sobre as gotículas de óleo poe/pve acumuladas. Velocidades Máximas Gerais - Máximo 3.000 a 4.000 FPM',
          },
        },
      ],
    },
    {
      id: 'filosofia-1',
      tipo: 'filosofia',
      titulo: 'Robert Hooke e a Diferença Entre Mola Viva e Metal Morto',
      falas: [
        {
          quem: 'bia',
          emocao: 'filosofico',
          texto: 'Em 1676, Robert Hooke formulou a lei da elasticidade: todo metal tem um limite até onde ele estica, trabalha como mola viva e volta. Passou dali, morre deformado pra sempre.',
        },
        {
          quem: 'simon',
          emocao: 'filosofico',
          texto: 'É por isso que você reconhece um mestre no jeito que ele gira o cortador e o torquímetro. O apressado esmaga o cobre no braço e mata a mola de Hooke; o técnico de elite respeita o clique.',
        },
        {
          quem: 'marta',
          emocao: 'bem-humorado',
          texto: 'Serve até pra gente na vida: tensionar na medida certa mantém elástico; forçar no grito só deixa rachadura!',
        },
      ],
      principio: 'Robert Hooke no flange: trate o cobre como artéria cirúrgica — sem rebarbas, sem cavacos e sempre dentro do regime elástico.',
    },
    {
      id: 'desafio-1',
      tipo: 'quiz',
      enunciado: 'Ao aplicar torque na porca flangeada da evaporadora, qual prática impede que o esforço torça e estrangule o pescoço do tubo de cobre atrás do niple?',
      opcoes: [
        {
          id: 'a',
          texto: 'Double Wrenching: travar o niple de contra-apoio com uma chave fixa enquanto a outra mão aperta a porca com o torquímetro de garra.',
          correta: true,
          fonte: {
            campo: 'tabelas_html',
            trecho: 'Torquímetro de garra de precisão (Double Wrenching).',
          },
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Na mosca! Duas chaves sempre (*Double Wrenching*): uma segura a reação e o torquímetro coloca o cobre na janela elástica exata.',
              fonte: {
                campo: 'tabelas_html',
                trecho: 'Torquímetro de garra de precisão (Double Wrenching).',
              },
            },
          ],
        },
        {
          id: 'b',
          texto: 'Usar apenas o torquímetro de garra bem devagar, porque o suporte plástico da evaporadora já absorve a reação.',
          feedback: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'O suporte plástico não segura nada: sem contra-chave, o torque vai direto pro pescoço do tubo da evaporadora e torce a serpentina!',
            },
          ],
        },
        {
          id: 'c',
          texto: 'Lubrificar a rosca de latão com Nylog para diminuir o esforço no pulso e dispensar a segunda chave.',
          feedback: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto: 'Erro duplo: sem contra-chave torce o tubo, e com rosca lubrificada você engana o torquímetro e esmaga o flange!',
            },
          ],
        },
      ],
    },
    {
      id: 'inspecao-1',
      tipo: 'inspecao',
      titulo: 'Inspeção de Bancada — Corte, Escareamento e Flangeamento',
      enunciado: 'Observe o slide de Maestria do Tubo de Cobre e identifique a execução que preserva o sistema vascular do ciclo frigorífico:',
      imagem: '/images/academia/hvac-instalacao/modulo03/modulo03-01/Module03-01-Advanced HVAC Copper Tubing Mastery-01.jpg',
      legendaImagem: 'Módulo 03-01 — Corte Progressivo, Escareamento e Tribologia de Flanges',
      pontos: [
        {
          id: 'p1',
          rotulo: 'Corte progressivo com roldana, escareamento a 90° voltado para o solo, flange orbital de embreagem e rosca seca no torquímetro.',
          correta: true,
          fonte: {
            campo: 'infobox_campo',
            trecho: 'O escareamento deve idealmente ocorrer com a extremidade do tubo de cobre apontada a 90° para o solo para que a gravidade retire todas as limalhas.',
          },
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Arte pura no cobre! Zero encruamento, zero cavaco no estator e flange vedando como mola elástica entre **4°C** e **60°C**.',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'Durante as ciclagens térmicas (frio de 4°C e calor de 60°C), os metais dilatam e contraem de forma diferencial.',
              },
            },
          ],
        },
        {
          id: 'p2',
          rotulo: 'Tubo cortado com serra manual, escareado apontado pro teto e Nylog passado nas roscas de latão.',
          correta: false,
          feedback: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Combo do prejuízo: *sandblasting* no compressor, *oil logging* por Vórtices de Dean e esmagamento plástico do flange!',
            },
          ],
        },
      ],
    },
    {
      id: 'ref-1',
      tipo: 'referencia',
      texto: 'Consulte velocidades de arraste ASHRAE, equivalência de curvas e a tabela completa de **Torque para Flanges** na aba **Bancada** (Tabelas).',
      alvo: { aba: 'tabelas' },
    },
    {
      id: 'saideira',
      tipo: 'saideira',
      pontos: [
        '**Corte e Escareamento:** roldana em avanço gradual, escareamento a **90°** voltado para o solo e proibição total de serras.',
        '**Retorno de Óleo:** elimine rebarbas e prefira curvador mecânico para preservar **700 a 800 FPM** horizontais e **1.000 a 1.500 FPM** em risers.',
        '**Flange Elástico:** flangeador orbital com embreagem, gota de POE/Nylog só na face/ombro, **rosca seca** e aperto com *Double Wrenching* no torquímetro.',
      ],
      proxima: 'Na Aula 03-02 vamos acender o maçarico com o protocolo de Brasagem Limpa sob Purga Contínua de Nitrogênio Seco!',
      fonte: [
        {
          campo: 'infobox_campo',
          trecho: 'O escareamento deve idealmente ocorrer com a extremidade do tubo de cobre apontada a 90° para o solo para que a gravidade retire todas as limalhas.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'A ASHRAE exige velocidades mínimas de vapor de 700 a 800 FPM em trechos horizontais e de 1.000 a 1.500 FPM em risers verticais.',
        },
      ],
    },
  ],
};
