// src/data/conversas/manutencao-hvac/m04-02.js
// Roteiro "Papo de Balcão" (Padrão C.A.F.É. v2) — Curso de Manutenção Avançada HVAC · Aula m04-02
// Todos os dados numéricos possuem âncora literal verificada por `npm run validar:conversas`.

export default {
  schema: 1,
  cursoId: 'manutencao-hvac',
  aulaId: 'm04-02',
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
      texto: 'Quarta-feira, 8h30. Casa de máquinas de um shopping. Um técnico terceirizado comenta que "dá uma completadinha de gás todo verão porque ar condicionado consome refrigerante igual carro consome gasolina", e Simon quase derruba o café.',
    },
    {
      id: 'fala-1',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'ironico',
      texto: 'Ar condicionado não queima refrigerante, turma! É circuito hermético fechado: se baixou o nível, TEM VAZAMENTO! E a queda de eficiência não é linear — é um penhasco termodinâmico!',
    },
    {
      id: 'fala-2',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'alerta',
      texto: 'Olha os testes do DOE/ASHRAE: com **75%** da carga (subcarga de **25%**), você já perde **15%** de eficiência e **20%** de SEER; com **60%** da carga (**40%** de subcarga), o SEER desaba **46%** porque rompe o selo líquido acima de **20%** de perda!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'uma redução para 75% da carga especificada de fábrica (equivalente a uma subcarga de 25%) resulta em uma redução imediata de 15% na eficiência energética geral, diminuindo subsequentemente o valor de SEER em 20% [1]. Quando o nível de carga cai ainda mais, as penalidades de eficiência multiplicam-se. Com 60% da carga de projeto (uma subcarga de 40%), o SEER despenca catastróficos 46% [1]. Essa degradação marca um ponto de inflexão termodinâmico crítico, que normalmente ocorre quando um sistema perde mais de 20% de sua carga total',
        },
      ],
    },
    {
      id: 'fala-3',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'serio',
      texto: 'E nem pensar em "completar" com fluido **A2L** (R-32 ou R-454B) sem validar o cálculo **EDVC** da **ASHRAE 15**! Na dúvida ou pós-reparo grande, o padrão rei é o **Método Gravimétrico (Pesagem)** após vácuo abaixo de **500 mícrons**!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'evacuado até atingir um vácuo profundo de 500 mícrons ou menos.',
      },
    },
    {
      id: 'fala-4',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'didatico',
      texto: 'Pesagem em balança digital (resolução de 2 a 5 g, e JAMAIS usar chama pra aquecer cilindro — use manta aquecedora!) é obrigatória em troca de compressor, serpentina **microcanal**, mistura zeotrópica fracionada e **VRF**!',
    },
    {
      id: 'fala-5',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'curioso',
      texto: 'E na hora de conferir o ajuste fino em sistemas que já estão rodando, Simon: quando eu uso **Superaquecimento (SH)**, quando eu uso **Subresfriamento (SC)** e quando entra o **Approach**?',
    },
    {
      id: 'aposta-1',
      tipo: 'escolha',
      pergunta: 'Você está ajustando a carga de um equipamento com Válvula de Expansão Termostática (TXV) ou Eletrônica (EEV). Qual método de verificação de carga é o correto e por quê?',
      opcoes: [
        {
          id: 'a',
          texto: 'Método do Subresfriamento (SC = SCT − T_linha_líquido, meta típica 8°F a 14°F na placa) com condensador limpo, pois a TXV/EEV modula mantendo o SH fixo (10°F a 15°F).',
          ideal: true,
          fonte: [
            {
              campo: 'conteudo_html',
              trecho: 'manter um superaquecimento constante no evaporador (normalmente calibrado de fábrica entre 10°F e 15°F / 5,6°C a 8,3°C)',
            },
            {
              campo: 'conteudo_html',
              trecho: 'O subresfriamento alvo geralmente varia entre 8°F e 14°F (4,4°C a 7,8°C)',
            },
          ],
          reacao: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Cirúrgico! Em TXV/EEV, quem revela a coluna de líquido é o **Subresfriamento** (**8°F a 14°F** na placa) — sempre depois de limpar a condensadora e esperar 10 a 15 min de estabilização!',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'O subresfriamento alvo geralmente varia entre 8°F e 14°F (4,4°C a 7,8°C)',
              },
            },
          ],
        },
        {
          id: 'b',
          texto: 'Método do Superaquecimento dinâmico pela fórmula (3 × T_wb − 80 − T_db) ÷ 2, igual aos sistemas de pistão/capilar.',
          reacao: [
            {
              quem: 'bia',
              emocao: 'didatico',
              texto: 'Essa fórmula de **Superaquecimento Alvo** é EXCLUSIVA pra orifício fixo (pistão/capilar)! Na TXV/EEV, a válvula compensa o SH sozinha e mascara tanto falta quanto sobra de gás!',
            },
          ],
        },
        {
          id: 'c',
          texto: 'Ir soltando doses grandes de refrigerante de minuto em minuto sem esperar o ciclo estabilizar.',
          reacao: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto: 'Isso é "perseguir a carga" (*chasing the charge*)! Regra de ouro: doses de 50 a 100 g e **Regra dos 15 Minutos** (10 a 15 min rodando firme) entre cada leitura!',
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
      texto: 'Nos sistemas de orifício fixo, antes de medir SH (termopar isolado a até **15 cm** do compressor), garanta fluxo de ar de **350 e 400 CFM** por TR! Já no método **Approach** (como Lennox), use `T_líquido − T_ar_externo` com ar externo ≥ **65°F (18,3°C)**.',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'fluxo de ar no evaporador está correto (tipicamente regulado entre 350 e 400 CFM por TR de resfriamento)',
        },
        {
          campo: 'conteudo_html',
          trecho: 'fixado à tubulação de sucção de cobre a até 15 cm da entrada do compressor',
        },
        {
          campo: 'conteudo_html',
          trecho: 'quando a temperatura ambiente externa for superior ou igual a 65°F (18,3°C)',
        },
      ],
    },
    {
      id: 'fala-7',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'animado',
      texto: 'No frio abaixo de **65°F (18,3°C)** na Lennox, restrinja o condensador até **325 a 375 psig**! E em **VRF**, trave sempre o modo de teste via software/placa: **Daikin `[2-20]`**, **Mitsubishi MTools**, **LG `ID7`**, **Samsung S-NET** ou **Midea V6**!',
      fonte: [
        {
          campo: 'infobox_campo',
          trecho: 'temperatura externa inferior a 65°F / 18,3°C',
        },
        {
          campo: 'infobox_campo',
          trecho: 'mantenha estável na faixa de 325 a 375 psig (2240 a 2485 kPa)',
        },
      ],
    },
    {
      id: 'fala-8',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'alerta',
      texto: 'Por fim, em misturas zeotrópicas como **R-407C** (glide de quase **10°F / 5,6°C**) e **R-454B**: carrega SÓ em **fase líquida**, usa **Ponto de Bolha** no SC e **Ponto de Orvalho** no SH — senão o erro te faz tirar gás de máquina certa!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'O refrigerante R-407C apresenta um deslizamento expressivo de quase 10°F (5,6°C).',
      },
    },
    {
      id: 'fala-9',
      tipo: 'fala',
      quem: 'marta',
      emocao: 'bem-humorado',
      texto: 'Hora da balança digital, Juninho! Na seção 2.3 da apostila, uma linha de líquido VRF de **9,52 mm** (3/8") pede **0,057** quilos de refrigerante por metro linear extra. Se a obra teve 40 metros extras dessa linha, quanto vai na balança?',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'enquanto uma linha de líquido maior de 9,52 mm (3/8") demanda 0,057 kg por metro linear',
      },
    },
    {
      id: 'fala-10',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'animado',
      texto: 'Conta de comissionamento VRF real! Nada de chute no manômetro — vou fechar esse peso exato pra balança digital!',
    },
    {
      id: 'calc-1',
      tipo: 'calculadora',
      titulo: 'Balança VRF — Carga Adicional por Comprimento de Linha de Líquido 3/8"',
      formula: 'Carga Adicional (kg) = Comprimento Extra (m) × Fator Linear (kg/m)',
      enunciado: 'Num comissionamento VRF métrico, o multiplicador de fábrica para a linha de líquido de **9,52 mm** (3/8") é **0,057** kg por metro linear. Para **40** metros de tubulação de líquido **9,52 mm**, qual carga adicional em **kg** deve ser pesada na balança?',
      leituras: [
        { rotulo: 'Linha de Líquido Instalada', valor: '40 metros de 9,52 mm (3/8")' },
        { rotulo: 'Fator Linear (9,52 mm)', valor: '0,057 kg/m' },
        { rotulo: 'Referência (6,35 mm / 1/4")', valor: '0,022 kg/m' },
      ],
      unidade: 'kg',
      respostaCorreta: 2.28,
      tolerancia: 0.05,
      opcoesRapidas: [0.88, 1.5, 2.28, 3.42],
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Uma linha de líquido de 6,35 mm (1/4") pode requerer uma adição de 0,022 kg por metro linear, enquanto uma linha de líquido maior de 9,52 mm (3/8") demanda 0,057 kg por metro linear',
      },
      explicacaoSucesso: [
        {
          quem: 'simon',
          emocao: 'animado',
          texto: 'Na mosca! `40 × 0,057 =` **2,28** kg cravados na balança digital! E anote tanto a carga recolhida quanto a adicionada no histórico do cliente pra rastreamento de balanço de massa!',
        },
      ],
      explicacaoErro: [
        {
          quem: 'bia',
          emocao: 'didatico',
          texto: 'Multiplica `40` metros por `0,057` kg/m: a carga adicional exata pra essa linha de **9,52 mm** é **2,28** kg!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'uma linha de líquido maior de 9,52 mm (3/8") demanda 0,057 kg por metro linear',
          },
        },
      ],
    },
    {
      id: 'causo-1',
      tipo: 'causo',
      titulo: 'A Condensadora Microcanal que Disparou com Meio Copo de Gás a Mais',
      falas: [
        {
          quem: 'simon',
          emocao: 'serio',
          texto: 'Num telhado comercial com condensador de alumínio **microcanal**, o colega tentou acertar a carga "no olho" pelo subresfriamento sem esperar estabilizar — e sem perceber que o volume interno da serpentina era minúsculo.',
        },
        {
          quem: 'bia',
          emocao: 'alerta',
          texto: 'Em segundos, algumas gramas extras inundaram o microcanal inteiro, a alta pressão disparou antes do ponteiro analógico reagir e o compressor entrou em proteção por sobrecarga!',
        },
        {
          quem: 'simon',
          emocao: 'bem-humorado',
          texto: 'Recolhemos tudo, puxamos vácuo abaixo de **500 mícrons** e pesamos a carga exata da plaqueta na balança. Em microcanal com carga desconhecida, pesagem do zero é a única lei!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'evacuado até atingir um vácuo profundo de 500 mícrons ou menos.',
          },
        },
      ],
    },
    {
      id: 'mito-1',
      tipo: 'mitoVerdade',
      afirmacao: 'Em dias muito frios, quando o cilindro de refrigerante perde pressão durante a carga, pode-se aquecer o fundo do cilindro rapidamente com o maçarico de brasagem em chama branda.',
      verdade: false,
      explicacao: [
        {
          quem: 'simon',
          emocao: 'alerta',
          texto: 'Mito mortal! Chama aberta no cilindro causa superaquecimento localizado e risco de explosão! Use apenas **manta aquecedora homologada com termostato** ou dosagem líquida controlada com expansor na sucção!',
        },
      ],
    },
    {
      id: 'mito-2',
      tipo: 'mitoVerdade',
      afirmacao: 'Em um sistema com orifício fixo, quando o ar externo fica muito frio e o cálculo do Superaquecimento Alvo dá negativo ou menor que 5°F (2,8°C), não é seguro calibrar a carga pelo método de superaquecimento.',
      verdade: true,
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Se o cálculo resultar em um valor negativo ou inferior a 5°F (2,8°C), as condições ambientais geralmente são muito frias ou a carga térmica interna é muito baixa para permitir uma carga precisa e segura usando este método',
      },
      explicacao: [
        {
          quem: 'bia',
          emocao: 'aprovando',
          texto: 'Verdade! Abaixo de **5°F (2,8°C)** de alvo a carga térmica está baixa demais pro método de SH — nessas horas o método seguro é o **gravimétrico por peso**!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'inferior a 5°F (2,8°C)',
          },
        },
      ],
    },
    {
      id: 'filosofia-1',
      tipo: 'filosofia',
      titulo: 'Saint-Exupéry e a Perfeição da Massa Exata',
      falas: [
        {
          quem: 'bia',
          emocao: 'filosofico',
          texto: 'O aviador e engenheiro Antoine de Saint-Exupéry escreveu que *"a perfeição não é alcançada quando não há mais nada a acrescentar, mas quando não há mais nada a retirar"* — porque num avião cada grama fora do lugar custa caro.',
        },
        {
          quem: 'simon',
          emocao: 'filosofico',
          texto: 'No ciclo frigorígeno é idêntico: faltar **25%** destrói **20%** do SEER e assa o estator; sobrar inunda o condensador e quebra válvulas por golpe de líquido. A balança calibrada e a **Regra dos 15 Minutos** são o segredo da longevidade.',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'subcarga de 25%) resulta em uma redução imediata de 15% na eficiência energética geral, diminuindo subsequentemente o valor de SEER em 20%',
          },
        },
      ],
      principio: 'Saint-Exupéry na balança: nem uma grama faltando, nem sobrando — localize o vazamento, pese a carga e respeite os 15 minutos.',
    },
    {
      id: 'desafio-1',
      tipo: 'quiz',
      enunciado: 'Você está carregando um sistema com TXV pelo método de Subresfriamento e percebe que o SC lido está muito baixo, mas ao olhar a condensadora nota que as aletas estão tapadas de poeira. O que você faz primeiro?',
      opcoes: [
        {
          id: 'a',
          texto: 'Parar a carga, limpar a serpentina condensadora, conferir o ventilador externo, aguardar estabilização (10–15 min) e só então medir o Subresfriamento real.',
          correta: true,
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Escapou da armadilha! Condensadora suja não rejeita calor e derruba o SC artificialmente — adicionar gás antes de limpar causa sobrecarga destrutiva!',
            },
          ],
        },
        {
          id: 'b',
          texto: 'Adicionar refrigerante imediatamente até o SC subir para 8°F a 14°F e deixar a limpeza pra próxima visita semestral.',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'O subresfriamento alvo geralmente varia entre 8°F e 14°F (4,4°C a 7,8°C)',
          },
          feedback: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Quando limparem a condensadora depois, a máquina vai ficar severamente sobrecarregada com risco de golpe de líquido no compressor!',
            },
          ],
        },
        {
          id: 'c',
          texto: 'Recolher parte do gás porque condensadora suja sempre faz o SC parecer alto demais.',
          feedback: [
            {
              quem: 'simon',
              emocao: 'didatico',
              texto: 'Na Tabela 1 de desvios, condensador sujo dá pressão alta com SC normal/baixo e Approach alto — nunca ajuste carga sobre trocador sujo!',
            },
          ],
        },
      ],
    },
    {
      id: 'ref-1',
      tipo: 'referencia',
      texto: 'Consulte a **Tabela 1 — Matriz de Sintomas Termodinâmicos** (Carga Ideal, Sobrecarga, Subcarga, Restrição e Condensador Sujo) na aba **Bancada** (Tabelas).',
      alvo: { aba: 'tabelas' },
    },
    {
      id: 'saideira',
      tipo: 'saideira',
      pontos: [
        '**Curva Não Linear:** perder **25%** derruba **20%** do SEER (**15%** eficiência) e perder **40%** derruba **46%** do SEER; circuito fechado nunca "consome" gás — ache o furo!',
        '**Escolha o Método:** **Gravimétrico** (balança + **< 500 mícrons**) pra reparo/microcanal/VRF; **SH** só em orifício fixo (**350–400 CFM/TR**); **SC** (**8°F a 14°F**) em TXV/EEV; **Approach** (≥ **65°F**).',
        '**VRF & Zeotrópicas:** trave o VRF via software/placa, aplique a **Regra dos 15 Minutos**, carregue zeotrópicas (**R-407C** ~**10°F** glide) só em líquido e valide **EDVC** em A2L!',
      ],
      proxima: 'Carga calibrada na grama! Na Aula m04-03 fechamos o Módulo 4 mergulhando no sangue do compressor: Análise de Óleo, Copper Plating e Lei de Paschen!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'subcarga de 25%) resulta em uma redução imediata de 15% na eficiência energética geral, diminuindo subsequentemente o valor de SEER em 20% [1]. Quando o nível de carga cai ainda mais, as penalidades de eficiência multiplicam-se. Com 60% da carga de projeto (uma subcarga de 40%), o SEER despenca catastróficos 46%',
        },
        {
          campo: 'conteudo_html',
          trecho: 'evacuado até atingir um vácuo profundo de 500 mícrons ou menos.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'regulado entre 350 e 400 CFM por TR de resfriamento',
        },
        {
          campo: 'conteudo_html',
          trecho: 'O subresfriamento alvo geralmente varia entre 8°F e 14°F (4,4°C a 7,8°C)',
        },
        {
          campo: 'conteudo_html',
          trecho: 'superior ou igual a 65°F (18,3°C)',
        },
        {
          campo: 'conteudo_html',
          trecho: 'O refrigerante R-407C apresenta um deslizamento expressivo de quase 10°F (5,6°C).',
        },
      ],
    },
  ],
};
