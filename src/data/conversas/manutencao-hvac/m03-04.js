// src/data/conversas/manutencao-hvac/m03-04.js
// Roteiro "Papo de Balcão" (Padrão C.A.F.É. v2) — Curso de Manutenção Avançada HVAC · Aula m03-04
// Todos os dados numéricos possuem âncora literal verificada por `npm run validar:conversas`.

export default {
  schema: 1,
  cursoId: 'manutencao-hvac',
  aulaId: 'm03-04',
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
      texto: 'Segunda-feira, 7h45. Entreforro de um escritório corporativo com o gesso manchado de água. Juninho segura uma mangueira de dreno fazendo uma "barriga" no meio do caminho, ao lado de uma bomba de condensado disparando sem parar.',
    },
    {
      id: 'fala-1',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'pensativo',
      texto: 'Simon, coisa de louco! O cano de dreno não tá entupido, mas a bandeja transbordou! E lá na outra sala a bomba de condensado liga e desliga de dez em dez segundos feito maluca!',
    },
    {
      id: 'fala-2',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'risada',
      texto: 'Dupla clássica de forro molhado, Ju! Essa barriga no tubo sem suporte (precisa suporte a cada 1,2 m!) criou um **duplo sifonamento**: prendeu uma bolsa de ar (*air lock*) no meio do cano e travou a água na bandeja!',
    },
    {
      id: 'fala-3',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'didatico',
      texto: 'E a bomba maluca em **curto ciclo (*short-cycling*)** é a **válvula de retenção (*check valve*)** cheia de biofilme da bactéria *Zooglea*: quando a bomba desliga, a coluna de água volta toda pro reservatório até queimar o motor!',
    },
    {
      id: 'fala-4',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'serio',
      texto: 'Na gravidade, o IMC exige declividade mínima de **1%** (1/8" por pé), mas na Simon usamos **2%** (1/4" por pé) pra vencer a viscosidade do biofilme EPS — com *cleanout* a cada 3 m e tubo de 3/4" até **20 TR**!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'inclinação mínima horizontal de 1/8" por pé (1% de declividade) [15]. As boas práticas Simon recomendam 1/4" por pé (2%) para vencer a viscosidade do biofilme EPS [17]. O diâmetro nominal interno mínimo é de 3/4" para sistemas até 20 TR',
        },
      ],
    },
    {
      id: 'fala-5',
      tipo: 'fala',
      quem: 'marta',
      emocao: 'alerta',
      texto: 'E aviso vermelho no balcão: **água sanitária (hipoclorito de sódio)** é PROIBIDA na bandeja e no dreno! Ela corrói aço galvanizado, resseca o PVC e evapora sem efeito residual — só **amônio quaternário** (protege até 6 meses)!',
    },
    {
      id: 'aposta-1',
      tipo: 'escolha',
      pergunta: 'Você está ligando o contato normalmente fechado (NF) do alarme de nível alto da bomba de condensado. Qual ligação garante proteção máxima segundo a Metodologia Simon?',
      opcoes: [
        {
          id: 'a',
          texto: 'Ligar em série no Borne R (alimentação geral de 24V do transformador), desligando simultaneamente compressor, ventilador evaporador e aquecedores.',
          ideal: true,
          fonte: {
            campo: 'infobox_campo',
            trecho: 'Identifique o condutor de 24V vindo do transformador (borne R) antes de conectar ao termostato. Ligue o contato normalmente fechado (NF) do alarme de nível alto da bomba em série com este condutor R.',
          },
          reacao: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Padrão Simon! Cortar o **Borne R** (**24V** geral) apaga o sistema inteiro na hora — impede o ventilador de arrastar água da bandeja cheia pros dutos e corta fornalhas que geram condensado ácido!',
              fonte: {
                campo: 'infobox_campo',
                trecho: 'Identifique o condutor de 24V vindo do transformador (borne R)',
              },
            },
          ],
        },
        {
          id: 'b',
          texto: 'Ligar em série apenas no Borne Y (comando do compressor), deixando o ventilador evaporador ligado para secar a bandeja cheia.',
          reacao: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Cilada! Com o ventilador ligado em pressão negativa sobre a bandeja cheia, ele atomiza e arrasta água pra dentro dos dutos — e no modo aquecimento a gás o condensado ácido (pH 2,9–4,0) continua escorrendo!',
            },
          ],
        },
        {
          id: 'c',
          texto: 'Deixar o contato de alarme desconectado porque o cliente vai ver a água escorrendo no forro de gesso.',
          reacao: [
            {
              quem: 'marta',
              emocao: 'ironico',
              texto: 'Se o alarme do cliente for o gesso caindo em cima da mesa do diretor, a conta do reparo civil vai pro nosso colo!',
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
      texto: 'Olho na química do condensado também: o de resfriamento tem pH 6,0 a 8,0 (neutro, mas corrosivo por falta de tampão), já o de fornalhas a gás (AFUE ≥ **95%**) é superácido (pH 2,9 a 4,0) e exige neutralizador de calcário/dolomita!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'aquecedores e fornalhas a gás de alta eficiência (AFUE >= 95%). A condensação dos gases de combustão absorve óxidos de nitrogênio e ácidos carbônicos, resultando em um fluido altamente corrosivo com pH entre 2,9 e 4,0',
      },
    },
    {
      id: 'fala-7',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'alerta',
      texto: 'Mais duas proteções físicas obrigatórias: onde tiver lâmpada **UV-C (254 nm)**, blinde o tubo de PVC com **fita de alumínio** pra UV-C não ressecar o plástico; e em dreno seco de estação fria, o **UMC 2024** recomenda **sifão seco mecânico (Air-Trap)**!',
    },
    {
      id: 'fala-8',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'serio',
      texto: 'E em **câmaras frias** (**-10°C a -30°C**), o tubo de dreno precisa de **cabo autoaquecedor (Heat Trace)** na geratriz inferior, envolvido em fita de alumínio (difusor térmico) e isolamento elastomérico de **25 mm**!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'Em recintos com temperaturas de -10°C a -30°C, a umidade congela nas aletas do evaporador',
        },
        {
          campo: 'conteudo_html',
          trecho: 'isolamento de espuma elastomérica de célula fechada de **25 mm (1")**',
        },
      ],
    },
    {
      id: 'fala-9',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'curioso',
      texto: 'Pra dimensionar drenos e bombas em AHUs comerciais sem chutar, usamos a fórmula da seção 1.1: `V_condensado (gal/dia) = 1,35 × t_op × (1 − SHR) × Q_total`! Vamos testar numa unidade com **SHR = 0,70** da Tabela 3.4.1!',
    },
    {
      id: 'fala-10',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'bem-humorado',
      texto: 'Manda os dados, Bia! Aposto que muita gente se assusta quando vê quantos galões de água uma máquina comercial tira do ar num único expediente!',
    },
    {
      id: 'calc-1',
      tipo: 'calculadora',
      titulo: 'Dimensionamento de AHU — Volume Diário de Condensado pelo SHR',
      formula: 'V_condensado (gal/dia) = 1,35 × t_op × (1 − SHR) × Q_total',
      enunciado: 'Uma unidade de tratamento de ar comercial de **10** toneladas de refrigeração opera **10** horas por dia em aplicação de média temperatura com **SHR = 0,70** (Tabela 3.4.1). Usando `C = 1,35`, quantos **galões/dia** de água ela condensa?',
      leituras: [
        { rotulo: 'Capacidade Total (Q_total)', valor: '10 toneladas de refrigeração' },
        { rotulo: 'Tempo Diário (t_op)', valor: '10 horas/dia' },
        { rotulo: 'SHR (Média Temp. Tabela 3.4.1)', valor: '0,70 (fator latente 1 − SHR = 0,30)' },
      ],
      unidade: 'gal/dia',
      respostaCorreta: 40.5,
      tolerancia: 0.2,
      opcoesRapidas: [13.5, 27, 40.5, 94.5],
      fonte: {
        campo: 'tabelas_html',
        trecho: 'Armazenamento em Média Temp. 32°F / 0°C 0,70 Alta',
      },
      explicacaoSucesso: [
        {
          quem: 'simon',
          emocao: 'animado',
          texto: 'Cravado! `1,35 × 10 × (1 − 0,70) × 10 = 1,35 × 10 × 0,30 × 10 =` **40,5** galões por dia (mais de cento e cinquenta litros d’água todo santo dia)! Imagina isso caindo no forro sem P-Trap!',
        },
      ],
      explicacaoErro: [
        {
          quem: 'bia',
          emocao: 'didatico',
          texto: 'Primeiro acha a fração latente (`1 − 0,70 = 0,30`), depois multiplica tudo: `1,35 × 10 × 0,30 × 10 =` **40,5** galões por dia!',
        },
      ],
    },
    {
      id: 'causo-1',
      tipo: 'causo',
      titulo: 'O Tubo de PVC que Virou Casca de Ovo Debaixo da Lâmpada UV-C',
      falas: [
        {
          quem: 'simon',
          emocao: 'serio',
          texto: 'Num hospital, instalaram uma lâmpada germicida **UV-C de 254 nm** linda sobre a bandeja pra acabar com o biofilme — só esqueceram um detalhe: o cano de dreno de PVC passava bem embaixo da luz!',
        },
        {
          quem: 'bia',
          emocao: 'alerta',
          texto: 'Meses depois, o técnico encostou a chave no dreno pra limpar o sifão e o PVC despedaçou na mão igual casca de ovo! A luz UV-C causou **fotodegradação** (desidrocloração) quebrando o plástico!',
        },
        {
          quem: 'marta',
          emocao: 'risada',
          texto: 'Um rolinho de **fita de alumínio autoadesiva** blindando o PVC custa troco de pão e evita inundar a casa de máquinas!',
        },
      ],
    },
    {
      id: 'mito-1',
      tipo: 'mitoVerdade',
      afirmacao: 'No protocolo Simon, água sanitária (hipoclorito de sódio) é a solução mais recomendada para limpar bandejas galvanizadas e tubos de PVC porque esteriliza por meses.',
      verdade: false,
      explicacao: [
        {
          quem: 'simon',
          emocao: 'alerta',
          texto: 'Mito proibido! Hipoclorito corrói bandejas metálicas, degrada PVC não estabilizado e evapora sem efeito residual. Use sempre algicida de **amônio quaternário** de pH neutro!',
        },
      ],
    },
    {
      id: 'mito-2',
      tipo: 'mitoVerdade',
      afirmacao: 'Em câmaras de congelados, se o evaporador acumular 25 galões de gelo e drenar tudo em 5 minutos de degelo, a vazão de pico chega a 5 GPM (18,9 L/min), exigindo tubulação maior (1-5/8" a 2") e cabo Heat Trace.',
      verdade: true,
      explicacao: [
        {
          quem: 'bia',
          emocao: 'aprovando',
          texto: 'Verdade! `25 ÷ 5 = 5 GPM` de pico repentino — se usar cano fino ou sem *Heat Trace* + alumínio + espuma de **25 mm**, o gelo entope o dreno e vira rinque de patinação no piso da câmara!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'isolamento de espuma elastomérica de célula fechada de **25 mm (1")**',
          },
        },
      ],
    },
    {
      id: 'filosofia-1',
      tipo: 'filosofia',
      titulo: 'Leonardo da Vinci e a Teimosia da Gravidade',
      falas: [
        {
          quem: 'bia',
          emocao: 'filosofico',
          texto: 'Leonardo da Vinci passou décadas desenhando canais, sifões e redemoinhos nos seus cadernos. Ele dizia que *"a água é a força motriz de toda a natureza"* — e nunca perdoa quem ignora uma curva errada.',
        },
        {
          quem: 'simon',
          emocao: 'filosofico',
          texto: 'Você pode instalar o VRF mais caro do planeta: se deixar barriga no PVC criando *air lock*, esquecer o **Borne R** da bomba ou pular a fita de alumínio no **Heat Trace**, uma gota d’água derruba a reputação da obra inteira.',
        },
      ],
      principio: 'Leonardo da Vinci no entreforro: respeite a gravidade — declive de 2%, zero air lock, alarme no Borne R e amônio quaternário.',
    },
    {
      id: 'desafio-1',
      tipo: 'quiz',
      enunciado: 'Você está montando a linha de dreno de uma câmara de congelados (-10°C a -30°C) onde o tubo cruza o ambiente abaixo de zero. Qual é a sequência correta de montagem do Heat Tracing?',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Em recintos com temperaturas de -10°C a -30°C, a umidade congela nas aletas do evaporador',
      },
      opcoes: [
        {
          id: 'a',
          texto: 'Fixar cabo autoaquecedor na geratriz inferior (fundo) do tubo, envolver tudo em fita de alumínio autoadesiva (difusor térmico) e cobrir com espuma elastomérica de célula fechada de **25 mm (1")**, estendendo o aquecimento à bandeja.',
          correta: true,
          fonte: {
            campo: 'conteudo_html',
            trecho: 'O cabo HT deve ser fixado ao longo da geratriz inferior e recoberto com **fita de alumínio autoadesiva** para distribuir uniformemente o calor antes de aplicar o isolamento de espuma elastomérica de célula fechada de **25 mm (1")**',
          },
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Montagem de manual! O alumínio espalha o calor sem derreter o PVC, e o elastomérico de **25 mm** segura o calor lá dentro evitando recongelamento!',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'isolamento de espuma elastomérica de célula fechada de **25 mm (1")**',
              },
            },
          ],
        },
        {
          id: 'b',
          texto: 'Enrolar o cabo diretamente sobre o isolamento externo de espuma para facilitar a visualização na manutenção.',
          feedback: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Do lado de fora do isolamento o cabo só aquece o ar frio da câmara enquanto o tubo de PVC congela por dentro!',
            },
          ],
        },
        {
          id: 'c',
          texto: 'Colar o cabo direto no PVC sem fita de alumínio e sem isolamento, usando potência fixa máxima.',
          feedback: [
            {
              quem: 'simon',
              emocao: 'serio',
              texto: 'Sem cabo autorregulável nem difusor de alumínio, o calor concentrado num ponto deforma e derrete o PVC!',
            },
          ],
        },
      ],
    },
    {
      id: 'ref-1',
      tipo: 'referencia',
      texto: 'Consulte a Tabela 3.4.1 (**SHR por Aplicação**: **0,59** a **0,98** a **90%** UR) e a Tabela 3.4.2 (**Checklist CMMS de Condensado ENG-03-04**) na aba **Bancada** (Tabelas).',
      alvo: { aba: 'tabelas' },
      fonte: {
        campo: 'tabelas_html',
        trecho: 'indicando a razão de calor sensível (SHR) estimada em ambientes saturados com 90% de umidade relativa.',
      },
    },
    {
      id: 'saideira',
      tipo: 'saideira',
      pontos: [
        '**Gravidade & Air Lock:** declive mínimo **1%** (Simon **2%**), suportes a cada 1,2 m, *cleanout* a cada 3 m, P-Trap (mín **50 mm**) ou **Air-Trap** seco (UMC 2024).',
        '**Bombas & Borne R:** limpe a *check valve* contra *short-cycling* e ligue o alarme NF no **Borne R** (**24V** geral) pra desligar tudo na hora.',
        '**Química, UV-C & Congelados:** zero hipoclorito (use **amônio quaternário**), alumínio protegendo PVC sob UV-C e **Heat Trace** + alumínio + **25 mm** abaixo de **0°C**.',
      ],
      proxima: 'Módulo 3 fechado! No Módulo 4 (Aula m04-01) entramos no Circuito de Refrigerante pra dominar Detecção de Vazamentos, SCC em latão e Gay-Lussac!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'inclinação mínima horizontal de 1/8" por pé (1% de declividade) [15]. As boas práticas Simon recomendam 1/4" por pé (2%)',
        },
        {
          campo: 'conteudo_html',
          trecho: 'mínimo de 2" ou 50 mm',
        },
        {
          campo: 'infobox_campo',
          trecho: 'Identifique o condutor de 24V vindo do transformador (borne R)',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Tubulações que percorrem áreas abaixo de 0°C devem dispor de **cabos de aquecimento autorreguláveis** [44]. O cabo HT deve ser fixado ao longo da geratriz inferior e recoberto com **fita de alumínio autoadesiva** para distribuir uniformemente o calor antes de aplicar o isolamento de espuma elastomérica de célula fechada de **25 mm (1")**',
        },
      ],
    },
  ],
};
