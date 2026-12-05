// src/data/conversas/manutencao-hvac/m06-03.js
// Roteiro "Papo de Balcão" (Padrão C.A.F.É. v2) — Curso de Manutenção Avançada HVAC · Aula m06-03
// Todos os dados numéricos possuem âncora literal verificada por `npm run validar:conversas`.

export default {
  schema: 1,
  cursoId: 'manutencao-hvac',
  aulaId: 'm06-03',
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
      texto: 'Quarta-feira, 7h30. Central de Água Gelada de um hospital. As caixas de água do condensador de um chiller centrífugo estão abertas pro varejamento anual — e Juninho já engata uma escova de aço inoxidável pra passar nos tubos de cobre!',
    },
    {
      id: 'fala-1',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'alerta',
      texto: 'SOLTA ESSE EIXO FLEXÍVEL, JU! Passar escova de aço inox em tubo de **cobre** ou **cuproníquel** rasga as ranhuras internas (*rifling*), arranca a camada passiva e abre corrosão por erosão no feixe inteiro!',
    },
    {
      id: 'fala-2',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'didatico',
      texto: 'Metalurgia tem casamento sagrado (Tabela 6.3.1): em **cobre/cuproníquel** só entra **nylon azul** ou **latão macio**; em **aço inox** só **nylon** ou **aço inox** (latão contamina galvanicamente!); e em **titânio**, EXCLUSIVAMENTE **nylon**!',
    },
    {
      id: 'fala-3',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'serio',
      texto: 'E quando a crosta de carbonato de cálcio (que precipita nos tubos mais quentes!) não sai na escova nem nos projéteis (**200 a 300 PSI**), entra desincrustação com **ácido sulfâmico inibido** (até **43°C / 110°F**) seguida de **passivação com Toliltriazol (TTA) de 10 a 20 ppm**!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'usando água altamente pressurizada (200 a 300 PSI)',
        },
        {
          campo: 'conteudo_html',
          trecho: 'seguro para uso em componentes de cobre, latão, aço inoxidável e galvanizados em temperaturas de solução de até 43°C (110°F).',
        },
        {
          campo: 'conteudo_html',
          trecho: 'O toliltriazol, mantido em concentrações de 10 a 20 ppm, liga-se diretamente ao óxido cuproso',
        },
      ],
    },
    {
      id: 'fala-4',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'alerta',
      texto: 'Depois, a inspeção por **Correntes Parasitas (ECT)** enxerga o afinamento por dentro: perdeu mais de **40% a 50%** da parede → tamponar o tubo; passou de **10%** dos tubos tamponados → retubamento total!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'tubos que apresentam perda de parede superior a 40% a 50% de sua espessura nominal original devem ser tamponados',
        },
        {
          campo: 'conteudo_html',
          trecho: 'O retubamento completo do condensador é normalmente acionado quando a porcentagem de tubos tamponados excede 10% do feixe total.',
        },
      ],
    },
    {
      id: 'fala-5',
      tipo: 'fala',
      quem: 'marta',
      emocao: 'serio',
      texto: 'Olha o impacto na conta elétrica: um chiller limpo roda com *Approach* abaixo de **1.6°C** (**0,55 kW/TR**); quando o condensador incrusta e o *Approach* pula pra **3,4°C**, o consumo sobe pra **0,72 kW/TR** — **30%** a mais na fatura!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'Approach do Condensador: 1,1°C (Normal: <1.6°C) Approach do Evaporador: 0,8°C (Normal: <1.6°C) Consumo Operacional: 0,55 kW/TR',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Approach do Condensador: 3,4°C (Muito Elevado) Approach do Evaporador: 0,9°C (Normal) Consumo Operacional: 0,72 kW/TR (Aumento de 30% na fatura de energia)',
        },
      ],
    },
    {
      id: 'aposta-1',
      tipo: 'escolha',
      pergunta: 'Um chiller centrífugo em carga baixa (20%) com água da torre quente (32°C) começa a dar solavancos audíveis de refluxo de gás (surto / surge). O que está ocorrendo e qual recurso moderno previne esse estol sem desperdiçar energia?',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Baixa (20%) 2. Água da Torre (Pressão Descarga) T_torre Fria (20°C / Normal) T_torre Quente (32°C / Crítica)',
      },
      opcoes: [
        {
          id: 'a',
          texto: 'O impelidor não vence a alta pressão de descarga e o gás inverte o sentido ameaçando os mancais de escora; o Difusor de Geometria Variável (VGD) estreita a saída elevando a velocidade do gás sem recorrer ao ineficiente bypass de gás quente.',
          ideal: true,
          reacao: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Engenharia pesada! O **surto** pode moer mancais de escora em segundos — por isso conferir o **VGD** e as **aletas PRV** (e em parafuso conferir a **válvula deslizante** e a retenção contra *backspin*!) é obrigatório!',
            },
          ],
        },
        {
          id: 'b',
          texto: 'É falta de óleo no evaporador (oil logging): basta reduzir a carga do chiller para 10% para aliviar o impelidor.',
          reacao: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Reduzir carga ainda mais empurra o centrífugo mais fundo na zona de surto! E *oil logging* se corrige ao contrário: forçando **100%** de carga pra aumentar a velocidade de sucção e arrastar o óleo!',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'forçar o chiller a operar a 100% de carga total para aumentar a velocidade do gás refrigerante na linha de sucção, arrastando o óleo preso no evaporador',
              },
            },
          ],
        },
        {
          id: 'c',
          texto: 'É congelamento dos tubos de água gelada: basta desligar a bomba de água gelada mantendo o compressor rodando.',
          reacao: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto: 'Jamais! Parar o fluxo de água gelada com compressor rodando congela e estoura os tubos em segundos, inundando o compressor com milhares de litros de água!',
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
      texto: 'E pra medir eficiência real ao longo do ano, nunca olhe só a plena carga (**100%**): chillers rodam menos de **1%** do ano em carga plena! A norma **AHRI 550/590** usa o **IPLV**, ponderando **42%** a **75%** de carga e **45%** a **50%** de carga!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'operam a 100% de sua capacidade por menos de 1% de seu ciclo de vida anual.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'B: Eficiência a 75% de carga (temperatura de água de condensação de entrada a 23.9°C / 75°F). Opera 42% do tempo. C: Eficiência a 50% de carga (temperatura de água de condensação de entrada a 18.3°C / 65°F). Opera 45% do tempo.',
        },
      ],
    },
    {
      id: 'fala-7',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'alerta',
      texto: 'No óleo **POE**: frasco aberto máx. 10 min, vácuo **< 500 microns**, vigie TAN (> 0,10 troca), umidade (**> 50 ppm**), ferro (**> 25 ppm**) e cobre (**> 15 ppm**), e ligue o aquecedor de cárter 24h antes contra *flooded start*!',
      fonte: [
        {
          campo: 'infobox_campo',
          trecho: 'atingir e manter menos de 500 microns',
        },
        {
          campo: 'tabelas_html',
          trecho: 'Umidade (Karl Fischer) > 50 ppm > 150 ppm',
        },
        {
          campo: 'tabelas_html',
          trecho: 'Ferro (Fe) em suspensão > 25 ppm > 50 ppm',
        },
        {
          campo: 'tabelas_html',
          trecho: 'Cobre (Cu) em suspensão > 15 ppm > 30 ppm',
        },
      ],
    },
    {
      id: 'fala-8',
      tipo: 'fala',
      quem: 'marta',
      emocao: 'serio',
      texto: 'E trabalhe colado no químico da torre de resfriamento (ciclos de concentração, *blowdown*, **ABNT NBR 16850/14605** alternando biocidas oxidantes e não oxidantes contra *Legionella*) e nas rotas trimestrais de vibração **ISO 10816-3**!',
    },
    {
      id: 'fala-9',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'curioso',
      texto: 'Antes de fechar a parada anual, vamos conferir o **Megger** dos enrolamentos do motor hermético! Em baixa tensão (**460V**) o mínimo é **0,46 MΩ** (1.000 Ω/V). Já num chiller centrífugo de média tensão (**4160V**), a regra IEEE é `1 MΩ/kV + 1 MΩ` — quanto dá?',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'um motor de 460V requer uma resistência mínima para a terra de 460.000 ohms ou 0,46 MΩ). Para motores centrífugos maiores de média tensão (ex: 4160V), o limite da norma IEEE é de 1 MΩ por 1 kV mais 1 MΩ',
        },
      ],
    },
    {
      id: 'fala-10',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'animado',
      texto: 'Motor de quatro mil cento e sessenta volts não aceita chute! Deixa eu aplicar a fórmula da IEEE pra saber a linha vermelha de isolação!',
    },
    {
      id: 'calc-1',
      tipo: 'calculadora',
      titulo: 'Megger em Chiller de Média Tensão — Limite Mínimo IEEE (4160V)',
      formula: 'R_min (MΩ) = Tensão Nominal (kV) × 1 MΩ/kV + 1 MΩ',
      enunciado: 'Um chiller centrífugo de grande porte possui motor hermético de média tensão de **4160V** (`4,16` kV). Pela norma IEEE (`1 MΩ por 1 kV mais 1 MΩ`), qual é a resistência de isolamento mínima aceitável em **MΩ**?',
      leituras: [
        { rotulo: 'Tensão do Motor Centrífugo', valor: '4160V (4,16 kV)' },
        { rotulo: 'Regra IEEE Média Tensão', valor: '1 MΩ / kV + 1 MΩ' },
        { rotulo: 'Índice de Polarização (IP) Ideal', valor: '> 2,0 (10 min ÷ 1 min)' },
      ],
      unidade: 'MΩ',
      respostaCorreta: 5.16,
      tolerancia: 0.05,
      opcoesRapidas: [0.46, 4.16, 5.16, 10],
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Para motores centrífugos maiores de média tensão (ex: 4160V), o limite da norma IEEE é de 1 MΩ por 1 kV mais 1 MΩ (resultando em um mínimo de 5,16 MΩ).',
      },
      explicacaoSucesso: [
        {
          quem: 'simon',
          emocao: 'animado',
          texto: 'Cravado! `4,16 + 1 =` **5,16 MΩ** — e confira também o **Índice de Polarização (IP)** (10 min ÷ 1 min): acima de 2,0 é bobina seca; abaixo de 1,5 é umidade/acidez exigindo secagem ou rebobinamento!',
          fonte: {
            campo: 'conteudo_html',
            trecho: '(resultando em um mínimo de 5,16 MΩ).',
          },
        },
      ],
      explicacaoErro: [
        {
          quem: 'bia',
          emocao: 'didatico',
          texto: 'Converte **4160V** para `4,16` kV e soma `1`: o limite mínimo da IEEE é exatamente **5,16 MΩ**!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'Para motores centrífugos maiores de média tensão (ex: 4160V), o limite da norma IEEE é de 1 MΩ por 1 kV mais 1 MΩ (resultando em um mínimo de 5,16 MΩ).',
          },
        },
      ],
    },
    {
      id: 'causo-1',
      tipo: 'causo',
      titulo: 'O Chiller que Envelheceu Dez Anos Parado no Inverno',
      falas: [
        {
          quem: 'simon',
          emocao: 'serio',
          texto: 'Uma indústria desligou um chiller reserva por quatro meses de inverno deixando água estagnada sem tratamento dentro dos tubos. Quando ligaram na primavera, três tubos já estavam furados!',
        },
        {
          quem: 'bia',
          emocao: 'alerta',
          texto: 'Um chiller parado com água morta corrói mais rápido do que rodando! Parada curta pede **Wet Layup** (inibidores altos + circulação diária de 1 hora); parada longa pede **Dry Layup** com **Nitrogen Blanketing** a **3 a 5 PSIG**!',
          fonte: {
            campo: 'infobox_campo',
            trecho: 'Durante paradas sazonais superiores a 3 meses (layup seco), a pressurização estática constante dos trocadores com nitrogênio ultra-seco (de 3 a 5 PSIG) é o método mais eficiente e seguro.',
          },
        },
        {
          quem: 'marta',
          emocao: 'pensativo',
          texto: 'Cinco PSIG de nitrogênio seco dentro do casco custam quase nada e protegem um equipamento milionário contra ferrugem instantânea (*flash rust*)!',
        },
      ],
    },
    {
      id: 'mito-1',
      tipo: 'mitoVerdade',
      afirmacao: 'Após desincrustar quimicamente os tubos de cobre de um condensador com ácido sulfâmico inibido, basta enxaguar com água comum e fechar a caixa de água sem etapa de passivação.',
      verdade: false,
      explicacao: [
        {
          quem: 'bia',
          emocao: 'alerta',
          texto: 'Mito perigoso! O ácido remove o óxido natural protetor deixando o metal nu vulnerável a *flash rusting* e *pitting* imediato — neutralização e passivação com **Toliltriazol (10 a 20 ppm)** são obrigatórias!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'O toliltriazol, mantido em concentrações de 10 a 20 ppm, liga-se diretamente ao óxido cuproso',
          },
        },
      ],
    },
    {
      id: 'mito-2',
      tipo: 'mitoVerdade',
      afirmacao: 'Em chillers modulares com compressores scroll em paralelo, o revezamento (lead-lag) equaliza o desgaste entre módulos, e cada compressor precisa de temporizadores anti-ciclo curto de no mínimo 5 minutos.',
      verdade: true,
      explicacao: [
        {
          quem: 'simon',
          emocao: 'aprovando',
          texto: 'Verdade! Sem *lead-lag* um compressor roda sem parar enquanto os outros ficam parados sujeitos a corrosão — e se um módulo puxar bem menos amperagem que os irmãos, desconfie de espiral vazando!',
        },
      ],
    },
    {
      id: 'filosofia-1',
      tipo: 'filosofia',
      titulo: 'Osborne Reynolds, o Fluxo Turbulento e o Coração da Planta',
      falas: [
        {
          quem: 'bia',
          emocao: 'filosofico',
          texto: 'Em 1883, Osborne Reynolds injetou um filete de corante num tubo de vidro e revelou a fronteira entre fluxo suave e turbulento que rege toda troca de calor nos trocadores casco-e-tubos modernos.',
        },
        {
          quem: 'simon',
          emocao: 'filosofico',
          texto: 'Num chiller industrial, cada subsistema conversa: química da água protege o condensador, o *Approach* protege o **IPLV**, o óleo POE + vibração **ISO 10816-3** protegem o compressor, e o **Nitrogen Blanketing** protege o descanso.',
        },
      ],
      principio: 'Osborne Reynolds na Central de Água Gelada: trate água, escove no metal certo, monitore Approach, óleo e vibração — e nunca abandone um chiller parado.',
    },
    {
      id: 'desafio-1',
      tipo: 'quiz',
      enunciado: 'Um chiller de água gelada está operando com Approach do Evaporador muito alto (2,9°C), sucção baixa, sensor de nível indicando nível anormalmente alto e nível de óleo caindo no cárter. Qual é o diagnóstico e a correção?',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Approach do Evaporador: 2,9°C (Elevado) Consumo Operacional: 0,68 kW/TR Status: ❌ Fenômeno de Oil Logging (Acúmulo de óleo no evaporador).',
      },
      opcoes: [
        {
          id: 'a',
          texto: 'Oil Logging (acúmulo de óleo isolando os tubos do evaporador): verificar válvulas flutuadoras/EEV e forçar o chiller temporariamente a 100% de carga (ou elevar setpoint) para acelerar o vapor na sucção e arrastar o óleo de volta ao cárter.',
          correta: true,
          fonte: {
            campo: 'conteudo_html',
            trecho: 'Force o chiller a operar temporariamente em carga máxima de 100% ou eleve a temperatura da água gelada de saída para elevar a velocidade do gás na sucção e arrastar o óleo de volta ao compressor.',
          },
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Cirúrgico! O óleo viscoso isolava os tubos por fora e enganava o sensor de nível; acelerar pra **100%** devolve o lubrificante pro cárter e derruba o *Approach* de volta abaixo de **1.6°C**!',
              fonte: [
                {
                  campo: 'conteudo_html',
                  trecho: 'operar temporariamente em carga máxima de 100%',
                },
                {
                  campo: 'conteudo_html',
                  trecho: 'Approach do Evaporador: 0,8°C (Normal: <1.6°C)',
                },
              ],
            },
          ],
        },
        {
          id: 'b',
          texto: 'Falta de ácido sulfâmico no condensador: adicionar mais óleo POE direto no cárter sem verificar o evaporador.',
          feedback: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Jogar mais óleo sem recuperar o que está preso no evaporador piora ainda mais o isolamento térmico dos tubos!',
            },
          ],
        },
        {
          id: 'c',
          texto: 'Desligar o aquecedor de cárter e baixar a carga para 20% por 24 horas.',
          feedback: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto: 'Baixa carga piora o *oil logging* e desligar o aquecedor de cárter provoca partida inundada (*flooded start*) destruindo os mancais!',
            },
          ],
        },
      ],
    },
    {
      id: 'ref-1',
      tipo: 'referencia',
      texto: 'Consulte as Tabelas 6.3.1 (**Escovas por Metalurgia**), 6.3.2 (**Limites de Óleo POE**: **> 50 ppm** água, **> 25 ppm** Fe, **> 15 ppm** Cu) e 6.3.3 (**ISO 10816-3** Grupos 1 e 2) na aba **Bancada** (Tabelas).',
      alvo: { aba: 'tabelas' },
      fonte: [
        {
          campo: 'tabelas_html',
          trecho: 'Umidade (Karl Fischer) > 50 ppm > 150 ppm',
        },
        {
          campo: 'tabelas_html',
          trecho: 'Ferro (Fe) em suspensão > 25 ppm > 50 ppm',
        },
        {
          campo: 'tabelas_html',
          trecho: 'Cobre (Cu) em suspensão > 15 ppm > 30 ppm',
        },
      ],
    },
    {
      id: 'saideira',
      tipo: 'saideira',
      pontos: [
        '**Tubos & ECT:** escova certa por metal (zero inox em cobre!), ácido sulfâmico (≤ **43°C**) + passivação **TTA (10 a 20 ppm)**, tamponar **> 40%–50%** e retubar **> 10%**.',
        '**Compressores & Eficiência:** centrífugo (**VGD** anti-surto, Megger **5,16 MΩ** em **4160V**), parafuso (*slide valve* + retenção), *Approach* **< 1.6°C** e **IPLV** (**42%** a **75%** / **45%** a **50%**).',
        '**Óleo, Água & Layup:** POE **< 500 microns**, água **NBR 16850/14605**, vibração **ISO 10816-3**, *Wet Layup* circulado ou *Dry Layup* com **Nitrogen Blanketing (3 a 5 PSIG)**.',
      ],
      proxima: 'Chillers dominados! Na Aula m06-04 fechamos o Módulo 6 e a Etapa 2C mergulhando no frio extremo das Câmaras Frias e Portaria CVS 5/2013!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'temperaturas de solução de até 43°C (110°F).',
        },
        {
          campo: 'conteudo_html',
          trecho: 'toliltriazol, mantido em concentrações de 10 a 20 ppm',
        },
        {
          campo: 'conteudo_html',
          trecho: 'perda de parede superior a 40% a 50% de sua espessura nominal original devem ser tamponados',
        },
        {
          campo: 'conteudo_html',
          trecho: 'excede 10% do feixe total.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Para motores centrífugos maiores de média tensão (ex: 4160V), o limite da norma IEEE é de 1 MΩ por 1 kV mais 1 MΩ (resultando em um mínimo de 5,16 MΩ).',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Approach do Condensador: 1,1°C (Normal: <1.6°C)',
        },
        {
          campo: 'conteudo_html',
          trecho: 'B: Eficiência a 75% de carga (temperatura de água de condensação de entrada a 23.9°C / 75°F). Opera 42% do tempo. C: Eficiência a 50% de carga (temperatura de água de condensação de entrada a 18.3°C / 65°F). Opera 45% do tempo.',
        },
        {
          campo: 'infobox_campo',
          trecho: 'atingir e manter menos de 500 microns',
        },
        {
          campo: 'infobox_campo',
          trecho: 'nitrogênio ultra-seco (de 3 a 5 PSIG)',
        },
      ],
    },
  ],
};
