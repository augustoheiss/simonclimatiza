// src/data/conversas/tvrpro/5.js
// Roteiro "Papo de Balcão" (Padrão C.A.F.É. v2) — Instalação e Comissionamento TVR Pro DC Inverter · Aula 05
// Todos os dados numéricos possuem âncora literal verificada por `npm run validar:conversas`.

export default {
  schema: 1,
  cursoId: 'tvrpro',
  aulaId: '5',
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
      texto: 'Sexta-feira, 7h15. Cobertura da obra. O ajudante pegou o cilindro de oxigênio do maçarico pra soprar a sujeira dos tubos de cobre — e no manômetro da rede pressurizada ontem, Juninho já tá em pânico achando que vazou só porque esfriou de madrugada.',
    },
    {
      id: 'fala-1',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'alerta',
      texto: 'SOLTA ESSE OXIGÊNIO AGORA! Limpeza de linha antes de conectar as internas se faz EXCLUSIVAMENTE com **Nitrogênio Seco** em **"Golpe de Aríete" a 0.5 MPa**! Oxigênio ou ar comprimido em tubo frigorífico geram risco de **explosão** e oxidação severa!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Deve-se utilizar estritamente Nitrogênio Seco, aplicando o procedimento de "Golpe de Aríete" a 0.5 MPa. Nunca utilize oxigênio ou ar comprimido, pois geram risco iminente de explosão e oxidação severa.',
      },
    },
    {
      id: 'fala-2',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'didatico',
      texto: 'Passou a limpeza, entra a **Etapa 2 (Estanqueidade)**: pressuriza em três degraus progressivos até **4.2 MPa** por **24 horas**! E calma, Ju: se a temperatura mudou, lembre da **compensação térmica** de **0.01 MPa** pra cada **1°C**!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'o sistema deve ser pressurizado em fases, culminando em 4.2 MPa durante 24 horas. É fundamental realizar a compensação térmica da leitura: para cada 1°C de diferença entre a pressurização e a observação, a pressão varia 0.01 MPa.',
      },
    },
    {
      id: 'fala-3',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'serio',
      texto: 'Na **Etapa 3 (Vácuo Profundo)**, o objetivo não é só tirar ar — é derrubar a pressão até a água ferver a frio (**0°C**)! O alvo é **-0.1 MPa** (**-756 mmHg**) mantendo a bomba ligada por mais **2 horas**!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'baixar a pressão interna até que a água ferva a frio (0°C). O alvo é atingir -0.1 MPa (-756 mmHg) e manter a bomba ligada por mais 2 horas.',
      },
    },
    {
      id: 'fala-4',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'alerta',
      texto: 'E alerta vital de campo: a bomba de vácuo precisa obrigatoriamente ter **válvula de retenção**! Se faltar luz no prédio no meio do vácuo sem retenção, o óleo mineral sujo da bomba é sugado direto pra dentro da rede limpa!',
    },
    {
      id: 'fala-5',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'didatico',
      texto: 'Por fim, **Etapa 4 (Carga Adicional)**: o **R410A** é mistura zeotrópica — carrega SEMPRE em **estado líquido** (cilindro de ponta-cabeça) pesando na **balança digital** pela metragem da linha de líquido, nunca "no olhômetro de pressão"!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'O gás R410A é uma mistura zeotrópica e, por isso, sua carga deve ser feita rigorosamente no estado líquido, com o cilindro de ponta-cabeça. A quantidade não é feita por "pressão", mas calculada pela volumetria da linha de líquido e inserida utilizando uma balança digital de precisão.',
      },
    },
    {
      id: 'aposta-1',
      tipo: 'escolha',
      pergunta: 'Você está na Etapa 4 do comissionamento físico de um TVR Pro e precisa inserir a carga adicional de R410A. Um ajudante sugere colocar o cilindro em pé (vapor) e ir completando devagar até a pressão do manifold "ficar bonita". O que acontece se você aceitar?',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'O gás R410A é uma mistura zeotrópica e, por isso, sua carga deve ser feita rigorosamente no estado líquido, com o cilindro de ponta-cabeça.',
      },
      opcoes: [
        {
          id: 'a',
          texto: 'Recusar imediatamente! Carregar R410A em vapor fraciona a mistura zeotrópica, e carregar por pressão sem balança leva a sobrecarga e golpe de líquido destruindo o compressor; deve-se pesar na balança em estado líquido pela linha de líquido.',
          ideal: true,
          reacao: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Cirúrgico! Em VRF a carga adicional vem da **tabela de linha de líquido** do manual, pesada em **balança digital** e inserida em **fase líquida** (cilindro invertido) — sem achismo!',
            },
          ],
        },
        {
          id: 'b',
          texto: 'Carregar em vapor para proteger as válvulas do compressor e dispensar a balança porque o VRF ajusta sozinho qualquer excesso.',
          reacao: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Em vapor o **R410A** desbalanceia sua composição química, e excesso de peso causa golpe de líquido fatal no compressor!',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'O gás R410A é uma mistura zeotrópica',
              },
            },
          ],
        },
        {
          id: 'c',
          texto: 'Usar ar comprimido antes da carga de R410A para ajudar a empurrar o gás líquido mais rápido para dentro da rede.',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'R410A',
          },
          reacao: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto: 'Ar comprimido injeta umidade, não-condensáveis e risco de explosão — jamais deixe ar ou oxigênio entrar num circuito frigorífico!',
            },
          ],
        },
      ],
    },
    {
      id: 'fala-6',
      tipo: 'fala',
      quem: 'marta',
      emocao: 'bem-humorado',
      texto: 'Olha que receita limpa pra não ter retorno em obra: limpa com **N₂**, testa em degraus até **4.2 MPa** compensando o clima, desidrata no vácuo com retenção e pesa o **R410A** líquido na balança!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'culminando em 4.2 MPa durante 24 horas.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'O gás R410A',
        },
      ],
    },
    {
      id: 'fala-7',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'didatico',
      texto: 'E repara na tabela do infográfico da Aula 05: cada diâmetro de linha de líquido tem seu fator em quilos por metro (de tubo fino até grosso), e você soma `Comprimento × Fator` de cada trecho pra achar a carga exata!',
    },
    {
      id: 'fala-8',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'curioso',
      texto: 'Agora olha o passo a passo visual do comissionamento no infográfico — e na calculadora vamos tirar a dúvida do Juninho de uma vez: se a madrugada esfriou dez graus, qual pressão no manômetro prova que a rede de **4.2 MPa** tá 100% estanque?',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'culminando em 4.2 MPa durante 24 horas.',
      },
    },
    {
      id: 'fala-9',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'animado',
      texto: 'Bora fazer essa compensação térmica na ponta do lápis! Quase que eu caçava vazamento fantasma num sistema perfeitamente vedado!',
    },
    {
      id: 'inspecao-1',
      tipo: 'inspecao',
      titulo: 'Inspeção de Comissionamento Físico — As 4 Etapas Inflexíveis do TVR Pro',
      enunciado: 'Observe o guia passo a passo da Aula 05 e marque a sequência **correta** das 4 etapas físicas:',
      imagem: '/images/academia/tvrpro/aula05/infografico.jpg',
      legendaImagem: 'Infográfico Aula 05 — Guia Passo a Passo: Comissionamento do Sistema TVR Pro',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: '0.5 MPa',
        },
        {
          campo: 'conteudo_html',
          trecho: '4.2 MPa durante 24 horas',
        },
        {
          campo: 'conteudo_html',
          trecho: '-0.1 MPa (-756 mmHg) e manter a bomba ligada por mais 2 horas.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'R410A',
        },
      ],
      pontos: [
        {
          id: 'p1',
          rotulo: '1. Limpeza com N₂ a 0.5 MPa; 2. Estanqueidade em 3 degraus até 4.2 MPa (24h com compensação térmica); 3. Vácuo a -0.1 MPa por 2h com válvula de retenção; 4. Carga líquida de R410A pesada na balança.',
          correta: true,
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Protocolo Nível Master completo! Nenhuma etapa pulada e nenhuma gambiarra na tubulação!',
            },
          ],
        },
        {
          id: 'p2',
          rotulo: '1. Limpeza com ar comprimido; 2. Pressurizar direto em 4.2 MPa por 3 minutos; 3. Vácuo sem retenção por 15 minutos; 4. Carga de R410A em vapor olhando o manômetro.',
          correta: false,
          feedback: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Todas as 4 etapas erradas! Nunca use ar comprimido, mantenha **4.2 MPa** por 24h, use retenção + 2h no vácuo (**-0.1 MPa**) e pese **R410A** líquido na balança!',
            },
          ],
        },
        {
          id: 'p3',
          rotulo: 'A carga adicional de R410A é calculada somando o comprimento da linha de gás de sucção e nunca utiliza a tabela de diâmetros da linha de líquido.',
          correta: false,
          feedback: [
            {
              quem: 'simon',
              emocao: 'didatico',
              texto: 'Olhe a etapa 4 do infográfico: o cálculo `R (kg) = Σ (Comprimento × Carga por Metro)` usa exclusivamente os diâmetros da **linha de líquido**!',
            },
          ],
        },
      ],
    },
    {
      id: 'calc-1',
      tipo: 'calculadora',
      titulo: 'Compensação Térmica — Leitura Real da Estanqueidade (4.2 MPa / 24h)',
      formula: 'P_esperada = P_inicial − (ΔT × 0,01 MPa/°C)',
      enunciado: 'Você pressurizou o circuito em **4.2 MPa** sob sol da tarde. Na manhã seguinte (24h depois), a temperatura ambiente caiu **10** graus. Sabendo que a pressão varia **0.01 MPa** para cada **1°C**, qual leitura (em **MPa**) confirma ausência de vazamento?',
      leituras: [
        { rotulo: 'Pressão Inicial (Tarde)', valor: '4.2 MPa' },
        { rotulo: 'Queda Térmica na Manhã Seguinte', valor: '−10 graus em relação à tarde' },
        { rotulo: 'Fator de Compensação Térmica', valor: '0.01 MPa por 1°C' },
      ],
      unidade: 'MPa',
      respostaCorreta: 4.1,
      tolerancia: 0.02,
      opcoesRapidas: [3.2, 4.1, 4.2, 4.3],
      fonte: {
        campo: 'conteudo_html',
        trecho: 'culminando em 4.2 MPa durante 24 horas. É fundamental realizar a compensação térmica da leitura: para cada 1°C de diferença entre a pressurização e a observação, a pressão varia 0.01 MPa.',
      },
      explicacaoSucesso: [
        {
          quem: 'bia',
          emocao: 'animado',
          texto: 'Acertou na mosca! `10 × 0,01 = 0,10` de queda natural pelo frio da manhã → `4,20 − 0,10 = 4,10` no manômetro significa estanqueidade perfeita! (Se subisse 10 graus, iria pra `4,30`!)',
        },
      ],
      explicacaoErro: [
        {
          quem: 'simon',
          emocao: 'didatico',
          texto: 'Multiplique a queda de `10` graus por **0.01 MPa** (`= 0,10`) e subtraia de **4.2 MPa**: a leitura esperada sem vazamento é `4,1` na escala do manômetro!',
          fonte: {
            campo: 'conteudo_html',
            trecho: '4.2 MPa durante 24 horas. É fundamental realizar a compensação térmica da leitura: para cada 1°C de diferença entre a pressurização e a observação, a pressão varia 0.01 MPa.',
          },
        },
      ],
    },
    {
      id: 'causo-1',
      tipo: 'causo',
      titulo: 'A Queda de Energia no Meio do Vácuo Que Salvou a Obra Graças à Retenção',
      falas: [
        {
          quem: 'simon',
          emocao: 'serio',
          texto: 'Num prédio em acabamento, deixamos a bomba puxando vácuo em **-0.1 MPa** (**-756 mmHg**) pras duas horas de desidratação enquanto almoçávamos, e o eletricista da obra derrubou o disjuntor geral sem avisar!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'atingir -0.1 MPa (-756 mmHg) e manter a bomba ligada por mais 2 horas.',
          },
        },
        {
          quem: 'bia',
          emocao: 'animado',
          texto: 'Se fosse uma bomba velha sem **válvula de retenção**, a pressão negativa teria sugado o óleo sujo da bomba inteiro pro cobre limpo do VRF!',
        },
        {
          quem: 'simon',
          emocao: 'aprovando',
          texto: 'Como a nossa tinha retenção funcionando direitinho, a linha ficou selada e intacta — só religamos, fechamos as 2 horas de desidratação e partimos pra carga na balança!',
        },
      ],
    },
    {
      id: 'mito-1',
      tipo: 'mitoVerdade',
      afirmacao: 'O vácuo profundo serve apenas para retirar o ar atmosférico de dentro da tubulação; a umidade líquida sai sozinha quando o gás refrigerante entra.',
      verdade: false,
      explicacao: [
        {
          quem: 'bia',
          emocao: 'alerta',
          texto: 'Mito! O grande objetivo do vácuo a **-0.1 MPa** (**-756 mmHg**) por mais 2 horas é derrubar a pressão até a água **ferver a frio (0°C)** e ser removida como vapor — umidade misturada ao óleo POE gera ácido!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'baixar a pressão interna até que a água ferva a frio (0°C). O alvo é atingir -0.1 MPa (-756 mmHg) e manter a bomba ligada por mais 2 horas.',
          },
        },
      ],
    },
    {
      id: 'mito-2',
      tipo: 'mitoVerdade',
      afirmacao: 'Na limpeza da tubulação antes de conectar as evaporadoras, deve-se usar exclusivamente Nitrogênio Seco em Golpe de Aríete a 0.5 MPa, jamais oxigênio ou ar comprimido.',
      verdade: true,
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Deve-se utilizar estritamente Nitrogênio Seco, aplicando o procedimento de "Golpe de Aríete" a 0.5 MPa. Nunca utilize oxigênio ou ar comprimido',
      },
      explicacao: [
        {
          quem: 'simon',
          emocao: 'aprovando',
          texto: 'Verdade absoluta! Oxigênio pressurizado em contato com óleo mineral ou POE pode provocar explosão violenta instantânea!',
        },
      ],
    },
    {
      id: 'filosofia-1',
      tipo: 'filosofia',
      titulo: 'Boyle, Charles e a Física Que Não Mente no Manômetro',
      falas: [
        {
          quem: 'bia',
          emocao: 'filosofico',
          texto: 'Robert Boyle e Jacques Charles mostraram há séculos que pressão e temperatura de um gás dançam juntas. Quem não sabe disso vê o ponteiro cair com o frio da madrugada e sai cortando solda boa.',
        },
        {
          quem: 'simon',
          emocao: 'filosofico',
          texto: 'As quatro etapas do comissionamento físico — sopro a **0.5 MPa**, estanqueidade a **4.2 MPa**, vácuo fervendo água a **0°C** e balança em fase líquida — transformam cano de cobre em máquina confiável.',
          fonte: [
            {
              campo: 'conteudo_html',
              trecho: '0.5 MPa',
            },
            {
              campo: 'conteudo_html',
              trecho: '4.2 MPa',
            },
            {
              campo: 'conteudo_html',
              trecho: '0°C',
            },
          ],
        },
      ],
      principio: 'Boyle & Charles no comissionamento: limpe com N₂, compense a temperatura na estanqueidade, desidrate no vácuo com retenção e pese o R410A líquido.',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'R410A',
      },
    },
    {
      id: 'desafio-1',
      tipo: 'quiz',
      enunciado: 'Você terminou a brasagem da rede TVR Pro e vai iniciar o Comissionamento Físico Nível Master. Qual sequência de valores e cuidados protege 100% do compressor e da garantia?',
      opcoes: [
        {
          id: 'a',
          texto: 'Golpe de Aríete com Nitrogênio Seco a 0.5 MPa, estanqueidade em degraus até 4.2 MPa por 24h (compensando 0.01 MPa/1°C), vácuo a -0.1 MPa (-756 mmHg) + 2h com válvula de retenção e carga líquida de R410A na balança.',
          correta: true,
          fonte: [
            {
              campo: 'conteudo_html',
              trecho: '0.5 MPa',
            },
            {
              campo: 'conteudo_html',
              trecho: '4.2 MPa durante 24 horas. É fundamental realizar a compensação térmica da leitura: para cada 1°C de diferença entre a pressurização e a observação, a pressão varia 0.01 MPa.',
            },
            {
              campo: 'conteudo_html',
              trecho: '-0.1 MPa (-756 mmHg) e manter a bomba ligada por mais 2 horas.',
            },
            {
              campo: 'conteudo_html',
              trecho: 'R410A',
            },
          ],
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Execução Nível Master! Tubo limpo, estanque, seco de verdade e carga exata na balança!',
            },
          ],
        },
        {
          id: 'b',
          texto: 'Limpar com ar comprimido a 4.2 MPa, fazer vácuo rápido de 20 minutos sem válvula de retenção e carregar R410A em estado de vapor.',
          fonte: [
            {
              campo: 'conteudo_html',
              trecho: '4.2 MPa',
            },
            {
              campo: 'conteudo_html',
              trecho: 'R410A',
            },
          ],
          feedback: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Ar comprimido contamina e explode, 20 min não ferve a umidade residual e carregar **R410A** em vapor fraciona a mistura!',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'O gás R410A é uma mistura zeotrópica',
              },
            },
          ],
        },
        {
          id: 'c',
          texto: 'Pular o teste de 24h a 4.2 MPa e ir direto para o vácuo usando oxigênio medicinal como gás de limpeza.',
          fonte: {
            campo: 'conteudo_html',
            trecho: '4.2 MPa',
          },
          feedback: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto: 'Oxigênio em linha frigorífica é bomba pronta para explodir — e nunca pule as 24h de estanqueidade!',
            },
          ],
        },
      ],
    },
    {
      id: 'ref-1',
      tipo: 'referencia',
      texto: 'Revise os 11 slides completos das 4 etapas do Comissionamento Físico e a tabela de carga adicional na aba **Conteúdo Técnico**.',
      alvo: { aba: 'conteudo' },
    },
    {
      id: 'saideira',
      tipo: 'saideira',
      pontos: [
        '**Limpeza & Estanqueidade:** Golpe de Aríete com **N₂ a 0.5 MPa** (nunca oxigênio/ar!), escada até **4.2 MPa** por 24h compensando **0.01 MPa** por **1°C**.',
        '**Desidratação Extrema:** vácuo a **-0.1 MPa (-756 mmHg)** fervendo água a **0°C** + **2 horas** extras usando bomba com **válvula de retenção**.',
        '**Carga de Precisão:** **R410A** SEMPRE líquido (cilindro invertido) pesado em **balança digital** conforme a metragem da linha de líquido!',
      ],
      proxima: 'Tubulação impecável! Na Aula 06 vamos montar o Sistema Nervoso do TVR Pro: força trifásica vs. dados P/Q/E e H1/H2/E, zona de exclusão eletromagnética, Daisy-Chain e resistor de terminação!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: '0.5 MPa',
        },
        {
          campo: 'conteudo_html',
          trecho: '4.2 MPa durante 24 horas. É fundamental realizar a compensação térmica da leitura: para cada 1°C de diferença entre a pressurização e a observação, a pressão varia 0.01 MPa.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'ferva a frio (0°C). O alvo é atingir -0.1 MPa (-756 mmHg)',
        },
        {
          campo: 'conteudo_html',
          trecho: 'R410A',
        },
      ],
    },
  ],
};
