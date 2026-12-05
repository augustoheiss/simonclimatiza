// src/data/conversas/instalacao-hvac/02-02.js
// Roteiro "Papo de Balcão" (Padrão C.A.F.É. v2) — Curso de Instalação HVAC · Aula 02-02
// Todos os dados numéricos possuem âncora literal verificada por `npm run validar:conversas`.

export default {
  schema: 1,
  cursoId: 'instalacao-hvac',
  aulaId: '02-02',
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
      texto: 'Terça-feira, 7h15. QG Técnico. Planta da cobertura de um edifício corporativo aberta sobre a bancada, cercada por um catálogo de molas de aço, um coxim de neoprene e um áudio de quatro minutos do arquiteto.',
    },
    {
      id: 'fala-1',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'bem-humorado',
      texto: 'Simon, o arquiteto mandou mensagem quase chorando pedindo pra encostar as quatro condensadoras VRF na platibanda e ainda botar um brise bem fechadinho na frente "pra não brigar com o paisagismo da piscina". A gente quebra o galho?',
    },
    {
      id: 'fala-2',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'ironico',
      texto: 'Quebra o galho hoje e quebra quatro compressores em dezembro, Ju! Trancar a descarga obriga o jato quente a dar meia-volta e entrar de novo pela serpentina: é o **Curto-Circuito de Ar** (*Air Short-Circuiting*).',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Esse fenômeno é conhecido como Curto-Circuito de Ar (Air Short-Circuiting).',
      },
    },
    {
      id: 'fala-3',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'alerta',
      texto: 'Em bancos de condensadoras VRF espremidas sem espaçamento, o ar que entra no condensador salta rapidinho de **95°F** (**35°C**) para **115°F** (**46°C**) ou mais! A pressão de cabeça dispara, dá *flash gas* na expansão e carboniza o óleo POE/PVE.',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Em bancos de condensadoras VRF instaladas de forma compacta e sem distanciamento adequado, o ar de admissão do condensador sobe rapidamente de 95°F (35°C) para 115°F (46°C) ou mais.',
      },
    },
    {
      id: 'fala-4',
      tipo: 'fala',
      quem: 'marta',
      emocao: 'bem-humorado',
      texto: 'Fala pro arquiteto o seguinte: máquina sufocada atrás de grade bonita é igual botar uma pessoa pra correr maratona respirando dentro de um saco de papel. Fica elegante por cinco minutos até desmaiar!',
    },
    {
      id: 'aposta-1',
      tipo: 'escolha',
      pergunta: 'O síndico da cobertura de baixo já avisou que não quer ouvir nem um zumbido no teto. Para isolar mais de 90% da vibração estrutural na laje, como você escolhe entre coxins de borracha/neoprene e molas helicoidais de aço?',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Para barrar o ruído estrutural, deve-se aplicar amortecedores sob a base da máquina capazes de oferecer uma eficiência de isolamento vibratório superior a 90%.',
      },
      opcoes: [
        {
          id: 'a',
          texto: 'Coxim de borracha reforçada resolve qualquer máquina; mola de aço só serve para prédio em área de terremoto.',
          reacao: [
            {
              quem: 'simon',
              emocao: 'ironico',
              texto: 'Coloca borracha embaixo de um chiller pesado de baixa rotação pra você ver a taça de vinho da cobertura dançando valsa em cima da mesa!',
            },
          ],
        },
        {
          id: 'b',
          texto: 'Elastômeros (deflexão 3 a 7 mm) para equipamentos leves de alta rotação (> 1.000 RPM) e Molas de Aço (deflexão 12 a 50 mm) para máquinas pesadas de baixa rotação (< 500 RPM).',
          ideal: true,
          fonte: [
            {
              campo: 'conteudo_html',
              trecho: 'Possuem limitação física de deflexão estática (3 a 7 mm). Devido ao comportamento de "Dynamic Stiffness" (aumento da rigidez em vibrações rápidas), são ideais apenas para equipamentos leves de alta velocidade (acima de 1.000 RPM)',
            },
            {
              campo: 'conteudo_html',
              trecho: 'Isoladores de Mola de Aço Helicoidal: Possuem deflexão estática elevada (12 a 50 mm) e mantêm comportamento linear independente da frequência de perturbação. São obrigatórios para máquinas pesadas de baixa rotação (abaixo de 500 RPM)',
            },
          ],
          reacao: [
            {
              quem: 'bia',
              emocao: 'animado',
              texto: 'Cirúrgico! Acima de **1.000 RPM**, o elastômero (**3 a 7 mm**) segura bem; abaixo de **500 RPM**, só a mola de aço (**12 a 50 mm**) mantém resposta linear e mata a onda grave de baixa frequência!',
              fonte: [
                {
                  campo: 'conteudo_html',
                  trecho: 'Possuem limitação física de deflexão estática (3 a 7 mm). Devido ao comportamento de "Dynamic Stiffness" (aumento da rigidez em vibrações rápidas), são ideais apenas para equipamentos leves de alta velocidade (acima de 1.000 RPM)',
                },
                {
                  campo: 'conteudo_html',
                  trecho: 'Isoladores de Mola de Aço Helicoidal: Possuem deflexão estática elevada (12 a 50 mm) e mantêm comportamento linear independente da frequência de perturbação. São obrigatórios para máquinas pesadas de baixa rotação (abaixo de 500 RPM)',
                },
              ],
            },
          ],
        },
        {
          id: 'c',
          texto: 'Mola de aço para evaporadoras leves de alta rotação e borracha maciça para chillers de grande porte.',
          reacao: [
            {
              quem: 'bia',
              emocao: 'didatico',
              texto: 'Inverteu o par! Alta rotação (> **1.000 RPM**) vai de elastômero; baixa rotação (< **500 RPM**) exige mola helicoidal de aço.',
              fonte: [
                {
                  campo: 'conteudo_html',
                  trecho: 'acima de 1.000 RPM',
                },
                {
                  campo: 'conteudo_html',
                  trecho: 'abaixo de 500 RPM',
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'fala-5',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'serio',
      texto: 'Se a vibração da máquina coincidir com a frequência natural da laje, nasce a **Ressonância Estrutural**: um zumbido grave (20 Hz a 200 Hz) que atravessa parede de gesso e deixa o andar inteiro doido.',
      fonte: {
        campo: 'infobox_campo',
        trecho: 'Isso gera zumbidos insuportáveis de baixa frequência (20 Hz a 200 Hz) que penetram facilmente em paredes de gesso e isolamentos termoacústicos comuns.',
      },
    },
    {
      id: 'fala-6',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'didatico',
      texto: 'Segundo pilar da aula: **Serviceability** (espaço real pra manter sem contorcionismo). Pela norma **NEC 110.26**, todo painel elétrico exige área livre frontal de **90 cm** de profundidade, **76 cm** de largura e **2 metros** de altura livre!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Painéis e Disjuntores (NEC 110.26): Devem possuir uma área livre frontal de trabalho tridimensional (profundidade mínima de 90 cm / 36 polegadas, largura mínima de 76 cm / 30 polegadas e altura livre de 2 metros / 6,5 pés).',
      },
    },
    {
      id: 'fala-7',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'didatico',
      texto: 'E em água gelada de chillers, o sensor de fluxo exige trecho reto de pelo menos **10D** a montante (ex.: **1** metro num tubo de 4") e **5D** (**50 cm**) a jusante — sem isso, a turbulência das curvas dispara falso alarme de *Flow Loss Trip*!',
      fonte: {
        campo: 'tabelas_html',
        trecho: 'A Montante (Upstream) ≥ 10D (Ex: Tubo de 4" exige 1 metro de trecho reto) Estabilizar as perturbações, redemoinhos e turbulências induzidas por curvas ou conexões. Leituras flutuantes de vazão e desarme intermitente do chiller ("Flow Loss Trip"). A Jusante (Downstream) ≥ 5D (Ex: Tubo de 4" exige 50 cm de trecho reto)',
      },
    },
    {
      id: 'fala-8',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'curioso',
      texto: 'E aquele bloco gigante de concreto que a gente vê apoiado em cima de molas debaixo das bombas grandes de água gelada? Não é exagero colocar peso extra na laje?',
    },
    {
      id: 'fala-9',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'animado',
      texto: 'É a **Base de Inércia de Concreto**, Ju! Ela precisa pesar no mínimo **2,5** vezes o peso operacional da bomba — justamente para baixar o centro de gravidade e segurar o tranco de partida sem chacoalhar a tubulação!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Para bombas centrífugas de grande porte, utiliza-se uma Base de Inércia de Concreto. Trata-se de uma plataforma flutuante apoiada por isoladores de mola cujo peso deve ser no mínimo 2,5 vezes o peso operacional do equipamento.',
      },
    },
    {
      id: 'calc-1',
      tipo: 'calculadora',
      titulo: 'Conta de Obra — Dimensionando uma Base de Inércia de Concreto',
      formula: 'Peso_Base_Mínimo = Peso_Operacional_Bomba × 2,5',
      enunciado: 'Uma bomba centrífuga de água gelada pesa **400** quilos em operação. Pela regra da Base de Inércia de Concreto (mínimo **2,5** vezes o peso operacional do equipamento), qual é o peso mínimo em **kg** dessa plataforma?',
      leituras: [
        { rotulo: 'Peso Operacional da Bomba', valor: '400 kg' },
        { rotulo: 'Multiplicador Mínimo', valor: '2,5× peso da máquina' },
        { rotulo: 'Isolador sob a Base', valor: 'Molas de aço (12 a 50 mm)' },
      ],
      unidade: 'kg',
      respostaCorreta: 1000,
      tolerancia: 1,
      opcoesRapidas: [400, 600, 1000, 1600],
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'Para bombas centrífugas de grande porte, utiliza-se uma Base de Inércia de Concreto. Trata-se de uma plataforma flutuante apoiada por isoladores de mola cujo peso deve ser no mínimo 2,5 vezes o peso operacional do equipamento.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Isoladores de Mola de Aço Helicoidal: Possuem deflexão estática elevada (12 a 50 mm)',
        },
      ],
      explicacaoSucesso: [
        {
          quem: 'bia',
          emocao: 'animado',
          texto: 'Cravou! `400 × 2,5 =` **1.000** quilos — uma tonelada inteira de inércia domando o coice da bomba! É por isso que sempre validamos a carga estrutural com o engenheiro civil antes de concretar.',
        },
      ],
      explicacaoErro: [
        {
          quem: 'simon',
          emocao: 'didatico',
          texto: 'Multiplica o peso operacional (`400`) por **2,5**: duas vezes dá `800`, mais metade (`200`) fecha **1.000** quilos mínimos para a base de inércia!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'cujo peso deve ser no mínimo 2,5 vezes o peso operacional do equipamento.',
          },
        },
      ],
    },
    {
      id: 'causo-1',
      tipo: 'causo',
      titulo: 'A Caixa BS Emparedada no Forro da Diretoria',
      falas: [
        {
          quem: 'simon',
          emocao: 'serio',
          texto: 'Num prédio de alto padrão com VRF Recuperação de Calor, o gerente de obra quis o forro da sala do conselho "lisinho, sem nenhuma tampa feia". Resultado: emparedaram a caixa **Branch Selector (BS)** acima do gesso sem alçapão!',
        },
        {
          quem: 'bia',
          emocao: 'alerta',
          texto: 'Loucura pura! A caixa BS tem placa eletrônica e válvulas solenoides modulando o dia inteiro. É obrigatório prever alçapão de acesso de no mínimo **60x60 cm**!',
          fonte: {
            campo: 'infobox_campo',
            trecho: 'É obrigatório instalar alçapões ou portinholas de acesso com dimensões amplas (mínimo de 60x60 cm).',
          },
        },
        {
          quem: 'marta',
          emocao: 'risada',
          texto: 'Deixa eu adivinhar o capítulo seguinte: deu defeito numa solenoide bem na semana da reunião dos investidores e tiveram que entrar de serrote no gesso decorativo!',
        },
        {
          quem: 'simon',
          emocao: 'bem-humorado',
          texto: 'Acertou no detalhe, Dona Marta! Pó de gesso na mesa de mármore e um prejuízo vinte vezes maior que uma simples portinhola **60x60 cm** bem acabada.',
          fonte: {
            campo: 'infobox_campo',
            trecho: 'É obrigatório instalar alçapões ou portinholas de acesso com dimensões amplas (mínimo de 60x60 cm).',
          },
        },
      ],
    },
    {
      id: 'mito-1',
      tipo: 'mitoVerdade',
      afirmacao: 'Encostar a condensadora bem perto da parede apenas deixa a aparência mais limpa, sem alterar o consumo elétrico do ventilador.',
      verdade: false,
      explicacao: [
        {
          quem: 'bia',
          emocao: 'didatico',
          texto: 'Mito! Pela Equação da Continuidade e Teorema de Bernoulli, estrangular a passagem aumenta a contrapressão estática (*dynamic head*): o motor gasta mais watts para movimentar menos ar.',
        },
      ],
    },
    {
      id: 'mito-2',
      tipo: 'mitoVerdade',
      afirmacao: 'Em casas de máquinas de chillers casco-e-tubos, é obrigatório preservar uma faixa livre linear de 4,3 a 5 metros em paralelo ao casco para extração e limpeza dos tubos (Tube Pull Clearance).',
      verdade: true,
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Salas de chillers de grande porte devem prever a área livre linear externa correspondente à extração de tubos de cobre (Tube Pull Clearance), que tipicamente varia de 4,3 a 5 metros em paralelo ao casco.',
      },
      explicacao: [
        {
          quem: 'simon',
          emocao: 'aprovando',
          texto: 'Verdade! Quem ergue parede na frente do *Tube Pull Clearance* condena o condomínio a derrubar alvenaria na marreta toda vez que precisar escovar ou trocar o feixe tubular.',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'Bloquear essa área com paredes ou painéis exige demolições estruturais brutas quando for necessária a escovação interna para limpeza de incrustações na serpentina do condensador.',
          },
        },
      ],
    },
    {
      id: 'filosofia-1',
      tipo: 'filosofia',
      titulo: 'Arquimedes, o Ponto de Apoio e a Regra de Ouro da Manutenção',
      falas: [
        {
          quem: 'simon',
          emocao: 'filosofico',
          texto: 'Arquimedes disse "dê-me um ponto de apoio e moverei o mundo". Na cobertura de um prédio, o recado é o contrário: dê à máquina o ponto de apoio errado e ela vai mover a laje do prédio inteiro no ritmo do compressor!',
        },
        {
          quem: 'juninho',
          emocao: 'bem-humorado',
          texto: 'E se eu esconder a caixa BS sem alçapão de **60x60 cm** ou colar o painel elétrico na parede sem os **90 cm** da NEC, quem sofre seis meses depois sou eu mesmo na preventiva, né?',
          fonte: [
            {
              campo: 'infobox_campo',
              trecho: 'mínimo de 60x60 cm',
            },
            {
              campo: 'conteudo_html',
              trecho: 'profundidade mínima de 90 cm',
            },
          ],
        },
        {
          quem: 'bia',
          emocao: 'filosofico',
          texto: 'Exato! Projetar com *serviceability* é a forma técnica de empatia: nunca arme numa obra uma emboscada para o técnico do futuro — porque quase sempre esse técnico é você.',
        },
      ],
      principio: 'Arquimedes na casa de máquinas: apoie no amortecedor certo, deixe a máquina respirar e nunca emparedar quem vai precisar de cuidado.',
    },
    {
      id: 'desafio-1',
      tipo: 'quiz',
      enunciado: 'Para evitar que o técnico fique encurralado diante de um arco elétrico (arc flash) e permitir manobra segura, qual abertura de dobradiça das portas de painéis elétricos é especificada em projetos de missão crítica (padrões UFC / VA)?',
      opcoes: [
        {
          id: 'a',
          texto: 'Dobradiças com abertura total de 180° (superando o mínimo legal de 90° da norma NEC).',
          correta: true,
          fonte: {
            campo: 'infobox_campo',
            trecho: 'Enquanto a norma NEC exige abertura mínima de 90° para painéis elétricos sob tensão, projetos de elite (como os padrões governamentais UFC e VA para instalações de missão crítica) especificam portas de painéis com dobradiças de 180° de abertura.',
          },
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Na mosca! Abertura a **180°** limpa a rota de fuga lateral em emergência e dá acesso pleno aos barramentos e terminais.',
              fonte: {
                campo: 'infobox_campo',
                trecho: 'portas de painéis com dobradiças de 180° de abertura.',
              },
            },
          ],
        },
        {
          id: 'b',
          texto: 'Abertura máxima travada em 90° para a porta funcionar como escudo lateral contra outros quadros.',
          fonte: {
            campo: 'infobox_campo',
            trecho: 'Enquanto a norma NEC exige abertura mínima de 90° para painéis elétricos sob tensão',
          },
          feedback: [
            {
              quem: 'bia',
              emocao: 'didatico',
              texto: '**90°** é o mínimo básico da NEC — em corredores estreitos, uma porta travada a 90° pode justamente bloquear a rota de fuga; por isso projetos de elite pedem **180°**!',
              fonte: {
                campo: 'infobox_campo',
                trecho: 'portas de painéis com dobradiças de 180° de abertura.',
              },
            },
          ],
        },
        {
          id: 'c',
          texto: 'Portas de correr removíveis sem dobradiça, para economizar os 90 cm frontais da NEC 110.26.',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'profundidade mínima de 90 cm',
          },
          feedback: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto: 'Nada substitui os **90 cm** livres na frente do painel! E o padrão de missão crítica especifica dobradiças de **180°**.',
              fonte: [
                {
                  campo: 'conteudo_html',
                  trecho: 'profundidade mínima de 90 cm',
                },
                {
                  campo: 'infobox_campo',
                  trecho: 'portas de painéis com dobradiças de 180° de abertura.',
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'inspecao-1',
      tipo: 'inspecao',
      titulo: 'Inspeção de Layout — Desacoplamento e Aerodinâmica',
      enunciado: 'Observe o slide de Posicionamento de Equipamentos e aponte qual montagem impede curto-circuito térmico e ruído estrutural:',
      imagem: '/images/academia/hvac-instalacao/modulo02/modulo02-02/Module02-02-Elite HVAC Equipment Placement Training-01.jpg',
      legendaImagem: 'Módulo 02-02 — Estratégia de Posicionamento e Desacoplamento Físico',
      pontos: [
        {
          id: 'p1',
          rotulo: 'Banco de condensadoras com folga livre de admissão/descarga, isoladores escolhidos por RPM e 90 cm livres diante do painel elétrico.',
          correta: true,
          fonte: {
            campo: 'conteudo_html',
            trecho: 'Painéis e Disjuntores (NEC 110.26): Devem possuir uma área livre frontal de trabalho tridimensional (profundidade mínima de 90 cm / 36 polegadas, largura mínima de 76 cm / 30 polegadas e altura livre de 2 metros / 6,5 pés).',
          },
          feedback: [
            {
              quem: 'bia',
              emocao: 'animado',
              texto: 'Padrão ouro! Ar fresco entrando a **95°F** (**35°C**), vibração desacoplada da laje e **90 cm** de área livre para manutenção segura.',
              fonte: [
                {
                  campo: 'conteudo_html',
                  trecho: 'o ar de admissão do condensador sobe rapidamente de 95°F (35°C) para 115°F (46°C) ou mais.',
                },
                {
                  campo: 'conteudo_html',
                  trecho: 'profundidade mínima de 90 cm',
                },
              ],
            },
          ],
        },
        {
          id: 'p2',
          rotulo: 'Condensadoras coladas na platibanda recirculando ar a 115°F (46°C) e parafusadas direto no concreto sem amortecedor.',
          correta: false,
          fonte: {
            campo: 'conteudo_html',
            trecho: 'o ar de admissão do condensador sobe rapidamente de 95°F (35°C) para 115°F (46°C) ou mais.',
          },
          feedback: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto: 'Receita completa do desastre: alta pressão de descarga, *flash gas*, consumo nas alturas e prédio inteiro vibrando!',
            },
          ],
        },
      ],
    },
    {
      id: 'ref-1',
      tipo: 'referencia',
      texto: 'Consulte o comparativo **Elastômeros vs. Molas de Aço** e os trechos retos hidrônicos (**10D / 5D**) na aba **Bancada** (Tabelas).',
      alvo: { aba: 'tabelas' },
    },
    {
      id: 'saideira',
      tipo: 'saideira',
      pontos: [
        '**Zero Curto-Circuito de Ar:** preserve folgas de descarga e admissão para não transformar **95°F** (**35°C**) em **115°F** (**46°C**).',
        '**Vibração barrada (> 90%):** elastômeros (**3 a 7 mm**) acima de **1.000 RPM**; molas de aço (**12 a 50 mm**) abaixo de **500 RPM** e base de inércia de **2,5** vezes o peso em bombas grandes.',
        '**Serviceability sagrada:** **90 cm** × **76 cm** frontais da **NEC 110.26**, alçapão de **60x60 cm** em caixas BS e *Tube Pull Clearance* de **4,3 a 5 metros** em chillers.',
      ],
      proxima: 'Na Aula 02-03 vamos fechar o Módulo 2 dominando o cano barato de 3/4" que derruba obras milionárias: Drenagem de Condensado!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'o ar de admissão do condensador sobe rapidamente de 95°F (35°C) para 115°F (46°C) ou mais.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'eficiência de isolamento vibratório superior a 90%.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Possuem limitação física de deflexão estática (3 a 7 mm). Devido ao comportamento de "Dynamic Stiffness" (aumento da rigidez em vibrações rápidas), são ideais apenas para equipamentos leves de alta velocidade (acima de 1.000 RPM)',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Isoladores de Mola de Aço Helicoidal: Possuem deflexão estática elevada (12 a 50 mm) e mantêm comportamento linear independente da frequência de perturbação. São obrigatórios para máquinas pesadas de baixa rotação (abaixo de 500 RPM)',
        },
        {
          campo: 'conteudo_html',
          trecho: 'cujo peso deve ser no mínimo 2,5 vezes o peso operacional do equipamento.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Painéis e Disjuntores (NEC 110.26): Devem possuir uma área livre frontal de trabalho tridimensional (profundidade mínima de 90 cm / 36 polegadas, largura mínima de 76 cm / 30 polegadas e altura livre de 2 metros / 6,5 pés).',
        },
        {
          campo: 'infobox_campo',
          trecho: 'É obrigatório instalar alçapões ou portinholas de acesso com dimensões amplas (mínimo de 60x60 cm).',
        },
        {
          campo: 'conteudo_html',
          trecho: 'tipicamente varia de 4,3 a 5 metros em paralelo ao casco.',
        },
      ],
    },
  ],
};
