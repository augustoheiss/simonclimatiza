// src/data/conversas/instalacao-hvac/02-01.js
// Roteiro "Papo de Balcão" (Padrão C.A.F.É. v2) — Curso de Instalação HVAC · Aula 02-01
// Todos os dados numéricos possuem âncora literal verificada por `npm run validar:conversas`.

export default {
  schema: 1,
  cursoId: 'instalacao-hvac',
  aulaId: '02-01',
  status: 'publicado',
  revisao: {
    tecnica: 'Simon Souza — Revisão Técnica Integral',
    data: '2026-12-05',
  },
  cenario: 'padaria-manha',
  duracaoMin: 10,
  beats: [
    {
      id: 'cena-1',
      tipo: 'cena',
      texto: 'Segunda-feira, 7h10. Balcão da padaria. Bia espalha uma planta arquitetônica cheia de marcações de fachada Oeste e equipamentos enquanto Dona Marta traz o café coado e observa a careta do Juninho.',
    },
    {
      id: 'fala-1',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'bem-humorado',
      texto: 'Bia, pra que essa planilha com cara de imposto de renda? O mestre de obras falou que ele multiplica os metros quadrados de cabeça e joga um aparelho mais forte "pra sobrar".',
    },
    {
      id: 'fala-2',
      tipo: 'fala',
      quem: 'marta',
      emocao: 'ironico',
      texto: 'Adoro essa lógica! É igual assar bolo no forno no talo pra terminar em cinco minutos: queima a casca por fora e fica cru e grudento por dentro.',
    },
    {
      id: 'fala-3',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'risada',
      texto: 'Dona Marta acabou de resumir a **Patologia do Superdimensionamento** melhor que metade dos catálogos! Máquina grande demais transforma escritório chique em caverna gelada e úmida.',
    },
    {
      id: 'fala-4',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'serio',
      texto: 'Equipamento exagerado bate o termostato cedo e entra em **short-cycling** (ciclos de 3 a 5 minutos). A cada partida a corrente dispara no LRA (6 a 10× nominal), arremessa óleo por *flashing* e desliga antes do óleo retornar.',
    },
    {
      id: 'aposta-1',
      tipo: 'escolha',
      pergunta: 'Quando um ar-condicionado superdimensionado desliga precocemente em ciclos curtos sem manter a serpentina abaixo do ponto de orvalho por tempo suficiente, o que acontece dentro da sala?',
      opcoes: [
        {
          id: 'a',
          texto: 'A umidade relativa despenca demais, ressecando garganta e dando choque de estática nas maçanetas.',
          reacao: [
            {
              quem: 'bia',
              emocao: 'didatico',
              texto: 'É justamente o contrário! Para secar o ar, o vapor d’água precisa de tempo contínuo encostando na serpentina fria para condensar e ir pro dreno.',
            },
          ],
        },
        {
          id: 'b',
          texto: 'A umidade relativa fica estacionada acima de 60%, criando sensação de "frio e úmido", cheiro de guardado e terreno fértil para fungos e bolor.',
          ideal: true,
          fonte: {
            campo: 'conteudo_html',
            trecho: 'Se o compressor desliga precocemente devido ao excesso de capacidade sensível, a umidade relativa do ambiente permanecerá acima de 60%, causando desconforto térmico, odores desagradáveis e proliferação de agentes patológicos como fungos e bolor.',
          },
          reacao: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Na mosca! Acima de **60%** de umidade relativa, o cliente reclama que está "gelado, mas abafado" — e ainda culpa o filtro pelo cheiro de mofo!',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'a umidade relativa do ambiente permanecerá acima de 60%, causando desconforto térmico, odores desagradáveis e proliferação de agentes patológicos como fungos e bolor.',
              },
            },
          ],
        },
        {
          id: 'c',
          texto: 'O equipamento economiza energia elétrica, pois passa a maior parte da hora parado em espera.',
          reacao: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto: 'Cada partida repetida puxa pico de corrente e impede o ciclo de estabilizar no ponto de máxima eficiência — o cliente paga mais luz para passar desconforto!',
            },
          ],
        },
      ],
    },
    {
      id: 'fala-5',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'didatico',
      texto: 'Por isso trabalhamos com **ACCA Manual J** e **EN ISO 52016-1**: somamos condução pelo envelope (`Qc = U × A × TD`), radiação solar nos vidros (SHGC, brutal na fachada Oeste), infiltração e fontes internas reais.',
    },
    {
      id: 'fala-6',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'animado',
      texto: 'E olha como o corpo humano muda tudo na tabela ASHRAE 8.18: uma pessoa sentada em escritório libera **245 BTU/h** sensíveis e **155 BTU/h** latentes; numa fábrica em trabalho pesado, salta para **580 BTU/h** sensíveis e **870 BTU/h** latentes!',
      fonte: {
        campo: 'tabelas_html',
        trecho: 'Ocupante (Escritório / Sentado) 245 BTU/h (72W) 155 BTU/h (45W) ASHRAE Fundamentals - Tabela 8.18 Ocupante (Fábrica / Trabalho Pesado) 580 BTU/h (170W) 870 BTU/h (255W)',
      },
    },
    {
      id: 'fala-7',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'serio',
      texto: 'Já máquinas não suam: uma estação CAD de **100W** gera **341 BTU/h** sensíveis puros (**0 BTU/h** latente) pela regra `1W = 3,412 BTU/h`, e um rack de servidor de **750W** joga **2.559 BTU/h** sensíveis puros — SHR colado em 1.0!',
      fonte: {
        campo: 'tabelas_html',
        trecho: 'Computador / Estação CAD (100W) 341 BTU/h (100W) 0 BTU/h (Sensível Puro) Conversão Física: 1W = 3,412 BTU/h Servidor de Rack Comercial (750W) 2.559 BTU/h (750W) 0 BTU/h (Sensível Puro)',
      },
    },
    {
      id: 'fala-8',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'duvida',
      texto: 'Beleza: fechei a soma do Manual J e deu certinho. Aí na hora de comprar o aparelho é só escolher um que tenha o mesmo número grande de capacidade total na capa do catálogo?',
    },
    {
      id: 'fala-9',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'alerta',
      texto: 'Caiu na armadilha do **Manual S**! Se a sala exige **26.000 BTU/h** sensíveis e você compra uma máquina de **36.000 BTU/h** totais que só entrega **24.000 BTU/h** sensíveis, o compressor vai girar o dia inteiro sem nunca bater o setpoint!',
      fonte: {
        campo: 'infobox_campo',
        trecho: 'Um sistema pode ter capacidade total de 36.000 BTU/h, mas se o seu evaporador fornecer apenas 24.000 BTU/h de resfriamento sensível e a sua edificação exigir 26.000 BTU/h sensíveis, o sistema operará de forma contínua e falhará em satisfazer a temperatura de projeto do termostato.',
      },
    },
    {
      id: 'calc-1',
      tipo: 'calculadora',
      titulo: 'Conta de Guardanapo — O Calor de Um Trabalhador vs. Escritório (ASHRAE)',
      formula: 'Carga_Total = Calor_Sensível + Calor_Latente',
      enunciado: 'Pela tabela ASHRAE 8.18 da aula, um trabalhador em atividade pesada na fábrica libera **580 BTU/h** sensíveis e **870 BTU/h** latentes. Qual é a carga térmica **total** (em **BTU/h**) que esse único corpo despeja no galpão?',
      leituras: [
        { rotulo: 'Calor Sensível (Fábrica)', valor: '580 BTU/h (170W)' },
        { rotulo: 'Calor Latente (Fábrica)', valor: '870 BTU/h (255W)' },
        { rotulo: 'Referência Escritório', valor: '245 + 155 BTU/h' },
      ],
      unidade: 'BTU/h',
      respostaCorreta: 1450,
      tolerancia: 1,
      opcoesRapidas: [400, 870, 1450, 2559],
      fonte: {
        campo: 'tabelas_html',
        trecho: 'Ocupante (Escritório / Sentado) 245 BTU/h (72W) 155 BTU/h (45W) ASHRAE Fundamentals - Tabela 8.18 Ocupante (Fábrica / Trabalho Pesado) 580 BTU/h (170W) 870 BTU/h (255W)',
      },
      explicacaoSucesso: [
        {
          quem: 'simon',
          emocao: 'animado',
          texto: 'Cravado! `580 + 870 =` **1.450** — mais de três vezes e meia o calor de alguém sentado digitando! É por isso que "metro quadrado igual" com uso diferente exige projetos completamente opostos.',
        },
      ],
      explicacaoErro: [
        {
          quem: 'bia',
          emocao: 'didatico',
          texto: 'Soma as duas parcelas do trabalhador da fábrica na tabela ASHRAE: **580 BTU/h** sensíveis + **870 BTU/h** latentes = **1.450** no total!',
          fonte: {
            campo: 'tabelas_html',
            trecho: 'Ocupante (Fábrica / Trabalho Pesado) 580 BTU/h (170W) 870 BTU/h (255W)',
          },
        },
      ],
    },
    {
      id: 'causo-1',
      tipo: 'causo',
      titulo: 'A Promessa de Catálogo que Derreteu no Sol de 40,5°C',
      fonte: {
        campo: 'tabelas_html',
        trecho: 'Temperatura Externa (DB) 95°F (35,0°C) 105°F (40,5°C)',
      },
      falas: [
        {
          quem: 'simon',
          emocao: 'serio',
          texto: 'Um representante comercial fechou uma clínica inteira olhando só o número bonito na capa do catálogo — que é medido na condição nominal AHRI: **80°F** (**26,7°C**) dentro e **95°F** (**35,0°C**) fora.',
          fonte: {
            campo: 'tabelas_html',
            trecho: 'Temperatura Interna (DB) 80°F (26,7°C) 75°F (23,9°C) Redução na capacidade de extração de calor sensível pelo evaporador Umidade Relativa Interna 50% (Saturação a 67°F WB) 50% (Saturação a 62,5°F WB) Menor volume de umidade disponível para troca latente inicial Temperatura Externa (DB) 95°F (35,0°C) 105°F (40,5°C)',
          },
        },
        {
          quem: 'bia',
          emocao: 'alerta',
          texto: 'Só que os médicos queriam a sala a **75°F** (**23,9°C**) numa tarde de janeiro batendo **105°F** (**40,5°C**) na cobertura! A pressão de condensação subiu, a capacidade real murchou e o consultório não baixava de 26 graus.',
          fonte: {
            campo: 'tabelas_html',
            trecho: 'Temperatura Interna (DB) 80°F (26,7°C) 75°F (23,9°C) Redução na capacidade de extração de calor sensível pelo evaporador Umidade Relativa Interna 50% (Saturação a 67°F WB) 50% (Saturação a 62,5°F WB) Menor volume de umidade disponível para troca latente inicial Temperatura Externa (DB) 95°F (35,0°C) 105°F (40,5°C)',
          },
        },
        {
          quem: 'marta',
          emocao: 'bem-humorado',
          texto: 'É o clássico: o catálogo prometeu desempenho de dia fresco e a realidade cobrou desempenho de meio-dia no verão. Quem não lê a tabela expandida paga a diferença em vergonha.',
        },
      ],
    },
    {
      id: 'mito-1',
      tipo: 'mitoVerdade',
      afirmacao: 'Numa sala de servidores (CPD), usar um split residencial comum com forte remoção de umidade é ótimo porque mantém o ambiente livre de oxidação.',
      verdade: false,
      explicacao: [
        {
          quem: 'bia',
          emocao: 'alerta',
          texto: 'Mito caro! Servidores dissipam calor sensível puro (SHR próximo de 1.0). Split residencial desperdiça energia tentando desumidificar um ar já seco e ainda cria risco de eletricidade estática — CPD exige precisão (CRAC).',
        },
      ],
    },
    {
      id: 'mito-2',
      tipo: 'mitoVerdade',
      afirmacao: 'Uma máquina de 36.000 BTU/h totais com apenas 24.000 BTU/h sensíveis não consegue segurar o termostato de uma sala que demanda 26.000 BTU/h sensíveis.',
      verdade: true,
      fonte: {
        campo: 'infobox_campo',
        trecho: 'Um sistema pode ter capacidade total de 36.000 BTU/h, mas se o seu evaporador fornecer apenas 24.000 BTU/h de resfriamento sensível e a sua edificação exigir 26.000 BTU/h sensíveis, o sistema operará de forma contínua e falhará em satisfazer a temperatura de projeto do termostato.',
      },
      explicacao: [
        {
          quem: 'simon',
          emocao: 'aprovando',
          texto: 'Verdade! O termostato da parede só enxerga temperatura de bulbo seco (calor sensível). Pelo Manual S, a parcela sensível expandida precisa cobrir os **26.000 BTU/h** da obra.',
          fonte: {
            campo: 'infobox_campo',
            trecho: 'Um sistema pode ter capacidade total de 36.000 BTU/h, mas se o seu evaporador fornecer apenas 24.000 BTU/h de resfriamento sensível e a sua edificação exigir 26.000 BTU/h sensíveis, o sistema operará de forma contínua e falhará em satisfazer a temperatura de projeto do termostato.',
          },
        },
      ],
    },
    {
      id: 'filosofia-1',
      tipo: 'filosofia',
      titulo: 'Deming e a Diferença Entre Engenharia e Palpite',
      falas: [
        {
          quem: 'bia',
          emocao: 'filosofico',
          texto: 'O estatístico W. Edwards Deming — o homem que ajudou a ensinar o Japão a fazer engenharia de precisão — deixou uma frase que devia vir gravada na prancheta: "sem dados, você é apenas mais uma pessoa com uma opinião".',
        },
        {
          quem: 'simon',
          emocao: 'filosofico',
          texto: 'Na rua, jogar máquina grande "pra sobrar" parece generosidade, mas na real é só preguiça de calcular. O verdadeiro luxo da climatização é o cliente entrar na sala e nem lembrar que existe ar-condicionado — porque temperatura e umidade estão em paz.',
        },
        {
          quem: 'juninho',
          emocao: 'pensativo',
          texto: 'Anotado: quando o ar-condicionado vira assunto na sala — porque tá barulhento, úmido ou quente — é porque alguém opinou onde devia ter calculado.',
        },
      ],
      principio: 'W. Edwards Deming no projeto: conforto térmico invisível nasce nos dados do Manual J/S, nunca na "regra de bolso".',
    },
    {
      id: 'desafio-1',
      tipo: 'quiz',
      enunciado: 'Num saguão de hotel com pé-direito duplo operando em aquecimento, os difusores de teto sopram ar quente em baixa velocidade e a grelha de retorno também fica no alto. Qual problema acontece?',
      opcoes: [
        {
          id: 'a',
          texto: 'Curto-circuito de ar (Short-Circuiting): o ar quente, menos denso, flutua direto para o retorno superior sem alcançar o piso onde estão as pessoas.',
          correta: true,
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Exato! Sem velocidade de arremesso ou desestratificação para vencer a flutuabilidade do ar quente, você esquenta o lustre do teto enquanto o hóspede bate queixo no piso!',
            },
          ],
        },
        {
          id: 'b',
          texto: 'O ar quente desce rápido demais por gravidade e cria corrente incômoda nos tornozelos dos hóspedes.',
          feedback: [
            {
              quem: 'bia',
              emocao: 'didatico',
              texto: 'Ar quente é menos denso que ar frio — ele sobe e estratifica no teto; quem despenca pro piso é o ar frio!',
            },
          ],
        },
        {
          id: 'c',
          texto: 'A umidade relativa cai abaixo de 10% porque o retorno superior seca todo o saguão antes de aquecer.',
          feedback: [
            {
              quem: 'simon',
              emocao: 'serio',
              texto: 'O defeito aqui é puramente aerodinâmico e de densidade: curto-circuito térmico no teto sem mistura na zona ocupada.',
            },
          ],
        },
      ],
    },
    {
      id: 'inspecao-1',
      tipo: 'inspecao',
      titulo: 'Inspeção de Projeto — Manual J + Manual S na Prática',
      enunciado: 'Analise o slide de Dimensionamento de Carga Térmica e escolha a decisão que aplica corretamente o cruzamento entre **Manual J** e **Manual S**:',
      imagem: '/images/academia/hvac-instalacao/modulo02/modulo02-01/Module02-01-Precision HVAC Load Sizing Masterclass-01.jpg',
      legendaImagem: 'Módulo 02-01 — Dimensionamento de Carga Térmica de Precisão',
      fonte: {
        campo: 'infobox_campo',
        trecho: 'Um sistema pode ter capacidade total de 36.000 BTU/h, mas se o seu evaporador fornecer apenas 24.000 BTU/h de resfriamento sensível e a sua edificação exigir 26.000 BTU/h sensíveis, o sistema operará de forma contínua e falhará em satisfazer a temperatura de projeto do termostato.',
      },
      pontos: [
        {
          id: 'p1',
          rotulo: 'Cruzar a carga sensível (ex.: 26.000 BTU/h) e latente do Manual J com a tabela de desempenho expandido do fabricante na condição real da cidade.',
          correta: true,
          feedback: [
            {
              quem: 'bia',
              emocao: 'animado',
              texto: 'Perfeito! Só assim você garante que os **26.000 BTU/h** sensíveis sejam atendidos em campo — e não apenas no papel de **36.000 BTU/h** nominais.',
            },
          ],
        },
        {
          id: 'p2',
          rotulo: 'Aplicar uma folga fixa de +40% sobre a regra de m² para compensar dias mais quentes sem precisar abrir tabela expandida.',
          correta: false,
          feedback: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto: 'Folga cega é o bilhete direto pro *short-cycling*, *flashing* de óleo e umidade estacionada acima de **60%**!',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'a umidade relativa do ambiente permanecerá acima de 60%',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'ref-1',
      tipo: 'referencia',
      texto: 'Consulte a tabela ASHRAE 8.18 de ganhos internos e o quadro de desvalorização nominal do **Manual S** na aba **Bancada** (Tabelas).',
      alvo: { aba: 'tabelas' },
    },
    {
      id: 'saideira',
      tipo: 'saideira',
      pontos: [
        '**Aposente a regra de bolso:** superdimensionamento gera *short-cycling*, *flashing* de óleo e ambiente frio e úmido (umidade acima de **60%**).',
        '**Manual J + Manual S:** cheque sempre a capacidade **sensível** expandida na condição real da obra — **36.000 BTU/h** nominais podem perder feio se só entregarem **24.000 BTU/h** sensíveis.',
        '**Cada uso tem um SHR:** escritório (**245 BTU/h** sensível / **155 BTU/h** latente), fábrica (**580** / **870 BTU/h**) e CPD (**2.559 BTU/h** sensíveis por rack de **750W**) são mundos diferentes.',
      ],
      proxima: 'Na Aula 02-02 vamos subir pra cobertura posicionar máquinas sem curto-circuito de ar, sem vibrar a laje e com as folgas sagradas da NEC 110.26.',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'a umidade relativa do ambiente permanecerá acima de 60%',
        },
        {
          campo: 'infobox_campo',
          trecho: 'Um sistema pode ter capacidade total de 36.000 BTU/h, mas se o seu evaporador fornecer apenas 24.000 BTU/h de resfriamento sensível',
        },
        {
          campo: 'tabelas_html',
          trecho: 'Ocupante (Escritório / Sentado) 245 BTU/h (72W) 155 BTU/h (45W) ASHRAE Fundamentals - Tabela 8.18 Ocupante (Fábrica / Trabalho Pesado) 580 BTU/h (170W) 870 BTU/h (255W)',
        },
        {
          campo: 'tabelas_html',
          trecho: 'Computador / Estação CAD (100W) 341 BTU/h (100W) 0 BTU/h (Sensível Puro) Conversão Física: 1W = 3,412 BTU/h Servidor de Rack Comercial (750W) 2.559 BTU/h (750W)',
        },
      ],
    },
  ],
};
