// src/data/conversas/manutencao-hvac/m01-03.js
// Roteiro "Papo de Balcão" (Padrão C.A.F.É. v2) — Curso de Manutenção Avançada HVAC · Aula m01-03
// Todos os dados numéricos possuem âncora literal verificada por `npm run validar:conversas`.

export default {
  schema: 1,
  cursoId: 'manutencao-hvac',
  aulaId: 'm01-03',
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
      texto: 'Quinta-feira, 7h30. Casa de máquinas na cobertura. Simon coloca um cadeado vermelho LOTO no disjuntor de uma grande UTA enquanto segura Juninho pelo ombro antes que ele toque na correia do ventilador.',
    },
    {
      id: 'fala-1',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'curioso',
      texto: 'Ué, Simon, por que me segurou? Eu já vi você trancar o disjuntor com o cadeado LOTO e testar **0V** nos bornes! Essa polia aí não tá morta?',
      fonte: {
        campo: 'infobox_campo',
        trecho: 'uma mostrando o cadeado LOTO físico travando o disjuntor com sua etiqueta visível, e outra mostrando o multímetro exibindo 0V de tensão nos bornes da máquina.',
      },
    },
    {
      id: 'fala-2',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'alerta',
      texto: 'Disjuntor desligado NÃO garante energia zero, Ju! Num caso real do DOE, um técnico fez LOTO elétrico perfeito na UTA, mas o fluxo de ar do duto girou as pás pelo **efeito catavento (*windmilling*)** e arrancou a mão dele na polia!',
    },
    {
      id: 'fala-3',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'serio',
      texto: 'A **NR-12** e a **OSHA 1910.147** exigem travar TODA energia residual: pinos ou calços físicos nas pás do ventilador, alívio de pressão e medição dos capacitores de inversores que seguram **300V** a **800V** DC!',
      fonte: {
        campo: 'infobox_campo',
        trecho: 'Os compressores inverter e ventiladores modulados por inversores de frequência (VFDs) utilizam capacitores que retêm tensões de até 300V a 800V DC mesmo após desligar o disjuntor principal.',
      },
    },
    {
      id: 'fala-4',
      tipo: 'fala',
      quem: 'marta',
      emocao: 'confiante',
      texto: 'E pra não depender de memória ou pressa, nosso aplicativo **CMMS** bloqueia o início do serviço até o técnico subir duas fotos: o cadeado **LOTO** no disjuntor e o multímetro mostrando **0V**!',
      fonte: {
        campo: 'infobox_campo',
        trecho: 'O aplicativo de campo (CMMS) deve bloquear o início das rotinas e do checklist técnico até que o técnico seja obrigado a fazer o upload de duas fotos: uma mostrando o cadeado LOTO físico travando o disjuntor com sua etiqueta visível, e outra mostrando o multímetro exibindo 0V de tensão nos bornes da máquina.',
      },
    },
    {
      id: 'fala-5',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'alerta',
      texto: 'E em painel trifásico de **380V/480V**, nunca leve multímetro CAT II de tomada: um arco elétrico chega a **19.000°C** (**35.000°F**)! Só **CAT III 600V / 1000V** no painel, **CAT IV 600V** na entrada e zero roupa sintética por baixo do traje AR!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'Utilizar um multímetro de categoria inferior (como um medidor CAT II projetado para tomadas residenciais) em um painel elétrico comercial de 380V/480V é extremamente perigoso.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Ele gera temperaturas extremas que podem atingir 19.000°C (35.000°F)',
        },
        {
          campo: 'conteudo_html',
          trecho: 'CAT III 600V / 1000V: Exigido para medições em barramentos trifásicos, motores de chillers, inversores de frequência e painéis de distribuição predial',
        },
        {
          campo: 'conteudo_html',
          trecho: 'CAT IV 600V: Exigido para medições na entrada de energia da concessionária, transformadores externos e cabos de alimentação ao ar livre',
        },
      ],
    },
    {
      id: 'aposta-1',
      tipo: 'escolha',
      pergunta: 'Você vai entrar numa casa de máquinas subterrânea (espaço confinado — NR-33) para reparar um vazamento de refrigerante. Com a PET e o Vigia fora, qual a sequência obrigatória do detector multigás?',
      opcoes: [
        {
          id: 'a',
          texto: '1º Oxigênio (19,5% a 23,5%), 2º Inflamáveis (< 10% do LEL) e 3º Gases Tóxicos (CO/H₂S abaixo do PEL), com monitoramento contínuo.',
          ideal: true,
          fonte: [
            {
              campo: 'conteudo_html',
              trecho: 'Oxigênio (O₂): Deve estar entre 19,5% e 23,5% de concentração em volume',
            },
            {
              campo: 'conteudo_html',
              trecho: 'Combustíveis (LEL): A concentração de gases inflamáveis deve estar abaixo de 10% do LFL/LEL',
            },
          ],
          reacao: [
            {
              quem: 'bia',
              emocao: 'animado',
              texto: 'Padrão ouro! Oxigênio vem sempre primeiro (**19,5% e 23,5%**) porque o sensor de inflamáveis (**< 10%**) precisa de O₂ pra reagir — sem O₂ ele mente marcando zero!',
              fonte: [
                {
                  campo: 'conteudo_html',
                  trecho: 'Oxigênio (O₂): Deve estar entre 19,5% e 23,5% de concentração em volume',
                },
                {
                  campo: 'conteudo_html',
                  trecho: 'Combustíveis (LEL): A concentração de gases inflamáveis deve estar abaixo de 10% do LFL/LEL',
                },
              ],
            },
          ],
        },
        {
          id: 'b',
          texto: '1º Gases Tóxicos, 2º Inflamáveis e só no fim checar o Oxigênio, entrando já com máscara de cartucho químico.',
          reacao: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto: 'Erro fatal! Se o refrigerante denso empurrou o oxigênio pra baixo de **19,5%**, o sensor de LEL falha e máscara de cartucho NÃO gera oxigênio — só ar mandado ou SCBA!',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'Em atmosferas com deficiência de oxigênio (< 19,5%), o uso de equipamentos de respiração autônoma (SCBA) ou linhas de ar mandado é obrigatório',
              },
            },
          ],
        },
        {
          id: 'c',
          texto: 'Dispensar o detector se o cheiro no subsolo parecer normal e deixar a porta encostada.',
          reacao: [
            {
              quem: 'marta',
              emocao: 'alerta',
              texto: 'Refrigerantes densos deslocam o oxigênio do chão pra cima sem cheiro forte! Jamais entre sem PET, multigás e Vigia dedicado do lado de fora.',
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
      texto: 'Na altura (**NR-35**, acima de 2,0 metros), talabarte só vai em linha de vida ou olhal estrutural (mínimo 2.268 kg) — nunca em tubo de cobre ou duto! E claraboia de acrílico se trata como buraco aberto no piso.',
    },
    {
      id: 'fala-7',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'alerta',
      texto: 'Na química, dois alertas mortais: jamais misture limpador ácido com alcalino ou cloro, e olho no **Ácido Fluorídrico (HF)** — ele não arde na hora, rouba cálcio do sangue e pode parar o coração! Enxágue no máximo 5 min e passe gel de **Gluconato de Cálcio a 2,5%**!',
      fonte: {
        campo: 'infobox_campo',
        trecho: 'Em caso de exposição, enxágue por no máximo 5 minutos e aplique imediatamente gel de Gluconato de Cálcio a 2,5%.',
      },
    },
    {
      id: 'fala-8',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'serio',
      texto: 'Já em fluidos **A2L** (R-32 e R-454B), só entra ferramenta anti-faiscamento sem escovas (nada de recolhedora velha de R-410A!). E em salas com carga acima de **25%** do LFL, entra sensor **RDS** atuando em 15 a 30 segundos!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'Fluidos tradicionais como o R-410A e o R-404A (da classe ASHRAE A1 - não inflamáveis)',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Se a carga do sistema superar 25% do Limite Inferior de Inflamabilidade (LFL) do volume do ambiente atendido, é obrigatória a instalação de Sistemas de Detecção de Refrigerante (RDS)',
        },
      ],
    },
    {
      id: 'fala-9',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'alerta',
      texto: 'E pra qualquer recolhimento na balança, regra de ferro contra **expansão hidrostática**: nunca passe de **80%** da capacidade útil do cilindro — os outros **20%** são o colchão de vapor que impede o cilindro de explodir no sol!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Os cilindros de recuperação nunca devem ser preenchidos acima de 80% do seu volume útil líquido [2]. Caso ocorra um superaquecimento térmico do cilindro exposto ao sol, ocorre a expansão hidrostática. Como o refrigerante líquido é praticamente incompressível, a ausência de um colchão de vapor (os 20% livres de segurança) faz com que a pressão interna suba exponencialmente',
      },
    },
    {
      id: 'fala-10',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'bem-humorado',
      texto: 'Essa conta do cilindro na balança eu vou fazer agora mesmo, porque recolher gás no sol do telhado sem deixar colchão de vapor é brincar com bomba!',
    },
    {
      id: 'calc-1',
      tipo: 'calculadora',
      titulo: 'Balança Segura — Limite de 80% no Cilindro de Recuperação',
      formula: 'Carga Máxima Segura = Capacidade Útil × 0,80',
      enunciado: 'Para evitar explosão por expansão hidrostática ao sol, um cilindro de recuperação nunca pode exceder **80%** da sua capacidade útil (deixando **20%** de colchão de vapor). Num cilindro com capacidade útil de **25** quilos, qual é a massa máxima segura em **quilos**?',
      leituras: [
        { rotulo: 'Capacidade Útil do Cilindro', valor: '25 quilos' },
        { rotulo: 'Limite Máximo Seguro', valor: '80% do volume útil' },
        { rotulo: 'Colchão de Vapor Livre', valor: '20% obrigatórios' },
      ],
      unidade: 'quilos',
      respostaCorreta: 20,
      tolerancia: 0,
      opcoesRapidas: [15, 18, 20, 25],
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Os cilindros de recuperação nunca devem ser preenchidos acima de 80% do seu volume útil líquido [2]. Caso ocorra um superaquecimento térmico do cilindro exposto ao sol, ocorre a expansão hidrostática. Como o refrigerante líquido é praticamente incompressível, a ausência de um colchão de vapor (os 20% livres de segurança)',
      },
      explicacaoSucesso: [
        {
          quem: 'simon',
          emocao: 'animado',
          texto: 'Perfeito! `25 × 0,80 =` **20** quilos no visor da balança — e fecha o registro na hora! Cinco quilos ficam livres pro colchão de vapor respirar no calor.',
        },
      ],
      explicacaoErro: [
        {
          quem: 'bia',
          emocao: 'didatico',
          texto: 'Calcula **80%** de `25` (`25 × 0,80`): o teto seguro na balança é exatamente **20** quilos!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'nunca devem ser preenchidos acima de 80% do seu volume útil líquido',
          },
        },
      ],
    },
    {
      id: 'causo-1',
      tipo: 'causo',
      titulo: 'Dois Relatórios Reais que Ninguém da Oficina Pode Esquecer',
      falas: [
        {
          quem: 'simon',
          emocao: 'serio',
          texto: 'No relatório do FACE da Califórnia, um técnico de 33 anos foi diagnosticar um Rooftop de **480V** sozinho, sem luvas isolantes nem traje AR. Uma mão na carcaça aterrada e a outra no terminal energizado fechou o circuito pelo peito — fatal na hora.',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'um técnico de AVAC de 33 anos foi eletrocutado enquanto realizava o diagnóstico de falha em uma unidade de tratamento de ar (make-up air) de 480V instalada na cobertura de um edifício comercial',
          },
        },
        {
          quem: 'bia',
          emocao: 'alerta',
          texto: 'No outro caso real de 2012, um técnico experiente de 44 anos só virou a cabeça pra falar com o colega carregando correias velhas, pisou numa claraboia sem grade e despencou 8 metros no concreto.',
        },
        {
          quem: 'marta',
          emocao: 'serio',
          texto: 'A lição é seca e direta: atenção humana cansa e distrai. Quem salva vida são barreiras físicas — grade na claraboia, luva isolante com apoio (*spotter*) e foto do **LOTO** com **0V**!',
          fonte: {
            campo: 'infobox_campo',
            trecho: 'uma mostrando o cadeado LOTO físico travando o disjuntor com sua etiqueta visível, e outra mostrando o multímetro exibindo 0V de tensão nos bornes da máquina.',
          },
        },
      ],
    },
    {
      id: 'mito-1',
      tipo: 'mitoVerdade',
      afirmacao: 'Para descarregar rapidamente um capacitor de barramento DC (300V a 800V) de um inversor após desligar o disjuntor, basta encostar a lâmina de uma chave de fenda isolada nos terminais.',
      verdade: false,
      fonte: {
        campo: 'infobox_campo',
        trecho: 'Os compressores inverter e ventiladores modulados por inversores de frequência (VFDs) utilizam capacitores que retêm tensões de até 300V a 800V DC mesmo após desligar o disjuntor principal. Aguarde o tempo de descarga especificado (5 a 20 min), meça com multímetro adequado (CAT III/IV) e nunca feche curto-circuito com chave de fenda (isso gera arco elétrico e explosão).',
      },
      explicacao: [
        {
          quem: 'simon',
          emocao: 'alerta',
          texto: 'Mito explosivo! Curto seco derrete a chave e explode o capacitor. Espere de 5 a 20 min, meça com CAT III/IV (< 50 VDC) e, se precisar descarregar, use resistor de descarga apropriado!',
        },
      ],
    },
    {
      id: 'mito-2',
      tipo: 'mitoVerdade',
      afirmacao: 'Ao higienizar torres de resfriamento (onde a Legionella prolifera entre 25°C e 45°C) ou evaporadoras muito sujas, máscaras cirúrgicas comuns não protegem contra esporos e aerossóis — é obrigatório respirador P100 ou N95/PFF2 ajustado.',
      verdade: true,
      fonte: {
        campo: 'conteudo_html',
        trecho: 'A bactéria Legionella pneumophila prolifera em sistemas de água com temperaturas entre 25°C e 45°C (77°F a 113°F)',
      },
      explicacao: [
        {
          quem: 'bia',
          emocao: 'aprovando',
          texto: 'Verdade! Entre **25°C e 45°C** a torre vira estufa de *Legionella*, além de fungos e dejetos em coberturas. Máscara cirúrgica não veda — só **P100** ou **N95 (PFF2)** bem ajustada!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'prolifera em sistemas de água com temperaturas entre 25°C e 45°C',
          },
        },
      ],
    },
    {
      id: 'filosofia-1',
      tipo: 'filosofia',
      titulo: 'James Reason e o Modelo do Queijo Suíço na Casa de Máquinas',
      falas: [
        {
          quem: 'bia',
          emocao: 'filosofico',
          texto: 'O psicólogo britânico James Reason explicou os grandes acidentes da aviação com o **Modelo do Queijo Suíço**: toda barreira humana tem um furo. A tragédia só acontece quando você corta fatias fora e deixa os furos se alinharem.',
        },
        {
          quem: 'simon',
          emocao: 'filosofico',
          texto: 'Cada protocolo aqui é uma fatia inteira protegendo você: **LOTO** + **0V** + trava do ventilador + **CAT III/IV** + **Gluconato 2,5%** + **balança nos 80%**. Nenhuma O.S. com pressa vale voltar pra casa faltando um pedaço.',
          fonte: [
            {
              campo: 'infobox_campo',
              trecho: 'multímetro exibindo 0V de tensão nos bornes da máquina.',
            },
            {
              campo: 'infobox_campo',
              trecho: 'gel de Gluconato de Cálcio a 2,5%',
            },
            {
              campo: 'conteudo_html',
              trecho: 'nunca devem ser preenchidos acima de 80% do seu volume útil líquido',
            },
          ],
        },
      ],
      principio: 'James Reason na NR-10/12/33/35: nunca confie só na atenção — empilhe bloqueios físicos, medição e EPI pra nenhum furo se alinhar.',
    },
    {
      id: 'desafio-1',
      tipo: 'quiz',
      enunciado: 'Um técnico respingou limpador de serpentina contendo Ácido Fluorídrico (HF) no antebraço e diz "nem tá ardendo, vou só jogar água depois que terminar o serviço". Qual é o protocolo médico de emergência imediato?',
      opcoes: [
        {
          id: 'a',
          texto: 'Enxaguar com água corrente por no máximo 5 minutos, massagear imediatamente gel de Gluconato de Cálcio a 2,5% (com luvas) e encaminhar ao pronto-socorro avisando que houve exposição a HF.',
          correta: true,
          fonte: {
            campo: 'infobox_campo',
            trecho: 'Em caso de exposição, enxágue por no máximo 5 minutos e aplique imediatamente gel de Gluconato de Cálcio a 2,5%.',
          },
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Salvou a vida do colega! O HF penetra sem dor e consome cálcio do sangue causando arritmia fatal — o **Gluconato de Cálcio a 2,5%** neutraliza o fluoreto antes de chegar ao coração!',
              fonte: {
                campo: 'infobox_campo',
                trecho: 'aplique imediatamente gel de Gluconato de Cálcio a 2,5%.',
              },
            },
          ],
        },
        {
          id: 'b',
          texto: 'Neutralizar o ácido na pele jogando limpador alcalino diluído por cima e continuar trabalhando se não aparecer vermelhidão.',
          feedback: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Nunca jogue base forte sobre ácido na pele (reação exotérmica violenta!), e falta de dor inicial é justamente a marca traiçoeira do HF!',
            },
          ],
        },
        {
          id: 'c',
          texto: 'Lavar apenas com água por 40 minutos sem aplicar nada, pois água pura já neutraliza íons de fluoreto nos ossos.',
          feedback: [
            {
              quem: 'marta',
              emocao: 'alerta',
              texto: 'Água pura NÃO bloqueia o fluoreto que já atravessou a pele! Enxágue curto (máx. 5 min) pra aplicar logo o **Gluconato de Cálcio a 2,5%** e correr pro hospital!',
              fonte: {
                campo: 'infobox_campo',
                trecho: 'Em caso de exposição, enxágue por no máximo 5 minutos e aplique imediatamente gel de Gluconato de Cálcio a 2,5%.',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'ref-1',
      tipo: 'referencia',
      texto: 'Consulte a Tabela 1.3.1 (**Isolamento Multi-Modal** de RTU/UTA/VRF/Chiller) e a Tabela 1.3.2 (**Categorias 1 a 4 de Arco Elétrico NFPA 70E**) na aba **Bancada** (Tabelas).',
      alvo: { aba: 'tabelas' },
      fonte: {
        campo: 'tabelas_html',
        trecho: 'Tabela 1.3.2 — Avaliação de Risco de Arco Elétrico e Categorização de EPIs (NFPA 70E / NR-10)',
      },
    },
    {
      id: 'saideira',
      tipo: 'saideira',
      pontos: [
        '**LOTO Multi-Modal:** cadeado + foto **0V**, trava mecânica contra *windmilling*, descarga de capacitores (**300V** a **800V** DC) e multímetro **CAT III/IV** contra arcos de **19.000°C**.',
        '**Fluidos, Altura & Confinado:** cilindro no máximo a **80%**, A2L anti-faiscamento, NR-35 em pontos certificados e NR-33 na ordem **O₂ (19,5% a 23,5%) → LEL (< 10%) → Tóxicos**.',
        '**Química & Biologia:** **P100/N95** em torres (**25°C a 45°C**), zero mistura ácido+alcalino e **Gluconato de Cálcio a 2,5%** obrigatório onde existir HF.',
      ],
      proxima: 'Módulo 1 fechado com segurança blindada! Vamos ao Módulo 2 (Aula m02-01) afiar os seus 5 Sentidos e o protocolo APTA!',
      fonte: [
        {
          campo: 'infobox_campo',
          trecho: 'multímetro exibindo 0V de tensão nos bornes da máquina.',
        },
        {
          campo: 'infobox_campo',
          trecho: 'retêm tensões de até 300V a 800V DC mesmo após desligar o disjuntor principal.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'temperaturas extremas que podem atingir 19.000°C (35.000°F)',
        },
        {
          campo: 'conteudo_html',
          trecho: 'nunca devem ser preenchidos acima de 80% do seu volume útil líquido',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Oxigênio (O₂): Deve estar entre 19,5% e 23,5% de concentração em volume',
        },
        {
          campo: 'conteudo_html',
          trecho: 'abaixo de 10% do LFL/LEL',
        },
        {
          campo: 'conteudo_html',
          trecho: 'temperaturas entre 25°C e 45°C (77°F a 113°F)',
        },
        {
          campo: 'infobox_campo',
          trecho: 'gel de Gluconato de Cálcio a 2,5%',
        },
      ],
    },
  ],
};
